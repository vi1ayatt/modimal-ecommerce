import {useEffect,useState} from 'react'
import './App.css'
import './Pages.css'
import {api} from './lib/api'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'
import HomePage from './pages/HomePage'
import ListingPage from './pages/ListingPage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import AccountPage from './pages/AccountPage'
import ContentPage from './pages/ContentPage'
import CollectionIndexPage from './pages/CollectionIndexPage'
import CategoriesPage from './pages/CategoriesPage'
import WishlistPage from './pages/WishlistPage'
import BundlesPage from './pages/BundlesPage'
import BundleDetailPage from './pages/BundleDetailPage'

const readRoute=()=>({pathname:decodeURI(window.location.pathname),query:new URLSearchParams(window.location.search).get('q')||''})
const loadCatalog=async()=>{
 const first=await api('/api/products?limit=100')
 const products=[...(first.data||[])]
 for(let page=2;page<=(first.pagination?.totalPages||1);page++){
  const next=await api(`/api/products?limit=100&page=${page}`)
  products.push(...(next.data||[]))
 }
 return products
}

export default function App(){
 const [route,setRoute]=useState(readRoute)
 const [products,setProducts]=useState([])
 const [categories,setCategories]=useState([])
 const [collections,setCollections]=useState([])
 const [dataError,setDataError]=useState('')
 const [loading,setLoading]=useState(true)

 useEffect(()=>{
  const update=()=>setRoute(readRoute())
  window.addEventListener('popstate',update)
  const handleLink=(event)=>{
   const link=event.target.closest('a[href]')
   if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
   const url=new URL(link.href,window.location.href)
   if(url.origin!==window.location.origin||!url.pathname.startsWith('/'))return
   event.preventDefault()
   if(url.pathname===window.location.pathname&&url.search===window.location.search){window.scrollTo({top:0,behavior:'smooth'});return}
   window.history.pushState({},'',url.pathname+url.search)
   setRoute(readRoute());window.scrollTo({top:0,behavior:'instant'})
  }
  document.addEventListener('click',handleLink)
  return()=>{window.removeEventListener('popstate',update);document.removeEventListener('click',handleLink)}
 },[])

 useEffect(()=>{
  let active=true
  Promise.allSettled([
   loadCatalog(),api('/api/categories'),api('/api/collections'),
  ]).then(([productResult,categoryResult,collectionResult])=>{
   if(!active)return
   if(productResult.status==='fulfilled')setProducts(productResult.value)
   else setDataError(productResult.reason.message)
   if(categoryResult.status==='fulfilled')setCategories(categoryResult.value.data||[])
   if(collectionResult.status==='fulfilled')setCollections(collectionResult.value.data||[])
  }).finally(()=>active&&setLoading(false))
  return()=>{active=false}
 },[])

 const {pathname,query}=route
 const parts=pathname.split('/').filter(Boolean)
 const type=parts[0]||'home',slug=parts[1]||''
 const product=type==='products'?products.find(item=>item.slug===slug):null
 let page
 if(type==='home')page=<HomePage products={products} categories={categories} collections={collections}/>
 else if(type==='products')page=loading&&!product?<main className="page-shell page-message"><h1>Finding your piece…</h1></main>:<ProductPage key={product?._id||slug} product={product} products={products}/>
 else if(type==='collections'&&slug)page=<ListingPage products={products} categories={categories} collections={collections} pathname={pathname} query={query}/>
 else if(type==='collections')page=<CollectionIndexPage collections={collections} products={products}/>
 else if(type==='categories'&&slug)page=<ListingPage products={products} categories={categories} collections={collections} pathname={pathname} query={query}/>
 else if(type==='categories')page=<CategoriesPage categories={categories} products={products}/>
 else if(type==='search')page=<ListingPage products={products} categories={categories} collections={collections} pathname={pathname} query={query}/>
 else if(type==='cart')page=<CartPage/>
 else if(type==='account')page=<AccountPage/>
 else if(type==='wishlist')page=<WishlistPage products={products}/>
 else if(type==='bundles'&&slug)page=<BundleDetailPage slug={slug}/>
 else if(type==='bundles')page=<BundlesPage products={products}/>
 else if(type==='pages')page=<ContentPage slug={slug}/>
 else page=<main className="page-shell page-message"><span className="eyebrow">404 — PAGE NOT FOUND</span><h1>Let’s find something lovely.</h1><a className="dark-button" href="/collections/all">Shop all</a></main>

 return <div className="storefront"><SiteHeader categories={categories} collections={collections}/>{dataError&&products.length===0&&!loading&&<div className="api-status" role="status">The catalogue could not load. Please check the API connection and refresh.</div>}{page}<SiteFooter categories={categories} collections={collections}/></div>
}
