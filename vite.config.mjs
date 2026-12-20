import {DatabaseSync} from 'node:sqlite'
import {readFileSync,readdirSync} from 'node:fs'
import {api} from './worker/api.mjs'
const preview=s=>{
 const db=new DatabaseSync(':memory:'),store=new Map()
 for(const p of readdirSync('drizzle').filter(f=>f.endsWith('.sql')))db.exec(readFileSync('drizzle/'+p,'utf8'))
 const DB={prepare(q){const query=db.prepare(q);return {bind(...args){return {first:()=>query.get(...args),run:()=>({meta:query.run(...args)})}}}}}
 const BUCKET={put:(k,v)=>store.set(k,v),get:k=>({body:store.get(k)}),head:k=>store.has(k)}
 s.middlewares.use(async(req,res,next)=>{
 if(!req.url.startsWith('/api/'))return next()
 const chunks=[];for await(const c of req)chunks.push(c)
 const r=await api(new Request(new URL(req.url,req.headers.origin||'http://'+req.headers.host),{headers:req.headers,method:req.method,body:chunks.length?Buffer.concat(chunks):undefined}),{DB,BUCKET})
 res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))
 })
}
export default {plugins:[{name:'local-api',configureServer:preview,configurePreviewServer:preview}],build:{chunkSizeWarningLimit:750}}
