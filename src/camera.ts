import jsQR from 'jsqr'
import QRCode from 'qrcode'
import {project,rect,type Pt} from './geometry.ts'
export const markerID='REKAIN-01'
export async function printMarker(mm:number){
 const svg=await QRCode.toString(markerID,{type:'svg',margin:0})
 const link=document.createElement('a')
 link.href=URL.createObjectURL(new Blob([svg.replace('<svg ',`<svg width="${mm}mm" height="${mm}mm" `)],{type:'image/svg+xml'}))
 link.download='REKAIN-'+mm+'mm.svg';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
export function analyze(img:ImageData,mm:number){
 const {width:W,height:H,data}=img
 const qr=jsQR(data,W,H,{inversionAttempts:'dontInvert'})
 if(!qr||qr.data!==markerID)throw Error('QR REKAIN-01 tidak terbaca. Ratakan kain dan pastikan seluruh marker terlihat jelas.')
 const l=qr.location
 const corners:Pt[]=[l.topLeftCorner,l.topRightCorner,l.bottomRightCorner,l.bottomLeftCorner].map(p=>[p.x,p.y])
 const sides=corners.map(([x,y],i)=>Math.hypot(x-corners[(i+1)%4][0],y-corners[(i+1)%4][1]))
 if(Math.min(...sides)<64||Math.max(...sides)>Math.min(...sides)*1.45||corners.some(([x,y])=>x<4||y<4||x>W-4||y>H-4))throw Error('Marker terlalu kecil, miring atau terpotong. Ambil ulang lebih dekat.')
 const square=rect(0,0,mm/10,mm/10),map=project(corners,square),back=project(square,corners)
 const qrGrid=QRCode.create(markerID).modules
 let mismatch=0
 for(let i=0;i<qrGrid.size;i++)for(let j=0;j<qrGrid.size;j++){
 const [x,y]=back([(i+.5)*mm/10/qrGrid.size,(j+.5)*mm/10/qrGrid.size])
 const k=(Math.round(y)*W+Math.round(x))*4
 const gray=(data[k]+data[k+1]+data[k+2])/3
 if(qrGrid.get(j,i)?gray>112:gray<150)mismatch++
 }
 if(mismatch>qrGrid.size*qrGrid.size*.05)throw Error('Kontras atau ketajaman marker kurang. Cetak ulang atau ubah pencahayaan.')
 const samples=[[4,4],[W-5,4],[4,H-5],[W-5,H-5]].map(([x,y])=>4*(x+y*W))
 const bg=[0,1,2].map(c=>samples.reduce((v,k)=>v+data[k+c]/4,0))
 const rows:Pt[][]=[]
 for(let y=4;y<H-4;y+=4){
 const row:Pt[]=[]
 for(let x=4;x<W-4;x+=4){
 const k=4*(x+y*W)
 if(Math.abs(data[k]-bg[0])+Math.abs(data[k+1]-bg[1])+Math.abs(data[k+2]-bg[2])<120)continue
 const [u,v]=map([x,y]);if(u>=-1&&v>=-1&&u<=mm/10+1&&v<=mm/10+1)continue
 row.push([x,y])
 }
 if(row.length>W/28)rows.push(row)
 }
 if(rows.length<H/32)throw Error('Kain belum terpisah dari latar. Pakai alas polos yang kontras.')
 const sample=Array.from({length:10},(_,i)=>rows[Math.round(i*(rows.length-1)/9)])
 const contour=[...sample.map(r=>r[1]),...sample.reverse().map(r=>r[r.length-2])]
 const world=contour.map(map)
 if(world.some(p=>p.some(n=>!Number.isFinite(n)||Math.abs(n)>1000)))throw Error('Perspektif tidak stabil. Ulangi dari atas.')
 return {p:world,back,map,marker:{id:markerID,size:mm,corners,version:1},width:W,height:H}
}
