import {createRoot} from 'react-dom/client'
import {useState,useEffect,useRef,type ReactNode} from 'react'
import {get,set} from 'idb-keyval'
import {Scissors,Boxes,Store,ClipboardList,ChartPie,RotateCcw,Plus,X,Menu,ChevronDown} from 'lucide-react'
import '@fontsource-variable/dm-sans/index.css'
import './style.css'
import {Studio,Product,Field,Select} from './Studio'
import {date,example,blank,cost,validate,type Data,type Lot} from './data'
import {balance,available,stages,match,transition,type Order} from './core'

const money=(v:number)=>'Rp'+Math.round(v).toLocaleString('id-ID')
const pages=['Studio pola','Inventaris','Katalog B2B','Pesanan','Dampak']
const icons=[Scissors,Boxes,Store,ClipboardList,ChartPie]
const status=['Siap diukur','Siap dijahit','Pilah residu','Selesai']
const categories=['Bahan','Jasa jahit','Aksesori','Kemasan','Transportasi','Lainnya']
const key='rekain-demo-v1'
function Dialog({title,close,children}:{title:string,close:()=>void,children:ReactNode}){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{ref.current?.showModal()},[])
 return <dialog ref={ref} aria-labelledby="dialogtitle" onCancel={close}><div className="tools"><h2 id="dialogtitle">{title}</h2><button onClick={close} aria-label="Tutup"><X/></button></div>{children}</dialog>
}
function App({initial}:{initial:Data}){
 const [data,update]=useState(initial),[page,tab]=useState(0),[menu,toggle]=useState(false)
 const [lot,L]=useState(initial.lots.find(x=>!x.stage)??initial.lots[0])
 const [draft,D]=useState(lot),[order,O]=useState<Order>(initial.orders[0])
 const [modal,M]=useState(''),[error,E]=useState(''),[notice,N]=useState(''),[busy,B]=useState(false)
 const [filter,F]=useState(''),[query,Q]=useState('')
 const {lots,orders}=data
 const current=lots.find(x=>x.id===lot.id)
 const dirty=JSON.stringify(current)!==JSON.stringify(lot)
 const stock=(l:Lot)=>available(l.passed,l.id,orders)
 const stocked=lots.filter(l=>l.stage===3&&l.passed)
 const buyer=modal==='Ajukan permintaan'
 function show(s=''){E('');M(s)}
 function go(n:number){tab(n);toggle(false);show();window.scrollTo(0,0)}
 async function persist(next:Data,success:()=>void){
  B(true)
  try{await set(key,next);update(next);success();N('Perubahan tersimpan di browser ini.')}
  catch{E('Penyimpanan gagal. Periksa ruang browser lalu coba lagi.')}
  finally{B(false)}
 }
 useEffect(()=>{if(notice){const t=setTimeout(()=>N(''),2800);return()=>clearTimeout(t)}},[notice])
 function change(l:Lot,after:()=>void){
  validate(l)
  const next=lots.some(x=>x.id===l.id)?lots.map(x=>x.id===l.id?l:x):[l,...lots]
  persist({...data,lots:next},()=>{L(l);after()})
 }
 function openLot(l:Lot){
  if(l.stage===0){if(!dirty||confirm('Ganti kain dan abaikan perubahan yang belum disimpan?')){L(l);go(0)}}
  else {D(l.stage===2?{...l,route:'Patchwork'}:l);show(['','Hasil produksi','Pemilahan residu','Detail lot'][l.stage])}
 }
 function create(){D(blank('RK-'+String(lots.length+1).padStart(3,'0')));show('Tambah kain')}
 function field(k:'weight'|'W'|'H'|'main'|'patch'|'final'|'made'|'passed'|'markup',label:string,unit:string,min=0){
  return <Field label={label} unit={unit} min={min} value={draft[k]} onChange={n=>D({...draft,[k]:n})}/>
 }
 function input(label:string,value:string,edit:(s:string)=>void,type='text',min?:string){
  return <label>{label}<input type={type} value={value} min={min} required pattern={type==='text'?'.*\\S.*':undefined} maxLength={100} onChange={e=>edit(e.target.value)}/></label>
 }
 function submit(label:string){return <button disabled={busy} className="primary">{busy?'Menyimpan…':label}</button>}
 function commitOrder(o:Order){
  persist({...data,orders:orders.some(x=>x.id===o.id)?orders.map(x=>x.id===o.id?o:x):[o,...orders]},()=>go(3))
 }
 function finish(){
  if(modal==='Atur ulang demo'){const next=example();persist(next,()=>{L(next.lots[0]);Q('');F('');go(0)});return}
  if(modal==='Tambah kain'){
   if(lots.some(l=>l.id.toLowerCase()===draft.id.trim().toLowerCase()))throw Error('Kode lot sudah digunakan.')
   change({...draft,id:draft.id.trim()},()=>go(0));return
  }
  if(modal==='Cek mutu'){
   change({...draft,stage:draft.reason?2:1,reviewed:date()},()=>go(1));return
  }
  if(modal==='Pilah residu'){
   change({...draft,stage:2,reason:'Pola tidak membentuk satu set'},()=>go(1));return
  }
  if(modal==='Pemilahan residu'||modal==='Hasil produksi'){
   if(draft.main+draft.patch+draft.final!==draft.weight)throw Error('Selisih berat harus nol sebelum lot ditutup.')
   if(draft.made!==draft.passed)throw Error('Selesaikan unit yang ditahan atau simpan progres dahulu.')
   change({...draft,stage:3},()=>go(1));return
  }
  if(buyer){if(!order.company.trim()||!order.contact.trim())throw Error('Lengkapi data pembeli.');commitOrder({...order,offer:Math.min(order.qty,stock(draft))});return}
  commitOrder({...transition(order,order.stage+1,stock(draft)),...(order.stage===3?{shippedAt:date()}:{})})
 }
 const active=lots.find(l=>l.stage===0)
 const finalLots=lots.filter(l=>l.stage===3)
 const totals=lots.reduce((t,l)=>({w:t.w+l.weight,m:t.m+l.main,p:t.p+l.patch,f:t.f+l.final}),{w:0,m:0,p:0,f:0})
 const bal=balance(totals.w,totals.m,totals.p,totals.f)
 const shown=lots.filter(l=>(!filter||status[l.stage]===filter)&&[l.id,l.type,l.supplier].join(' ').toLowerCase().includes(query.toLowerCase()))
 const line=(a:string,b:ReactNode)=><div className="line" key={a}><span>{a}</span><b>{b}</b></div>
 const details=<>{line('Lot asal',draft.id)}{line('Kain',draft.type)}{line('Produk',draft.pattern+' · '+draft.route)}{line('Unit lulus',draft.passed)}{line('Berat produk',draft.main+draft.patch+' g')}{line('Residu akhir',draft.final+' g')}{line('Pemeriksa',draft.reviewer)}{draft.reason&&line('Alasan pemilahan',draft.reason)}{cost(draft)&&line('HPP per unit',money(cost(draft)!.hpp))}{draft.photo&&<img alt="Kain saat diterima" src={draft.photo}/>}</>
 return <>
 <header><div className="wrap bar"><button className="brand" onClick={()=>go(0)}>REKAIN<span>LAB</span></button>
 <nav className={menu?'open':''}>{pages.map((x,i)=>{const Icon=icons[i];return <button key={x} aria-current={page===i?'page':undefined} onClick={()=>go(i)}><Icon size={18}/>{x}</button>})}</nav>
 <button className="demo" onClick={()=>show('Atur ulang demo')}><RotateCcw size={16}/>Data demo</button>
 <button className="mobile" aria-label="Menu" aria-expanded={menu} onClick={()=>toggle(!menu)}><Menu/></button></div></header>
 <main className="wrap" inert={!!modal}>
 {page===0&&(lot.stage===0?<Studio lot={lot} set={L} dirty={dirty} choose={()=>show('Pilih kain')} save={()=>change(lot,()=>{})} review={()=>{D(lot);show(match(lot).sets?'Cek mutu':'Pilah residu')}}/>:<div className="empty"><h1>Studio pola</h1><p>Pilih kain yang belum diproses.</p><button className="primary" onClick={()=>active?openLot(active):create()}>{active?'Buka '+active.id:'Tambah kain'}</button></div>)}
 {page>0&&<div className="title"><div><h1>{pages[page]}</h1><p>{['','Pantau kain sejak diterima hingga selesai dijahit.','Pilih produk untuk pengadaan perusahaan. Harga per unit.','Tinjau permintaan, sepakati jumlah, dan catat pengiriman.','Pemanfaatan kain berdasarkan berat produk yang lolos pemeriksaan.'][page]}</p></div>{page===1&&<button className="primary" onClick={create}><Plus/>Tambah kain</button>}</div>}
 {page===1&&<section className="sheet"><div className="pair"><label>Cari kain<input type="search" placeholder="Kode, bahan, atau pemasok" value={query} onChange={e=>Q(e.target.value)}/></label><Select label="Status" options={['Semua status',...status]} value={filter||'Semua status'} onChange={s=>F(s=== 'Semua status'?'':s)}/></div>
 {shown.map(l=><button className="row" key={l.id} onClick={()=>openLot(l)}><span><b>{l.id} · {l.type}</b><small>{l.supplier} · {l.created}</small></span><span>{l.W} × {l.H} mm<small>{l.weight} g</small></span><span>{status[l.stage]}</span><ChevronDown/></button>)}
 {!shown.length&&<p>Tidak ada kain yang sesuai. Ubah pencarian atau status.</p>}</section>}
 {page===2&&<div className="catalog">{stocked.map(l=><section className="item" key={l.id}><div className={'sample '+(l.route==='Patchwork'?'patch':'')}><Product name={l.pattern} size={112}/></div><div><h2>{l.pattern} {l.type}</h2><p>{l.id} · {l.route} · {stock(l)} tersedia</p><b>{money(cost(l)!.price)}</b><button className="primary" disabled={!stock(l)} onClick={()=>{D(l);O({id:'PO-'+String(orders.length+1).padStart(3,'0'),sku:l.id,company:'',contact:'',due:'',qty:1,price:cost(l)!.price,stage:0,offer:1,ref:''});show('Ajukan permintaan')}}>{stock(l)?'Ajukan permintaan':'Stok habis'}</button></div></section>)}</div>}
 {page===3&&<section className="sheet">{orders.map(o=><button className="row" key={o.id} onClick={()=>{O(o);D(lots.find(l=>l.id===o.sku)!);show('Pesanan '+o.id)}}><span><b>{o.company}</b><small>{o.id} · {o.sku}</small></span><span>{o.stage?o.offer:o.qty} unit<small>Dibutuhkan {o.due}</small></span><span>{stages[o.stage]}</span><ChevronDown/></button>)}</section>}
 {page===4&&<div className="impact"><section className="sheet"><h2>Kain termanfaatkan</h2><h1>{bal.rate.toLocaleString('id-ID',{maximumFractionDigits:1})}%</h1><progress max="100" value={bal.rate}/>{line('Kain masuk',totals.w+' g')}{line('Produk utama',totals.m+' g')}{line('Patchwork',totals.p+' g')}{line('Masih diproses',bal.active+' g')}{line('Residu akhir',totals.f+' g')}<p>Berat produk tidak termasuk aksesori. Bahan aktif masih masuk perhitungan berat awal.</p></section><section className="sheet"><h2>Lot selesai</h2>{finalLots.map(l=><button key={l.id} className="row" onClick={()=>openLot(l)}><span>{l.id} · {l.type}</span><b>{l.main+l.patch} / {l.weight} g</b><ChevronDown/></button>)}</section></div>}
 {!modal&&error&&<p role="alert">{error}</p>}
 </main>
 {notice&&<div role="status" className="toast">{notice}</div>}
 {modal&&<Dialog key={modal} title={modal} close={()=>show()}><form onSubmit={e=>{e.preventDefault();try{finish()}catch(err){E((err as Error).message)}}}>
 {modal==='Atur ulang demo'&&<><p>Data simulasi disimpan hanya di browser ini. Mengatur ulang akan menghapus perubahan lokal dan memulihkan contoh awal.</p>{submit('Hapus perubahan dan pulihkan contoh')}</>}
 {modal==='Pilih kain'&&<>{lots.filter(l=>!l.stage).map(l=><button type="button" key={l.id} className="row" onClick={()=>openLot(l)}>{l.id} · {l.type}<span>{l.W} × {l.H} mm</span></button>)}<button className="primary" type="button" onClick={create}><Plus/>Tambah kain</button></>}
 {modal==='Tambah kain'&&<>
 {input('Kode lot',draft.id,id=>D({...draft,id}))}{input('Pemasok contoh',draft.supplier,supplier=>D({...draft,supplier}))}
 <div className="pair"><Select label="Jenis kain" value={draft.type} options={['Kanvas','Denim','Katun','Blacu','Linen']} onChange={type=>D({...draft,type})}/>{field('weight','Berat','g',1)}</div>
 <div className="pair">{field('W','Lebar layak','mm',1)}{field('H','Tinggi layak','mm',1)}</div>
 {input('Tanggal penerimaan',draft.created,created=>D({...draft,created}),'date')}
 <label>Foto kain opsional, maksimal 2 MB<input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>{const f=e.target.files?.[0];if(!f){D({...draft,photo:''});return}if(f.size>2000000||!['image/png','image/jpeg','image/webp'].includes(f.type)){e.target.value='';E('Pilih PNG, JPEG atau WebP hingga 2 MB.');return}const reader=new FileReader();reader.onload=()=>{D(d=>({...d,photo:String(reader.result)}));E('')};reader.readAsDataURL(f)}}/></label>{draft.photo&&<img src={draft.photo} alt="Foto kain"/>}{submit('Simpan dan buka studio')}</>}
 {modal==='Cek mutu'&&<>{line(draft.id,draft.pattern+' · '+match(draft).sets+' set')}{draft.photo&&<img alt="Bahan" src={draft.photo}/>}<p>Periksa noda, arah serat, kampuh, dan kesiapan mitra jahit.</p>{input('Nama pemeriksa',draft.reviewer,reviewer=>D({...draft,reviewer}))}
 <Select label="Keputusan" options={['Lolos dan disetujui mitra','Tolak dan pilah ulang']} value={draft.reason?'Tolak dan pilah ulang':'Lolos dan disetujui mitra'} onChange={v=>D({...draft,reason:v.startsWith('Tolak')?' ':''})}/>
 {!!draft.reason&&input('Alasan penolakan',draft.reason.trimStart(),reason=>D({...draft,reason:reason||' '}))}{submit(draft.reason?'Catat penolakan':'Setujui untuk dijahit')}</>}
 {modal==='Pilah residu'&&<><p>Pola ini belum menghasilkan satu set. Masukkan {draft.id} ke antrean pemilahan atau tutup untuk mencoba pola lain.</p>{submit('Masukkan ke pemilahan')}</>}
 {['Hasil produksi','Pemilahan residu'].includes(modal)&&<>
 {line(draft.id,draft.weight+' g')}{draft.reason&&<p>{draft.reason}</p>}
 {draft.stage===2&&<Select label="Produk patchwork" options={['Tote bag','Pouch','Sarung bantal']} value={draft.pattern} onChange={pattern=>D({...draft,pattern})}/>}
 {input('Pemeriksa akhir',draft.reviewer,reviewer=>D({...draft,reviewer}))}
 <div className="pair">{field('made','Unit dibuat','unit')}{field('passed','Lulus mutu','unit')}</div>
 <small>{draft.stage===1?'Kapasitas '+match(draft).sets+' set. ':''}Ditahan {draft.made-draft.passed} unit.</small>
 <div className="pair">{draft.stage===1?field('main','Kain produk lulus','g'):field('patch','Patchwork lulus','g')}{field('final','Residu akhir','g')}</div>
 <small>Sisa aktif {draft.weight-draft.main-draft.patch-draft.final} g. Isi nol unit jika seluruh kain menjadi residu.</small>
 <b>Biaya satu batch (Rp)</b><div className="pair">{categories.map((label,i)=><Field key={label} label={label} value={draft.costs[i]} onChange={v=>D({...draft,costs:draft.costs.map((c,j)=>j===i?v:c)})}/>)}</div>
 {field('markup','Markup','%')}{cost(draft)&&<>{line('HPP per unit',money(cost(draft)!.hpp))}{line('Harga per unit',money(cost(draft)!.price))}{line('Margin',cost(draft)!.margin.toFixed(2)+'%')}</>}
 <label className="confirm"><input type="checkbox" required/>Semua biaya sudah diperiksa, termasuk nilai nol.</label>
 <button type="button" className="outline" onClick={e=>{if(!e.currentTarget.form?.reportValidity())return;try{balance(draft.weight,draft.main,draft.patch,draft.final);if(draft.passed>draft.made)throw Error('Jumlah lulus melebihi produksi.');change(draft,()=>go(1))}catch(err){E((err as Error).message)}}}>Simpan progres</button>{submit('Tutup lot dan perbarui stok')}</>}
 {modal==='Detail lot'&&details}
 {buyer&&<><p>{draft.pattern} · {stock(draft)} tersedia. Gunakan data fiktif. Permintaan ini hanya tercatat di browser ini.</p>{input('Perusahaan',order.company,company=>O({...order,company}))}{input('Email contoh',order.contact,contact=>O({...order,contact}),'email')}<Field label="Jumlah diminta" min={1} value={order.qty} onChange={qty=>O({...order,qty})}/>{input('Tanggal kebutuhan',order.due,due=>O({...order,due}),'date',date())}{submit('Catat permintaan')}</>}
 {modal.startsWith('Pesanan ')&&<>
 {line(order.company,stages[order.stage])}{line(draft.pattern+' · '+draft.id,order.qty+' diminta')}{line('Tanggal kebutuhan',order.due)}{line('Stok tersedia',stock(draft))}
 {order.stage===0?<Field label="Jumlah yang ditawarkan" min={1} value={order.offer} onChange={offer=>O({...order,offer})}/>:line('Jumlah ditawarkan',order.offer)}
 {line('Nilai penawaran',money(order.offer*order.price))}
 {order.stage===1&&<label className="confirm"><input required type="checkbox"/>Pembeli menyetujui jumlah, harga dan jadwal.</label>}
 {order.stage===3&&input('Referensi pengiriman',order.ref,ref=>O({...order,ref}))}
 {order.stage===4&&<>{line('Referensi',order.ref)}{details}</>}
 {order.stage<4&&<>{submit(['Buat penawaran','Konfirmasi dan cadangkan','Tandai dikemas','Catat pengiriman'][order.stage])}<button type="button" onClick={()=>{if(confirm('Batalkan pesanan ini?'))commitOrder(transition(order,5,0))}}>Batalkan pesanan</button></>}</>}
 {error&&<p role="alert">{error}</p>}
 </form></Dialog>}
 </>
}
const root=createRoot(document.getElementById('root')!)
get<Data>(key).then(data=>root.render(<App initial={data??example()}/>)).catch(()=>root.render(<p role="alert">Aktifkan penyimpanan browser, lalu muat ulang halaman.</p>))
