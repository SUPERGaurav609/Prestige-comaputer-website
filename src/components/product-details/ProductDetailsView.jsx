'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import ProductBreadcrumbs from './ProductBreadcrumbs'
import ProductGallery from './ProductGallery'
import ProductConfigurator, { ProductSpecificationTable } from './ProductConfigurator'
import ProductReviewSection from './ProductReviewSection'
import ProductRecommendations from './ProductRecommendations'

export default function ProductDetailsView({ product }) {
  const { isArabic } = useLanguage()
  const [activeTab, setActiveTab] = useState('description')
  const [tabDirection, setTabDirection] = useState('next')
  const tabsWrapRef = useRef(null)
  const descTabRef = useRef(null)
  const revTabRef = useRef(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false })

  useLayoutEffect(() => {
    const measure = () => {
      const activeEl = activeTab === 'description' ? descTabRef.current : revTabRef.current
      if (!activeEl) return
      setIndicator({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
        ready: true,
      })
    }
    measure()
    const wrapEl = tabsWrapRef.current
    if (!wrapEl || typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(() => measure())
    ro.observe(wrapEl)
    return () => ro.disconnect()
  }, [activeTab, isArabic])

  const switchTab = (nextTab) => {
    if (nextTab === activeTab) return
    setTabDirection(nextTab === 'reviews' ? 'next' : 'prev')
    setActiveTab(nextTab)
  }

  return (
    <div className="py-5 sm:py-8 min-h-screen bg-white text-charcoal">
      <div className="site-container">
        {/* 1. Breadcrumb Bar */}
        <ProductBreadcrumbs
          category={product.category}
          categorySlug={product.categorySlug}
          brand={product.brand}
          productName={product.name}
        />

        {/* 2. Above-the-Fold 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mt-3">
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <ProductGallery product={product} />
          </div>

          <div className="lg:col-span-6">
            <ProductConfigurator product={product} />
          </div>
        </div>

        {/* 3. Below-the-Fold Tabbed Specifications & Reviews with sliding indicator */}
        <div className="mt-12 sm:mt-14">
          <div className="flex justify-center">
            <div ref={tabsWrapRef} className="relative inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] p-1">
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${indicator.left}px, 0, 0)`,
                  width: `${indicator.width}px`,
                  opacity: indicator.ready ? 1 : 0,
                  transition:
                    'transform 260ms cubic-bezier(0.22, 1, 0.36, 1), width 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-charcoal shadow-xs z-0"
              />
              <button
                ref={descTabRef}
                type="button"
                onClick={() => switchTab('description')}
                className={`relative z-10 px-6 py-2.5 rounded-full text-[14px] font-bold transition-colors duration-200 cursor-pointer ${
                  activeTab === 'description'
                    ? 'text-white'
                    : 'text-muted-text hover:text-charcoal'
                }`}
              >
                {isArabic ? 'وصف المنتج والمواصفات' : 'Product description'}
              </button>
              <button
                ref={revTabRef}
                type="button"
                onClick={() => switchTab('reviews')}
                className={`relative z-10 px-6 py-2.5 rounded-full text-[14px] font-bold transition-colors duration-200 cursor-pointer ${
                  activeTab === 'reviews'
                    ? 'text-white'
                    : 'text-muted-text hover:text-charcoal'
                }`}
              >
                {isArabic ? 'تقييمات العملاء' : 'Product reviews'}
              </button>
            </div>
          </div>

          <div
            key={activeTab}
            className={`pt-6 sm:pt-8 ${tabDirection === 'next' ? 'pcs-panel-next' : 'pcs-panel-prev'}`}
          >
            {activeTab === 'description' ? (
              <ProductSpecificationTable product={product} />
            ) : (
              <ProductReviewSection product={product} />
            )}
          </div>
        </div>

        {/* 4. Related Products */}
        <ProductRecommendations relatedProducts={product.relatedProducts} />
      </div>
    </div>
  )
}
