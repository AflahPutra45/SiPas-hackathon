import assert from 'node:assert/strict'
import test from 'node:test'
import {measure,rect,project,bounds} from '../src/geometry.ts'
import {analyze} from '../src/camera.ts'
import QRCode from 'qrcode'
const input={p:rect(0,0,44,16),holes:[],name:'Pouch',w:20,h:14,seam:1,rotate:false}
test('Dua komponen, kampuh, dan cacat',()=>{
 assert.equal(measure(input).fit,'MUAT')
 const r=measure({...input,holes:[rect(1,2,4,3)]})
 assert.equal(r.net,692);assert.equal(r.fit,'TIDAK MUAT')
 assert.throws(()=>measure({...input,holes:[rect(-1,3,5,5)]}))
 assert.equal(measure({...input,seam:2}).fit,'TIDAK MUAT')
})
test('Rotasi wajib dan tali tas',()=>{
 const p=rect(0,0,16,44)
 assert.equal(measure({...input,p}).fit,'TIDAK MUAT')
 assert.equal(measure({...input,p,rotate:true}).fit,'MUAT')
 assert.equal(measure({...input,name:'Tote bag'}).fit,'TIDAK MUAT')
})
test('Transformasi perspektif empat sudut',()=>{
 const p=[[2,3],[24,6],[25,28],[1,30]],q=rect(0,0,10,10),f=project(p,q)
 p.forEach((v,i)=>assert.ok(Math.hypot(f(v)[0]-q[i][0],f(v)[1]-q[i][1])<1e-7))
})
test('QR sintetis 100 mm, kain 30 × 20 cm dan marker hilang',()=>{
 const width=960,height=580,data=new Uint8ClampedArray(width*height*4).fill(255)
 function draw(x,y,w,h){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)data.set([20,20,20,255],(j*width+i)*4)}
 draw(280,80,630,420)
 assert.throws(()=>analyze({width,height,data},100))
 const m=QRCode.create('REKAIN-01').modules
 for(let i=0;i<m.size;i++)for(let j=0;j<m.size;j++)if(m.get(j,i))draw(32+10*i,110+10*j,10,10)
 const b=bounds(analyze({width,height,data},100).p)
 console.log('cm',b.w,b.h)
 assert.ok(Math.abs(b.w-30)<1&&Math.abs(b.h-20)<1)
})
