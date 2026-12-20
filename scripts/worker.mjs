import {readFileSync,readdirSync,mkdirSync,writeFileSync,cpSync,rmSync} from 'node:fs'
import {build} from 'esbuild'
const assets={}
for(const file of ['index.html',...readdirSync('dist/assets').map(n=>'assets/'+n)])assets['/'+file]=readFileSync('dist/'+file).toString('base64')
rmSync('dist/assets',{recursive:true});rmSync('dist/index.html')
mkdirSync('dist/server',{recursive:true});mkdirSync('dist/.openai',{recursive:true})
cpSync('.openai/hosting.json','dist/.openai/hosting.json')
await build({stdin:{contents:`import {api} from './worker/api.mjs'
const assets=${JSON.stringify(assets)}
export default {fetch(req,env){
 const path=new URL(req.url).pathname
 if(path.startsWith('/api/'))return api(req,env)
 const file=path.startsWith('/assets/')?path:'/index.html'
 if(!assets[file])return new Response('Not found',{status:404})
 const type=file.endsWith('.js')?'application/javascript':file.endsWith('.css')?'text/css':file.endsWith('.woff2')?'font/woff2':'text/html; charset=utf-8'
 return new Response(Uint8Array.from(atob(assets[file]),c=>c.charCodeAt(0)),{headers:{'Content-Type':type,'Cache-Control':file==='/index.html'?'no-store':'public, max-age=31536000, immutable','Referrer-Policy':'no-referrer'}})
}}`,resolveDir:process.cwd()},format:'esm',bundle:true,minify:true,outfile:'dist/server/index.js'})
