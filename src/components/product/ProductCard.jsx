'use client'

import { useState } from 'react'
import Link from 'next/link'
import { isProductReadyForSale } from '../../services/productApi'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { useQuickView } from '../../context/QuickViewContext'
import { formatCurrency } from '../../utils/formatCurrency'
import {
  extractProductCardImages,
} from '../../utils/productCardHelpers'
import { CartAddMorphIcon, MorphHeartIcon } from '../common/MorphIcons'

function ProductPlaceholder() {
  return (
    <div className="w-full max-w-[186px] h-[120px] mx-auto rounded-lg bg-soft-grey border border-border flex flex-col items-center justify-center text-muted-text gap-1 select-none">
      <svg className="w-8 h-8 stroke-current" fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="2" strokeWidth="1.5" />
        <path d="M7 20h10M12 16v4" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className="text-[10px] font-medium text-muted-text">No image available</span>
    </div>
  )
}

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
}) {
  const { isArabic } = useLanguage()
  const store = useStore()
  const { openQuickView } = useQuickView()

  const prodId = product.slug || product.id || product._id
  const prodName = product.name || product.title || 'Computer System'

  const images = extractProductCardImages(product)
  const resolvedImageUrl = images[0] || ''
  const secondaryImageUrl = images[1] || ''

  // Stock
  const stock = typeof product.stock === 'number' ? product.stock : 0
  const isOutOfStock =
    stock <= 0 ||
    product.inStock === false ||
    product.status === 'Out of Stock'
  const canPurchase = !isOutOfStock && isProductReadyForSale(product)

  const displayPrice = Number(product.price ?? 0)
  const originalPrice = Number(product.originalPrice ?? product.comparePrice ?? 0)
  const hasDiscount = Number.isFinite(originalPrice) && originalPrice > displayPrice

  const [isAdded, setIsAdded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)

  const handleBuy = () => {
    if (!canPurchase) return
    const res = onAddToCart ? onAddToCart(product) : store?.addToCart?.(product)
    if (res !== false) {
      setIsAdded(true)
      setTimeout(() => setIsAdded(false), 2200)
    }
  }

  const handleWishlist = () => {
    if (onToggleWishlist) onToggleWishlist(prodId)
    else store.toggleWishlist?.(prodId)
  }

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="h-full w-full group bg-white rounded-2xl border border-slate-200/90 p-3.5 sm:p-4 flex flex-col justify-between shadow-[0_6px_20px_-4px_rgba(16,19,24,0.07),0_2px_6px_-2px_rgba(16,19,24,0.03)] hover:shadow-[0_18px_38px_-8px_rgba(16,19,24,0.14),0_6px_14px_-4px_rgba(16,19,24,0.06)] hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
    >
      <div className="relative z-10 flex flex-col h-full">
        {/* Large Prominent Product Image Stage */}
        <div className="relative rounded-xl bg-[#F8FAFC] mb-3.5 overflow-hidden">
          {isOutOfStock && (
            <span className="absolute top-2.5 left-2.5 rtl:left-auto rtl:right-2.5 z-20 inline-flex items-center px-2.5 py-0.5 rounded-full bg-charcoal text-white text-[10px] font-bold">
              {isArabic ? 'غير متوفر' : 'Out of Stock'}
            </span>
          )}

          <button
            type="button"
            onClick={handleWishlist}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`absolute top-2 right-2 rtl:right-auto rtl:left-2 z-20 min-h-9 min-w-9 inline-flex items-center justify-center rounded-full bg-white/95 hover:bg-white border border-slate-200/80 shadow-xs backdrop-blur-xs transition-colors cursor-pointer ${
              isWishlisted
                ? 'text-action-red'
                : 'text-slate-500 hover:text-action-red'
            }`}
          >
            <MorphHeartIcon filled={isWishlisted} />
          </button>

          <Link
            href={`/products/${prodId}`}
            className="relative p-3 sm:p-4 transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer h-[235px] sm:h-[260px] lg:h-[275px] flex items-center justify-center overflow-hidden"
          >
            {resolvedImageUrl ? (
              <>
                <img
                  src={images[activePhotoIdx] || resolvedImageUrl}
                  alt={prodName}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                  className={`w-full h-full object-contain transition-opacity duration-300 ${
                    isHovered && secondaryImageUrl && activePhotoIdx === 0 ? 'opacity-0' : 'opacity-100'
                  }`}
                  loading="lazy"
                />
                {secondaryImageUrl && activePhotoIdx === 0 && (
                  <img
                    src={secondaryImageUrl}
                    alt=""
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 m-auto w-full h-full object-contain p-3 sm:p-4 transition-opacity duration-300 ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                    loading="lazy"
                  />
                )}
              </>
            ) : (
              <ProductPlaceholder />
            )}
          </Link>

          {/* Touch-friendly photo dots when multiple images exist */}
          {images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-1 rounded-full bg-white/95 border border-slate-200/80 px-2 py-0.5 shadow-xs lg:group-hover:opacity-0 transition-opacity duration-200">
              {images.slice(0, 4).map((url, idx) => (
                <button
                  key={url}
                  type="button"
                  data-no-press
                  style={{ minWidth: '22px', minHeight: '22px' }}
                  onClick={() => setActivePhotoIdx(idx)}
                  aria-label={`Photo ${idx + 1}`}
                  className="p-1 inline-flex items-center justify-center cursor-pointer"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all ${
                      activePhotoIdx === idx ? 'w-3.5 bg-action-red' : 'w-1.5 bg-charcoal/30'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Quick Actions: corner eye button on mobile/touch, hover bar on desktop */}
          <div className="absolute bottom-2 right-2 rtl:right-auto rtl:left-2 lg:inset-x-0 lg:bottom-3 z-20 flex items-center justify-center gap-2.5 lg:pointer-events-none lg:opacity-0 lg:translate-y-2 lg:group-hover:pointer-events-auto lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:group-focus-within:pointer-events-auto lg:group-focus-within:opacity-100 lg:group-focus-within:translate-y-0 transition-all duration-250">
            <button
              type="button"
              disabled={!canPurchase}
              onClick={handleBuy}
              aria-label={isArabic ? 'أضف إلى السلة' : 'Add to cart'}
              style={{
                backgroundColor: isAdded ? '#047857' : '#101318',
                color: '#FFFFFF',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.22)',
                opacity: !canPurchase ? 0.65 : 1,
              }}
              className={`w-10 h-10 rounded-full hidden lg:flex items-center justify-center transition-transform duration-200 ${
                !canPurchase ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-105'
              }`}
            >
              <CartAddMorphIcon added={isAdded} className="w-[17px] h-[17px]" />
            </button>

            <button
              type="button"
              onClick={(e) => openQuickView(product, e.currentTarget)}
              aria-label={isArabic ? 'معاينة سريعة' : 'Quick view'}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#101318',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.16)',
              }}
              className="group/expand h-9 lg:h-10 px-2.5 lg:px-3 rounded-full border border-slate-200 flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[17px] h-[17px] shrink-0" aria-hidden="true">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span className="pcs-expand-label text-[11.5px] font-bold text-charcoal">
                {isArabic ? 'معاينة' : 'Preview'}
              </span>
            </button>
          </div>
        </div>

        {/* Strictly 3 Details Below Image: Brand Name, Model Name, Price */}
        <div className="px-1 flex-1 flex flex-col justify-between gap-2">
          <div>
            {product.brand && (
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 truncate">
                {product.brand}
              </p>
            )}

            <Link href={`/products/${prodId}`} className="block mt-1">
              <h3 className="text-[15px] sm:text-[16px] font-extrabold leading-[1.35] text-charcoal line-clamp-2 group-hover:text-action-red transition-colors">
                {prodName}
              </h3>
            </Link>
          </div>

          <div className="pt-1 flex items-baseline gap-2 flex-wrap">
            <span className="text-[19px] sm:text-[21px] font-black text-action-red tracking-tight">
              {formatCurrency(displayPrice, isArabic)}
            </span>
            {hasDiscount && (
              <span className="text-[12.5px] font-medium text-muted-text line-through">
                {formatCurrency(originalPrice, isArabic)}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
