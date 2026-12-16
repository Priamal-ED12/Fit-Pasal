'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

export default function ProductCard({ product }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  function handleMouseMove(event) {
    if (window.matchMedia('(hover: none)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -18, y: x * 18 })
  }

  function resetTilt() {
    setTilt({ x: 0, y: 0 })
  }

  return <article className="product-card" onMouseMove={handleMouseMove} onMouseLeave={resetTilt}>
    <Link className="product-link" href={`/products/${product.slug}`} aria-label={`View ${product.name}`}>
      <div className="card-top"><span>{product.tag}</span><span className="card-arrow">↗</span></div>
      <div className="product-image-wrap">
        <Image
          className="product-image"
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 480px) 90vw, (max-width: 800px) 45vw, 30vw"
          style={{ '--tilt-x': `${tilt.x}deg`, '--tilt-y': `${tilt.y}deg`, '--product-scale': product.scale }}
        />
      </div>
      <div className="product-info"><p>{product.type}</p><h3>{product.name}</h3><span className="view-product">VIEW PRODUCT <span>→</span></span></div>
    </Link>
  </article>
}
