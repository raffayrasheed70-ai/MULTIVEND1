import {Img} from '../../components/ProductCard'
import {useState} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import {useStore} from '../../context/Store'
export function Cart(){const {cart,products,set,session,notify}=useStore(),nav=useNavigate(),[code,setCode]=useState(''),[off,setOff]=useState(0)
 const items=cart.map(i=>({...products.find(p=>p.id===i.id),qty:Math.min(i.qty,products.find(p=>p.id===i.id)?.stock||0)})).filter(i=>i.id&&i.qty)
 const vendors=[...new Set(items.map(i=>i.vendor))],sub=items.reduce((a,i)=>a+i.price*i.qty,0),ship=sub>=100?0:vendors.length*6,disc=sub*off,total=sub-disc+ship
 const change=(id,qty)=>set({cart:qty<1?cart.filter(i=>i.id!==id):cart.map(i=>i.id===id?{...i,qty}:i)})
 const order=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),id='MV-'+Date.now().toString(36).toUpperCase()
  set(o=>({cart:[],orders:[{id,...f,email:session.email,total,items,status:Object.fromEntries(vendors.map(v=>[v,'Processing'])),date:new Date().toLocaleDateString()},...o.orders],products:o.products.map(p=>({...p,stock:p.stock-(items.find(i=>i.id===p.id)?.qty||0)}))}))
  notify(`Demo order ${id} placed. No payment was taken.`);nav('/orders')}
 if(!items.length)return <><h2>Your cart is empty</h2><Link className="btn-solid" to="/shop">Find something</Link></>
 return <><h2>Cart and checkout</h2><div className="two"><div>{vendors.map(v=><section key={v}><h3>{v}</h3>{items.filter(i=>i.vendor===v).map(i=><div className="line" key={i.id}><Img className="mini" src={i.image} alt={i.name}/><span>{i.name}<br/>${i.price}</span>
  <button className="btn-line" aria-label="Decrease" onClick={()=>change(i.id,i.qty-1)}>−</button>{i.qty}<button className="btn-line" aria-label="Increase" disabled={i.qty>=i.stock} onClick={()=>change(i.id,i.qty+1)}>+</button><button className="btn-line" onClick={()=>change(i.id,0)}>Remove</button></div>)}</section>)}</div>
 <div><div className="filters"><input className="form-control" placeholder="Coupon: SAVE10" value={code} onChange={e=>setCode(e.target.value)}/><button className="btn-line" onClick={()=>{const ok=code.trim().toUpperCase()==='SAVE10';setOff(ok?.1:0);notify(ok?'Coupon applied':'Coupon not recognised')}}>Apply coupon</button></div>
  <p>Subtotal ${sub.toFixed(2)}<br/>Discount ${disc.toFixed(2)}<br/>Shipping ${ship.toFixed(2)}</p><h3>Total ${total.toFixed(2)}</h3>
  {session?.role==='customer'?<form onSubmit={order}><input required name="name" className="form-control" placeholder="Full name" defaultValue={session.name}/><input required name="address" className="form-control" placeholder="Shipping address"/><select name="payment" className="form-select" aria-label="Payment"><option>Cash on delivery (demo)</option><option>Card (demo, no charge)</option></select><button className="btn-solid">Place demo order</button></form>:<Link className="btn-solid" to="/login">Log in as a customer to check out</Link>}</div></div></>}
export function Orders(){const {orders,session}=useStore(),mine=orders.filter(o=>o.email===session.email)
 return <><h2>Your orders</h2>{mine.length?mine.map(o=><div className="line" key={o.id}><span><b>{o.id}</b>, {o.date}<br/>{o.items.map(i=>`${i.qty} × ${i.name}`).join(', ')}<br/>{Object.entries(o.status).map(([v,s])=>`${v}: ${s}`).join('; ')}</span><b>${o.total.toFixed(2)}</b></div>):<p>No orders yet. <Link to="/shop">Start shopping</Link></p>}</>}
