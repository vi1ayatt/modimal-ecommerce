import { imageUrl } from '../lib/api'
import Icon from '../components/Icon'
export default function CollectionIndexPage({collections,products}){
  return <main className="page-shell collections-index"><span className="eyebrow">EXPLORE THE MODIMAL EDIT</span><h1>Collections</h1><p className="collections-intro">Thoughtful edits to help you find the pieces that feel like you.</p><div className="collection-index-grid">{collections.filter((item)=>item.slug!=='bundles').map((item,index)=><a className={`collection-index-card category-tone-${index%4}`} href={`/collections/${item.slug}`} key={item.slug}><img src={imageUrl(item.headerImage||item.image||products[index]?.images?.[0])} alt={item.name} loading="lazy"/><span><small>THE COLLECTION</small><strong>{item.name}</strong><b>Explore <Icon name="arrow" size={15}/></b></span></a>)}</div></main>
}
