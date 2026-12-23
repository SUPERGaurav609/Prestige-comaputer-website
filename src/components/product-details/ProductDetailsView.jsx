'use client'

import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import ProductBreadcrumbs from './ProductBreadcrumbs'
import ProductGallery from './ProductGallery'
import ProductConfigurator, { ProductSpecificationTable } from './ProductConfigurator'
import ProductReviewSection from './ProductReviewSection'
import ProductRecommendations from './ProductRecommendations'

export default function ProductDetailsView({ product }) {
  const { isArabic } = useLanguage()
  const [activeTab, setActiveTab] = useState('description')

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

        {/* 3. Below-the-Fold Tabbed Specifications & Reviews (borderless) */}
        <div className="mt-12 sm:mt-14">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('description')}
              className={`px-6 py-2.5 rounded-full text-[14px] font-bold transition-all cursor-pointer ${
                activeTab === 'description'
                  ? 'bg-charcoal text-white shadow-xs'
                  : 'bg-[#F5F5F7] text-muted-text hover:text-charcoal'
              }`}
            >
              {isArabic ? 'وصف المنتج والمواصفات' : 'Product description'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('reviews')}
              className={`px-6 py-2.5 rounded-full text-[14px] font-bold transition-all cursor-pointer ${
                activeTab === 'reviews'
                  ? 'bg-charcoal text-white shadow-xs'
                  : 'bg-[#F5F5F7] text-muted-text hover:text-charcoal'
              }`}
            >
              {isArabic ? 'تقييمات العملاء' : 'Product reviews'}
            </button>
          </div>

          <div className="pt-6 sm:pt-8">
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
