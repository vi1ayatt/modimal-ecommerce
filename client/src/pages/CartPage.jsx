import { useState } from 'react'
import { api, cartRead, cartWrite, formatPrice, imageUrl } from '../lib/api'

export default function CartPage() {
  const [items,setItems]=useState(cartRead)
  const [error,setError]=useState('')
  const [complete,setComplete]=useState('')
  const total=items.reduce((sum,item)=>sum+(item.product.finalPrice??item.product.price)*item.quantity,0)
  const update=(next)=>{setItems(next);cartWrite(next)}
  const checkout=async()=>{
    setError('')
    if(!localStorage.getItem('modimal_token')){window.location.href='/account?next=%2Fcart';return}
    try{const result=await api('/api/payment/checkout',{method:'POST',body:JSON.stringify({paymentMethod:'demo',items:items.map((item)=>({productId:item.product._id,quantity:item.quantity}))})});setComplete(result.message||'Order completed.');update([])}catch(exception){setError(exception.message)}
  }
  if(complete)return <main className="page-shell"><div className="page-message"><span className="eyebrow">THANK YOU</span><h1>Your order is confirmed.</h1><p>{complete}</p><a className="dark-button" href="/collections/all">Continue shopping</a></div></main>
  return <main className="page-shell cart-page"><div className="breadcrumb"><a href="/">Home</a><span>/</span><span>Your bag</span></div><div className="page-title-row"><div><span className="eyebrow">YOUR EDIT</span><h1>Your bag</h1></div><span>{items.reduce((sum,item)=>sum+item.quantity,0)} items</span></div>
    {!items.length?<div className="empty-cart"><h2>Your bag is waiting for something lovely.</h2><p>Explore considered essentials for everyday.</p><a className="dark-button" href="/collections/all">Continue shopping</a><p className="cart-account-link">Already have an account? <a href="/account">Sign in</a></p></div>:<div className="cart-layout"><section className="cart-items">{items.map((item,index)=><article className="cart-item" key={`${item.product._id}-${item.size}-${index}`}><a href={`/products/${item.product.slug}`} className="cart-image"><img src={imageUrl(item.product.images?.[0])} alt={item.product.name}/></a><div className="cart-item-info"><a href={`/products/${item.product.slug}`}>{item.product.name}</a><span>{item.size&&`Size: ${item.size}`}</span><div className="cart-quantity"><button onClick={()=>update(items.map((entry,i)=>i===index?{...entry,quantity:Math.max(1,entry.quantity-1)}:entry))}>−</button><span>{item.quantity}</span><button onClick={()=>update(items.map((entry,i)=>i===index?{...entry,quantity:entry.quantity+1}:entry))}>+</button><button className="remove-item" onClick={()=>update(items.filter((_,i)=>i!==index))}>Remove</button></div></div><b className="cart-item-price">{formatPrice((item.product.finalPrice??item.product.price)*item.quantity)}</b></article>)}</section><aside className="order-summary"><h2>Order summary</h2><div><span>Subtotal</span><span>{formatPrice(total)}</span></div><div><span>Shipping</span><span>{total>=150?'Complimentary':'Calculated at checkout'}</span></div><div className="summary-total"><span>Total</span><b>{formatPrice(total)}</b></div><p>Taxes included. Shipping calculated at checkout.</p><button className="add-to-bag" onClick={checkout}>Continue to checkout</button><a href="/collections/all">Continue shopping</a><small>Checkout uses the store’s demo payment endpoint. No card details are collected.</small></aside></div>}{error&&<p className="form-error">{error}</p>}
  </main>
}
