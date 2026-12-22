'use client'

import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { getProductImageUrl } from '../../services/productApi'

export default function ProductGallery({ product }) {
  const { isArabic } = useLanguage()
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)

  const rawList = product?.images?.length
    ? product.images
    : product?.image
    ? [product.image]
    : []

  const uploadedUrls = rawList
    .map((img) => (typeof img === 'string' ? img : img?.url || ''))
    .filter(Boolean)
    .map(getProductImageUrl)

  const viewsList = uploadedUrls
  const totalViewsCount = viewsList.length

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev === 0 ? totalViewsCount - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev === totalViewsCount - 1 ? 0 : prev + 1))
  }

  const productName = product?.name || product?.title || 'Product'

  return (
    <div className="flex flex-col gap-3">
      {/* Top Main Showcase Row: Thumbnails on Left + Big Box on Right */}
      <div className="flex flex-col-reverse sm:flex-row gap-3 items-stretch">
        {/* Left Thumbnails Strip */}
        {totalViewsCount > 1 && (
          <div className="flex sm:flex-col gap-2 justify-center sm:justify-start overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 shrink-0">
            {viewsList.map((url, idx) => {
              const isActive = activeImageIndex === idx
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-14 h-14 rounded-xl border p-1 bg-white overflow-hidden transition-all cursor-pointer relative ${
                    isActive
                      ? 'border-action-red ring-2 ring-action-red/20 shadow-xs'
                      : 'border-border hover:border-muted-text'
                  }`}
                >
                  <img
                    src={url}
                    alt={`${productName} view ${idx + 1}`}
                    className="w-full h-full object-contain"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                </button>
              )
            })}
          </div>
        )}

        {/* Big Showcase Box */}
        <div className="flex-1 bg-white rounded-2xl border border-border p-4 sm:p-6 relative flex flex-col items-center justify-between min-h-[340px] sm:min-h-[400px] shadow-xs select-none">
          <div className="w-full flex items-center justify-end z-10">
            <button
              type="button"
              onClick={() => setIsZoomed((z) => !z)}
              title="Expand view"
              className="min-h-11 min-w-11 rounded-full border border-border text-muted-text hover:text-charcoal hover:border-muted-text bg-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Expand view"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M3 4.25A1.25 1.25 0 0 1 4.25 3h3.5a.75.75 0 0 1 0 1.5H4.5v3.25a.75.75 0 0 1-1.5 0v-3.5Zm12.75-.75a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0V4.5h-3.25a.75.75 0 0 1 0-1.5h3.5ZM4.5 15.5H7.75a.75.75 0 0 1 0 1.5h-3.5A1.25 1.25 0 0 1 3 15.75v-3.5a.75.75 0 0 1 1.5 0v3.25Zm11 0v-3.25a.75.75 0 0 1 1.5 0v3.5A1.25 1.25 0 0 1 15.75 17h-3.5a.75.75 0 0 1 0-1.5h3.25Z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>

          {/* Center Main Product Graphic */}
          <div className="w-full flex-1 flex items-center justify-center py-2 relative min-h-[260px]">
            {/* Left Nav Arrow */}
            {totalViewsCount > 1 && (
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous view"
                className="absolute left-0 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-full bg-white/90 border border-border hover:border-action-red hover:text-action-red text-muted-text flex items-center justify-center transition-colors cursor-pointer z-10"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
                </svg>
              </button>
            )}

            <div className="w-full max-w-[420px] mx-auto flex items-center justify-center relative min-h-[260px]">
              {viewsList[activeImageIndex] ? (
                <>
                  <img
                    src={viewsList[activeImageIndex]}
                    alt={`${productName} view ${activeImageIndex + 1}`}
                    className={`w-full max-h-[300px] object-contain transition-transform duration-300 ${isZoomed ? 'scale-125' : ''}`}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                      const fallback = e.currentTarget.parentElement?.querySelector('.gallery-photo-fallback')
                      if (fallback) fallback.style.display = 'flex'
                    }}
                  />
                  <div className="gallery-photo-fallback hidden absolute inset-0 items-center justify-center text-sm text-muted-text">
                    {isArabic ? 'الصورة غير متاحة' : 'This product photo is unavailable'}
                  </div>
                </>
              ) : (
                <p className="px-6 text-center text-sm text-muted-text">
                  {isArabic ? `لا تتوفر صور لهذا المنتج: ${productName}` : `No product photos are available for ${productName}.`}
                </p>
              )}
            </div>

            {/* Right Nav Arrow */}
            {totalViewsCount > 1 && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next view"
                className="absolute right-0 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-full bg-white/90 border border-border hover:border-action-red hover:text-action-red text-muted-text flex items-center justify-center transition-colors cursor-pointer z-10"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                </svg>
              </button>
            )}
          </div>

          {/* Bottom Pagination Dots */}
          {totalViewsCount > 1 && (
            <div className="flex items-center justify-center gap-1.5 pt-2">
              {Array.from({ length: totalViewsCount }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`transition-all duration-200 cursor-pointer ${
                    activeImageIndex === idx
                      ? 'w-5 h-2 bg-action-red rounded-full'
                      : 'w-2 h-2 bg-[#d1d5db] hover:bg-[#9ca3af] rounded-full'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
