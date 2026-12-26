// Join model files in their original order before handing them to the runtime.
const parts={"packed.bin":3}
export async function localFetch(path,options){
  const url=new URL(path,import.meta.url)
  const count=parts[url.pathname.split('/').pop()]
  if(!count)return fetch(url,options)
  const pieces=await Promise.all(Array.from({length:count},async (_,i)=>{
    const part=new URL(url)
    part.pathname+='.part'+i
    const r=await fetch(part,options)
    if(!r.ok)throw Error('Missing local model segment')
    return r.arrayBuffer()
  }))
  return new Response(new Blob(pieces))
}
