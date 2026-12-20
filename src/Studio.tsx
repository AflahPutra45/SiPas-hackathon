import {useState} from 'react'
import {Scan,Minus,Plus,Maximize2,Minimize2,Scissors,Layers,ShoppingBag,Package,ChevronDown,Grid2x2,ScanLine,RotateCw,Save,Ruler,Check} from 'lucide-react'
import {match} from './core'
import {patterns,type Lot} from './data'
export function Product({name,size=32}:{name:string,size?:number}){
 return <svg width={size} height={size} viewBox="0 0 40 40" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" fill="none" aria-hidden="true">{name==='Tote bag'?<path d="M8 13H32L33 36H7L8 13ZM14 18V10a6 6 0 0 1 12 0V18M8 31L12 35M32 31L28 35"/>:name==='Pouch'?<path d="M6 12H34L37 31H3L6 12ZM6 16H34M28 16V21M6 12L2 9"/>:<path d="M5 5Q20 8 35 5Q32 20 35 35Q20 32 5 35Q8 20 5 5ZM10 10L13 13M30 30L27 27M30 10L27 13M10 30L13 27"/>}</svg>
}
export function Select({label,value,options,onChange}:{label:string,value:string,options:string[],onChange:(s:string)=>void}){
 return <label>{label}<span className="select"><select value={value} onChange={e=>onChange(e.target.value)}>{options.map(x=><option key={x}>{x}</option>)}</select><ChevronDown size={17}/></span></label>
}
export function Field({label,value,unit,min=0,onChange}:{label:string,value:number,unit?:string,min?:number,onChange:(n:number)=>void}){
 return <label>{label}<span className="input"><input type="number" min={min} required value={Number.isFinite(value)?value:''} onChange={e=>onChange(e.target.valueAsNumber)}/>{unit&&<small>{unit}</small>}</span></label>
}
export function Fabric({lot:l}:{lot:Lot}){
 const m=match(l),{W,H,e,g}=l
 const sc=Math.min(710/W,420/H),w=W*sc,h=H*sc,x=(820-w)/2,y=(510-h)/2
 const tone=l.type==='Denim'?'#245849':l.type==='Kanvas'?'#97512c':'#465e71'
 const a=m.a*sc,b=m.b*sc
 return <svg className="fabric" viewBox="0 0 820 510" role="img" aria-label={m.count+' potongan, '+m.cols+' kolom dan '+m.rows+' baris'}>
 <defs>
 <pattern id="weave" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 1H4M1 0V4" stroke="white" opacity=".13" strokeWidth=".8"/><path d="M0 3H4M3 0V4" stroke="black" opacity=".22" strokeWidth=".85"/></pattern>
 <filter id="fiber"><feTurbulence baseFrequency=".6 .22" numOctaves="3" stitchTiles="stitch"/></filter>
 <pattern id="waste" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M-1 1L1 -1M0 8L8 0M7 9L9 7" stroke="#fff" opacity=".32" strokeWidth="1.3"/></pattern>
 </defs>
 <g transform={`translate(${x} ${y})`}>
 <g stroke="#62786e" strokeWidth="1.2"><path d={`M0 -18v-10 M0 -23H${w}m0 5v-10 M-18 0h-10M-23 0V${h}m5 0h-10`}/></g>
 <g fill="#234838" textAnchor="middle" fontWeight="600" fontSize="17">
 <rect x={w/2-52} y="-37" width="104" height="26" fill="#f1f4ef"/><text x={w/2} y="-17">{W} mm</text>
 <g transform={`translate(-23 ${h/2}) rotate(-90)`}><rect x="-50" y="-13" width="100" height="26" fill="#f1f4ef"/><text y="6">{H} mm</text></g></g>
 <rect width={w} height={h} fill={tone}/><rect width={w} height={h} fill="url(#waste)"/>
 {Array.from({length:m.count},(_,i)=><g key={i} transform={`translate(${(e+i%m.cols*(m.a+g))*sc} ${(e+Math.floor(i/m.cols)*(m.b+g))*sc})`}>
 <rect width={a} height={b} fill={tone} stroke="#f9faee" strokeWidth="1.5"/>
 {Math.min(a,b)>32&&<><rect x="6" y="6" width={a-12} height={b-12} fill="none" stroke="#f2f5e6" strokeDasharray="5 4" opacity=".88"/>
 <text x={a/2} y={b/2+6} textAnchor="middle" fill="white" fontSize="20" fontWeight="600">{String(i+1).padStart(2,'0')}</text>
 <path fill="#ffab67" d={`M${a/2-6} 0h12l-6 8z`}/></>}
 </g>)}
 <rect width={w} height={h} fill="url(#weave)"/><rect x="0" y="0" width={w} height={h} filter="url(#fiber)" opacity=".17" style={{mixBlendMode:'overlay'}}/>
 </g></svg>
}
export function Studio({lot:l,set,save,review,dirty,choose}:{lot:Lot,set:(l:Lot)=>void,save:()=>void,review:()=>void,dirty:boolean,choose:()=>void}){
 const [z,zoom]=useState(1),[full,expand]=useState(false)
 function edit(v:Partial<Lot>){set({...l,...v})}
 const pair=(k:'W'|'w'|'e',j:'H'|'h'|'g')=><div className="pair">{[k,j].map((key,i)=><Field key={key} label={k==='e'?['Batas tepi','Jarak potong'][i]:['Lebar','Tinggi'][i]} min={k==='e'?0:1} unit="mm" value={l[key]} onChange={v=>edit({[key]:v})}/>)}</div>
 let m
 try{m=match(l)}catch{}
 const ok=m&&m.count<=1500
 const usage=m?100*m.count*l.w*l.h/(l.W*l.H):0
 return <><div className="title"><div><h1>Studio pola</h1><p>Atur ukuran kain dan lihat berapa pola yang muat.</p></div>
 <button className="outline" onClick={choose}><Layers size={18}/>{l.id} · {l.type}<ChevronDown size={17}/></button></div>
 <div className="studio"><div className="left">
 <section className={'board '+(full?'full':'')} onKeyDown={e=>{if(e.key==='Escape')expand(false)}}>
 <div className="tools"><h2><Scissors size={20}/>Meja potong</h2>
 <div className="zoom"><button aria-label="Perkecil" disabled={z<=.75} onClick={()=>zoom(z-.25)}><Minus/></button><button aria-label="Ukuran awal" onClick={()=>zoom(1)}>{z*100}%</button><button aria-label="Perbesar" disabled={z>=2} onClick={()=>zoom(z+.25)}><Plus/></button>
 <button aria-label={full?'Tutup layar penuh':'Layar penuh'} onClick={()=>expand(!full)}>{full?<Minimize2/>:<Maximize2/>}</button></div></div>
 <div className="mat">{ok?<div style={{width:z*100+'%',height:z*100+'%',margin:'auto'}}><Fabric lot={l}/></div>:<p role="alert">{m?'Pratinjau dibatasi hingga 1.500 potongan. Perbesar ukuran pola.':'Lengkapi ukuran positif dan jarak minimal 0 mm.'}</p>}</div>
 <div className="legend"><span><i/>Pola potong</span><span><i/>Sisa kain</span><span><i/>Arah pola</span></div>
 </section>
 <section className="result" aria-live="polite">
 {[[Grid2x2,'Potongan',m?.count??'–'],[ShoppingBag,'Set lengkap',m?.sets??'–'],[Scan,'Luas terpakai',m?usage.toLocaleString('id-ID',{maximumFractionDigits:1})+'%':'–']].map(([Icon,label,value]:any)=><div key={label}><Icon size={21}/><div><span>{label}</span><strong>{value}</strong></div></div>)}
 </section></div>
 <section className="settings"><h2><Ruler size={20}/>Pengaturan pola</h2>
 <div className="block"><b>Ukuran kain</b>{pair('W','H')}</div>
 <div className="block"><b>Pilih produk</b><div className="choices">{patterns.map(p=><button key={p.name} aria-pressed={l.pattern===p.name} onClick={()=>edit({pattern:p.name,w:p.w,h:p.h})}><Product name={p.name}/>{p.name}</button>)}</div>{pair('w','h')}<small>Ukuran satu sisi termasuk kampuh. Satu set perlu dua sisi.</small></div>
 <div className="block">{pair('e','g')}<label className="toggle"><RotateCw size={17}/>Izinkan rotasi 90°<input type="checkbox" checked={l.rotate} onChange={e=>edit({rotate:e.target.checked})}/></label></div>
 {m&&!m.sets&&<p role="status">{m.count?'Set belum lengkap':'Pola tidak muat'}. Coba pola lain atau pilah residu.</p>}
 <div className="actions"><button className="outline" disabled={!dirty||!ok} onClick={save}>{dirty?<Save size={18}/>:<Check size={18}/>}{dirty?'Simpan':'Tersimpan'}</button><button className="primary" disabled={!ok} onClick={review}><ScanLine size={18}/>{m?.sets?'Cek mutu':'Pilah residu'}</button></div>
 </section></div></>
}
