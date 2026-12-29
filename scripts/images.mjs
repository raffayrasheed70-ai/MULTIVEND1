// Downloads product photos into public/images. Skips existing files and never blocks dev or build.
import {existsSync,mkdirSync,writeFileSync,readFileSync} from 'node:fs'
const list=Object.entries(JSON.parse(readFileSync(new URL('image-sources.json',import.meta.url))))
let ok=0;const failed=[]
for(let i=0;i<list.length;i+=8)await Promise.all(list.slice(i,i+8).map(async([file,url])=>{
 const out=`public/images/${file}`
 if(existsSync(out))return ok++
 try{const r=await fetch(url,{signal:AbortSignal.timeout(15000)})
  if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))throw Error(r.status)
  mkdirSync(out.slice(0,out.lastIndexOf('/')),{recursive:true});writeFileSync(out,Buffer.from(await r.arrayBuffer()));ok++}
 catch(e){failed.push(`${file}: ${e.cause?.code||e.message}`)}}))
console.log(`Images: ${ok}/${list.length} photos available`)
if(failed.length)console.log(`${failed.length} failed, built-in artwork will show. First: ${failed[0]}`)
