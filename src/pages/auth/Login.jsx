import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import {useStore} from '../../context/Store'
export default function Login(){const {users,set,notify}=useStore(),nav=useNavigate(),[reg,setReg]=useState(false)
 const submit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),email=f.email.toLowerCase()
  let u=users.find(x=>x.email===email)
  if(reg){if(u)return notify('That email is already registered')
   if(f.role==='seller'&&users.some(x=>x.name.toLowerCase()===f.name.trim().toLowerCase()))return notify('That store name is taken')
   u={...f,name:f.name.trim(),email,status:f.role==='seller'?'pending':'approved'};set({users:[...users,u]})}
  else if(!u||u.password!==f.password)return notify('Email or password is incorrect')
  if(u.status!=='approved')return notify(`Seller application is ${u.status}`)
  set({session:{name:u.name,email,role:u.role}});nav({customer:'/',seller:'/seller',admin:'/admin'}[u.role])}
 return <div className="auth"><h2>{reg?'Create account':'Log in'}</h2><form onSubmit={submit}>{reg&&<><input name="name" required pattern=".*\S.*" className="form-control" placeholder="Name or store name"/><select name="role" className="form-select" aria-label="Account type"><option value="customer">Customer</option><option value="seller">Seller (needs approval)</option></select></>}<input name="email" type="email" required className="form-control" placeholder="Email"/><input name="password" type="password" minLength="6" required className="form-control" placeholder="Password"/><button className="btn-solid">{reg?'Create account':'Log in'}</button></form>
 <button className="btn-line" onClick={()=>setReg(!reg)}>{reg?'I have an account':'Create an account'}</button><h3>Demo access</h3><p>customer@demo.com, seller@demo.com or admin@demo.com<br/>Password: demo123</p></div>}
