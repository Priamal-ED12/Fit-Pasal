'use client'

import { useState } from 'react'
import ProductCard from './components/ProductCard'

const products = [
  { slug: 'monster-energy', name: 'Monster Energy', type: 'Energy drink · 16 oz can', image: '/products/monster-energy.png', scale: 1.28, tag: 'TOP SELLER' },
  { slug: 'prime-energy', name: 'Prime Energy', type: 'Energy drink · 12 oz can', image: '/products/prime-energy.webp', scale: 1.08, tag: 'NEW STOCK' },
  { slug: 'creatine-monohydrate', name: 'Creatine Monohydrate', type: 'Strength supplement · 500 g', image: '/products/creatine-monohydrate.png', scale: 1, tag: 'BEST VALUE' },
  { slug: 'whey-protein', name: 'Whey Protein', type: 'Protein powder · 5 lb tub', image: '/products/whey-protein.png', scale: .96, tag: '25G PROTEIN' },
  { slug: 'pre-workout', name: 'Pre-Workout', type: 'Performance supplement · 30 servings', image: '/products/pre-workout.png', scale: 1, tag: 'HIGH ENERGY' },
  { slug: 'electrolytes', name: 'Electrolytes', type: 'Hydration powder · 30 servings', image: '/products/electrolytes.webp', scale: 1, tag: 'DAILY ESSENTIAL' },
]

function Logo() {
  return <span className="logo-image" aria-label="Fit Pasal home" role="img" />
}

function StatIcon({ type }) {
  if (type === 'shield') return <span className="stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3 4.5 6.5v5.2c0 4.6 3.1 7.8 7.5 9.3 4.4-1.5 7.5-4.7 7.5-9.3V6.5L12 3Z" /><path d="m8.5 12 2.2 2.2 4.8-4.8" /></svg></span>
  if (type === 'badge') return <span className="stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 3h10l4 4v10l-4 4H7l-4-4V7l4-4Z" /><path d="m9 15 6-6" /><circle cx="9" cy="9" r=".8" /><circle cx="15" cy="15" r=".8" /></svg></span>
  return <span className="stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z" /><path d="M5 19h1M17 19h1" /><circle cx="6" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg></span>
}

function UtilityIcon({ type }) {
  if (type === 'search') return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
  if (type === 'profile') return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3.5" /><path d="M4.5 21c.7-4 3.2-6 7.5-6s6.8 2 7.5 6" /></svg>
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.5L20.5 8H6" /><circle cx="9" cy="20" r="1.3" /><circle cx="17" cy="20" r="1.3" /></svg>
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cart, setCart] = useState(0)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function scrollTo(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }
  function subscribe(e) { e.preventDefault(); if (email) setSubmitted(true) }

  return <main>
    <header className="site-header">
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
      <Logo />
      <nav className={menuOpen ? 'open' : ''}>
        <button className="active" onClick={() => scrollTo('top')}>HOME</button>
        <button onClick={() => scrollTo('products')}>PRODUCTS <span>⌄</span></button>
        <button onClick={() => scrollTo('why')}>ABOUT US</button>
        <button onClick={() => scrollTo('footer')}>FIND A STORE</button>
      </nav>
      <div className="header-actions"><button className="header-icon" aria-label="Search"><UtilityIcon type="search" /></button><button className="header-icon" aria-label="Profile"><UtilityIcon type="profile" /></button><button className="header-icon cart" onClick={() => alert(`Your cart has ${cart} item${cart === 1 ? '' : 's'}.`)} aria-label="Open cart"><UtilityIcon type="cart" /><b>{cart}</b></button></div>
    </header>

    <section className="hero" id="top">
      <div className="hero-art" />
      <div className="hero-content"><p className="eyebrow">ENERGY DRINKS · SPORTS NUTRITION · WELLNESS</p><h1>SUPPLEMENTS<br/><em>AT</em> <span>WHOLESALE</span><br/>PRICE</h1><p className="hero-copy">Your trusted source for genuine energy drinks and sports supplements — Monster, Prime, creatine, protein, pre-workout and more.</p><button className="button button-light hero-shop-button" onClick={() => scrollTo('products')}>SHOP PRODUCTS <span>→</span></button></div>
      <div className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></div>
    </section>

    <section className="proof" id="why"><div><StatIcon type="shield" /><span className="stat-label">GENUINE<br/>PRODUCTS</span></div><div><StatIcon type="badge" /><span className="stat-label">WHOLESALE<br/>PRICES</span></div><div><StatIcon type="truck" /><span className="stat-label">FAST<br/>DELIVERY</span></div></section>

    <section className="shop-section" id="products"><div className="section-heading"><div><p className="eyebrow">ENERGY & SPORTS NUTRITION</p><h2>OUR <span>PRODUCTS</span></h2></div><button className="button button-outline" onClick={() => setCart(cart + 1)}>ADD TO BAG <span>＋</span></button></div><div className="product-grid">{products.map((product) => <ProductCard product={product} key={product.name} />)}</div></section>

    <section className="statement"><div className="statement-copy"><p className="eyebrow">YOUR PERFORMANCE PARTNER</p><h2>STOCK UP.<br/><span>LEVEL UP.</span></h2><p>From daily gym essentials to your favorite energy drinks, Fit Bazar brings the products you want at prices that work for you.</p><button className="button button-light" onClick={() => scrollTo('products')}>BROWSE PRODUCTS <span>→</span></button></div><div className="statement-shape"><div className="shape-ring" /><div className="shape-bolt">↯</div></div></section>

    <section className="newsletter"><div><p className="eyebrow">FIT PASAL UPDATES</p><h2>BEST DEALS,<br/><span>DELIVERED.</span></h2></div><div><p>Join for stock updates, new arrivals, and wholesale deals on energy drinks and supplements.</p>{submitted ? <p className="success">YOU'RE ON THE LIST. ⚡</p> : <form onSubmit={subscribe}><input type="email" placeholder="YOUR EMAIL ADDRESS" value={email} onChange={e => setEmail(e.target.value)} required /><button aria-label="Subscribe">→</button></form>}</div></section>

    <footer id="footer"><div className="footer-brand"><Logo /><p>SUPPLEMENTS AT<br/>WHOLESALE PRICE.</p><small>© 2026 FIT PASAL</small></div><div><h4>EXPLORE</h4><button onClick={() => scrollTo('products')}>All products</button><button onClick={() => scrollTo('why')}>About Fit Pasal</button><button>Brands</button></div><div><h4>SUPPORT</h4><button>Contact us</button><button>Shipping & returns</button><button>FAQ</button></div><div><h4>FOLLOW ALONG</h4><p className="socials">◎ &nbsp; ◉ &nbsp; ◇</p><small>@FITPASAL</small></div></footer>
  </main>
}
