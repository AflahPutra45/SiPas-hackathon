import {useState,useRef,useEffect} from 'react'
import {Camera,Download,Upload,Scissors,Undo2,Check,Move,Plus,Trash2} from 'lucide-react'
import {measure,rect,type Pt,type Plan,bounds} from './geometry'
import {Product,Field,Select} from './Studio'
import {analyze,printMarker} from './camera'

const types=['Tote bag','Pouch','Sarung bantal']
const dims=[[32,38],[20,14],[40,40]]
const base:Plan={p:rect(0,0,108,70),holes:[],w:32,h:38,seam:1,rotate:true,name:types[0]}
const asText=(q:Pt[])=>q.map(p=>p.join(',')).join(' ')
export function Measure({data,save,add,select,lotId,busy}:any){
 const [plan,P]=useState(base),[method,mode]=useState('Manual'),[photo,img]=useState(''),[cal,C]=useState<ReturnType<typeof analyze>>(),[msg,M]=useState(''),[live,run]=useState(false),[verified,V]=useState(false),[tool,T]=useState('Geser'),[region,R]=useState(0)
 const video=useRef<HTMLVideoElement>(null),stream=useRef<MediaStream|null>(null),moving=useRef(-1),generation=useRef(0)
 const lot=data.lots.find((l:any)=>l.id===lotId)
 const pending=data.lots.filter((l:any)=>!['USED','ARCHIVED'].includes(l.status))
 const camera=method==='Kamera'
 function stop(){generation.current++;stream.current?.getTracks().forEach(t=>t.stop());stream.current=null;run(false)}
 useEffect(()=>{const hide=()=>{if(document.hidden)stop()};document.addEventListener('visibilitychange',hide);return()=>{stop();document.removeEventListener('visibilitychange',hide)}},[])
 async function start(){
 stop();img('');C(undefined);V(false);M('Menunggu izin kamera…')
 const seq=generation.current
 try{
 const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1600}},audio:false})
 if(seq!==generation.current){s.getTracks().forEach(t=>t.stop());return}
 stream.current=s;video.current!.srcObject=s;await video.current!.play();run(true);M('')
 }catch{stop();M('Kamera tidak tersedia atau izin ditolak. Unggah foto atau gunakan Manual.')}
 }
 function capture(el:HTMLVideoElement|HTMLImageElement){
 const w=el instanceof HTMLVideoElement?el.videoWidth:el.naturalWidth,h=el instanceof HTMLVideoElement?el.videoHeight:el.naturalHeight
 const canvas=document.createElement('canvas'),scale=Math.min(1,1600/Math.max(w,h))
 canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale)
 const ctx=canvas.getContext('2d')!
 try{
 ctx.drawImage(el,0,0,canvas.width,canvas.height);C(undefined);img(canvas.toDataURL('image/jpeg'));V(false)
 const result=analyze(ctx.getImageData(0,0,canvas.width,canvas.height),data.marker)
 C(result);P({...plan,p:result.p,holes:[]});R(0);M('')
 }catch(e){M((e as Error).message)}finally{stop()}
 }
 const ready=!camera||!!cal
 let out,warning=''
 try{if(ready)out=measure(plan)}catch(e){warning=(e as Error).message}
 const box=bounds(plan.p),sx=camera&&cal?cal.width:box.w,sy=camera&&cal?cal.height:box.h
 const back=camera&&cal?cal.back:([x,y]:Pt):Pt=>[x-box.x,y-box.y]
 const groups=[plan.p,...plan.holes]
 const update=(x:Partial<Plan>)=>{P({...plan,...x});if(camera)V(false)}
 function point(e:React.PointerEvent<SVGSVGElement>){
 const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(e.currentTarget.getScreenCTM()!.inverse())
 const pixel:Pt=[Math.min(sx,Math.max(0,pt.x)),Math.min(sy,Math.max(0,pt.y))]
 return camera&&cal?cal.map(pixel):[pixel[0]+box.x,pixel[1]+box.y] as Pt
 }
 function change(q:Pt[]){if(region===0)update({p:q});else update({holes:plan.holes.map((h,i)=>i===region-1?q:h)})}
 function edit(e:React.PointerEvent<SVGSVGElement>){
 const target=e.target as SVGElement,idx=Number(target.dataset.i??-1),q=[...groups[region]]
 if(tool==='Hapus'&&idx>=0&&q.length>3){q.splice(idx,1);change(q)}
 if(tool==='Geser'&&idx>=0){moving.current=idx;e.currentTarget.setPointerCapture(e.pointerId)}
 if(tool==='Tambah'&&q.length<60){
 const [x,y]=point(e)
 const d=q.map(([a,b],i)=>{const [c,d]=q[(i+1)%q.length];return Math.hypot(a-x,b-y)+Math.hypot(c-x,d-y)-Math.hypot(c-a,d-b)})
 q.splice(d.indexOf(Math.min(...d))+1,0,[x,y]);change(q)
 }
 }
 const scale=Math.max(sx,sy)/110
 const fit=out&&(!camera||verified)?out.fit:'PERLU REVIEW'
 return <>
 <div className="title"><div><h1>Ukur kain</h1><p>Periksa batas kain, tandai cacat, lalu coba satu set pola.</p></div><button className="primary" onClick={add}><Plus size={18}/>Lot baru</button></div>
 <div className="studio"><div className="left">
 <section className="board"><div className="tools"><h2><Scissors size={19}/>Meja ukur</h2><div className="switch">{['Manual','Kamera'].map(m=><button key={m} aria-pressed={method===m} onClick={()=>{if(m===method)return;stop();mode(m);C(undefined);img('');P(base);M('');R(0);V(false)}}>{m}</button>)}</div></div>
 {camera&&<div className="cameraBar">
 <div className="inline">{live?<><button className="primary" onClick={()=>capture(video.current!)}>Bekukan</button><button onClick={stop}>Hentikan</button></>:<><button className="primary" onClick={start}><Camera size={17}/>Mulai kamera</button><label className="file"><Upload size={16}/>Foto<input type="file" accept="image/jpeg,image/webp,image/png" onChange={e=>{const f=e.target.files?.[0];if(!f)return;C(undefined);img('');const el=new Image();el.onload=()=>{capture(el);URL.revokeObjectURL(el.src)};el.onerror=()=>M('Foto tidak terbaca');el.src=URL.createObjectURL(f);e.target.value=''}}/></label></>}<button onClick={()=>printMarker(data.marker)}><Download size={16}/>QR {data.marker} mm</button></div>
 <p>Cetak QR pada skala 100%. Ukur sisi hitamnya. Letakkan di samping kain pada alas polos yang kontras. Foto tegak lurus dari atas.</p><small>Video dan foto pengukuran tetap di perangkat. Hanya koordinat yang disimpan.</small>
 </div>}
 <div className="workspace">
 <video hidden={!live} muted playsInline ref={video}/>{live&&<div className="guide">Kain rata dan QR utuh di dalam bingkai</div>}
 {!live&&camera&&!cal&&(photo?<img src={photo} alt="Bingkai belum terkalibrasi"/>:<p>Belum dikalibrasi. Gunakan kamera atau foto kain dengan QR REKAIN-01.</p>)}
 {ready&&<svg className="worksvg" viewBox={[-6*scale,-6*scale,sx+12*scale,sy+12*scale].join(' ')} onPointerDown={edit} onPointerMove={e=>{if(moving.current>=0){const q=[...groups[region]];q[moving.current]=point(e);change(q)}}} onPointerUp={()=>moving.current=-1} onPointerCancel={()=>moving.current=-1}>
 <defs><pattern id="threads" width={scale*.45} height={scale*.45} patternUnits="userSpaceOnUse"><path d={`M0 0H${scale}M0 0V${scale}`} stroke="#e6f0e7" strokeWidth={scale*.09} opacity=".38"/></pattern></defs>
 {camera&&<image href={photo} width={sx} height={sy}/>}
 {groups.map((q,i)=><polygon key={i} points={asText(q.map(back))} fill={i?'#cb4d28':'#225446'} fillOpacity={camera?.44:1} stroke={i?'#a1310a':'#17382d'} strokeWidth={scale*.24}/>)}
 <polygon points={asText(plan.p.map(back))} fill="url(#threads)"/>
 {out?.pieces.map((q,i)=>{const v=q.map(back),r=bounds(v);return <g key={i}><polygon points={asText(v)} fill="#eff7d9" fillOpacity=".17" stroke="#fff8db" strokeWidth={scale*.27} strokeDasharray={scale*.8+' '+scale*.45}/><text x={r.x+r.w/2} y={r.y+r.h/2} fill="white" stroke="#123e33" strokeWidth={scale*.35} paintOrder="stroke" fontSize={scale*2.9} textAnchor="middle" dominantBaseline="central">{i+1}</text></g>})}
 {groups[region].map((p,i)=>{const [x,y]=back(p);return <circle key={i} cx={x} cy={y} r={scale*1.05} fill="#ff893d" stroke="white" strokeWidth={scale*.25} data-i={i}/>})}
 </svg>}
 </div>
 {msg&&<p role="alert" className="pad">{msg}</p>}
 {ready&&<div className="editor"><div className="inline">{[Move,Plus,Trash2].map((Icon,i)=>{const t=['Geser','Tambah','Hapus'][i];return <button key={t} aria-pressed={tool===t} onClick={()=>T(t)}><Icon size={16}/>{t}</button>})}<button disabled={region===0} onClick={()=>{update({holes:plan.holes.filter((_,i)=>i!==region-1)});R(0)}}>Buang cacat</button></div>
 <div className="inline">{groups.map((_,i)=><button key={i} aria-pressed={i===region} onClick={()=>R(i)}>{i?'Cacat '+i:'Batas kain'}</button>)}<button disabled={groups.length>12} onClick={()=>{const d=Math.min(box.w,box.h)*.12;update({holes:[...plan.holes,rect(box.x+box.w*.4,box.y+box.h*.4,d,d)]});R(groups.length);T('Geser')}}>+ Area cacat</button></div>
 <small>{tool==='Geser'?'Seret titik jingga untuk mengoreksi batas.':tool==='Tambah'?'Ketuk dekat sisi untuk menyisipkan titik.':'Ketuk titik yang akan dihapus. Sisakan tiga titik.'}</small>
 <details><summary>Koordinat titik (cm)</summary><div className="pair">{groups[region].flatMap((p,i)=>p.map((v,j)=><label key={i+'-'+j}>{i+1} · {j?'Y':'X'}<input type="number" step=".1" value={+v.toFixed(2)} onChange={e=>{const q=groups[region].map(a=>[...a] as Pt);q[i][j]=Number(e.target.value);change(q)}}/></label>))}</div></details></div>}
 </section>
 {out&&<section className="result">{[['Bidang (cm)',out.box.w.toFixed(1)+' × '+out.box.h.toFixed(1)],['Luas (cm²)',Math.round(out.gross)],['Bersih (cm²)',Math.round(out.net)]].map(([k,v])=><div key={k}><div><span>{k}</span><strong>{v}</strong></div></div>)}</section>}
 </div>
 <section className="settings">
 <Select label="Lot material" value={lot?lot.code+' · '+lot.material:'Simulasi tanpa lot'} options={['Simulasi tanpa lot',...pending.map((l:any)=>l.code+' · '+l.material)]} onChange={s=>{select(pending.find((l:any)=>s.startsWith(l.code+' ·'))?.id||'');P(base);R(0);C(undefined);img('');stop();V(false)}}/>
 {!camera?<div className="pair">{['Lebar','Tinggi'].map((k,i)=><Field key={k} label={k} unit="cm" min={1} value={i?box.h:box.w} onChange={v=>{if(!Number.isFinite(v)||v<1||v>10000)return;R(0);update({p:rect(0,0,i?box.w:v,i?v:box.h),holes:[]})}}/>)}</div>:<b>{cal?'QR REKAIN-01 terkalibrasi':'Menunggu kalibrasi'}</b>}
 <div className="block"><b>Pola produk · v1.0</b><div className="choices">{types.map((t,i)=><button key={t} aria-pressed={t===plan.name} onClick={()=>update({name:t,w:dims[i][0],h:dims[i][1]})}><Product name={t}/>{t}</button>)}</div>
 <div className="pair">{(['w','h'] as const).map((k,i)=><Field key={k} label={i?'Tinggi jadi':'Lebar jadi'} unit="cm" value={plan[k]} onChange={v=>update({[k]:v})}/>)}</div>
 <Field label="Kampuh per sisi" unit="cm" value={plan.seam} onChange={v=>update({seam:v})}/>
 <small>Dua sisi badan{plan.name==='Tote bag'?' dan dua tali 4 × 48 cm':''}. Kampuh ditambahkan pada semua sisi.</small>
 <label className="toggle">Rotasi 90° sesuai serat<input type="checkbox" checked={plan.rotate} onChange={e=>update({rotate:e.target.checked})}/></label></div>
 {camera&&cal&&<label className="confirm"><input type="checkbox" checked={verified} onChange={e=>V(e.target.checked)}/>Kontur, cacat dan skala telah diperiksa.</label>}
 <div className="verdict" aria-live="polite"><b>{fit}</b><p>{warning||(!out?'Lengkapi pengukuran terlebih dahulu.':fit==='PERLU REVIEW'?'Konfirmasi hasil koreksi sebelum pemeriksaan pola.':out.pieces.length+' dari '+out.total+' komponen ditempatkan. '+(fit==='MUAT'?'Menunggu pemeriksaan penjahit.':'Belum ditemukan susunan lengkap pada grid uji.'))}</p></div>
 <button className="primary" disabled={busy||!out} onClick={()=>lot?save({action:'measure',lot:lot.id,plan:{...plan,method:camera?'CAMERA_ASSISTED':'MANUAL_INPUT',verified:!camera||verified,marker:cal?.marker}}):add()}><Check size={18}/>{lot?'Simpan sesi':'Daftarkan lot'}</button>
 </section></div></>
}
