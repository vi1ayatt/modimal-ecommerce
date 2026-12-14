import { useState } from 'react'
import ProductCard from '../components/ProductCard'
import Icon from '../components/Icon'
import { imageUrl } from '../lib/api'

const titleCase = (value='') => value.replace(/-/g,' ').replace(/\b\w/g,(letter)=>letter.toUpperCase())

export default function ListingPage({ products, categories, collections, pathname, query }) {
  const [filtersOpen,setFiltersOpen]=useState(false)
  const [expanded,setExpanded]=useState('')
  const [selectedSize,setSelectedSize]=useState('')
  const [selectedColor,setSelectedColor]=useState('')
  const [selectedMaterial,setSelectedMaterial]=useState('')
  const [sort,setSort]=useState('newest')
  const [grid,setGrid]=useState(4)
  const parts=pathname.split('/').filter(Boolean)
  const isSearch=parts[0]==='search'
  const isCategory=parts[0]==='categories'
  const slug=parts[1]
  const day=parts[2]
  const category=categories.find((item)=>item.slug===slug)
  const collection=collections.find((item)=>item.slug===slug)
  const title=isSearch?'Search results':isCategory?(category?.name||titleCase(slug)):slug==='all'?'Shop all':`${collection?.name||titleCase(slug)}${day?` · ${titleCase(day)}`:''}`
  const description=isSearch?`Showing pieces that match “${query}”.`:category?.description||collection?.description||'Thoughtful essentials for a wardrobe that feels like you.'
  const dayFeature=collection?.items?.find((item)=>item.slug===day)
  const heroImage=dayFeature?.headerImage||dayFeature?.image||collection?.headerImage||collection?.image||category?.image
  const colors=[...new Set(products.flatMap((item)=>[...(item.colorOptions||[]).map((color)=>color.name),...(item.colors||[])]))]
  const sizes=[...new Set(products.flatMap((item)=>item.sizes||[]))]
  const materials=[...new Set(products.map((item)=>item.material).filter(Boolean))]
  let visible=products.filter((product)=>{
      const matchSearch=!isSearch||product.name?.toLowerCase().includes(query.toLowerCase())
      const matchCategory=!isCategory||product.category===slug
      const matchCollection=isCategory||slug==='all'||isSearch||product.collections?.includes(slug)
      const matchDay=!day||product.modiweekDays?.includes(day)
      const matchSize=!selectedSize||product.sizes?.includes(selectedSize)
      const matchColor=!selectedColor||[...(product.colors||[]),...(product.colorOptions||[]).map((color)=>color.name)].some((color)=>color.toLowerCase()===selectedColor.toLowerCase())
      const matchMaterial=!selectedMaterial||product.material===selectedMaterial
      return matchSearch&&matchCategory&&matchCollection&&matchDay&&matchSize&&matchColor&&matchMaterial
    })
  if(sort==='price_asc')visible=[...visible].sort((a,b)=>(a.finalPrice??a.price)-(b.finalPrice??b.price))
  if(sort==='price_desc')visible=[...visible].sort((a,b)=>(b.finalPrice??b.price)-(a.finalPrice??a.price))
  if(sort==='name_asc')visible=[...visible].sort((a,b)=>a.name.localeCompare(b.name))
  if(sort==='newest')visible=[...visible].sort((a,b)=>new Date(b.createdAt||0)-new Date(a.createdAt||0))
  const groups=[{label:'Size',key:'size',values:sizes,selected:selectedSize,set:selectedSize=>setSelectedSize(selectedSize)},{label:'Color',key:'color',values:colors,selected:selectedColor,set:selectedColor=>setSelectedColor(selectedColor)},{label:'Fabric',key:'fabric',values:materials,selected:selectedMaterial,set:selectedMaterial=>setSelectedMaterial(selectedMaterial)}]
  const filterContent=(compact=false)=><div className={`filter-list ${compact?'filter-list-compact':''}`}>
    <div className="filter-section"><button className="filter-heading" onClick={()=>setExpanded(expanded==='sort'?'':'sort')}><span>Sort By</span><span className="filter-plus">{expanded==='sort'?'−':'+'}</span></button>{expanded==='sort'&&<div className="filter-options">{[['newest','Newest'],['price_asc','Price: Low to High'],['price_desc','Price: High to Low'],['name_asc','Name: A to Z']].map(([value,label])=><button className={`sort-option ${sort===value?'selected':''}`} key={value} onClick={()=>setSort(value)}>{label}</button>)}</div>}</div>
    {groups.map((group)=><div className="filter-section" key={group.key}><button className="filter-heading" onClick={()=>setExpanded(expanded===group.key?'':group.key)}><span>{group.label}</span><span className="filter-plus">{expanded===group.key?'−':'+'}</span></button>{expanded===group.key&&<div className="filter-options">{group.values.map((value)=><label className="check-option" key={value}><input type="checkbox" checked={group.selected===value} onChange={()=>group.set(group.selected===value?'':value)}/><span>{value}</span></label>)}</div>}</div>)}
    <div className="filter-section"><button className="filter-heading" onClick={()=>setExpanded(expanded==='collection'?'':'collection')}><span>Collection</span><span className="filter-plus">{expanded==='collection'?'−':'+'}</span></button>{expanded==='collection'&&<div className="filter-options">{collections.map((item)=><a className="sort-option" key={item.slug} href={item.slug==='bundles'?'/bundles':`/collections/${item.slug}`}>{item.name}</a>)}</div>}</div>
  </div>
  return <main className="listing-page">
    {heroImage&&<section className="listing-hero"><img src={imageUrl(heroImage)} alt={title}/><div><span className="eyebrow">THE MODIMAL EDIT</span><h1>{title}</h1><p>{description}</p></div></section>}
    <section className="catalog">
      <div className="breadcrumb"><a href="/">Home</a><span>/</span>{isCategory&&<><a href="/categories">Categories</a><span>/</span></>}<span>{title}</span></div>
      <div className="catalog-intro"><div><span className="eyebrow">{isSearch?'YOUR SEARCH':'THE MODIMAL EDIT'}</span><h1>{title}</h1><p>{description}</p></div><span className="result-count">{visible.length} pieces</span></div>
      {slug==='modiweek'&&!isCategory&&!isSearch&&<nav className="day-nav" aria-label="Modiweek days"><a className={!day?'selected':''} href="/collections/modiweek">All days</a>{['sunday','monday','tuesday','wednesday','thursday','friday','saturday'].map((name)=><a className={day===name?'selected':''} href={`/collections/modiweek/${name}`} key={name}>{titleCase(name)}</a>)}</nav>}
      <div className="catalog-toolbar"><button className="mobile-filter-button" onClick={()=>setFiltersOpen(true)}><Icon name="filter" size={17}/> Filter & Sort</button><span className="desktop-result-count">{visible.length} pieces</span><label className="sort-select">Sort: <select value={sort} onChange={(event)=>setSort(event.target.value)}><option value="newest">Newest</option><option value="price_asc">Price: Low to High</option><option value="price_desc">Price: High to Low</option><option value="name_asc">Name: A to Z</option></select></label><div className="grid-toggle"><button className={`grid-view ${grid===4?'active':''}`} onClick={()=>setGrid(4)} aria-label="Four column grid"><i/><i/><i/><i/></button><button className={`grid-view ${grid===2?'active':''}`} onClick={()=>setGrid(2)} aria-label="Two column grid"><i/><i/></button></div></div>
      <div className="catalog-layout"><aside className="desktop-filters">{filterContent()}</aside><div className="product-area">{visible.length?<div className={`product-grid grid-${grid}`}>{visible.map((product,index)=><ProductCard key={product._id} product={product} index={index}/>)}</div>:<div className="empty-state">No pieces found. Try another selection.</div>}</div></div>
    </section>
    {filtersOpen&&<div className="filter-overlay" onClick={()=>setFiltersOpen(false)}><section className="filter-drawer" role="dialog" aria-modal="true" aria-label="Filters" onClick={(event)=>event.stopPropagation()}><div className="drawer-header"><h2>Filters</h2><button className="icon-button" onClick={()=>setFiltersOpen(false)} aria-label="Close filters"><Icon name="close"/></button></div>{filterContent(true)}<div className="drawer-actions"><button onClick={()=>{setSelectedSize('');setSelectedColor('');setSelectedMaterial('');setSort('newest')}}>Clear all</button><button className="apply-filters" onClick={()=>setFiltersOpen(false)}>Show {visible.length} pieces</button></div></section></div>}
  </main>
}
