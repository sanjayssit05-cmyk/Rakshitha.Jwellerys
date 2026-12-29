import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'

const menuGroups = [
  { title: 'BY COLLECTION', links: [['Gold jewellery','Gold'],['Diamond jewellery','Diamond'],['Bridal heirlooms','Bridal'],['All creations','All']] },
  { title: 'BY MOMENT', links: [['The wedding edit','Bridal'],['Festive favourites','Gold'],['Everyday elegance','Gold'],['Gifts to treasure','Diamond']] },
  { title: 'THE RAKSHITHA PROMISE', note: 'Hallmarked pieces, crafted with care and made to become part of your story.', links: [['Visit our showroom','Contact']] },
]

export default function Navbar({ cartCount, wishlistCount, onSearch, onCart, onWishlist, onCollection }) {
  const [open, setOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const choose = category => { setMenuOpen(false); setOpen(false); onCollection(category) }
  return <>
    <div className="announcement"><span>✧ &nbsp; A little more sparkle, on us</span><span className="announcement-offer">Complimentary insured delivery on orders over ₹25,000</span><a href="/#contact">Speak to a jewellery advisor &nbsp;↗</a></div>
    <header className="site-header"><div className="nav-shell">
      <button className="icon-button mobile-menu" aria-label="Toggle menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <nav className={`nav-links ${open ? 'nav-open' : ''}`}>
        <NavLink to="/" onClick={() => setOpen(false)}>Home</NavLink>
        <button className={`nav-shop ${menuOpen?'is-open':''}`} onClick={()=>setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>Jewellery <ChevronDown size={13}/></button>
        <a href="/#collections" onClick={() => setOpen(false)}>Collections</a>
        <a href="/#bridal" onClick={() => setOpen(false)}>Wedding edit</a>
        <a href="/#our-story" onClick={() => setOpen(false)}>Our story</a>
      </nav>
      <Link className="brandmark" to="/" aria-label="Rakshitha Jewellery home"><span className="brand-symbol">R<span>✧</span></span><span className="brand-name">RAKSHITHA<small>JEWELLERY · EST. 1998</small></span></Link>
      <div className="nav-actions"><button className="icon-button" aria-label="Search products" onClick={() => setSearchOpen(!searchOpen)}><Search/></button><button className="icon-button action-count" aria-label="Wishlist" onClick={onWishlist}><Heart/><i>{wishlistCount}</i></button><button className="icon-button action-count" aria-label="Shopping bag" onClick={onCart}><ShoppingBag/><i>{cartCount}</i></button></div>
      {menuOpen&&<div className="mega-menu">{menuGroups.map(group=><div className="mega-column" key={group.title}><span className="eyebrow">{group.title}</span>{group.note&&<p>{group.note}</p>}{group.links.map(([label,category])=><button key={label} onClick={()=>category==='Contact'?(setMenuOpen(false),document.querySelector('#contact')?.scrollIntoView({behavior:'smooth'})):choose(category)}>{label}<span>↗</span></button>)}</div>)}<button className="mega-close" aria-label="Close menu" onClick={()=>setMenuOpen(false)}><X size={16}/></button></div>}
    </div>{searchOpen&&<form className="search-bar" onSubmit={e=>{e.preventDefault();onSearch(e.currentTarget.elements.search.value);setSearchOpen(false)}}><Search size={17}/><input autoFocus name="search" placeholder="Search necklaces, bangles, bridal jewellery…"/><button type="button" onClick={()=>setSearchOpen(false)}>Close</button></form>}</header>
  </>
}
