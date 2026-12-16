import Link from 'next/link'
import Image from 'next/image'

const catalog = {
  'monster-energy': { name: 'Monster Energy', type: 'Energy drink · 16 oz can', image: '/products/monster-energy.png', description: 'A bold, ready-to-drink energy classic for long days, hard sessions, and everything in between.' },
  'prime-energy': { name: 'Prime Energy', type: 'Energy drink · 12 oz can', image: '/products/prime-energy.webp', description: 'A crisp, convenient energy drink with a bright flavor profile for your daily routine.' },
  'creatine-monohydrate': { name: 'Creatine Monohydrate', type: 'Strength supplement · 500 g', image: '/products/creatine-monohydrate.png', description: 'A simple daily creatine staple for strength, power, and consistent training.' },
  'whey-protein': { name: 'Whey Protein', type: 'Protein powder · 5 lb tub', image: '/products/whey-protein.png', description: 'A smooth, easy-mixing protein powder to help you reach your daily protein goals.' },
  'pre-workout': { name: 'Pre-Workout', type: 'Performance supplement · 30 servings', image: '/products/pre-workout.png', description: 'A focused pre-training formula for energy and intensity when it is time to work.' },
  'electrolytes': { name: 'Electrolytes', type: 'Hydration powder · 30 servings', image: '/products/electrolytes.webp', description: 'A convenient hydration essential for training days, travel, and everyday movement.' },
}

export default function ProductPage({ params }) {
  const product = catalog[params.slug] || catalog['monster-energy']
  return <main className="product-page"><header className="site-header"><Link className="logo" href="/"><span className="logo-image" aria-label="Fit Pasal home" role="img" /></Link><nav><Link href="/">HOME</Link><Link className="active" href="/#products">PRODUCTS</Link><Link href="/#why">ABOUT US</Link><Link href="/#footer">STORE LOCATOR</Link></nav><Link className="cart" href="/#products">BAG <b>0</b></Link></header><section className="detail-layout"><div className="detail-visual"><div className="detail-backdrop" /><Image className="detail-product-image" src={product.image} alt={product.name} width={520} height={520} /></div><div className="detail-copy"><Link className="back-link" href="/#products">← BACK TO PRODUCTS</Link><p className="eyebrow">FIT PASAL · WHOLESALE PRICE</p><h1>{product.name}</h1><p className="detail-type">{product.type}</p><p className="detail-description">{product.description}</p><div className="price-row"><strong>Wholesale pricing</strong><span>Contact for bulk orders</span></div><button className="button button-dark">ADD TO BAG <span>＋</span></button><div className="detail-notes"><span>✓ Genuine stock</span><span>✓ Fast delivery</span><span>✓ Bulk discounts</span></div></div></section></main>
}
