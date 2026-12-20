export type Pt=[number,number]
export type Plan={p:Pt[],holes:Pt[][],w:number,h:number,seam:number,rotate:boolean,name:string}
export function rect(x:number,y:number,w:number,h:number):Pt[]{return [[x,y],[x+w,y],[x+w,y+h],[x,y+h]]}
export function area(p:Pt[]){return Math.abs(p.reduce((s,[x,y],i)=>{let [u,v]=p[(i+1)%p.length];return s+x*v-y*u},0)/2)}
export function bounds(p:Pt[]){
 const xs=p.map(a=>a[0]),ys=p.map(a=>a[1]),x=Math.min(...xs),y=Math.min(...ys)
 return {x,y,w:Math.max(...xs)-x,h:Math.max(...ys)-y}
}
const cross=([x,y]:Pt,[u,v]:Pt,[a,b]:Pt)=>(u-x)*(b-y)-(v-y)*(a-x)
function edges(p:Pt[]){return p.map((a,i)=>[a,p[(i+1)%p.length]])}
function hits([a,b]:Pt[],[c,d]:Pt[]){
 return [0,1].every(i=>Math.max(a[i],b[i])>=Math.min(c[i],d[i])&&Math.max(c[i],d[i])>=Math.min(a[i],b[i]))&&cross(a,b,c)*cross(a,b,d)<=0&&cross(c,d,a)*cross(c,d,b)<=0
}
function inside([x,y]:Pt,p:Pt[]){
 let yes=false
 for(const [[a,b],[c,d]] of edges(p))if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)yes=!yes
 return yes
}
const touches=(a:Pt[],b:Pt[])=>edges(a).some(e=>edges(b).some(f=>hits(e,f)))
const overlap=(a:Pt[],b:Pt[])=>touches(a,b)||inside(a[0],b)||inside(b[0],a)
export function measure({p,holes,w,h,seam,rotate,name}:Plan){
 if(![w,h,seam].every(Number.isFinite)||Math.min(w,h)<1||seam<0||holes.length>12||[p,...holes].some(q=>q.length<3||q.length>60||q.some(t=>t.length!==2||t.some(n=>!Number.isFinite(n)||Math.abs(n)>10000))||area(q)<.1||edges(q).some(([a,b],i,es)=>a[0]===b[0]&&a[1]===b[1]||es.some((e,j)=>j>i+1&&!(i===0&&j===es.length-1)&&hits([a,b],e))))||holes.some((q,i)=>!inside(q[0],p)||touches(q,p)||holes.slice(i+1).some(r=>overlap(q,r))))throw Error('Periksa ukuran dan kontur. Cacat harus di dalam kain dan tidak saling bersinggungan.')
 const box=bounds(p),gross=area(p),net=gross-holes.reduce((s,q)=>s+area(q),0)
 const pieces:Pt[][]=[]
 const a=w+2*seam,b=h+2*seam
 const parts=[[a,b],[a,b],...(name==='Tote bag'?[[4+2*seam,48+2*seam],[4+2*seam,48+2*seam]]:[])]
 const step=Math.max(1,box.w/42,box.h/42)
 for(const [u,v] of parts){
 let found=false
 search:for(const [dx,dy] of rotate?[[u,v],[v,u]]:[[u,v]]){
 for(let j=0;j<=box.h-dy+.00001;j+=step)for(let i=0;i<=box.w-dx+.00001;i+=step){
 const x=i+box.x,y=j+box.y
 const r=rect(x+.0001,y+.0001,dx-.0002,dy-.0002)
 if(!inside(r[0],p)||touches(r,p)||holes.some(q=>overlap(q,r))||pieces.some(q=>overlap(q,r)))continue
 pieces.push(rect(x,y,dx,dy));found=true;break search
 }}
 if(!found)break
 }
 return {box,gross,net,pieces,total:parts.length,fit:pieces.length===parts.length?'MUAT':'TIDAK MUAT'}
}
export function project(from:Pt[],to:Pt[]){
 const rows=from.flatMap(([x,y],i)=>{let [u,v]=to[i];return [[x,y,1,0,0,0,-x*u,-y*u,u],[0,0,0,x,y,1,-x*v,-y*v,v]]})
 for(let i=0;i<8;i++){
 let k=i;for(let j=i+1;j<8;j++)if(Math.abs(rows[j][i])>Math.abs(rows[k][i]))k=j
 const pivot=rows[k][i];if(Math.abs(pivot)<1e-9)throw Error('Sudut marker tidak valid.')
 const normalized=rows[k].map(x=>x/pivot);rows[k]=rows[i];rows[i]=normalized
 for(let j=0;j<8;j++)if(i!==j){let f=rows[j][i];rows[j]=rows[j].map((v,n)=>v-f*rows[i][n])}
 }
 const [a,b,c,d,e,f,g,h]=rows.map(r=>r[8])
 return ([x,y]:Pt):Pt=>[(a*x+b*y+c)/(g*x+h*y+1),(d*x+e*y+f)/(g*x+h*y+1)]
}
