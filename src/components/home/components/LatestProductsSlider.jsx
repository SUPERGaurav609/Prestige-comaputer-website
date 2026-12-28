'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import ProductCard from '../../product/ProductCard'
import ProductCardSkeleton from '../../common/ProductCardSkeleton'
import { useStore } from '../../../context/StoreContext'
import { useLanguage } from '../../../context/LanguageContext'
import { getLatestProducts } from '../../../services/productApi'

export default function LatestProductsSlider({
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
}) {
  const store = useStore()
  const { isArabic, isRtl } = useLanguage()
  const activeWishlist = wishlistIds ?? store.wishlistIds
  const handleToggleWishlist = onToggleWishlist ?? store.toggleWishlist
  const handleAddToCart = onAddToCart ?? store.addToCart

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const trackRef = useRef(null)

  useEffect(() => {
    let active = true
    getLatestProducts(8)
      .then((items) => {
        if (active && Array.isArray(items)) {
          setProducts(items.slice(0, 8))
        }
      })
      .catch((err) => {
        console.warn('Could not load latest products:', err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const scrollStep = useCallback((direction = 1) => {
    const el = trackRef.current
    if (!el) return
    const firstCard = el.firstElementChild
    const gapPx = 20
    const stepPx = firstCard ? firstCard.getBoundingClientRect().width + gapPx : 320
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth)
    if (maxScroll <= 4) return

    const currentLeft = Math.abs(el.scrollLeft)
    if (direction > 0 && currentLeft >= maxScroll - 8) {
      el.scrollTo({ left: 0, behavior: 'smooth' })
      return
    }
    if (direction < 0 && currentLeft <= 8) {
      el.scrollTo({ left: isRtl ? -maxScroll : maxScroll, behavior: 'smooth' })
      return
    }

    const signedStep = isRtl ? -direction * stepPx : direction * stepPx
    el.scrollBy({ left: signedStep, behavior: 'smooth' })
  }, [isRtl])

  useEffect(() => {
    if (loading || products.length <= 1 || isPaused) return undefined
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }
    const timer = window.setInterval(() => {
      scrollStep(1)
    }, 2800)
    return () => window.clearInterval(timer)
  }, [loading, products.length, isPaused, scrollStep])

  if (!loading && products.length === 0) {
    return null
  }

  return (
    <section
      className="w-full bg-white py-8 sm:py-10 border-t border-slate-100"
      aria-label={isArabic ? 'أحدث المنتجات' : 'Latest Products'}
    >
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 space-y-5">
        {/* Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2 className="section-title font-black text-charcoal tracking-tight leading-tight">
              {isArabic ? 'أحدث المنتجات' : 'Latest Products'}
            </h2>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-red-50 text-action-red text-[11px] font-bold uppercase tracking-wider">
              {isArabic ? 'وصل حديثاً' : 'New Arrivals'}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {products.length > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollStep(-1)}
                  aria-label={isArabic ? 'المنتج السابق' : 'Previous latest products'}
                  className="w-9 h-9 min-w-9 min-h-9 rounded-full bg-[#F7F8FA] hover:bg-charcoal text-charcoal hover:text-white border border-slate-200/80 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => scrollStep(1)}
                  aria-label={isArabic ? 'المنتج التالي' : 'Next latest products'}
                  className="w-9 h-9 min-w-9 min-h-9 rounded-full bg-[#F7F8FA] hover:bg-charcoal text-charcoal hover:text-white border border-slate-200/80 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </div>
            )}

            <Link
              href="/products?sort=newest"
              className="min-h-10 inline-flex items-center gap-1.5 text-[13px] font-bold text-action-red hover:opacity-80 transition-opacity whitespace-nowrap group"
            >
              <span>{isArabic ? 'عرض الأحدث' : 'View All New'}</span>
              <svg
                className={`w-3.5 h-3.5 ${isRtl ? '-scale-x-100 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'} transition-transform`}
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
            </Link>
          </div>
        </div>

        {/* Horizontal Auto-Scrolling Slider */}
        {loading ? (
          <ProductCardSkeleton count={4} />
        ) : (
          <div
            ref={trackRef}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocusCapture={() => setIsPaused(true)}
            onBlurCapture={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            className="flex items-stretch gap-4 sm:gap-5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory py-1"
          >
            {products.map((product) => {
              const prodId = product.slug || product.id || product._id
              return (
                <div
                  key={prodId}
                  className="snap-start shrink-0 flex w-[84%] sm:w-[calc(50%-10px)] md:w-[calc(33.333%-13.333px)] lg:w-[calc(25%-15px)]"
                >
                  <ProductCard
                    product={product}
                    isWishlisted={activeWishlist?.includes(prodId)}
                    onToggleWishlist={handleToggleWishlist}
                    onAddToCart={handleAddToCart}
                  />
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
