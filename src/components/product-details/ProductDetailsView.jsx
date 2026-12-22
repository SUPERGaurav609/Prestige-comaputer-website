'use client'

import ProductBreadcrumbs from './ProductBreadcrumbs'
import ProductGallery from './ProductGallery'
import ProductConfigurator, { ProductSpecificationTable } from './ProductConfigurator'
import ProductRecommendations from './ProductRecommendations'

export default function ProductDetailsView({ product }) {
  return (
    <div className="site-section min-h-screen bg-soft-grey text-charcoal">
      <div className="site-container">
        {/* 1. Breadcrumb Bar */}
        <ProductBreadcrumbs
          category={product.category}
          categorySlug={product.categorySlug}
          brand={product.brand}
          productName={product.name}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start mt-1">
          <div className="lg:col-span-5">
            <ProductGallery product={product} />
          </div>

          <div className="lg:col-span-7 surface-card p-4 sm:p-6">
            <ProductConfigurator product={product} />
          </div>
        </div>

        <div className="mt-8 surface-card p-4 sm:p-6">
          <ProductSpecificationTable product={product} />
        </div>

        <ProductRecommendations relatedProducts={product.relatedProducts} />
      </div>
    </div>
  )
}