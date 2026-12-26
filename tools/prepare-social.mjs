// Retrieve the same verified Japanese conversation model used by guide-template.
// Only the build accesses the upstream site. The browser uses same-origin files.
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {join,dirname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFile} from 'node:child_process'
import {promisify} from 'node:util'
const run=promisify(execFile)
const root=fileURLToPath(new URL('../dist/social-model/',import.meta.url))
const pinned='https://raw.githubusercontent.com/afjk/shinpu-guide/b5be2105e9879adb05c15e31e3ebde3c5d50d841/dist/social-model/'
const published='https://afjk.github.io/shinpu-guide/social-model/'
const manifest={
 'LICENSE.txt':'7a3e5b5ac7a0cac63cf0bf16c49a506c2569a3df4c16c6dc36aeadc4df8cf4b7',
 'SOURCES.txt':'50a33363e0be625474063982fff269f5f95ebe03834f76c0a69209f87cb88769',
 'v1/graph.onnx':'4c8bd3aa50318b8b4ff62cc7a13234970656970563dbb1cbeeacf84f6854c294',
 'v1/packed.bin':'c062a542d50e594d3ac5c13de521a740214a9271a878117514a7314e26446e74',
 'v1/pack.json':'045e98326314cc2a1aef695921c45a2aa63ecf898af54e570903ba66be78f6c9',
 'v1/tokenizer.json':'df690edf37fdf0e26e161b2c745e3e13f7caec33796a10436b162b3a7f56152a'
}
const hash=b=>createHash('sha256').update(b).digest('hex')
for(const [file,expected] of Object.entries(manifest)){
 const dest=join(root,file),n=file.endsWith('packed.bin')?3:0
 await mkdir(dirname(dest),{recursive:true})
 let bytes
 try{bytes=n?Buffer.concat(await Promise.all(Array.from({length:n},(_,i)=>readFile(dest+'.part'+i)))):await readFile(dest)}catch{}
 if(process.env.SOCIAL_MODEL_DIR)bytes=await readFile(resolve(process.env.SOCIAL_MODEL_DIR,file))
 if(!bytes||hash(bytes)!==expected){
  if(process.env.SOCIAL_MODEL_DIR)throw Error('Unverified social model: '+file)
  for(const base of [pinned,published]){
   try{
    const result=await run('curl',['-fsSL','--proto','=https','--retry','2','--max-time','120',base+file],{encoding:'buffer',maxBuffer:64*1024*1024})
    if(hash(result.stdout)===expected){bytes=result.stdout;break}
   }catch(e){console.warn('Source unavailable: '+base+file)}
  }
 }
 if(!bytes||hash(bytes)!==expected)throw Error('Cannot obtain verified social model: '+file)
 if(n){
  for(let i=0;i<n;i++)await writeFile(dest+'.part'+i,bytes.subarray(Math.floor(i*bytes.length/n),Math.floor((i+1)*bytes.length/n)))
 }else await writeFile(dest,bytes)
 console.log('Verified Meguru',file,bytes.length,'bytes')
}
