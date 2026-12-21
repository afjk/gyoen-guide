// All assets are served by this Site. Audio is only passed to a local WebAssembly module.
const expected = {
  "chibi-asr-int4.bin": "1d64ede8a7e205bdfc69b4dc04fdbd890b17923ac7dbd490b4057d20a16abb05",
  "chibi_asr_bg.wasm": "11d920514e2bc84df4b68d75b9c8b68fb986f543e529423c829b21b56325017f"
}
async function bytes(file) {
  const path = file.endsWith('.wasm') ? file+'?v=0.4.0' : file
  const response = await fetch(new URL(path, import.meta.url), {credentials:'same-origin'})
  if (!response.ok) throw Error('asset '+response.status)
  const buffer = await response.arrayBuffer()
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256',buffer))
  if (Array.from(hash,b=>b.toString(16).padStart(2,'0')).join('')!==expected[file]) throw Error('asset integrity')
  return new Uint8Array(buffer)
}

async function initialize() {
  const [lib,wasm,model] = await Promise.all([
    import('./chibi_asr.js?v=0.4.0'), bytes('chibi_asr_bg.wasm'), bytes('chibi-asr-int4.bin')
  ])
  await lib.default({module_or_path:wasm})
  const ptr=lib.reserve(model.length)
  new Uint8Array(lib.wasm_memory().buffer,ptr,model.length).set(model)
  return lib.Recognizer.from_reserved()
}

// Compare a short, isolated place name with the closed vocabulary. Longer
// questions stay intact. Reject ties and large edits instead of guessing.
let names=[]
function distance(a,b){
  let row=Array.from({length:b.length+1},(_,i)=>i)
  for(let i=1;i<=a.length;i++){
    const next=[i]
    for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+Number(a[i-1]!==b[j-1]))
    row=next
  }
  return row[b.length]
}
function nearName(kana){
 const spoken=kana.replace(/[！？。?！、 ]/g,'')
 const tail=spoken.match(/(ニツイテオシエテ|ヲオシエテ|ヲミタイ|ハドコ|ニイキタイ|オネガイシマス)$/)?.[0]||''
 const stem=spoken.slice(0,spoken.length-tail.length)
 if(names.length<2||stem.length<4||stem.length>20)return
 // おお and おう often yield the same vowel. Allow a third error for long names
 // only when the runner-up is far enough away.
 const sounds=s=>s.replace(/オ[オウ]/g,'オー').replace(/エイ/g,'エー')
 const heard=sounds(stem)
 const matches=names.map(([name,reading])=>({name,dist:distance(heard,sounds(reading)),limit:Math.min(3,Math.floor(reading.length*.28))})).sort((a,b)=>a.dist-b.dist)
 const m=matches[0]
 if(m.dist>m.limit||matches[1].dist<=m.dist+(m.dist>=3?1:0))return
 return m.name+({ニツイテオシエテ:'について教えて',ヲオシエテ:'を教えて',ヲミタイ:'を見たい',ハドコ:'はどこ',ニイキタイ:'に行きたい',オネガイシマス:'お願いします'}[tail]||'')
}
// Correct only close homophones in this guide. The original kana is also returned.
function guideTerms(text,kana) {
  if(!names.some(([name])=>text.includes(name))){
   const corrected=nearName(kana)
   if(corrected)return corrected
  }
  const terms=[
    [/シンジュクギョエン/,/新宿(?:御縁|漁園|ぎょえん)/gu,'新宿御苑'],
    [/ゴリョウテイ|ゴリョーテイ/,/御料亭|ごりょうてい|ご料亭/gu,'御凉亭'],
    [/ラクウテイ|ラクーテー/,/楽雨亭|らくうてい|落羽亭/gu,'楽羽亭'],
    [/タマモイケ/,/玉も池|たまもいけ|玉藻いけ/gu,'玉藻池'],
    [/セイケイシキ/,/整形式|成形式|せいけいしき/gu,'整形式'],
    [/ダイオンシツ/,/大音質|大音室|だいおんしつ/gu,'大温室']
  ]
  for(const [sound,spelling,name] of terms) if(sound.test(kana)) text=text.replace(spelling,name)
  return text.trim()
}

const ready=initialize()
ready.then(()=>self.postMessage({type:'ready'}),e=>self.postMessage({type:'error',error:String(e.message||e)}))
self.onmessage=async ({data})=>{
  if(data?.type==='names'){names=data.names;return}
  if(data?.type!=='recognize')return
  const {pcm,id}=data
  try{
    if(!(pcm instanceof Int16Array)||!pcm.length||pcm.length>16000*30)throw Error('invalid PCM')
    const rec=await ready
    // Avoid chopping off a final mora when the input is just a place name.
    let samples=pcm
    if(pcm.length<42000){
      samples=new Int16Array(pcm.length+11200)
      samples.set(pcm,2400)
    }
    const r=JSON.parse(rec.recognize(samples))
    const kana=r.kana||''
    const text=guideTerms(r.sel||r.ctc||'',kana)
    self.postMessage({type:'result',id,text,kana})
  }catch(e){
    self.postMessage({type:'error',id,error:String(e.message||e)})
  }
}
