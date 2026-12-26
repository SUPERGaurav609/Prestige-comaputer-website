'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useQuickView } from '../../context/QuickViewContext'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { isProductReadyForSale } from '../../services/productApi'
import { formatCurrency } from '../../utils/formatCurrency'
import { CartAddMorphIcon, MorphHeartIcon } from './MorphIcons'
import {
  extractCardQuickSpecs,
  extractProductCardImages,
  getPreOwnedBadgeText,
} from '../../utils/productCardHelpers'

export default function ProductQuickViewModal() {
  const router = useRouter()
  const { activeProduct, sourceRect, closeQuickView } = useQuickView()
  const { wishlistIds, toggleWishlist, addToCart, buyNow } = useStore()
  const { isArabic } = useLanguage()

  const panelRef = useRef(null)
  const backdropRef = useRef(null)
  const closeBtnRef = useRef(null)
  const activeAnimRef = useRef(null)

  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [isAdded, setIsAdded] = useState(false)
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    setActiveImageIdx(0)
    setIsAdded(false)
    setIsClosing(false)
  }, [activeProduct])

  useLayoutEffect(() => {
    const panel = panelRef.current
    const backdrop = backdropRef.current
    if (!activeProduct || !panel) return undefined

    activeAnimRef.current?.cancel()

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || typeof panel.animate !== 'function') {
      closeBtnRef.current?.focus({ preventScroll: true })
      return undefined
    }

    const panelRect = panel.getBoundingClientRect()
    let fromTransform = 'scale(0.92) translateY(14px)'

    if (sourceRect && panelRect.width > 0 && panelRect.height > 0) {
      const sourceCx = sourceRect.left + sourceRect.width / 2
      const sourceCy = sourceRect.top + sourceRect.height / 2
      const targetCx = panelRect.left + panelRect.width / 2
      const targetCy = panelRect.top + panelRect.height / 2
      const dx = sourceCx - targetCx
      const dy = sourceCy - targetCy
      const sx = Math.max(0.28, Math.min(0.85, sourceRect.width / panelRect.width))
      const sy = Math.max(0.28, Math.min(0.85, sourceRect.height / panelRect.height))
      fromTransform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`
    }

    backdrop?.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 210,
      easing: 'ease-out',
      fill: 'forwards',
    })

    const anim = panel.animate(
      [
        { opacity: 0.45, transform: fromTransform },
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1, 1)' },
      ],
      {
        duration: 280,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards',
      }
    )
    activeAnimRef.current = anim

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true })
    }, 40)

    return () => {
      window.clearTimeout(focusTimer)
      anim.cancel()
    }
  }, [activeProduct, sourceRect])

  if (!activeProduct) return null

  const prodId = activeProduct.slug || activeProduct.id || activeProduct._id
  const prodName = activeProduct.name || activeProduct.title || 'Computer System'
  const images = extractProductCardImages(activeProduct)
  const activeImg = images[activeImageIdx] || images[0] || ''
  const quickSpecs = extractCardQuickSpecs(activeProduct, isArabic)
  const preOwnedNote = getPreOwnedBadgeText(activeProduct, isArabic)
  const isWishlisted = wishlistIds.includes(prodId)

  const stock = typeof activeProduct.stock === 'number' ? activeProduct.stock : 0
  const isOutOfStock =
    stock <= 0 ||
    activeProduct.inStock === false ||
    activeProduct.status === 'Out of Stock'
  const canPurchase = !isOutOfStock && isProductReadyForSale(activeProduct)
  const price = Number(activeProduct.price ?? 0)

  const handleClose = () => {
    if (isClosing) {
      closeQuickView()
      return
    }
    const panel = panelRef.current
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion || !panel || typeof panel.animate !== 'function') {
      closeQuickView()
      return
    }

    setIsClosing(true)
    activeAnimRef.current?.cancel()

    backdropRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 160,
      easing: 'ease-in',
      fill: 'forwards',
    })

    const anim = panel.animate(
      [
        { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
        { opacity: 0, transform: 'translate3d(0, 10px, 0) scale(0.93)' },
      ],
      {
        duration: 170,
        easing: 'ease-in',
        fill: 'forwards',
      }
    )
    activeAnimRef.current = anim
    anim.onfinish = () => {
      closeQuickView()
    }
  }

  const handleAdd = () => {
    if (!canPurchase) return
    const ok = addToCart({ ...activeProduct, id: prodId, quantity: 1 })
    if (ok !== false) {
      setIsAdded(true)
      window.setTimeout(() => setIsAdded(false), 1800)
    }
  }

  const handleBuyNow = () => {
    if (!canPurchase) return
    if (buyNow({ ...activeProduct, id: prodId, quantity: 1 })) {
      closeQuickView()
      router.push('/checkout')
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      dir={isArabic ? 'rtl' : 'ltr'}
      className="fixed inset-0 z-[9990] flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
    >
      {/* Backdrop */}
      <div
        ref={backdropRef}
        onClick={handleClose}
        className="fixed inset-0 bg-charcoal/55 backdrop-blur-[2px]"
        aria-hidden="true"
      />

      {/* Expanding Card Preview Dialog */}
      <div
        ref={panelRef}
        className="relative z-10 w-full max-w-[820px] rounded-2xl bg-white border border-border shadow-2xl overflow-hidden my-auto"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={handleClose}
          aria-label={isArabic ? 'إغلاق المعاينة السريعة' : 'Close quick preview'}
          className="absolute top-3 right-3 rtl:right-auto rtl:left-3 z-20 w-10 h-10 rounded-full bg-[#F5F5F7] hover:bg-charcoal text-charcoal hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-5 h-5" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Fixed Frame Image Gallery (touch-friendly switcher) */}
          <div className="md:col-span-5 bg-[#F5F5F7] p-4 sm:p-5 flex flex-col justify-between">
            <div className="relative h-[220px] sm:h-[260px] flex items-center justify-center overflow-hidden rounded-xl bg-white/70">
              {activeImg ? (
                <img
                  src={activeImg}
                  alt={prodName}
                  className="max-h-[230px] w-auto object-contain transition-opacity duration-200"
                />
              ) : (
                <span className="text-xs text-muted-text">
                  {isArabic ? 'لا توجد صورة' : 'No image'}
                </span>
              )}

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIdx((i) => (i - 1 + images.length) % images.length)
                    }
                    aria-label={isArabic ? 'الصورة السابقة' : 'Previous photo'}
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 text-charcoal shadow-sm flex items-center justify-center cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                      <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveImageIdx((i) => (i + 1) % images.length)}
                    aria-label={isArabic ? 'الصورة التالية' : 'Next photo'}
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 text-charcoal shadow-sm flex items-center justify-center cursor-pointer"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="w-4 h-4">
                      <path d="m9 18 6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="mt-3 flex items-center justify-center gap-2 overflow-x-auto pb-1">
                {images.slice(0, 5).map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`Photo ${idx + 1}`}
                    className={`w-12 h-12 rounded-lg p-1 bg-white border transition-all cursor-pointer shrink-0 ${
                      idx === activeImageIdx
                        ? 'border-action-red ring-1 ring-action-red'
                        : 'border-border opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Specs, Pre-Owned Grade, Price, Actions */}
          <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div>
              {activeProduct.brand && (
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-text">
                  {activeProduct.brand}
                </p>
              )}
              <h2
                id="quick-view-title"
                className="mt-1 text-lg sm:text-xl font-bold text-charcoal leading-snug pr-8 rtl:pr-0 rtl:pl-8"
              >
                {prodName}
              </h2>

              {/* Price + Condition/Warranty beside price */}
              <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                <span className="text-2xl font-black text-action-red tracking-tight" dir="ltr">
                  {formatCurrency(price, isArabic)}
                </span>
                {activeProduct.condition === 'Pre-Owned' && preOwnedNote ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F4F5F7] border border-border text-[11px] font-semibold text-charcoal">
                    {preOwnedNote}
                  </span>
                ) : activeProduct.warranty ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F4F5F7] border border-border text-[11px] font-semibold text-charcoal">
                    {activeProduct.warranty}
                  </span>
                ) : null}
              </div>

              {/* Aligned Specs List */}
              {quickSpecs.length > 0 && (
                <dl className="mt-4 rounded-xl bg-[#F8F9FB] border border-border/80 divide-y divide-border/70 text-[12.5px]">
                  {quickSpecs.map((spec) => (
                    <div key={spec.key} className="px-3.5 py-2 flex items-center justify-between gap-3">
                      <dt className="font-semibold text-muted-text shrink-0">{spec.label}</dt>
                      <dd className="font-semibold text-charcoal text-right rtl:text-left truncate" dir="auto">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-2.5 pt-2 border-t border-border/80">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={!canPurchase}
                  onClick={handleAdd}
                  className="flex-1 h-11 rounded-full bg-action-red hover:bg-[#a81228] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <CartAddMorphIcon added={isAdded} className="w-4 h-4 shrink-0" />
                  <span>
                    {isAdded
                      ? isArabic
                        ? 'تمت الإضافة'
                        : 'Added to Cart'
                      : isArabic
                        ? 'أضف إلى السلة'
                        : 'Add to Cart'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(prodId)}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'border-action-red/40 bg-[#FEF2F2] text-action-red'
                      : 'border-border bg-white text-charcoal hover:text-action-red'
                  }`}
                >
                  <MorphHeartIcon filled={isWishlisted} className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={!canPurchase}
                  onClick={handleBuyNow}
                  className="h-10 rounded-full bg-charcoal hover:bg-action-red text-white text-xs sm:text-[13px] font-bold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isArabic ? 'اشترِ الآن' : 'Buy Now'}
                </button>
                <Link
                  href={`/products/${prodId}`}
                  onClick={() => closeQuickView()}
                  className="h-10 rounded-full border border-border hover:border-charcoal bg-white text-charcoal text-xs sm:text-[13px] font-bold inline-flex items-center justify-center transition-colors"
                >
                  {isArabic ? 'عرض المواصفات الكاملة' : 'Full Specifications'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
