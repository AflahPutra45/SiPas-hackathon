import {api} from '../worker/api.mjs'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'
const db=new DatabaseSync(':memory:')
db.exec(readFileSync('drizzle/0000_dazzling_reavers.sql','utf8'))
const DB={prepare:q=>({bind:(...v)=>({first:()=>db.prepare(q).get(...v),run:()=>({meta:db.prepare(q).run(...v)})})})}
function client(){
 let cookie=''
 return async (a,path='')=>{
 const res=await api(new Request('https://example.org/api/state'+path,{headers:{cookie,'x-rekain':'1'},method:a?'POST':'GET',body:JSON.stringify(a)}),{DB,BUCKET:{head:()=>true}})
 if(res.headers.has('set-cookie'))cookie=res.headers.get('set-cookie').split(';')[0]
 return res.json()
 }
}
test('Dua tamu, stok terakhir, isolasi, snapshot, pembatalan',async()=>{
 const owner=client(),a=client(),b=client(),s=await owner(),p='?public=1&shop='+s.space
 await a(undefined,p);await b(undefined,p)
 assert.ok((await a({action:'lot'},p)).error)
 const body={action:'order',qty:12,price:50400,sku:'DEMO-01',method:'Ambil sendiri',customer:'Demo',contact:'demo@example.com'}
 const results=await Promise.all([a(body,p),b(body,p)])
 assert.equal(results.filter(x=>x.error).length,1)
 const other=results[0].error?a:b
 assert.equal((await other(undefined,p)).orders.length,0)
 const data=await owner();assert.equal(data.items[0].stock,0);assert.equal(data.orders[0].price,50400)
 const action={action:'status',order:data.orders[0].id,from:'PENDING_CONFIRMATION',version:data.version}
 assert.ok((await owner({...action,next:'COMPLETED'})).error)
 const r=await owner({...action,next:'REJECTED',reason:'Uji'})
 assert.equal(r.items[0].stock,12)
 assert.ok((await owner({...action,next:'REJECTED',reason:'Uji'})).error)
})
test('Lot, pengukuran, reviewer, produksi, listing dan order',async()=>{
 const owner=client(),a=client()
 let s=await owner()
 async function run(action,fields){s=await owner({action,version:s.version,...fields});assert.ok(!s.error,s.error)}
 await run('lot',{source:'Contoh',mass:500,condition:'OK',material:'Katun'})
 const lot=s.lots[0].id
 await run('measure',{lot,plan:{method:'MANUAL_INPUT',p:[[0,0],[44,0],[44,16],[0,16]],holes:[],w:20,h:14,name:'Pouch',seam:1,rotate:false,verified:true}})
 await run('review',{lot,session:s.lots[0].sessions[0].id,yes:true,reason:'Uji'})
 await run('batch',{lot,used:400,residue:100,qty:1,passed:1,cost:100})
 await run('listing',{lot,name:'Pouch',sku:'UJI',category:'Tas',size:'20 x 14',stock:1,quality:true,photo:crypto.randomUUID(),price:150,description:'Uji',state:'PUBLISHED'})
 const p='?shop='+s.space
 const pub=await a(undefined,p)
 assert.ok(!pub.lots&&!pub.items[0].lot)
 await a({action:'order',sku:'UJI',price:150,method:'Ambil sendiri',qty:1,customer:'Example',contact:'demo@example.com'},p)
 s=await owner()
 for(const next of ['CONFIRMED','AWAITING_PAYMENT','PAYMENT_VERIFIED','PROCESSING','READY_FOR_DELIVERY','COMPLETED'])await run('status',{order:s.orders[0].id,from:s.orders[0].state,next})
 assert.equal(s.orders[0].history.length,7)
})
