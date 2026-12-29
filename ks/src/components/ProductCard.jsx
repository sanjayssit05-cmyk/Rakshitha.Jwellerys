import { Heart, ArrowUpRight, ShoppingBag } from 'lucide-react'
import { formatPrice, imageUrl } from '../data/products'

export default function ProductCard({ product, wished, onWishlist, onView, onAdd }) {
  return <article className="product-card"><button className="product-image" onClick={() => onView(product)} aria-label={`View ${product.name}`}><img src={imageUrl(product.image, 700)} alt={product.name} loading="lazy"/>{product.tag && <span className="product-tag">{product.tag}</span>}<span className="quick-view">Discover piece <ArrowUpRight size={15}/></span></button><button className={`wish-button ${wished ? 'is-wished' : ''}`} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => onWishlist(product.id)}><Heart size={17} fill={wished ? 'currentColor' : 'none'}/></button><div className="product-meta"><div><span className="product-category">{product.purity} &nbsp;·&nbsp; {product.weight}</span><h3>{product.name}</h3><span className="product-craft">{product.craft}</span></div><strong>{formatPrice(product.price)}</strong></div><button className="card-add" onClick={() => onAdd(product)}><ShoppingBag size={14}/> Add to bag</button></article>
}
