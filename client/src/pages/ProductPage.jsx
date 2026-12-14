import { useState } from 'react'
import { cartRead, cartWrite, formatPrice, imageUrl } from '../lib/api'
import Icon from '../components/Icon'
import ProductCard from '../components/ProductCard'

export default function ProductPage({ product, products }) {
  const [imageIndex,setImageIndex]=useState(0)
  const [size,setSize]=useState('')
  const [quantity,setQuantity]=useState(1)
  const [notice,setNotice]=useState('')
  const [expanded,setExpanded]=useState('')
  if(!product)return <main className="page-shell"><div className="page-message"><h1>We could not find that piece.</h1><a className="dark-button" href="/collections/all">Continue shopping</a></div></main>
  const images=product.images?.length?product.images:product.productImages||[]
  const variants=product.colorVariants||[]
  const addToBag=()=>{
    if(product.sizes?.length&&!size){setNotice('Please choose a size first.');return}
    const cart=cartRead(),id=product._id
    const found=cart.find((item)=>item.product._id===id&&item.size===size)
    if(found)found.quantity=Math.min(100,found.quantity+quantity)
    else cart.push({product,size,quantity})
    cartWrite(cart);setNotice('Added to your bag.');
  }
  const sections=[['Description',product.description],['Details',product.productDetailsDescription||product.productDetails?.join('\n')||product.material],['Fit & fabric',[product.fitting,product.material].filter(Boolean).join('\n')],['Shipping & returns',product.shippingAndReturns||'Please see our shipping and returns information.']]
  return <main className="pdp-page">
    <div className="breadcrumb pdp-breadcrumb"><a href="/">Home</a><span>/</span><a href={`/categories/${product.category}`}>{product.category?.replaceAll('-',' ')}</a><span>/</span><span>{product.name}</span></div>
    <div className="pdp-layout"><section className="pdp-gallery"><div className="pdp-thumbnails">{images.map((image,index)=><button className={imageIndex===index?'active':''} key={image} onClick={()=>setImageIndex(index)} aria-label={`Show image ${index+1}`}><img src={imageUrl(image)} alt=""/></button>)}</div><div className="pdp-main-image"><img src={imageUrl(images[imageIndex])} alt={product.name}/><span className="product-badge">{product.isNew?'NEW':product.isBestSeller?'BEST SELLER':'THOUGHTFULLY MADE'}</span></div><div className="pdp-more-images">{images.slice(1,3).map((image,index)=><img src={imageUrl(image)} alt={`${product.name} detail ${index+1}`} key={image}/>)}</div></section>
      <section className="pdp-info"><span className="eyebrow">MODIMAL ESSENTIALS</span><h1>{product.name}</h1><p className="pdp-subtitle">{product.subtitle||product.fitting||'Thoughtfully made for everyday.'}</p><div className="pdp-price">{formatPrice(product.finalPrice??product.price,product.currency)}{product.discountEnabled&&<del>{formatPrice(product.price,product.currency)}</del>}</div><p className="pdp-short-description">{product.description}</p>
        {variants.length>0&&<div className="pdp-colors"><div><span>Color</span><b>{variants.find((variant)=>variant.slug===product.defaultColor)?.name||variants[0].name}</b></div><div className="pdp-swatch-row">{variants.map((variant)=><a key={variant.slug} className={`pdp-swatch ${variant.slug===product.defaultColor?'selected':''}`} href={`/products/${variant.productSlug||product.slug}`} title={variant.name} aria-label={`Choose ${variant.name}`} style={{'--swatch':variant.hex}}></a>)}</div></div>}
        {product.sizes?.length>0&&<div className="pdp-size"><div className="pdp-size-label"><span>Select size</span><a href="/pages/size-guide">Size guide</a></div><div className="size-options">{product.sizes.map((option)=><button className={size===option?'selected':''} onClick={()=>setSize(option)} key={option}>{option}</button>)}</div></div>}
        <div className="pdp-buy-row"><div className="quantity-control"><button onClick={()=>setQuantity(Math.max(1,quantity-1))} aria-label="Decrease quantity">−</button><span>{quantity}</span><button onClick={()=>setQuantity(quantity+1)} aria-label="Increase quantity">+</button></div><button className="add-to-bag" onClick={addToBag}>Add to bag <Icon name="bag" size={17}/></button></div>{notice&&<div className="form-notice" role="status">{notice}</div>}
        <div className="pdp-stock">{product.inStock?'In stock — ready to ship':'Currently unavailable'}</div><div className="pdp-accordions">{sections.map(([label,content])=><div className="pdp-accordion" key={label}><button onClick={()=>setExpanded(expanded===label?'':label)} aria-expanded={expanded===label}>{label}<span>{expanded===label?'−':'+'}</span></button>{expanded===label&&<div className="pdp-accordion-content">{content||'Crafted with care for a wardrobe you will wear again and again.'}</div>}</div>)}</div><div className="pdp-promise"><span>Free shipping over $150</span><span>Thoughtful materials</span><span>Easy returns</span></div>
      </section></div>
    <section className="related-products home-section"><div className="section-heading"><div><span className="eyebrow">KEEP EXPLORING</span><h2>You may also like</h2></div><a href="/collections/all">View all <Icon name="arrow" size={15}/></a></div><div className="product-grid home-product-grid">{products.filter((item)=>item._id!==product._id).slice(0,4).map((item,index)=><ProductCard product={item} index={index} key={item._id}/>)}</div></section>
  </main>
}
