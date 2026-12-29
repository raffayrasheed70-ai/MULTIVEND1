import {createContext,useContext,useEffect,useState} from 'react'
import {seed} from '../data/seed'
const C=createContext();export const useStore=()=>useContext(C)
// saved data from the previous version still points at the remote CDN
const local=p=>p.image?.includes('cdn.dummyjson.com')?{...p,...(({image,images})=>({image,images}))(seed.products.find(x=>x.id===p.id)||p)}:p
const load=()=>{try{const s={...seed,...JSON.parse(localStorage.getItem('mv2'))};return{...s,products:s.products.map(local)}}catch{return seed}}
export function Store({children}){
 const [s,setS]=useState(load),[note,setNote]=useState('')
 useEffect(()=>{try{localStorage.setItem('mv2',JSON.stringify(s))}catch{}},[s])
 useEffect(()=>{if(note){const t=setTimeout(()=>setNote(''),2200);return()=>clearTimeout(t)}},[note])
 const set=patch=>setS(o=>({...o,...(typeof patch==='function'?patch(o):patch)}))
 const add=(p,qty=1)=>{const have=s.cart.find(i=>i.id===p.id)?.qty||0,n=Math.min(p.stock,have+qty)
  if(n===have)return setNote('No more stock available')
  set({cart:[...s.cart.filter(i=>i.id!==p.id),{id:p.id,qty:n}]});setNote(`${p.name} added to cart`)}
 const like=id=>{set({wish:s.wish.includes(id)?s.wish.filter(x=>x!==id):[...s.wish,id]});setNote('Wishlist updated')}
 return <C.Provider value={{...s,set,add,like,notify:setNote}}>{children}{note&&<div className="note" role="status">{note}</div>}</C.Provider>
}
