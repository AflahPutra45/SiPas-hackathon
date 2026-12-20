import {useState,useEffect,useRef,type FormEvent} from 'react'
import {createRoot} from 'react-dom/client'
import {Scissors,Layers,Store,ClipboardList,Settings2,Menu,X,Plus,RefreshCw,Boxes} from 'lucide-react'
import {Measure} from './Measure'
import {Product,Select} from './Studio'
import {bounds} from './geometry'
import '@fontsource-variable/dm-sans/index.css'
import './style.css'
import './v2.css'
const market=location.pathname==='/market',shop=new URLSearchParams(location.search).get('shop')
const query='?'+(market?'public=1&':'')+(shop?'shop='+encodeURIComponent(shop):'')
const rupiah=(n:number)=>'Rp'+n.toLocaleString('id-ID')
const fmt=(s:string)=>new Date(s).toLocaleString('id-ID')
const names:Record<string,string>={PENDING_CONFIRMATION:'Menunggu konfirmasi',CONFIRMED:'Dikonfirmasi',AWAITING_PAYMENT:'Menunggu pembayaran',PAYMENT_VERIFIED:'Pembayaran diverifikasi',PROCESSING:'Diproses',READY_FOR_DELIVERY:'Siap diserahkan',COMPLETED:'Selesai',CANCELLED:'Dibatalkan',REJECTED:'Ditolak',AVAILABLE:'Tersedia',REVIEW_REQUIRED:'Menunggu pemeriksaan',APPROVED:'Disetujui',USED:'Dipakai',ARCHIVED:'Diarsipkan',PUBLISHED:'Terbit',SOLD_OUT:'Habis',PROTOTYPE_NOT_FOR_SALE:'Prototipe',DRAFT:'Draf'}
const actions=['Konfirmasi stok','Catat instruksi pembayaran','Verifikasi pembayaran manual','Mulai proses','Siap untuk diserahkan','Tandai selesai']
const steps=Object.keys(names).slice(0,7)
const path='/api/state'+query
async function request(body?:any,url=path){
 const res=await fetch(url,body?{method:'POST',headers:{'x-rekain':'1'},body:body instanceof Blob?body:JSON.stringify(body)}:{})
 const value=await res.json()
 if(!res.ok)throw Error(value.error||'Gagal menyimpan.')
 return value
}
function Modal({close,title,children}:any){
 const ref=useRef<HTMLDialogElement>(null)
 useEffect(()=>{ref.current?.showModal()},[])
 return <dialog ref={ref} onCancel={close} aria-label={title}><div className="tools"><h2>{title}</h2><button type="button" aria-label="Tutup" onClick={close}><X/></button></div>{children}</dialog>
}
function field(label:string,name:string,type='text',value:any='',min=1,required=true,max?:number){
 return <label>{label}<input name={name} type={type} min={min} max={max} required={required} maxLength={150} defaultValue={value}/></label>
}
const line=(label:string,v:any)=><div className="line"><span>{label}</span><b>{v}</b></div>
function sample(i:any){
 return i.photo?<img className="picture" src={'/api/photo'+query+'&key='+i.photo} alt={i.name}/>:<div className={'sample '+(i.category==='Pouch'?'patch':'')}><Product name={i.category} size={110}/><small>Ilustrasi demo</small></div>
}
function App({initial}:any){
 const [d,set]=useState(initial),[tab,T]=useState(0),[menu,U]=useState(false),[modal,M]=useState(''),[item,I]=useState<any>({}),[error,E]=useState(''),[busy,B]=useState(false),[lot,L]=useState(''),[search,S]=useState(''),[cat,C]=useState('Semua kategori'),[only,F]=useState(false),[method,H]=useState('Ambil sendiri'),[cart,A]=useState<any>({}),[invite,J]=useState(''),[notice,N]=useState('')
 const admin=d.role==='admin',review=d.role==='reviewer'||admin
 const tabs=market?['Katalog','Pesanan saya']:['Measure','Lot kain',...(admin?['Produk','Pesanan','Pengaturan']:[])]
 const icons=market?[Store,ClipboardList]:[Scissors,Layers,Boxes,ClipboardList,Settings2]
 const page=tabs[tab],lots=d.lots||[],items=d.items,orders=d.orders
 const url=location.origin+'/market?shop='+d.space
 function change(t:number){T(t);U(false);S('');C('Semua kategori');F(false);E('');M('');window.scrollTo(0,0)}
 function open(s:string,v:any={}){I(v);M(s);E('');H('Ambil sendiri')}
 async function save(a?:any){
 B(true);E('')
 try{
 const data=await request(a?{...a,version:d.version}:undefined)
 if(a?.action==='invite'){J(location.origin+'/measure#join='+data.id);return}
 set(data);M('')
 if(a?.action==='lot'){L(data.lots[0].id);change(0)}
 if(a?.action==='measure'||a?.action==='review'||a?.action==='batch'){change(1)}
 if(a?.action==='order'){change(1);open('Ringkasan pesanan',data.orders[0])}
 N(a?'Data tersimpan.':'Data diperbarui.');setTimeout(()=>N(''),2000)
 }catch(e){E((e as Error).message)}finally{B(false)}
 }
 async function submit(e:FormEvent<HTMLFormElement>){
 e.preventDefault()
 const form=e.currentTarget,values:any=Object.fromEntries(new FormData(form))
 form.querySelectorAll<HTMLInputElement>('input[type=number]').forEach(el=>values[el.name]=el.valueAsNumber)
 const action=(e.nativeEvent as SubmitEvent).submitter?.getAttribute('value')
 if(modal==='Detail produk'){A({...values,method,sku:item.sku,price:item.price});M('Tinjau pesanan');return}
 if(modal==='Tinjau pesanan'){save({...cart,action:'order'});return}
 if(modal==='Listing produk'){
 B(true)
 try{
 let photo=item.photo
 if(values.photo.size){
 if(values.photo.size>2000000)throw Error('Ukuran foto maksimal 2 MB.')
 photo=(await request(values.photo,'/api/photo')).key
 }
 await save({...values,quality:!!values.quality,photo,action:'listing',original:item.sku})
 }catch(err){E((err as Error).message)}finally{B(false)}
 return
 }
 if(modal==='Sesi pengukuran'){save({action:'review',lot:item.lot,session:item.id,yes:action==='approve',...values});return}
 if(modal==='Kelola pesanan'){save({action:'status',order:item.id,from:item.state,next:action,...values});return}
 save({action,lot:item.id,...values})
 }
 const button=(title:string,value='')=><button value={value} disabled={busy} className="primary">{busy?'Menyimpan…':title}</button>
 const filtered=items.filter((i:any)=>[i.name,i.sku].join(' ').toLowerCase().includes(search.toLowerCase())&&(cat==='Semua kategori'||i.category===cat)&&(!only||i.stock>0&&i.state==='PUBLISHED'))
 const next=steps.indexOf(item.state)
 const active=orders.filter((o:any)=>o.state==='COMPLETED')
 const summary=()=> <>{line('Nomor',item.id)}{line(item.name,item.qty+' unit')}{line('Subtotal',rupiah(item.price*item.qty))}{line('Penyerahan',item.method)}{line('Status',names[item.state])}{!market&&<>{line('Pemesan',item.customer)}{line('Kontak',item.contact)}{item.address&&line('Alamat',item.address)}{line('Lot asal',lots.find((l:any)=>l.id===item.lot)?.code||'Data simulasi')}</>}<b>Riwayat pesanan</b>{item.history.map((h:any)=><div key={h.time}>{names[h.state]}<small>{fmt(h.time)} {h.actor} {h.reason}</small></div>)}</>
 return <>
 <header><div className="wrap bar"><button className="brand" onClick={()=>change(0)}>REKAIN<span>LAB</span></button>
 <nav className={menu?'open':''}>{tabs.map((t:string,i:number)=>{const Icon=icons[i];return <button key={t} aria-current={page===t?'page':undefined} onClick={()=>change(i)}><Icon size={17}/>{t}</button>})}</nav>
 <a className="demo" href={market?'/measure':'/market'}>{market?'Buka Measure':'Buka Market'}</a><button className="mobile" aria-label="Menu" aria-expanded={menu} onClick={()=>U(!menu)}><Menu/></button></div></header>
 <main className="wrap">
 <div className="context"><span>Demo {market?'Market':d.role} · Gunakan data fiktif</span><button onClick={()=>save()} disabled={busy}><RefreshCw size={15}/>Perbarui</button></div>
 {error&&!modal&&<p role="alert">{error}</p>}
 {page==='Measure'&&<Measure data={d} save={save} busy={busy} add={()=>open('Lot baru')} select={L} lotId={lot}/>}
 {tab!==0||market?<div className="title"><div><h1>{page==='Katalog'?'Katalog kain olahan':page}</h1><p>{({'Lot kain':'Telusuri sesi ukur, keputusan penjahit dan hasil produksi.','Produk':'Kelola stok dan publikasikan produk yang sudah lolos mutu.','Katalog':'Pesanan simulasi dikonfirmasi oleh pengelola. Tidak ada transaksi uang.','Pesanan saya':'Hanya pesanan dari sesi browser ini yang ditampilkan.','Pesanan':'Periksa jumlah dan pembayaran sebelum menyerahkan barang.','Pengaturan':'Atur skala marker dan bagikan akses ke ruang ini.'} as any)[page]}</p></div>
 {page==='Lot kain'&&<button className="primary" onClick={()=>open('Lot baru')}><Plus/>Lot baru</button>}
 {page==='Produk'&&<button className="primary" onClick={()=>open('Listing produk')}><Plus/>Tambah produk</button>}</div>:null}
 {page==='Lot kain'&&<>
 <section className="sheet">{!lots.length&&<p>Belum ada kain. Daftarkan satu lot untuk menyimpan pengukuran.</p>}
 {lots.map((l:any)=><details key={l.id}><summary>{l.code} · {l.material} · {l.mass} g · {names[l.status]}</summary>
 <p>{l.source} · {l.condition} · {fmt(l.time)}</p>
 <div className="inline">{!l.batch&&l.status!=='ARCHIVED'&&<button className="outline" onClick={()=>{L(l.id);change(0)}}>Ukur kain</button>}
 {l.status==='APPROVED'&&admin&&<button className="primary" onClick={()=>open('Catat produksi',l)}>Catat produksi</button>}
 {admin&&!l.batch&&l.status!=='ARCHIVED'&&<button onClick={()=>save({action:'archive',lot:l.id})}>Arsipkan</button>}</div>
 {l.sessions.map((m:any)=><button className="row" key={m.id} onClick={()=>open('Sesi pengukuran',{...m,lot:l.id,can:review&&m.id===l.sessions[0].id&&l.status==='REVIEW_REQUIRED'})}><span>{m.plan.name} · {m.result.fit}<small>{fmt(m.time)} · {m.plan.method}</small></span>{names[m.status]}</button>)}
 {l.batch&&<p>Batch {l.batch.id.slice(0,8)} · {l.batch.passed}/{l.batch.qty} lulus · {l.batch.used} g terpakai · {l.batch.residue} g residu · HPP {l.batch.passed?rupiah(l.batch.cost/l.batch.passed):'belum tersedia'}</p>}</details>)}</section>
 <section className="sheet"><h2>Neraca material</h2>{[['Kain masuk','mass'],['Terpakai','used'],['Residu produksi','residue']].map(([k,v])=>line(k,lots.reduce((n:number,l:any)=>n+(v==='mass'?l.mass:l.batch?.[v]||0),0)+' g'))}<small>Berat lot yang belum diproduksi masih termasuk kain masuk.</small></section></>}
 {['Produk','Katalog'].includes(page)&&<>
 <div className="filters"><input type="search" aria-label="Cari produk" placeholder="Cari produk atau SKU" value={search} onChange={e=>S(e.target.value)}/><Select label="" value={cat} options={['Semua kategori',...new Set<string>(items.map((i:any)=>i.category))]} onChange={C}/><label className="confirm"><input type="checkbox" checked={only} onChange={e=>F(e.target.checked)}/>Tersedia</label></div>
 {!filtered.length&&<p>Tidak ada produk yang cocok.</p>}
 <div className="catalog">{filtered.map((i:any)=><section className="item" key={i.sku}>{sample(i)}<div><small>{i.demo?'Simulasi · ':''}{i.sku} · {names[i.state]}</small><h2>{i.name}</h2><p>{i.size} · {i.stock} tersedia</p><b>{rupiah(i.price)}</b><button className="primary" onClick={()=>open(market?'Detail produk':'Listing produk',i)}>{market?'Lihat produk':'Kelola listing'}</button></div></section>)}</div></>}
 {['Pesanan','Pesanan saya'].includes(page)&&<section className="sheet">
 {admin&&<><p>{d.visits} kunjungan · {orders.length} permintaan · {orders.filter((o:any)=>o.history.some((h:any)=>h.state==='PAYMENT_VERIFIED')).length} pembayaran diverifikasi · {active.length} selesai · {rupiah(active.reduce((n:number,o:any)=>n+o.price*o.qty,0))} selesai</p><input aria-label="Cari pesanan" placeholder="Cari nomor atau pemesan" type="search" value={search} onChange={e=>S(e.target.value)}/></>}
 {!orders.length&&<p>Belum ada pesanan. Mulai dari katalog Market.</p>}
 {orders.filter((o:any)=>(o.id+' '+o.customer).toLowerCase().includes(search.toLowerCase())).map((o:any)=><button key={o.id} className="row" onClick={()=>open(admin?'Kelola pesanan':'Ringkasan pesanan',o)}><span>{o.name} × {o.qty}<small>{o.id.slice(0,8)} · {fmt(o.time||o.history[0].time)}</small></span>{names[o.state]}</button>)}</section>}
 {page==='Pengaturan'&&<div className="impact"><section className="sheet"><h2>Ruang demo bersama</h2><p>Bagikan URL ini ke pembeli untuk membuka katalog ruang ini dari perangkat lain.</p><input aria-label="URL katalog" readOnly value={url} onFocus={e=>e.target.select()}/>
 <form onSubmit={submit}>{field('Panjang sisi hitam marker (mm)','size','number',d.marker,30,true,300)}{button('Simpan ukuran','marker')}</form>
 <h2>Akses tim 24 jam</h2><p>Undangan sekali pakai untuk browser lain. Jangan publikasikan tautan ini.</p><div className="inline">{['operator','reviewer'].map(role=><button key={role} className="outline" onClick={()=>save({action:'invite',role})}>Undang {role}</button>)}</div>{invite&&<input aria-label="Tautan undangan" readOnly value={invite} onFocus={e=>e.target.select()}/>}</section><section className="sheet"><h2>Aktivitas ruang</h2>{!d.audit.length&&<p>Belum ada perubahan.</p>}{d.audit.slice(0,40).map((a:any,i:number)=><div className="line" key={i}><span>{a.action} · {a.id.slice(0,8)}<small>{a.actor} · {fmt(a.time)}</small></span>{a.reason||a.after}</div>)}</section></div>}
 </main>
 {notice&&<div className="toast" role="status">{notice}</div>}
 {modal&&<Modal title={modal} close={()=>M('')}><form onSubmit={submit}>
 {modal==='Lot baru'&&<>{field('Sumber kain','source')}{field('Jenis kain','material')}{field('Kondisi bahan','condition')}{field('Berat masuk (g)','mass','number')}{button('Simpan lot','lot')}</>}
 {modal==='Sesi pengukuran'&&<>
 {line('Metode',item.plan.method)}{line('Pola v'+item.version,item.plan.name)}{line('Kampuh',item.plan.seam+' cm')}{line('Luas bersih',Math.round(item.result.net)+' cm²')}{line('Hasil',item.result.fit)}
 <svg viewBox={Object.values(bounds(item.plan.p)).join(' ')} style={{maxHeight:210,width:'100%'}}>{[item.plan.p,...item.result.pieces,...item.plan.holes].map((q:any,i:number)=><polygon key={i} points={q.join(' ')} fill={!i?'#1f483a':i>item.result.pieces.length?'#e85b20':'#679885'} stroke="white" strokeWidth={.35}/>)}</svg>
 {item.review&&<p>{item.review.actor} · {item.review.reason}</p>}
 {item.can&&<>{field('Alasan keputusan penjahit','reason')}{item.result.fit==='MUAT'&&button('Setujui pola','approve')}{button('Tolak pola','reject')}</>}</>}
 {modal==='Catat produksi'&&<><p>{item.code} · {item.mass} g. Timbang hasil dan residu sebelum menyimpan.</p>{field('Kain terpakai (g)','used','number')}{field('Residu (g)','residue','number',0,0)}{field('Unit dibuat','qty','number')}{field('Unit lulus pemeriksaan','passed','number',0,0)}{field('Total biaya batch (Rp)','cost','number',0,0)}{button('Simpan hasil produksi','batch')}</>}
 {modal==='Listing produk'&&<>
 <label>SKU<input name="sku" required pattern="[A-Z0-9_\-]+" readOnly={!!item.sku} defaultValue={item.sku}/></label>
 {field('Nama','name','text',item.name)}{field('Kategori','category','text',item.category)}{field('Dimensi','size','text',item.size,0,false)}{field('Deskripsi','description','text',item.description,0,false)}{field('Material','material','text',item.material,0,false)}{field('Perawatan','care','text',item.care,0,false)}
 <div className="pair">{field('Harga (Rp)','price','number',item.price)}{field('Stok tersedia','stock','number',item.stock??0,0)}</div>
 {field('Alasan perubahan stok','reason','text','',0,false)}
 <label>Batch produksi<select name="lot" defaultValue={item.lot}><option value="">Tanpa batch</option>{lots.filter((l:any)=>l.batch).map((l:any)=><option value={l.id} key={l.id}>{l.code} · {l.batch.passed} lulus</option>)}</select></label>
 <label>Foto produk JPEG, di bawah 2 MB<input type="file" accept="image/jpeg" name="photo"/></label>
 <label className="confirm"><input type="checkbox" name="quality" defaultChecked={item.quality}/>Produk lulus mutu dan foto boleh dibagikan.</label>
 <label>Status<select name="state" defaultValue={item.state==='SOLD_OUT'?'PUBLISHED':item.state}>{['DRAFT','PUBLISHED','PROTOTYPE_NOT_FOR_SALE','ARCHIVED'].map(s=><option key={s} value={s}>{names[s]}</option>)}</select></label>{button('Simpan listing')}</>}
 {modal==='Detail produk'&&<>{sample(item)}<h2>{item.name}</h2><small>{item.sku} · {item.category} · {item.size}</small><p>{item.description}</p>{line('Bahan',item.material||'Tidak diketahui')}{line('Perawatan',item.care||'Belum tersedia')}{line('Harga satuan',rupiah(item.price))}{line('Stok',item.stock)}
 {item.state==='PUBLISHED'&&item.stock>0?<>{field('Jumlah unit','qty','number',1,1,true,item.stock)}{field('Nama / perusahaan fiktif','customer')}{field('Email contoh','contact','email')}<Select label="Penyerahan" options={['Ambil sendiri','Kirim']} value={method} onChange={H}/>{method==='Kirim'&&field('Alamat simulasi','address')}{button('Tinjau pesanan')}</>:<p>Produk ini tidak dapat dipesan.</p>}</>}
 {modal==='Tinjau pesanan'&&<>{line(item.name,cart.qty+' unit')}{line('Subtotal',rupiah(cart.qty*cart.price))}{line('Pembeli',cart.customer)}{line('Kontak',cart.contact)}{line('Penyerahan',cart.method)}{cart.address&&line('Alamat',cart.address)}<p>Menunggu konfirmasi admin. Belum ada pembayaran atau pengiriman. Ongkir jika ada ditentukan terpisah.</p>{button('Kirim pesanan simulasi')}</>}
 {['Ringkasan pesanan','Kelola pesanan'].includes(modal)&&<>{summary()}{admin&&next>=0&&next<6&&<>{button(actions[next],steps[next+1])}{field('Alasan jika ditolak atau dibatalkan','reason','text','',0,false)}{button(next===0?'Tolak pesanan':'Batalkan pesanan',next===0?'REJECTED':'CANCELLED')}</>}</>}
 {error&&<p role="alert">{error}</p>}
 </form></Modal>}
 </>
}
async function init(){
 if(location.pathname==='/legacy'){await import('./main');return}
 const root=createRoot(document.getElementById('root')!)
 try{
 let data=await request()
 if(location.hash.startsWith('#join=')&&confirm('Masuk ke ruang tim? Gunakan browser terpisah agar akses ruang sebelumnya tetap tersimpan.')){
 await request({action:'join',id:location.hash.slice(6)});history.replaceState(null,'','/measure');data=await request()
 }
 if(market)data=await request({action:'visit'}).catch(()=>data)
 root.render(<App initial={data}/>)
 }catch(e){root.render(<main className="wrap"><p role="alert">{(e as Error).message}</p><button onClick={()=>location.reload()}>Coba lagi</button></main>)}
}
init()
