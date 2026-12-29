import {useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {motion,AnimatePresence} from 'framer-motion'
import {Heart,Eye,Star,X} from 'lucide-react'
import {useStore} from '../context/Store'
// local photo -> local artwork of the same name -> generic fallback
const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const chain = (s) => [
  s ? asset(s) : null,
  s?.startsWith('/images/')
    ? asset(s.replace(/(-\d+)?\.webp$/, '.svg'))
    : null,
  asset('/images/fallback.svg'),
].filter(Boolean)
function Picture({src,className='',...p}){const list=chain(src),[n,setN]=useState(0),[ok,setOk]=useState(false)
 return <img loading="lazy" {...p} src={list[n]} className={`${className} ${ok?'':'loading'}`} onLoad={()=>setOk(true)} onError={()=>n<list.length-1?setN(n+1):setOk(true)}/>}
export const Img=p=><Picture key={p.src} {...p}/>
export const Price=({p})=><span className="price"><b>${p.price}</b>{p.was>p.price&&<><s>${p.was}</s><em>{Math.round(100-p.price/p.was*100)}% off</em></>}</span>
export const Rating=({p})=><span className="muted"><Star size={14} fill="#f4510b" color="#f4510b"/> {p.rating} ({p.reviews?.length||0} reviews)</span>
export default function ProductCard({p}){const {add,like,wish}=useStore(),[quick,setQuick]=useState(false)
 useEffect(()=>{const f=e=>e.key==='Escape'&&setQuick(false);addEventListener('keydown',f);return()=>removeEventListener('keydown',f)},[])
 return <motion.article className="card-p" initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>
  <div className="stage"><Link to={`/product/${p.id}`}><Img src={p.image} alt={p.name}/>{p.images?.[1]&&<Img className="alt" src={p.images[1]} alt=""/>}</Link>
  <motion.button whileTap={{scale:1.5}} className="round heart" aria-label="Toggle wishlist" onClick={()=>like(p.id)}><Heart size={18} fill={wish.includes(p.id)?'#f4510b':'none'}/></motion.button>
  <button className="round eye" aria-label="Quick view" onClick={()=>setQuick(true)}><Eye size={18}/></button></div>
  <small className="muted">{p.brand}</small><h3><Link to={`/product/${p.id}`}>{p.name}</Link></h3><Rating p={p}/><Price p={p}/>
  <motion.button whileTap={{scale:.95}} className="btn-line w-100" disabled={!p.stock} onClick={()=>add(p)}>{p.stock?'Add to cart':'Sold out'}</motion.button>
  <AnimatePresence>{quick&&<motion.div className="veil" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setQuick(false)}><motion.div role="dialog" aria-label={p.name} className="modal-q" initial={{y:40}} animate={{y:0}} onClick={e=>e.stopPropagation()}>
   <div className="stage"><Img src={p.image} alt={p.name}/></div><div><button className="round" aria-label="Close" onClick={()=>setQuick(false)}><X size={18}/></button><h2>{p.name}</h2><Rating p={p}/><Price p={p}/><p>{p.desc}</p><p className="muted">{p.stock?`${p.stock} in stock`:'Sold out'}, sold by {p.vendor}</p><button className="btn-solid" disabled={!p.stock} onClick={()=>add(p)}>Add to cart</button> <Link to={`/product/${p.id}`}>Full details</Link></div></motion.div></motion.div>}</AnimatePresence>
 </motion.article>}
export const Grid=({items})=>items.length?<div className="grid">{items.map(p=><ProductCard key={p.id} p={p}/>)}</div>:<p>No products match. <Link to="/shop">View everything</Link></p>

