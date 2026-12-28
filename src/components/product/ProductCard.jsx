'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { isProductReadyForSale } from '../../services/productApi'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { useQuickView } from '../../context/QuickViewContext'
import { formatCurrency } from '../../utils/formatCurrency'
import {
  extractCardQuickSpecs,
  extractProductCardImages,
  getPreOwnedBadgeText,
  isPreOwnedProduct,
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
  const router = useRouter()
  const { openQuickView } = useQuickView()

  const prodId = product.slug || product.id || product._id
  const prodName = product.name || product.title || 'Computer System'

  const images = extractProductCardImages(product)
  const resolvedImageUrl = images[0] || ''
  const secondaryImageUrl = images[1] || ''
  const quickSpecs = extractCardQuickSpecs(product, isArabic)
  const isPreOwned = isPreOwnedProduct(product)
  const preOwnedNote = getPreOwnedBadgeText(product, isArabic)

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

  const handleBuyNow = () => {
    if (!canPurchase) return
    if (store.buyNow({ ...product, id: prodId, quantity: 1 })) {
      router.push('/checkout')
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
      className="h-full group bg-white rounded-[15px] border border-slate-200/90 p-3.5 sm:p-4 flex flex-col justify-between shadow-[0_6px_20px_-4px_rgba(16,19,24,0.08),0_2px_6px_-2px_rgba(16,19,24,0.04)] hover:shadow-[0_18px_38px_-8px_rgba(16,19,24,0.14),0_6px_14px_-4px_rgba(16,19,24,0.06)] hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
    >
      <div className="relative z-10">
        {/* Clean Product Image Stage */}
        <div className="relative rounded-[12px] bg-white px-1 pt-1 pb-2 mb-2.5 overflow-hidden">
          <div className="flex items-center justify-between gap-1.5 min-h-[28px] relative z-10">
            <div className="flex items-center gap-1.5 flex-wrap">
              {isOutOfStock ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-charcoal text-white text-[10px] font-bold">
                  {isArabic ? 'غير متوفر' : 'Out of Stock'}
                </span>
              ) : isPreOwned || product.condition === 'Brand-New' ? (
                <span className="inline-flex items-center rounded-full bg-[#F8FAFC] px-2.5 py-0.5 text-[10.5px] font-semibold text-charcoal border border-slate-200/80">
                  {isPreOwned
                    ? (isArabic ? 'مستعمل' : 'Pre-Owned')
                    : (isArabic ? 'جديد' : 'Brand-New')}
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={handleWishlist}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`min-h-9 min-w-9 inline-flex items-center justify-center rounded-full bg-[#F8FAFC] hover:bg-white border border-slate-200/80 shadow-xs transition-colors cursor-pointer ${
                isWishlisted
                  ? 'text-action-red'
                  : 'text-slate-500 hover:text-action-red'
              }`}
            >
              <MorphHeartIcon filled={isWishlisted} />
            </button>
          </div>

          <Link
            href={`/products/${prodId}`}
            className="relative py-2 transition-transform duration-300 group-hover:scale-[1.03] cursor-pointer h-[195px] sm:h-[210px] flex items-center justify-center overflow-hidden"
          >
            {resolvedImageUrl ? (
              <>
                <img
                  src={images[activePhotoIdx] || resolvedImageUrl}
                  alt={prodName}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                  className={`w-full h-full object-contain px-2 transition-opacity duration-300 ${
                    isHovered && secondaryImageUrl && activePhotoIdx === 0 ? 'opacity-0' : 'opacity-100'
                  }`}
                  loading="lazy"
                />
                {secondaryImageUrl && activePhotoIdx === 0 && (
                  <img
                    src={secondaryImageUrl}
                    alt=""
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 m-auto w-full h-full object-contain px-2 transition-opacity duration-300 ${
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

        {/* Clean Brand, Title & Key Specs */}
        <div className="px-0.5">
          {product.brand && (
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {product.brand}
            </p>
          )}

          <Link href={`/products/${prodId}`} className="block mt-1">
            <h3 className="min-h-[42px] text-[15px] sm:text-[15.5px] font-extrabold leading-[1.35] text-charcoal line-clamp-2 group-hover:text-action-red transition-colors">
              {prodName}
            </h3>
          </Link>

          {quickSpecs.length > 0 && (
            <dl className="mt-2.5 grid grid-cols-1 gap-y-1 text-[11.5px] leading-snug text-slate-600 border-t border-slate-100 pt-2">
              {quickSpecs.map((spec) => (
                <div key={spec.key} className="flex items-baseline gap-1.5 min-w-0">
                  <dt className="font-semibold text-charcoal/85 shrink-0">{spec.label}:</dt>
                  <dd className="min-w-0 truncate" dir="auto">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {/* Clean Bottom Block: Price, Stock & Action Buttons */}
      <div className="mt-3 pt-2.5 border-t border-slate-100">
        <div className="flex items-center justify-between gap-2 flex-wrap mb-2.5">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[19px] sm:text-[20px] font-black text-action-red tracking-tight">
              {formatCurrency(displayPrice, isArabic)}
            </span>
            {hasDiscount && (
              <span className="text-[12px] font-medium text-muted-text line-through">
                {formatCurrency(originalPrice, isArabic)}
              </span>
            )}
          </div>

          {!isOutOfStock && canPurchase ? (
            <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-emerald-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              {isArabic ? 'متوفر' : 'In Stock'}
            </span>
          ) : !isOutOfStock ? (
            <span className="text-[11px] text-muted-text">
              {isArabic ? 'قيد التحقق' : 'Verifying'}
            </span>
          ) : null}
        </div>

        {preOwnedNote && (
          <div className="mb-2.5">
            <span className="inline-block text-[10.5px] font-semibold text-charcoal/80 bg-[#F4F5F7] px-2.5 py-0.5 rounded-full">
              {preOwnedNote}
            </span>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2">
          {canPurchase ? (<>
            <button
              type="button"
              disabled={!canPurchase}
              onClick={handleBuy}
              className={`min-h-10 min-w-0 w-full rounded-xl px-2 py-2 text-[12px] font-semibold inline-flex items-center justify-center gap-1 whitespace-nowrap overflow-hidden transition-all cursor-pointer ${isOutOfStock
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : isAdded
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-slate-50 hover:bg-charcoal text-charcoal hover:text-white border border-slate-200 hover:border-charcoal'
                }`}
            >
              {isAdded ? (
                <span className="inline-flex items-center gap-1 truncate">
                  <CartAddMorphIcon added className="w-3.5 h-3.5 shrink-0" />
                  <span>{isArabic ? 'تمت الإضافة' : 'Added'}</span>
                </span>
              ) : (
                <span className="truncate">{isOutOfStock ? (isArabic ? 'غير متوفر' : 'Out of Stock') : (isArabic ? 'أضف للسلة' : 'Add to Cart')}</span>
              )}
            </button>
            <button
              type="button"
              disabled={!canPurchase}
              onClick={handleBuyNow}
              className="min-h-10 min-w-0 w-full rounded-xl bg-action-red hover:bg-[#a81228] px-2 py-2 text-[12px] font-semibold text-white whitespace-nowrap overflow-hidden shadow-xs hover:shadow-md active:scale-[0.98] transition-all disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              <span className="truncate">{isArabic ? 'اشترِ الآن' : 'Buy Now'}</span>
            </button>
          </>) : (
            <>
              <Link
                href={`/products/${prodId}`}
                className="min-h-10 min-w-0 w-full rounded-xl bg-charcoal hover:bg-action-red px-2 py-2 text-[11.5px] font-semibold inline-flex items-center justify-center text-white whitespace-nowrap overflow-hidden transition-colors"
              >
                <span className="truncate">{isArabic ? 'عرض التفاصيل' : 'View Details'}</span>
              </Link>
              <button
                type="button"
                disabled
                className="min-h-10 min-w-0 w-full rounded-xl bg-slate-100 px-2 py-2 text-[11.5px] font-medium text-slate-500 whitespace-nowrap overflow-hidden cursor-not-allowed"
              >
                <span className="truncate">
                  {isOutOfStock
                    ? (isArabic ? 'غير متوفر' : 'Out of Stock')
                    : (isArabic ? 'التفاصيل مطلوبة' : 'Details Needed')}
                </span>
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  )
}
