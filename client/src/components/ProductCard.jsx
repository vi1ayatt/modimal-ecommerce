import { useState } from 'react'
import { formatPrice, imageUrl } from '../lib/api'
import Icon from './Icon'

export default function ProductCard({ product, index = 0 }) {
  const [liked, setLiked] = useState(() => (JSON.parse(localStorage.getItem('modimal_wishlist') || '[]')).includes(product._id))
  const image = product.images?.[0] || product.productImages?.[0] || product.colorVariants?.[0]?.images?.[0]
  const toggleWishlist = () => {
    const current = JSON.parse(localStorage.getItem('modimal_wishlist') || '[]')
    const next = liked ? current.filter((id) => id !== product._id) : [...current, product._id]
    localStorage.setItem('modimal_wishlist', JSON.stringify(next))
    setLiked(!liked)
  }
  return <article className="product-card">
    <a className={`product-image tone-${index % 5}`} href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
      {image && <img src={imageUrl(image)} alt={product.name} loading="lazy" />}
      {(product.isNew || product.isBestSeller) && <span className="product-badge">{product.isNew ? 'NEW' : 'BEST SELLER'}</span>}
    </a>
    <button className={`product-heart ${liked ? 'liked' : ''}`} onClick={toggleWishlist} aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}><Icon name="heart" /></button>
    <div className="product-info"><a href={`/products/${product.slug}`} className="product-name">{product.name}</a><span className="product-price">{formatPrice(product.finalPrice ?? product.price, product.currency)}</span></div>
    <div className="product-colors">{(product.colorOptions?.length ? product.colorOptions : product.colorVariants || []).slice(0, 5).map((color, i) => <span key={`${color.name}-${i}`} title={color.name} style={{ background: color.hex || '#c7c8c0' }} />)}{product.colorVariants?.length > 5 && <small>+{product.colorVariants.length - 5}</small>}</div>
  </article>
}
