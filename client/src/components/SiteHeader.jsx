import { useEffect, useState } from 'react'
import { cartRead } from '../lib/api'
import Icon from './Icon'

export default function SiteHeader({ categories = [], collections = [] }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [cartCount, setCartCount] = useState(() => cartRead().reduce((sum, item) => sum + item.quantity, 0))
  useEffect(() => {
    const update = () => setCartCount(cartRead().reduce((sum, item) => sum + item.quantity, 0))
    window.addEventListener('modimal:cart', update)
    window.addEventListener('storage', update)
    return () => { window.removeEventListener('modimal:cart', update); window.removeEventListener('storage', update) }
  }, [])
  const goSearch = (event) => {
    event.preventDefault()
    if (search.trim()) window.location.href = `/search?q=${encodeURIComponent(search.trim())}`
  }
  return <>
    <div className="announcement"><span>Free shipping on orders over $150</span><span className="announcement-right">Sustainably made, thoughtfully worn.</span></div>
    <header className="site-header">
      <button className="mobile-menu icon-button" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Icon name="menu" /></button>
      <a href="/" className="wordmark">modimal<span>®</span><small>FASHION FOR THE FUTURE</small></a>
      <nav className="main-nav" aria-label="Main navigation"><a href="/collections/all">Shop</a><a href="/collections/new-in">New In</a><a href="/collections">Collections</a><a href="/pages/sustainability">Sustainability</a></nav>
      <div className="header-actions"><button className="icon-button search-trigger" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}><Icon name="search" /></button><a className="icon-button account-trigger" aria-label="Account" href="/account"><Icon name="user" /></a><a className="icon-button wishlist-trigger" aria-label="Wishlist" href="/wishlist"><Icon name="heart" /></a><a className="icon-button bag-trigger" aria-label={`Shopping bag, ${cartCount} items`} href="/cart"><Icon name="bag" /><span className="bag-count">{cartCount}</span></a></div>
    </header>
    {searchOpen && <form className="search-bar" onSubmit={goSearch}><Icon name="search" /><input autoFocus placeholder="Search the collection" value={search} onChange={(event) => setSearch(event.target.value)} /><button type="button" onClick={() => { setSearchOpen(false); setSearch('') }} aria-label="Close search"><Icon name="close" /></button></form>}
    <nav className="category-nav" aria-label="Shop collections"><a href="/collections">Collection</a>{collections.slice(0, 5).map((collection) => <a key={collection.slug} href={collection.slug==='bundles'?'/bundles':`/collections/${collection.slug}`}>{collection.name}</a>)}<a href="/categories">Categories</a><a href="/bundles">Bundles</a></nav>
    {menuOpen && <div className="site-menu-scrim" onClick={() => setMenuOpen(false)}><nav className="site-menu" aria-label="Shop menu" onClick={(event) => event.stopPropagation()}><div className="menu-top"><a href="/" className="wordmark" onClick={() => setMenuOpen(false)}>modimal<span>®</span></a><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><Icon name="close" /></button></div><h3>Collections</h3>{collections.map((item) => <a key={item.slug} href={item.slug==='bundles'?'/bundles':`/collections/${item.slug}`} onClick={() => setMenuOpen(false)}>{item.name}<Icon name="arrow" size={15} /></a>)}<a href="/bundles" onClick={() => setMenuOpen(false)}>Bundles<Icon name="arrow" size={15} /></a><h3>Categories</h3>{categories.map((item) => <a key={item.slug} href={`/categories/${item.slug}`} onClick={() => setMenuOpen(false)}>{item.name}<Icon name="arrow" size={15} /></a>)}<a href="/categories" onClick={() => setMenuOpen(false)}>Shop all categories<Icon name="arrow" size={15} /></a><a href="/pages/about" onClick={() => setMenuOpen(false)}>About Modimal</a><a href="/pages/contact" onClick={() => setMenuOpen(false)}>Contact us</a></nav></div>}
  </>
}
