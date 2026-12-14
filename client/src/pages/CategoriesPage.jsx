import {imageUrl} from '../lib/api'
export default function CategoriesPage({categories,products}){
 return <main className="page-shell collections-index"><span className="eyebrow">FIND YOUR EVERYDAY</span><h1>Shop by category</h1><p className="collections-intro">Thoughtful essentials, arranged for the way you dress.</p><div className="collection-index-grid">{categories.map((item,index)=><a className={`collection-index-card category-tone-${index%4}`} href={`/categories/${item.slug}`} key={item.slug}><img src={imageUrl(item.image||products[index]?.images?.[0])} alt={item.name}/><span><small>THE CATEGORY</small><strong>{item.name}</strong><b>Shop category →</b></span></a>)}</div></main>
}
