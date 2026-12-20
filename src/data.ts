import type {Inputs,Order} from './core'
import {balance,match,pricing} from './core'
export type Lot = Inputs & {
 id:string,supplier:string,type:string,weight:number,created:string,photo?:string,
 stage:number,reason:string,reviewer:string,reviewed?:string,route:'Utama'|'Patchwork',
 pattern:string,main:number,patch:number,final:number,made:number,passed:number,
 costs:number[],markup:number
}
export type Data={lots:Lot[],orders:Order[]}
export const patterns=[
 {name:'Tote bag',w:340,h:400},
 {name:'Pouch',w:220,h:160},
 {name:'Sarung bantal',w:450,h:450}
]
export const date=()=>new Date().toLocaleDateString('sv-SE')
export function blank(id:string):Lot{
 return {id,supplier:'',type:'Denim',created:date(),W:1480,H:920,weight:1500,w:340,h:400,g:10,e:20,rotate:true,stage:0,reason:'',reviewer:'',route:'Utama',pattern:patterns[0].name,main:0,patch:0,final:0,made:0,passed:0,costs:[0,0,0,0,0,0],markup:20}
}
export const cost=(l:Lot)=>pricing(l.costs.reduce((a,b)=>a+b,0),l.passed,l.markup)
export function validate(l:Lot){
 if(!l.supplier.trim()||!l.type.trim()||!l.id.trim()||l.weight<=0||!l.created)throw Error('Lengkapi data penerimaan.')
 const fit=match(l)
 if(l.stage===1&&!fit.sets)throw Error('Set belum lengkap.')
 if(l.stage===2&&!l.reason.trim())throw Error('Isi alasan pemilahan.')
 if(l.stage===3){
  balance(l.weight,l.main,l.patch,l.final)
  if(!l.reviewer.trim()||l.passed>l.made||l.passed<0||l.costs.some(x=>x<0))throw Error('Periksa pemeriksa, jumlah lulus, dan biaya.')
  if(l.route==='Utama'&&l.made>fit.sets)throw Error('Jumlah produksi melebihi kapasitas pola.')
  if(l.passed>0&&(!(l.route==='Utama'?l.main:l.patch)||!cost(l)?.price))throw Error('Isi berat kain produk lulus dan biaya produksi.')
 }
}
export function example():Data{
 const base={...blank('RK-003'),supplier:'Konveksi Contoh C'}
 const tote:Lot={...blank('RK-001'),supplier:'Konveksi Contoh A',type:'Kanvas',stage:3,reviewer:'Operator demo',W:3000,H:1400,weight:5000,main:4200,final:800,made:12,passed:12,costs:[120000,240000,60000,24000,36000,24000]}
 const pouch:Lot={...blank('RK-002'),supplier:'Konveksi Contoh B',type:'Katun',pattern:'Pouch',w:220,h:160,stage:3,reviewer:'Operator demo',route:'Patchwork',reason:'Potongan kecil',weight:1000,patch:850,final:150,made:8,passed:8,costs:[30000,90000,20000,10000,10000,0]}
 return {lots:[base,pouch,tote],orders:[{id:'PO-001',sku:tote.id,company:'Perusahaan Demo',contact:'contoh@example.com',due:'2027-03-01',qty:20,offer:12,price:50400,stage:0,ref:''}]}
}
