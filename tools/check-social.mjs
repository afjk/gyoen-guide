// Optional integration test. Run after building a guide with Node 24.
// Actual models run in workers without network access or a microphone.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {on} from 'node:events'
import {readFile} from 'node:fs/promises'
import {resolve,join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {isMainThread,parentPort,Worker,workerData} from 'node:worker_threads'

const root=resolve(process.argv[2]||join(import.meta.dirname,'../dist'))
const local=file=>pathToFileURL(join(root,file)).href

if(!isMainThread){
  globalThis.self=globalThis
  globalThis.postMessage=(data,transfer)=>parentPort.postMessage(data,transfer)
  globalThis.fetch=async url=>{
    const u=new URL(url)
    assert.equal(u.protocol,'file:','Model requested a network resource')
    const type=u.pathname.endsWith('.wasm')?'application/wasm':'application/octet-stream'
    return new Response(await readFile(u),{headers:{'Content-Type':type}})
  }
  await import(workerData.url)
  parentPort.on('message',data=>self.onmessage({data}))
}else{
  const source=await readFile(join(root,'social-model/SOURCES.txt'),'utf8')
  const hashes=[...source.matchAll(/^([a-f0-9]{64})  (v1\/[\w.]+)$/gm)]
  assert.equal(hashes.length,4)
  for(const [,hash,file] of hashes){
    const path=join(root,'social-model',file)
    const data=file.endsWith('packed.bin')?Buffer.concat(await Promise.all([0,1,2].map(i=>readFile(path+'.part'+i)))):await readFile(path)
    assert.equal(createHash('sha256').update(data).digest('hex'),hash,file)
  }
  const {isSocial,validSocial}=await import(local('tiny/social-route.js'))
  for(const [q,want] of [['いい天気ですね。',true],['景色がきれいですね。',true],['明日の天気は？',false],['大温室はどこ？',false],['ここはどこ？',false],['いい天気ですね。ところで大温室はどこ？',false]])assert.equal(isSocial(q),want,q)
  assert(!validSocial('明日は晴れます。'))
  await socialTalk()

}

async function run(file,task){
  const worker=new Worker(new URL(import.meta.url),{workerData:{url:local(file)}})
  const messages=on(worker,'message',{signal:AbortSignal.timeout(120000)})
  const send=data=>worker.postMessage(data)
  const read=async type=>{
    for(;;){
      const {value:[m]}=await messages.next()
      if(m.type==='progress')continue
      assert.equal(m.type,type,file+': '+(m.error||m.type))
      return m
    }
  }
  try{return await task(send,read)}
  finally{await worker.terminate()}
}
async function socialTalk(){
  await run('tiny/worker.js',async(send,read)=>{
    send({type:'load'})
    const ready=await read('ready')
    assert.ok(ready.bytes>29000000)
    for(const [i,[question,expected]] of [
      ['いい天気ですね。','散策するには気持ちのいい日ですね。'],
      ['景色がきれいですね。','思わず見とれてしまうような景色ですね。']
    ].entries()){
      send({type:'ask',id:i+1,question})
      const answer=await read('answer')
      assert.equal(answer.id,i+1)
      assert.equal(answer.text,expected)
      console.log('Meguru · '+answer.text+' · '+answer.ms+' ms')
    }
  })
}
