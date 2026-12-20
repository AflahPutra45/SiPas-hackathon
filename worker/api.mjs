import {measure} from '../src/geometry.ts'
const uid=()=>crypto.randomUUID()
const reply=(value,status=200,headers={})=>Response.json(value,{status,headers:{'Cache-Control':'no-store',...headers}})
function check(ok,msg='Data tidak valid.',code=400){if(!ok)throw Object.assign(new Error(msg),{code})}
const str=(s,max=160)=>typeof s==='string'&&!!s.trim()&&s.length<=max
const integer=(n,min=1)=>Number.isSafeInteger(n)&&n>=min&&n<=1e9
const statuses=['PENDING_CONFIRMATION','CONFIRMED','AWAITING_PAYMENT','PAYMENT_VERIFIED','PROCESSING','READY_FOR_DELIVERY','COMPLETED']
const at=()=>new Date().toISOString()
function seed(){
 const items=['Tote bag','Pouch','Sarung bantal'].map((name,i)=>({sku:'DEMO-0'+(i+1),name,category:name,description:['Tas bahu dua tali dengan panel kain kontras.','Kantong kecil untuk alat tulis dan kabel.','Sarung bantal persegi dari potongan kain.'][i],size:['32 × 38','20 × 14','40 × 40'][i]+' cm',material:['Kanvas','Katun','Denim'][i],care:'Cuci tangan dengan air dingin.',price:[50400,24000,42000][i],stock:[12,8,0][i],state:'PUBLISHED',demo:true}))
 return {items,lots:[],orders:[],audit:[],marker:100,visits:0}
}
function publicView(s,user){
 return {items:s.items.filter(i=>i.state==='PUBLISHED'||i.state==='SOLD_OUT'||i.state==='PROTOTYPE_NOT_FOR_SALE').map(({sku,name,category,description,size,material,care,price,stock,state,demo,photo})=>({sku,name,category,description,size,material,care,price,stock,state,demo,photo})),orders:s.orders.filter(o=>o.user===user).map(({id,name,qty,price,state,history,method})=>({id,name,qty,price,state,method,history:history.map(({state,time})=>({state,time}))}))}
}
export function mutate(s,a,role,user){
 const admin=role==='admin',edit=admin||role==='operator',review=admin||role==='reviewer'
 const lot=s.lots.find(l=>l.id===a.lot),item=s.items.find(i=>i.sku===a.sku),order=s.orders.find(o=>o.id===a.order)
 const actor=role+'-'+user.slice(0,6),time=at()
 let id=a.order||a.lot||a.sku||'',reason='',before=''
 switch(a.action){
 case 'visit':s.visits++;return
 case 'marker':
 check(admin&&integer(a.size,30)&&a.size<=300);s.marker=a.size;break
 case 'lot':
 check(edit&&str(a.source)&&str(a.condition)&&integer(a.mass)&&str(a.material));id=uid()
 s.lots.unshift({id,code:'RK-'+String(s.lots.length+1).padStart(3,'0'),source:a.source,condition:a.condition,mass:a.mass,material:a.material,status:'AVAILABLE',sessions:[],time});break
 case 'archive':
 check(admin&&lot&&!lot.batch);lot.status='ARCHIVED';break
 case 'measure':{
 check((edit||review)&&lot&&!['USED','ARCHIVED'].includes(lot.status))
 const {p,holes,w,h,name,seam,rotate,method,verified,marker,frame}=a.plan
 check(['Tote bag','Pouch','Sarung bantal'].includes(name)&&typeof rotate==='boolean')
 check(method==='MANUAL_INPUT'||(method==='CAMERA_ASSISTED'&&marker?.id==='REKAIN-01'&&marker.size===s.marker&&marker.corners?.length===4),'Kalibrasi belum valid atau ukuran marker berubah.')
 const plan={p,holes,w,h,name,seam,rotate,method,marker,frame}
 let result
 try{result=measure(plan)}catch{check(false,'Geometri tidak valid.')}
 if(!verified)result.fit='PERLU REVIEW'
 id=uid()
 lot.sessions.unshift({id,plan,result,actor,time,version:'1.0',status:'REVIEW_REQUIRED'});lot.status='REVIEW_REQUIRED';break}
 case 'review':{
 const m=lot?.sessions[0]
 check(review&&m&&m.id===a.session&&lot.status==='REVIEW_REQUIRED'&&str(a.reason),'Periksa sesi dan isi alasan.')
 check(!a.yes||m.result.fit==='MUAT','Hanya set lengkap dan terverifikasi yang dapat disetujui.')
 m.status=lot.status=a.yes?'APPROVED':'REJECTED';m.review={actor,time,reason:a.reason};reason=a.reason;break}
 case 'batch':
 check(edit&&lot?.status==='APPROVED'&&integer(a.used)&&integer(a.residue,0)&&a.used+a.residue===lot.mass&&integer(a.qty)&&integer(a.passed,0)&&a.passed<=a.qty,'Berat terpakai dan residu harus sama dengan berat masuk. Periksa jumlah lulus.')
 lot.batch={id:uid(),session:lot.sessions[0].id,used:a.used,residue:a.residue,qty:a.qty,passed:a.passed,cost:a.cost,actor,time};lot.status='USED';break
 case 'listing':{
 check(admin&&str(a.sku,40)&&/^[A-Z0-9_-]+$/.test(a.sku)&&str(a.name)&&str(a.category)&&integer(a.price)&&integer(a.stock,0))
 check(item?item.sku===a.original:!a.original,'SKU sudah terdaftar atau berubah.')
 check(['PUBLISHED','ARCHIVED','DRAFT','PROTOTYPE_NOT_FOR_SALE'].includes(a.state))
 if(item&&a.stock!==item.stock)check(str(a.reason),'Catat alasan penyesuaian stok.')
 const active=a.state==='PUBLISHED'
 if(active){
 check(str(a.size)&&str(a.description,800)&&a.quality&&a.photo,'Lengkapi ukuran, deskripsi, foto aktual dan pemeriksaan mutu.')
 check(lot?.batch?.passed>0,'Pilih batch dengan produk lulus mutu.')
 }
 if(lot){
 const allocated=s.items.filter(i=>i.lot===lot.id&&i.sku!==a.sku).reduce((n,i)=>n+i.stock,0)+s.orders.filter(o=>o.lot===lot.id&&!['CANCELLED','REJECTED'].includes(o.state)).reduce((n,o)=>n+o.qty,0)
 check(lot.batch&&allocated+a.stock<=lot.batch.passed,'Alokasi melebihi output yang lulus.')
 }
 check(!item?.lot||a.lot===item.lot,'Lot asal tidak dapat diganti.')
 const record={sku:a.sku,name:a.name,category:a.category,size:a.size,material:a.material,description:a.description,care:a.care,stock:a.stock,price:a.price,photo:a.photo,quality:a.quality,lot:a.lot,state:active&&!a.stock?'SOLD_OUT':a.state,time}
 reason=a.reason||'';before=item?.stock??0
 if(item)Object.assign(item,record,{demo:false});else s.items.unshift(record)
 break}
 case 'order':{
 check(item?.state==='PUBLISHED'&&integer(a.qty)&&item.stock>=a.qty,'Stok sudah berubah. Muat ulang katalog.')
 check(a.price===item.price,'Harga berubah. Tinjau ulang pesanan.')
 check(str(a.customer)&&str(a.contact)&&['Ambil sendiri','Kirim'].includes(a.method)&&(a.method!=='Kirim'||str(a.address,400)))
 id=uid()
 item.stock-=a.qty;if(!item.stock)item.state='SOLD_OUT'
 s.orders.unshift({id,user,sku:item.sku,lot:item.lot,name:item.name,price:item.price,qty:a.qty,customer:a.customer,contact:a.contact,address:a.method==='Kirim'?a.address:'',method:a.method,state:statuses[0],time,history:[{actor,time,state:statuses[0]}]})
 break}
 case 'status':{
 check(admin&&order&&order.state===a.from,'Status berubah. Muat ulang pesanan.')
 before=order.state
 const idx=statuses.indexOf(before)
 check(idx>=0&&idx<6)
 if(a.next==='CANCELLED'||a.next==='REJECTED'){
 check((a.next!=='REJECTED'||idx===0)&&str(a.reason),'Isi alasan pembatalan atau penolakan.')
 reason=a.reason;const product=s.items.find(i=>i.sku===order.sku)
 product.stock+=order.qty;if(product.state==='SOLD_OUT')product.state='PUBLISHED'
 }else check(a.next===statuses[idx+1])
 order.state=a.next;order.history.push({actor,time,before,state:a.next,reason});break}
 default:check(false)
 }
 s.audit.unshift({id,time,actor,action:a.action,reason,before,after:a.next??a.stock??''})
}
export async function api(req,env){
 try{
 const url=new URL(req.url),DB=env.DB
 const sql=(q,...values)=>DB.prepare(q).bind(...values)
 const token=req.headers.get('cookie')?.match(/(?:^|; )rk=([a-f0-9-]+)/)?.[1]||''
 let session=await sql('SELECT * FROM sessions WHERE id=? AND expires>?',token,Date.now()).first()
 const headers={}
 if(req.method==='POST'){
 check(req.headers.get('x-rekain')==='1'&&(!req.headers.get('origin')||req.headers.get('origin')===url.origin),'Asal permintaan tidak sesuai.',403)
 }
 if(!session){
 check(req.method==='GET'&&url.pathname==='/api/state','Mulai ulang sesi.',401)
 const space=uid(),id=uid()
 await sql('INSERT INTO spaces VALUES(?,?,?)',space,1,JSON.stringify(seed())).run()
 await sql('INSERT INTO sessions VALUES(?,?,?,?)',id,space,'admin',Date.now()+30*86400000).run()
 headers['Set-Cookie']='rk='+id+'; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=2592000'
 session={id,space,role:'admin'}
 }
 const shop=url.searchParams.get('shop')||session.space
 const identity=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(session.id)))).map(n=>n.toString(16).padStart(2,'0')).join('')
 const role=shop===session.space?session.role:'guest'
 const buyer=url.searchParams.has('public')||role==='guest'
 const row=await sql('SELECT * FROM spaces WHERE id=?',shop).first()
 check(row,'Ruang tidak ditemukan.',404)
 const s=JSON.parse(row.data)
 if(url.pathname==='/api/photo'){
 if(req.method==='POST'){
 check(!buyer&&role==='admin','Akses terbatas.',403)
 const bytes=await req.arrayBuffer(),head=new Uint8Array(bytes)
 check(bytes.byteLength<2000000&&head[0]===255&&head[1]===216,'Gunakan JPEG di bawah 2 MB.')
 const key=uid();await env.BUCKET.put(shop+'/'+key,bytes);return reply({key})
 }
 const key=url.searchParams.get('key')
 check(s.items.some(i=>i.photo===key&&(!buyer||['SOLD_OUT','PUBLISHED','PROTOTYPE_NOT_FOR_SALE'].includes(i.state)))||(!buyer&&role==='admin'),'Foto tidak tersedia.',404)
 const image=await env.BUCKET.get(shop+'/'+key)
 check(image,'Foto tidak tersedia.',404)
 return new Response(image.body,{headers:{'Content-Type':'image/jpeg','X-Content-Type-Options':'nosniff','Cache-Control':'private, max-age=60'}})
 }
 check(url.pathname==='/api/state')
 if(req.method==='POST'){
 const raw=await req.text();check(raw.length<36000,'Isian terlalu panjang.')
 const a=JSON.parse(raw)
 check(!buyer||['visit','order'].includes(a.action),'Akses terbatas.',403)
 if(a.action==='invite'){
 check(role==='admin'&&['reviewer','operator'].includes(a.role))
 const id=uid();await sql('INSERT INTO sessions VALUES(?,?,?,?)',id,shop,a.role,Date.now()+86400000).run()
 return reply({id})
 }
 if(a.action==='join'){
 check(role==='admin')
 const invite=await sql("SELECT * FROM sessions WHERE id=? AND role!='admin' AND expires>?",a.id,Date.now()).first()
 check(invite,'Undangan tidak berlaku.')
 const id=uid();const r=await sql('UPDATE sessions SET id=? WHERE id=?',id,invite.id).run()
 check(r.meta.changes)
 return reply({ok:true},200,{'Set-Cookie':'rk='+id+'; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=86400'})
 }
 if(a.action==='listing'&&a.photo)check(/^[a-f0-9-]{36}$/.test(a.photo)&&await env.BUCKET.head(shop+'/'+a.photo),'Foto belum tersedia.')
 check(a.action==='visit'||a.action==='order'||a.version===row.version,'Data berubah. Muat ulang sebelum menyimpan.',409)
 mutate(s,a,buyer?'guest':role,identity)
 const result=await sql('UPDATE spaces SET data=?,version=version+1 WHERE id=? AND version=?',JSON.stringify(s),shop,row.version).run()
 check(result.meta.changes,'Data berubah. Muat ulang dan coba lagi.',409)
 row.version++
 }
 const view=buyer?publicView(s,identity):role==='admin'?s:{lots:s.lots,marker:s.marker,items:[],orders:[],audit:[]}
 return reply({...view,space:shop,version:row.version,role:buyer?'guest':role},200,headers)
 }catch(e){return reply({error:e.code&&typeof e.code==='number'?e.message:'Data belum bisa diproses. Coba lagi.'},typeof e.code==='number'?e.code:400)}
}
