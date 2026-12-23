'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'
import { getProductImageUrl } from '../../services/productApi'
import { getWhatsAppInquiryUrl } from '../../utils/whatsapp'

export default function ProductGallery({ product }) {
  const { isArabic } = useLanguage()
  const [activeImageIndex, setActiveImageIndex] = useState(0)
  const [isZoomed, setIsZoomed] = useState(false)
  const [productLink, setProductLink] = useState('')

  useEffect(() => {
    setProductLink(`${window.location.origin}/products/${encodeURIComponent(product?.slug || product?.id || '')}`)
  }, [product?.slug, product?.id])

  const rawList = product?.images?.length
    ? product.images
    : product?.image
    ? [product.image]
    : []

  const uploadedUrls = rawList
    .map((img) => (typeof img === 'string' ? img : img?.url || ''))
    .filter(Boolean)
    .map(getProductImageUrl)

  const viewsList = uploadedUrls.length > 1
    ? uploadedUrls.map((url, idx) => ({
        url,
        transform: 'scale(1)',
        origin: 'center center',
        label: `View ${idx + 1}`,
      }))
    : uploadedUrls.length === 1
      ? [
          { url: uploadedUrls[0], transform: 'scale(1)', origin: 'center center', label: 'Front view' },
          { url: uploadedUrls[0], transform: 'scale(1.22)', origin: 'left center', label: 'Left angle' },
          { url: uploadedUrls[0], transform: 'scale(1.22)', origin: 'right center', label: 'Right angle' },
          { url: uploadedUrls[0], transform: 'scale(1.38)', origin: 'center top', label: 'Detail view' },
        ]
      : []
  const totalViewsCount = viewsList.length

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev === 0 ? totalViewsCount - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev === totalViewsCount - 1 ? 0 : prev + 1))
  }

  const productName = product?.name || product?.title || 'Product'
  const stockCode = product?.stockCode || product?.sku || product?.reference || ''

  return (
    <div className="flex flex-col gap-4">
      {/* Vertical Thumbnails on Left + Main Square #F3F3F3 Stage on Right */}
      <div className="flex flex-col-reverse sm:flex-row gap-3 items-stretch">
        {totalViewsCount >= 1 && (
          <div className="flex sm:flex-col gap-2.5 justify-center sm:justify-start overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 shrink-0">
            {viewsList.map((view, idx) => {
              const isActive = activeImageIndex === idx
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`${productName} ${view.label}`}
                  className={`w-16 h-16 shrink-0 rounded-lg p-1.5 bg-[#F3F3F3] overflow-hidden transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white shadow-sm ring-2 ring-charcoal/80'
                      : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={view.url}
                    alt={`${productName} ${view.label}`}
                    style={{ transform: view.transform, transformOrigin: view.origin }}
                    className="w-full h-full object-contain transition-transform duration-200"
                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                  />
                </button>
              )
            })}
          </div>
        )}

        {/* Main Showcase Stage (#F3F3F3) */}
        <div className="flex-1 bg-[#F3F3F3] rounded-xl p-4 sm:p-6 relative flex flex-col items-center justify-center min-h-[340px] sm:min-h-[430px] select-none group overflow-hidden">
          {/* Zoom In Overlay Button */}
          <button
            type="button"
            onClick={() => setIsZoomed((z) => !z)}
            title={isArabic ? 'تكبير الصورة' : 'Zoom in'}
            className="absolute top-3 right-3 rtl:right-auto rtl:left-3 z-10 min-h-9 px-3 rounded-full bg-white/95 hover:bg-white text-charcoal text-xs font-semibold shadow-xs inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            aria-label={isArabic ? 'تكبير الصورة' : 'Zoom in'}
          >
            <svg viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
              <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
            </svg>
            <span>{isZoomed ? (isArabic ? 'تصغير' : 'Reset') : (isArabic ? 'تكبير' : 'Zoom in')}</span>
          </button>

          {/* Left Nav Arrow */}
          {totalViewsCount > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label={isArabic ? 'الصورة السابقة' : 'Previous view'}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 min-h-10 min-w-10 rounded-full bg-white/90 shadow-xs hover:bg-white text-charcoal flex items-center justify-center transition-all cursor-pointer z-10 opacity-0 group-hover:opacity-100"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
              </svg>
            </button>
          )}

          {/* Main Product Graphic */}
          <div className="w-full max-w-[420px] mx-auto flex items-center justify-center relative min-h-[280px] sm:min-h-[340px] overflow-hidden">
            {viewsList[activeImageIndex] ? (
              <>
                <img
                  src={viewsList[activeImageIndex].url}
                  alt={`${productName} ${viewsList[activeImageIndex].label}`}
                  style={{
                    transform: isZoomed
                      ? 'scale(1.35)'
                      : viewsList[activeImageIndex].transform,
                    transformOrigin: viewsList[activeImageIndex].origin,
                  }}
                  className="w-full max-h-[340px] object-contain transition-transform duration-300"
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
              className="absolute right-2.5 top-1/2 -translate-y-1/2 min-h-10 min-w-10 rounded-full bg-white/90 shadow-xs hover:bg-white text-charcoal flex items-center justify-center transition-all cursor-pointer z-10 opacity-0 group-hover:opacity-100"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Full-Width Green WhatsApp CTA Below Gallery (iConnectQatar style) */}
      <a
        href={getWhatsAppInquiryUrl({ ...product, stockCode, productLink })}
        target="_blank"
        rel="noopener noreferrer"
        style={{ backgroundColor: '#25D366', color: '#FFFFFF' }}
        className="w-full min-h-11 rounded-xl hover:opacity-95 text-sm font-bold inline-flex items-center justify-center gap-2 shadow-xs transition-opacity"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
        </svg>
        <span>{isArabic ? 'استفسر عبر واتساب عن هذا المنتج' : 'Ask on WhatsApp about this stock code'}</span>
      </a>

      {/* Store Highlights Card (Balances left column with real store info) */}
      <div className="rounded-2xl bg-[#F8F9FB] p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="flex items-start gap-2.5">
          <span className="w-8 h-8 rounded-full bg-white text-action-red flex items-center justify-center shrink-0 shadow-2xs">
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
          <span className="w-8 h-8 rounded-full bg-white text-[#15803D] flex items-center justify-center shrink-0 shadow-2xs">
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
          <span className="w-8 h-8 rounded-full bg-white text-[#1D4ED8] flex items-center justify-center shrink-0 shadow-2xs">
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
