import {useEffect,useState} from 'react'
import {api,formatPrice,imageUrl} from '../lib/api'
import ProductCard from '../components/ProductCard'
export default function BundleDetailPage({slug}){
 const [bundle,setBundle]=useState(null);const [error,setError]=useState('')
 useEffect(()=>{api(`/api/bundles/slug/${slug}`).then(result=>setBundle(result.data)).catch(reason=>setError(reason.message))},[slug])
 if(!bundle)return <main className="page-shell page-message"><h1>{error||'Loading this edit…'}</h1><a className="dark-button" href="/bundles">Explore bundles</a></main>
 return <main className="page-shell bundle-detail"><div className="breadcrumb"><a href="/">Home</a><span>/</span><a href="/bundles">Bundles</a><span>/</span><span>{bundle.name}</span></div><section className="bundle-detail-hero"><img src={imageUrl(bundle.images?.[0])} alt={bundle.name}/><div><span className="eyebrow">THE MODIMAL EDIT</span><h1>{bundle.name}</h1><p>{bundle.description}</p><b>{formatPrice(bundle.finalPrice??bundle.price)}</b><p>Thoughtfully put together for effortless everyday wear.</p></div></section>{bundle.products?.length>0&&<section className="home-section"><div className="section-heading"><div><span className="eyebrow">IN THIS EDIT</span><h2>Pieces in this set</h2></div></div><div className="product-grid grid-4">{bundle.products.filter(item=>item.product).map((item,index)=><ProductCard key={item.productId} product={item.product} index={index}/>)}</div></section>}</main>
}
