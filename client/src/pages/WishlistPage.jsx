import ProductCard from '../components/ProductCard'
export default function WishlistPage({products}){
 const ids=JSON.parse(localStorage.getItem('modimal_wishlist')||'[]')
 const saved=products.filter((product)=>ids.includes(product._id))
 return <main className="page-shell wishlist-page"><span className="eyebrow">YOUR SAVED PIECES</span><h1>Wishlist</h1>{saved.length?<div className="product-grid grid-4">{saved.map((product,index)=><ProductCard key={product._id} product={product} index={index}/>)}</div>:<div className="empty-cart"><h2>Keep the pieces you love close.</h2><p>Your saved pieces will be waiting here.</p><a className="dark-button" href="/collections/all">Explore the collection</a></div>}</main>
}
