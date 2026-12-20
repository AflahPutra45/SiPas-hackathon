export type Inputs = {W:number,H:number,w:number,h:number,e:number,g:number,rotate:boolean}
export function match({W,H,w,h,e,g,rotate}:Inputs){
  if(![W,H,w,h,e,g].every(Number.isSafeInteger)||Math.min(W,H,w,h)<1||Math.min(e,g)<0) throw Error('Ukuran tidak valid')
  function grid(a:number,b:number){
    const cols=Math.floor((Math.max(0,W-2*e)+g)/(a+g))
    const rows=Math.floor((Math.max(0,H-2*e)+g)/(b+g))
    return {cols,rows,a,b,count:cols*rows,sets:Math.floor(cols*rows/2)}
  }
  const normal=grid(w,h),turned=grid(h,w)
  return rotate&&turned.count>normal.count?turned:normal
}
export function pricing(cost:number,qty:number,markup:number){
  if(qty<=0||cost<0||markup<0)return null
  const hpp=cost/qty,price=Math.ceil(cost*(100+markup)/(100*qty))
  return {hpp,price,margin:price?(price-hpp)*100/price:0}
}
export function balance(input:number,main:number,patch:number,final:number){
  if(input<=0||Math.min(main,patch,final)<0||main+patch+final>input)throw Error('Berat tidak sesuai')
  return {active:input-main-patch-final,rate:100*(main+patch)/input}
}
export const stages=['Diajukan','Ditawarkan','Dikonfirmasi','Dikemas','Dikirim','Dibatalkan']
export type Order={id:string,sku:string,company:string,contact:string,due:string,qty:number,offer:number,price:number,stage:number,ref:string}
export function available(stock:number,sku:string,orders:Order[]){
  return stock-orders.filter(o=>o.sku===sku&&[2,3,4].includes(o.stage)).reduce((n,o)=>n+o.offer,0)
}
export function transition(o:Order,target:number,left:number){
  if(target===5&&o.stage<4)return {...o,stage:5}
  if(target!==o.stage+1||target>4)throw Error('Status tidak sesuai')
  if(target<=2&&(!Number.isInteger(o.offer)||o.offer<1||o.offer>o.qty||o.offer>left))throw Error('Periksa jumlah dan stok yang tersedia')
  if(target===4&&!o.ref.trim())throw Error('Isi referensi pengiriman')
  return {...o,stage:target}
}
