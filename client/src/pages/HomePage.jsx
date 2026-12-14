import ProductCard from '../components/ProductCard'
import { imageUrl } from '../lib/api'
import Icon from '../components/Icon'

export default function HomePage({ products, categories, collections }) {
  const hero = products.slice(0, 2)
  return <main className="home-page">
    <section className="editorial-hero home-hero" aria-label="New season collection">
      {hero.length >= 2 ? <>
        {hero.map((product, index) => <a className={`hero-image hero-image-${index ? 'right' : 'left'}`} href={`/products/${product.slug}`} key={product._id}><img src={imageUrl(product.images?.[0])} alt={product.name} /><div className="hero-caption"><span>{index ? 'CONSCIOUSLY CRAFTED' : '01 / THE NEW SEASON'}</span><span className="hero-caption-link">{index ? 'Discover the collection' : 'New perspectives for spring'} <Icon name="arrow" size={16} /></span></div></a>)}
        <div className="hero-title"><span>MODIMAL — SPRING / SUMMER</span><h1>Live lightly.</h1><a href="/collections/new-in" className="hero-link">Explore the collection <Icon name="arrow" size={16} /></a></div>
      </> : <div className="hero-empty"><span>MODIMAL — SPRING / SUMMER</span><h1>Live lightly.</h1><p>Timeless pieces, made with care.</p></div>}
    </section>
    <section className="home-intro"><span className="eyebrow">MADE TO BE WORN, AND WORN AGAIN</span><p>Considered clothing for a life well lived.<br/>Natural fabrics, easy silhouettes, and a little more meaning in every choice.</p><a href="/pages/our-approach">Discover our approach <Icon name="arrow" size={15}/></a></section>
    <section className="home-section shop-by-category"><div className="section-heading"><div><span className="eyebrow">FIND YOUR EVERYDAY</span><h2>Shop by category</h2></div><a href="/collections/all">View all <Icon name="arrow" size={15}/></a></div><div className="category-cards">{categories.map((category,index)=><a className={`category-card category-tone-${index%4}`} key={category.slug} href={`/categories/${category.slug}`}><img src={imageUrl(category.image || products[index]?.images?.[0])} alt={category.name} loading="lazy"/><span>{category.name}<Icon name="arrow" size={15}/></span></a>)}</div></section>
    <section className="home-section home-new-in"><div className="section-heading"><div><span className="eyebrow">JUST ARRIVED</span><h2>New in</h2><p>Fresh favourites, made for every day.</p></div><a href="/collections/new-in">Shop new arrivals <Icon name="arrow" size={15}/></a></div><div className="product-grid home-product-grid">{products.filter((product)=>product.collections?.includes('new-in')||product.isNew).slice(0,4).map((product,index)=><ProductCard key={product._id} product={product} index={index}/>)}</div></section>
    <section className="modiweek-feature"><img src={imageUrl(collections.find((item)=>item.slug==='modiweek')?.headerImage || products[2]?.images?.[0])} alt="Modiweek collection"/><div><span className="eyebrow">A LOOK FOR EVERY DAY</span><h2>Meet Modiweek</h2><p>Seven days, seven ways to make getting dressed feel easy.</p><a href="/collections/modiweek" className="dark-button">Explore Modiweek <Icon name="arrow" size={15}/></a></div></section>
    <section className="home-section home-best-sellers"><div className="section-heading"><div><span className="eyebrow">THE PIECES YOU LOVE</span><h2>Best sellers</h2></div><a href="/collections/best-seller">Shop best sellers <Icon name="arrow" size={15}/></a></div><div className="product-grid home-product-grid">{products.filter((product)=>product.collections?.includes('best-seller')||product.isBestSeller).slice(0,4).map((product,index)=><ProductCard key={product._id} product={product} index={index}/>)}</div></section>
    <section className="values-strip"><div><span>01</span><h3>Natural by nature</h3><p>Comfort in every fibre.</p></div><div><span>02</span><h3>Made with intention</h3><p>Better choices, considered.</p></div><div><span>03</span><h3>Designed for real life</h3><p>Pieces that stay in rotation.</p></div></section>
  </main>
}
