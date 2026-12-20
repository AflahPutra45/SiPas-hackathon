import test from 'node:test'
import assert from 'node:assert/strict'
import {match,pricing,balance,available,transition} from '../src/core.ts'
const p={W:600,H:400,w:200,h:200,e:0,g:0,rotate:true}
test('T02, T03 kampuh dan jarak',()=>{
 assert.equal(match(p).sets,3)
 assert.equal(match({...p,e:10,g:10}).count,2)
})
test('T04, T05 rotasi dan ukuran',()=>{
 const a={...p,W:300,H:200,h:300}
 assert.equal(match(a).count,1)
 assert.equal(match({...a,rotate:false}).count,0)
 assert.throws(()=>match({...a,g:-1}))
})
test('T07 saldo bahan',()=>{
 assert.deepEqual(balance(1000,650,200,100),{active:50,rate:85})
 assert.throws(()=>balance(1000,900,200,100))
})
test('T09 harga',()=>{
 assert.equal(pricing(42000,1,20).price,50400)
 assert.equal(pricing(42000,0,20),null)
})
test('T10–12 stok dan pengiriman',()=>{
 const o={stage:0,qty:20,offer:12,sku:'A',ref:''}
 const a=transition(o,1,12),b=transition(a,2,12)
 assert.throws(()=>transition(a,2,11))
 assert.throws(()=>transition(b,2,12))
 assert.equal(available(12,'A',[b]),0)
 assert.equal(available(12,'A',[transition(b,5,0)]),12)
 const c=transition(b,3,0)
 assert.throws(()=>transition(c,4,0))
 assert.equal(available(12,'A',[transition({...c,ref:'001'},4,0)]),0)
})
test('Susunan selalu di dalam kain dan memenuhi jarak',()=>{
 for(let W=50;W<1200;W+=47)for(let H=70;H<940;H+=29) {
   const q={...p,W,H,w:160,h:210,e:12,g:9}
   const {cols,rows,count,a,b}=match(q)
   if(count){
     assert.ok(cols*a+(cols-1)*q.g+2*q.e<=W)
     assert.ok(rows*b+(rows-1)*q.g+2*q.e<=H)
   }
   assert.ok(count>=match({...q,rotate:false}).count)
 }
})
