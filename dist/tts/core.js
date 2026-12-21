// Both acoustic and reading models are served locally, checked against the package catalog.
import { fetchModel } from './lib-0.4.0/js/fetch.js'
import { load as loadReader, runtime as readerRuntime } from './lib-0.4.0/js/yomi.js'
import { load as loadSpeaker, runtime as speechRuntime } from './lib-0.4.0/js/tts.js'
import { finished, sentences } from './lib-0.4.0/js/frontend.js'

const styles = {
  standard: [0, 1],
  soft: [-0.075, 0.92],
  clear: [0.026, 1.10]
};
const terms = {"観桜会":"カンオーカイ","花芽":"ハナメ","熊手":"クマデ","旧大木戸門衛所":"キュウオオキドモンエイショ","門衛所":"モンエイショ","桜園地":"サクラエンチ","モミジ山":"モミジヤマ","ツツジ山":"ツツジヤマ","こども広場":"コドモヒロバ","於物魚躍":"ああ、みちて、うお、おどれり","新宿御苑前駅":"シンジュクギョエンマエエキ","新宿御苑":"シンジュクギョエン","御苑":"ギョエン","旧御涼亭":"キューゴリョーテイ","楽羽亭":"ラクウテイ","大木戸門":"オオキドモン","千駄ヶ谷門":"センダガヤモン","千駄ヶ谷":"センダガヤ","福羽逸人":"フクバハヤト","福羽":"フクバ","池泉回遊式":"チセンカイユーシキ","玉川園":"ギョクセンエン","高遠藩":"タカトオハン","擬木橋":"ギボクバシ","菊花壇展":"キクカダンテン","懸崖":"ケンガイ","気根":"キコン","紅葉":"コーヨー","水面":"ミナモ","園路":"エンロ","花壇":"カダン","上の池":"カミノイケ","下の池":"シモノイケ","新宿門":"シンジュクモン","母と子の森":"ハハトコノモリ","日本庭園":"ニホンテイエン","旧御凉亭":"キュウゴリョウテイ","中の池":"ナカノイケ","プラタナス並木":"プラタナスナミキ","整形式庭園":"セイケイシキテイエン","風景式庭園":"フウケイシキテイエン","旧洋館御休所":"キュウヨウカンゴキュウショ","大温室":"ダイオンシツ","玉藻池":"タマモイケ"};
function reading(text) {
  let result = text.normalize('NFKC');
  for (const [word, kana] of Object.entries(terms)) result = result.replaceAll(word,kana);
  return result;
}
const files = [
  ['chibi-yomi:int4','chibi-yomi-int4.bin'],
  ['chibi-yomi:words','words.txt'],
  ['chibi-tts:int4','chibi-tts-int4.bin']
]
async function asset([name,file]) {
  const url = new URL(file,import.meta.url)
  try { return await fetchModel(name,{url}) }
  catch (error) {
    // Private browsing and quota restrictions can make Cache Storage unavailable.
    if (!(error instanceof DOMException || error instanceof TypeError)) throw error
    return fetchModel(name,{url,cache:false})
  }
}
export async function initialize() {
  const [yomi,words,tts] = await Promise.all([...files.map(asset), readerRuntime(), speechRuntime()])
  const reader = await loadReader(yomi,{words:new TextDecoder().decode(words)})
  const speaker = await loadSpeaker(tts,{reader})
  const empty = new Float32Array()
  speaker.synthesize = ({ids,stress},{voice,tone})=>{
    const index=speaker.voices.indexOf(voice)
    if(index<0||!Object.hasOwn(styles,tone)) throw Error('Unknown voice')
    const [shift,range]=styles[tone]
    return speaker.synthesizer.synthesize(Uint32Array.from(ids),Uint32Array.from(stress),
      index,voice==='yamato'?0.945:1,shift,range,0,empty,empty)
  }
  if(speaker.sampleRate!==24000) throw Error('Invalid sample rate')
  return speaker
}

export function splitText(text) {
  return sentences(finished(text)).map(reading)
}

// Same RBJ shelves and presence-band EQ as the earlier offline version, at 24 kHz.
function filter(pcm,kind,hz,db,q=1){
  const a=10**(db/40),w=2*Math.PI*hz/24000,c=Math.cos(w),s=Math.sin(w)
  const t=Math.sqrt(2*a)*s,p=a+1,m=a-1,alpha=s/(2*q)
  const [b0,b1,b2,a0,a1,a2]=kind==='low' ?
    [a*(p-m*c+t),2*a*(m-p*c),a*(p-m*c-t),p+m*c+t,-2*(m+p*c),p+m*c-t] :
    kind==='high' ? [a*(p+m*c+t),-2*a*(m+p*c),a*(p+m*c-t),p-m*c+t,2*(m-p*c),p-m*c-t] :
    [1+alpha*a,-2*c,1-alpha*a,1+alpha/a,-2*c,1-alpha/a]
  let z1=0,z2=0
  for(let i=0;i<pcm.length;i++){
    const x=pcm[i],y=(b0*x+z1)/a0
    z1=b1*x-a1*y+z2
    z2=b2*x-a2*y
    pcm[i]=y
  }
}
const eq = {
  soft:[['low',530,2.8],['peak',2600,-2,0.9],['high',3800,-3]],
  clear:[['low',520,-2.75],['peak',2600,3,0.9],['high',3900,1.3]]
}
export function render(speaker,sentence,voice,tone,first){
  const {audio}=speaker.speak(sentence,{voice,tone})
  const start=audio.findIndex(v=>Math.abs(v)>0.002)
  if(start===-1)throw Error('Empty speech')
  // Trim only before the first sentence; keep the original pauses within the reply.
  const pcm=first&&start>1440 ? audio.slice(start-1440) : audio
  for(const settings of eq[tone]||[])filter(pcm,...settings)
  let sum=0,peak=0
  for(let i=0;i<pcm.length;i++){
    const v=pcm[i]
    sum+=v*v
    peak=Math.max(peak,Math.abs(v))
  }
  if(!Number.isFinite(sum)||!peak)throw Error('Invalid speech')
  const gain=Math.min(0.108/Math.sqrt(sum/pcm.length),0.91/peak)
  for(let i=0;i<pcm.length;i++)pcm[i]*=gain
  return pcm
}
