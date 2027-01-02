'use client'

import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { getProductImageUrl } from '../../services/productApi'

export default function ProductGallery({ product }) {
  const { isArabic } = useLanguage()
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isHoverZoom, setIsHoverZoom] = useState(false)
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 })

  const handleImagePointerMove = (e) => {
    if (e.pointerType && e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100))
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100))
    setZoomOrigin({ x, y })
  }

  const rawList = product?.images?.length
    ? product.images
    : product?.image
    ? [product.image]
    : []

  const uploadedUrls = rawList
    .map((img) => (typeof img === 'string' ? img : img?.url || ''))
    .filter(Boolean)
    .map(getProductImageUrl)

  const viewsList = uploadedUrls.map((url, idx) => ({
    url,
    label: idx === 0 ? 'Front view' : `View ${idx + 1}`,
  }))
  const totalViewsCount = viewsList.length
  const safeActiveIndex = activeImageIndex < totalViewsCount ? activeImageIndex : 0

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev <= 0 ? totalViewsCount - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev >= totalViewsCount - 1 ? 0 : prev + 1))
  }

  const productName = product?.name || product?.title || 'Product'

  return (
    <div className="flex flex-col gap-3.5 sm:gap-4">
      {/* Thumbnails on Left (desktop) / Below (mobile when multiple photos) + Clean Main Stage */}
      <div className="flex flex-col-reverse sm:flex-row gap-3 items-stretch">
        {totalViewsCount > 1 && (
          <div className="flex sm:flex-col gap-2.5 justify-center sm:justify-start overflow-x-auto sm:overflow-visible py-0.5 px-0.5 shrink-0">
            {viewsList.map((view, idx) => {
              const isActive = safeActiveIndex === idx
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`${productName} ${view.label}`}
                  className={`w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-[12px] p-1.5 bg-white border overflow-hidden flex items-center justify-center transition-all cursor-pointer ${
                    isActive
                      ? 'border-charcoal ring-2 ring-charcoal/20 shadow-sm'
                      : 'border-slate-200/90 opacity-75 hover:opacity-100 hover:border-slate-300'
                  }`}
                >
                  <img
                    src={view.url}
                    alt={`${productName} ${view.label}`}
                    className="w-full h-full object-contain"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                </button>
              )
            })}
          </div>
        )}

        {/* Main Showcase Stage */}
        <div
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setIsHoverZoom(true)
          }}
          onPointerMove={handleImagePointerMove}
          onPointerLeave={() => {
            setIsHoverZoom(false)
            setZoomOrigin({ x: 50, y: 50 })
          }}
          className="flex-1 bg-white border border-slate-200/90 rounded-[15px] p-4 sm:p-6 relative flex items-center justify-center aspect-square sm:aspect-auto sm:min-h-[460px] shadow-[0_6px_20px_-4px_rgba(16,19,24,0.06)] hover:shadow-[0_14px_32px_-8px_rgba(16,19,24,0.10)] select-none group overflow-hidden sm:cursor-zoom-in transition-shadow duration-300"
        >
          {/* Left Nav Arrow */}
          {totalViewsCount > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label={isArabic ? 'الصورة السابقة' : 'Previous view'}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 min-h-10 min-w-10 rounded-full bg-white/95 border border-slate-200/80 shadow-sm hover:bg-white hover:scale-105 text-charcoal flex items-center justify-center transition-all cursor-pointer z-10 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
              </svg>
            </button>
          )}

          {/* Main Product Graphic */}
          <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
            {viewsList[safeActiveIndex] ? (
              <>
                <img
                  src={viewsList[safeActiveIndex].url}
                  alt={`${productName} ${viewsList[safeActiveIndex].label}`}
                  style={{
                    transform: isHoverZoom ? 'scale(2)' : 'scale(1)',
                    transformOrigin: isHoverZoom
                      ? `${zoomOrigin.x}% ${zoomOrigin.y}%`
                      : 'center center',
                  }}
                  className="w-full h-full max-h-[340px] sm:max-h-[420px] object-contain transition-transform duration-150 ease-out"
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
              aria-label={isArabic ? 'الصورة التالية' : 'Next view'}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 min-h-10 min-w-10 rounded-full bg-white/95 border border-slate-200/80 shadow-sm hover:bg-white hover:scale-105 text-charcoal flex items-center justify-center transition-all cursor-pointer z-10 sm:opacity-0 sm:group-hover:opacity-100"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Store Highlights Card (Brand Palette: Soft Grey + Charcoal + Action Red) */}
      <div className="rounded-[15px] bg-[#F8FAFC] border border-slate-200/90 shadow-[0_4px_14px_-4px_rgba(16,19,24,0.05)] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
        <div className="flex items-start gap-2.5">
          <span className="w-8 h-8 rounded-full bg-white border border-slate-200/80 shadow-xs text-action-red flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </span>
          <div>
            <div className="font-bold text-charcoal">{isArabic ? 'معرض المرقاب مول' : 'Al-Mirqab Mall'}</div>
            <div className="text-muted-text mt-0.5">{isArabic ? 'استلام وفحص بالمعرض' : 'Showroom pickup & check'}</div>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <span className="w-8 h-8 rounded-full bg-white border border-[#E2E5E9] text-action-red flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
              <path d="M12 3 5 6v6c0 4.5 3 8 7 9.3 4-1.3 7-4.8 7-9.3V6l-7-3Z" />
              <path d="m9 12.2 2 2 4-4.2" />
            </svg>
          </span>
          <div>
            <div className="font-bold text-charcoal">{isArabic ? 'ضمان وسياسات واضحة' : 'Warranty & Policy'}</div>
            <div className="text-muted-text mt-0.5">{isArabic ? 'شروط إرجاع واستبدال واضحة' : 'Clear return & warranty terms'}</div>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <span className="w-8 h-8 rounded-full bg-white border border-[#E2E5E9] text-action-red flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
              <path d="M4 13a8 8 0 0 1 16 0" />
              <rect x="3" y="13" width="3.2" height="5.5" rx="1.4" />
              <rect x="17.8" y="13" width="3.2" height="5.5" rx="1.4" />
            </svg>
          </span>
          <div>
            <div className="font-bold text-charcoal">{isArabic ? 'دعم مباشر بالدوحة' : 'Doha Support'}</div>
            <div className="text-muted-text mt-0.5"><bdi dir="ltr">+974 4145 3868</bdi></div>
          </div>
        </div>
      </div>
    </div>
  )
}
