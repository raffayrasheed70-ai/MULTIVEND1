import {useParams} from 'react-router-dom'
import {useStore} from '../../context/Store'
import {Grid} from '../../components/ProductCard'
export function Storefront(){const {products}=useStore(),{name}=useParams(),list=products.filter(p=>p.vendor===name)
 return <><div className="banner"><h1>{name}</h1><p>{list.length} products from an independent MULTIVEND seller.</p></div><Grid items={list}/></>}
export function Sell(){const {users,products,set,notify,commission}=useStore()
 const apply=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),name=f.name.trim(),email=f.email.toLowerCase()
  if(users.some(u=>u.email===email))return notify('That email is already registered')
  if([...users,...products.map(p=>({name:p.vendor}))].some(u=>u.name.toLowerCase()===name.toLowerCase()))return notify('That store name is taken')
  set({users:[...users,{...f,name,email,role:'seller',status:'pending'}]});e.target.reset();notify('Application sent for admin approval')}
 return <><div className="banner"><h1>Your store, ready for customers.</h1><p>List products, track stock and fulfil orders from one dashboard. Commission is {commission}% per sale.</p></div>
 <div className="two"><ol className="steps"><li><b>Apply</b><br/>Tell us your store name.</li><li><b>Get approved</b><br/>An administrator reviews the application.</li><li><b>Start selling</b><br/>Log in and add your first product.</li></ol>
 <form onSubmit={apply}><h2>Apply to sell</h2><input name="name" required pattern=".*\S.*" className="form-control" placeholder="Store name"/><input name="email" type="email" required className="form-control" placeholder="Business email"/><input name="password" type="password" required minLength="6" className="form-control" placeholder="Password"/><button className="btn-solid">Send application</button></form></div></>}
