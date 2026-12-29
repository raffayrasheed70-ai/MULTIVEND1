import {Img} from '../../components/ProductCard'
import {useStore} from '../../context/Store'
import Stats from '../../components/Stats'
export default function Admin(){const {users,products,orders,commission,set,notify}=useStore()
 const sellers=users.filter(u=>u.role==='seller'),revenue=orders.reduce((a,o)=>a+o.total,0)
 const status=(email,status)=>{set({users:users.map(u=>u.email===email?{...u,status}:u)});notify(`Seller ${status}`)}
 return <><h2>Admin control panel</h2><Stats cards={[['Order value','$'+revenue.toFixed(2)],['Customers',users.filter(u=>u.role==='customer').length],['Sellers',sellers.length],['Products',products.length],['Orders',orders.length]]} data={[...new Set(products.map(p=>p.vendor))].map(v=>({name:v,sales:orders.flatMap(o=>o.items).filter(i=>i.vendor===v).reduce((a,i)=>a+i.price*i.qty,0)}))}/>
 <h3>Commission rate (%)</h3><input type="number" aria-label="Commission rate" className="form-control qty" min="0" max="50" value={commission} onChange={e=>set({commission:Math.min(50,Math.max(0,+e.target.value))})}/>
 <h3>Sellers</h3>{sellers.map(u=><div className="line" key={u.email}><span>{u.name}, {u.status}</span><button className="btn-line" onClick={()=>status(u.email,'approved')}>Approve</button><button className="btn-line" onClick={()=>status(u.email,'rejected')}>Reject</button></div>)}
 <h3>Product moderation</h3>{products.map(p=><div className="line" key={p.id}><Img className="mini" src={p.image} alt={p.name}/><span>{p.name}, {p.vendor}</span><button className="btn-line" onClick={()=>{set({products:products.filter(x=>x.id!==p.id)});notify('Product removed')}}>Remove</button></div>)}</>}
