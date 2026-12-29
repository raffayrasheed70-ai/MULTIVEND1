import {useState,useEffect} from 'react'
import {Link,useParams,useSearchParams} from 'react-router-dom'
import {motion,AnimatePresence} from 'framer-motion'
import {useStore} from '../../context/Store'
import {Grid,Img,Price,Rating} from '../../components/ProductCard'
const uniq=(a,k)=>[...new Set(a.map(p=>p[k]))]
const slug=s=>s.toLowerCase().replace(/[^a-z]+/g,'-')
const shop=(k,v)=>`/shop?${k}=${encodeURIComponent(v)}`
export function Home(){const {products}=useStore(),[i,setI]=useState(0)
 const cats=uniq(products,'cat'),slides=['Watches','Footwear','Electronics & Gadgets'].map(c=>products.find(p=>p.cat===c)).filter(Boolean),p=slides[i%slides.length]
 useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const t=setInterval(()=>setI(n=>n+1),5000);return()=>clearInterval(t)},[])
 const best=[...products].sort((a,b)=>b.rating-a.rating),deals=products.filter(x=>x.was).sort((a,b)=>b.was/b.price-a.was/a.price)
 return <><section className="hero"><div><h1>Discover more. Shop smarter.</h1><p>Six independent stores, one cart and one checkout.</p><Link className="btn-solid" to="/shop">Shop the collection</Link></div>
  {p&&<div className="show"><AnimatePresence mode="wait"><motion.div key={p.id} initial={{opacity:0,x:80,rotate:6}} animate={{opacity:1,x:0,rotate:0}} exit={{opacity:0,x:-60}} transition={{duration:.6}}><Link to={`/product/${p.id}`}><Img loading="eager" src={`/images/banners/${slug(p.cat)}.webp`} alt={p.name}/><span>{p.name}, ${p.price}</span></Link></motion.div></AnimatePresence>
   <div>{slides.map((s,n)=><button key={s.id} aria-label={`Show ${s.name}`} className={n===i%slides.length?'on':''} onClick={()=>setI(n)}/>)}</div></div>}</section>
 <h2>Trending collections</h2><div className="cats">{cats.map(c=>{const x=products.find(q=>q.cat===c);return <Link key={c} to={shop('cat',c)}><Img src={`/images/categories/${slug(c)}.webp`} alt={c}/><b>{c}</b></Link>})}</div>
 <h2>Best sellers</h2><Grid items={best.slice(0,4)}/>
 <div className="banner"><Img className="art" src="/images/banners/watches.webp" alt="Watch collection"/><h2>The watch edit</h2><p>Classic dials and everyday steel from Meridian.</p><Link to="/store/Meridian">Visit the store</Link></div>
 <h2>Exclusive deals</h2><Grid items={deals.slice(0,4)}/>
 <h2>Featured vendors</h2><div className="tiles">{uniq(products,'vendor').map(v=><Link key={v} to={`/store/${encodeURIComponent(v)}`}><b>{v}</b><span className="muted">{products.filter(x=>x.vendor===v).length} products</span></Link>)}</div>
 <h2>Shop by brand</h2><div className="brands">{uniq(products,'brand').slice(0,12).map(b=><Link key={b} to={shop('brand',b)}>{b}</Link>)}</div>
 <h2>New arrivals</h2><Grid items={[...products].sort((a,b)=>b.id-a.id).slice(0,4)}/>
 <div className="banner orange"><h2>Open your store on MULTIVEND</h2><Link className="btn-line" to="/sell">Apply to sell</Link></div></>}
export function Shop({wishOnly}){const {products,wish}=useStore(),[q,setQ]=useSearchParams(),[sort,setSort]=useState('popular'),[show,setShow]=useState(12)
 const get=k=>q.get(k)||''
 const put=(k,v)=>{const n=new URLSearchParams(q);v?n.set(k,v):n.delete(k);setQ(n,{replace:true});setShow(12)}
 const by={popular:(a,b)=>b.rating-a.rating,low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price,new:(a,b)=>b.id-a.id}
 const list=products.filter(p=>(!wishOnly||wish.includes(p.id))&&(!get('cat')||p.cat===get('cat'))&&(!get('brand')||p.brand===get('brand'))&&p.rating>=+get('stars')&&(!get('max')||p.price<=+get('max'))&&(!get('avail')||p.stock>0)&&`${p.name} ${p.brand}`.toLowerCase().includes(get('q').toLowerCase())).sort(by[sort])
 const Sel=(k,label,opts)=><select className="form-select" aria-label={label} value={get(k)} onChange={e=>put(k,e.target.value)}><option value="">{label}</option>{opts.map(([v,t=v])=><option key={v} value={v}>{t}</option>)}</select>
 return <><h2>{wishOnly?'Your wishlist':'Shop'}</h2><div className="filters"><input className="form-control" placeholder="Search products or brands" value={get('q')} onChange={e=>put('q',e.target.value)}/>
  {Sel('cat','All categories',uniq(products,'cat').map(c=>[c]))}{Sel('brand','All brands',uniq(products,'brand').map(c=>[c]))}{Sel('max','Any price',[25,100,500,2000].map(n=>[n,'Up to $'+n]))}{Sel('stars','Any rating',[[3,'3 stars and up'],[4,'4 stars and up']])}{Sel('avail','Any availability',[['1','In stock']])}
  <select className="form-select" aria-label="Sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="popular">Popularity</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="new">Newest</option></select></div>
  <p className="muted">{list.length} products</p><Grid items={list.slice(0,show)}/>{list.length>show&&<button className="btn-solid mt-4" onClick={()=>setShow(show+12)}>Load more</button>}</>}
function Detail({p}){const {products,add}=useStore(),[n,setN]=useState(1),[img,setImg]=useState(p.image)
 return <><div className="detail"><div><div className="stage zoom" onMouseMove={e=>{const r=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty('--o',`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`)}}><Img src={img} alt={p.name}/></div>
  <div className="thumbs">{p.images?.map(s=><button key={s} aria-label="View photo" onClick={()=>setImg(s)}><Img src={s} alt=""/></button>)}</div></div>
  <div><h1>{p.name}</h1><Rating p={p}/><Price p={p}/><p>{p.desc}</p><p>Brand: {p.brand}. Sold by <Link to={`/store/${encodeURIComponent(p.vendor)}`}><u>{p.vendor}</u></Link>. {p.stock?`${p.stock} in stock.`:'Sold out.'}</p>
  <input type="number" aria-label="Quantity" className="form-control qty" min="1" max={p.stock} value={n} onChange={e=>setN(Math.max(1,+e.target.value|0))}/><button className="btn-solid" disabled={!p.stock} onClick={()=>add(p,n)}>Add to cart</button></div></div>
 {p.reviews?.length>0&&<><h2>Reviews</h2>{p.reviews.map(([who,r,t])=><div className="line" key={who+t}><span><b>{who}</b>, {r}/5<br/>{t}</span></div>)}</>}
 <h2>Related products</h2><Grid items={products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4)}/></>}
export function Product(){const {products}=useStore(),{id}=useParams(),p=products.find(x=>x.id===+id)
 return p?<Detail key={id} p={p}/>:<p>This product is no longer listed. <Link to="/shop">Back to shop</Link></p>}
