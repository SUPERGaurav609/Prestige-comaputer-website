'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import ProductCard from '../../product/ProductCard'
import { useStore } from '../../../context/StoreContext'
import { useLanguage } from '../../../context/LanguageContext'
import { getProducts } from '../../../services/productApi'

function ArrowRightIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export default function FeaturedProducts({
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) {
  const store = useStore()
  const { isArabic, isRtl, t } = useLanguage()
  const activeWishlist = wishlistIds ?? store.wishlistIds
  const handleToggleWishlist = onToggleWishlist ?? store.toggleWishlist
  const handleAddToCart = onAddToCart ?? store.addToCart

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    getProducts({ limit: 16, sort: 'popularity' })
      .then((res) => {
        if (isMounted && res?.products) {
          setProducts(res.products)
        }
      })
      .catch((err) => {
        console.warn('Could not load featured products:', err.message)
      })
      .finally(() => {
        if (isMounted) setLoading(false)
      })
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <section
      id="shop"
      className="w-full bg-white py-6 sm:py-8 border-b border-border"
      aria-label="Featured Products"
    >
      <div className="max-w-[1380px] mx-auto px-4 lg:px-6 space-y-5">
        {/* Section Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="flex flex-wrap items-center gap-4 lg:gap-6">
            {/* Title with Red Left Accent Bar */}
            <div className="flex items-center gap-2.5">
              <span
                className="w-1.5 h-6 rounded-full bg-action-red shrink-0"
                aria-hidden="true"
              />
              <h2 className="section-title font-black text-charcoal tracking-tight leading-tight">
                {isArabic ? 'المنتجات المميزة' : 'Featured Products'}
              </h2>
            </div>

          </div>

          {/* Right View All Link */}
          <Link
            href="/products"
            className="min-h-11 self-start lg:self-auto inline-flex items-center gap-1.5 text-[13px] font-bold text-action-red hover:text-action-red transition-colors whitespace-nowrap group cursor-pointer"
          >
            <span>{isArabic ? 'عرض كافة المنتجات' : 'View Full Catalog'}</span>
            <ArrowRightIcon className={`w-3.5 h-3.5 ${isRtl ? '-scale-x-100 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'} transition-transform`} />
          </Link>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4 py-8 text-center text-muted-text">
            <div className="col-span-full py-12 flex items-center justify-center gap-2">
              <div className="w-5 h-5 border-2 border-action-red border-t-transparent rounded-full animate-spin" />
              <span className="text-[13px] font-medium">{isArabic ? 'جاري تحميل الأجهزة...' : 'Loading products...'}</span>
            </div>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {products.map((product) => {
              const prodId = product.slug || product.id || product._id
              return (
                <ProductCard
                  key={prodId}
                  product={product}
                  isWishlisted={activeWishlist?.includes(prodId)}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              )
            })}
          </div>
        ) : (
          <div className="py-12 text-center text-[13px] text-muted-text bg-gray-50 rounded-2xl border border-gray-100">
            {isArabic ? 'لا توجد أجهزة متوفرة حالياً.' : 'No products are currently available.'}
          </div>
        )}
      </div>
    </section>
  )
}
