import {Link,NavLink,Navigate,Route,Routes,useLocation} from 'react-router-dom'
import {motion} from 'framer-motion'
import {Heart,ShoppingBag,User} from 'lucide-react'
import {useStore} from './context/Store'
import {Home,Shop,Product} from './pages/customer/Shop'
import {Cart,Orders} from './pages/customer/Checkout'
import Seller from './pages/seller/Seller'
import Admin from './pages/admin/Admin'
import {Sell,Storefront} from './pages/customer/Sell'
import Login from './pages/auth/Login'
export default function App(){const {session,cart,set}=useStore(),loc=useLocation()
 const guard=(role,el)=>session?.role===role?el:<Navigate to="/login" replace/>
 return <><div className="bar">Free demo shipping on orders over $100</div><header><Link to="/" className="logo">MULTIVEND</Link><nav><NavLink to="/shop">Shop</NavLink><NavLink to="/sell">Sell</NavLink><NavLink to="/wishlist" aria-label="Wishlist"><Heart/></NavLink><NavLink to="/cart" aria-label="Cart"><ShoppingBag/><motion.b key={cart.length} initial={{scale:1.6}} animate={{scale:1}}>{cart.reduce((a,i)=>a+i.qty,0)}</motion.b></NavLink>
 {session?<><NavLink to={{customer:'/orders',seller:'/seller',admin:'/admin'}[session.role]}>{session.role==='customer'?'Orders':'Dashboard'}</NavLink><button className="btn-line" onClick={()=>set({session:null})}>Log out</button></>:<NavLink to="/login" aria-label="Log in"><User/></NavLink>}</nav></header>
 <motion.main key={loc.pathname} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}}><Routes location={loc}>
  <Route path="/" element={<Home/>}/><Route path="/sell" element={<Sell/>}/><Route path="/store/:name" element={<Storefront/>}/><Route path="/shop" element={<Shop/>}/><Route path="/wishlist" element={<Shop wishOnly/>}/><Route path="/product/:id" element={<Product/>}/><Route path="/cart" element={<Cart/>}/><Route path="/login" element={<Login/>}/>
  <Route path="/orders" element={guard('customer',<Orders/>)}/><Route path="/seller" element={guard('seller',<Seller/>)}/><Route path="/admin" element={guard('admin',<Admin/>)}/><Route path="*" element={<Navigate to="/"/>}/></Routes></motion.main>
 <footer><b>MULTIVEND</b><p>Discover More. Shop Smarter. Demo store, no real payments.</p></footer></>}
