'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { useQuickView } from '../../context/QuickViewContext'
import { isProductReadyForSale } from '../../services/productApi'
import { formatCurrency } from '../../utils/formatCurrency'
import {
  extractProductCardImages,
  getPreOwnedBadgeText,
  isPreOwnedProduct,
} from '../../utils/productCardHelpers'
import { CartAddMorphIcon, MorphHeartIcon } from '../common/MorphIcons'

function ProductPhotoFallback({ isArabic }) {
  return (
    <div className="w-full h-[180px] sm:h-[196px] rounded-lg bg-white/80 border border-slate-200/70 flex flex-col items-center justify-center text-muted-text">
      <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#cbd5e1]" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
      <span className="text-[11px] mt-1 font-medium text-muted-text">
        {isArabic ? 'صورة المنتج' : 'Product Photo'}
      </span>
    </div>
  )
}

export default function ProductGridItem({ product, viewMode = 'grid' }) {
  const router = useRouter()
  const { wishlistIds, toggleWishlist, addToCart, buyNow } = useStore()
  const { isArabic } = useLanguage()
  const { openQuickView } = useQuickView()
  const productId = product.slug || product.id || product._id
  const isWishlisted = wishlistIds.includes(productId)

  const images = extractProductCardImages(product)
  const resolvedImageUrl = images[0] || ''
  const secondaryImageUrl = images[1] || ''
  const isPreOwned = isPreOwnedProduct(product)
  const preOwnedNote = getPreOwnedBadgeText(product, isArabic)
  const productName = product.name || product.title || 'Computer System'

  const stock = typeof product.stock === 'number' ? product.stock : 0
  const isOutOfStock =
    stock <= 0 ||
    product.inStock === false ||
    product.status === 'Out of Stock'
  const canPurchase = !isOutOfStock && isProductReadyForSale(product)
  const conditionLabel = isPreOwned
    ? (isArabic ? 'مستعمل' : 'Pre-Owned')
    : product.condition === 'Brand-New'
      ? (isArabic ? 'جديد' : 'Brand-New')
      : product.condition

  const displayPrice = Number(product.price ?? 0)
  const originalPrice = Number(product.originalPrice ?? product.comparePrice ?? 0)
  const hasDiscount = Number.isFinite(originalPrice) && originalPrice > displayPrice

  const [isAdded, setIsAdded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)
  const [failedSrc, setFailedSrc] = useState('')

  const handleAddToCart = () => {
    if (!canPurchase) return
    const success = addToCart(product)
    if (success) {
      setIsAdded(true)
      setTimeout(() => setIsAdded(false), 2200)
    }
  }

  const handleBuyNow = () => {
    if (!canPurchase) return
    if (buyNow({ ...product, id: productId, quantity: 1 })) {
      router.push('/checkout')
    }
  }

  const activeSrc = images[activePhotoIdx] || resolvedImageUrl
  const showImage = Boolean(activeSrc) && failedSrc !== activeSrc

  if (viewMode === 'list') {
    return (
      <article
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group bg-white rounded-2xl border border-slate-200/80 p-3.5 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5 shadow-[0_2px_10px_rgba(16,19,24,0.04)] hover:shadow-[0_12px_28px_rgba(16,19,24,0.08)] hover:border-slate-300/80 transition-all duration-300"
      >
        {/* Image Box */}
        <Link
          href={`/products/${productId}`}
          className="relative shrink-0 w-full sm:w-[210px] h-[170px] rounded-xl bg-[#F7F8FA] border border-slate-100 p-3 flex items-center justify-center overflow-hidden"
        >
          {showImage ? (
            <img
              src={activeSrc}
              alt={productName}
              onError={() => setFailedSrc(activeSrc)}
              className="w-full h-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <ProductPhotoFallback isArabic={isArabic} />
          )}
        </Link>

        {/* Details & Price/Actions */}
        <div className="flex-1 min-w-0 flex flex-col justify-between gap-3">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                {product.brand && (
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-text">
                    {product.brand}
                  </span>
                )}
                {isOutOfStock ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-charcoal text-white text-[10px] font-bold">
                    {isArabic ? 'غير متوفر' : 'Out of Stock'}
                  </span>
                ) : conditionLabel ? (
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F7F8FA] border border-slate-200/70 text-charcoal text-[10.5px] font-semibold">
                    {conditionLabel}
                  </span>
                ) : null}
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(productId)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                  isWishlisted ? 'text-action-red bg-red-50' : 'text-muted-text hover:text-action-red hover:bg-slate-100'
                }`}
              >
                <MorphHeartIcon filled={isWishlisted} />
              </button>
            </div>

            <Link href={`/products/${productId}`} className="block mt-1">
              <h3 className="text-[16px] sm:text-[17px] font-bold text-charcoal group-hover:text-action-red transition-colors line-clamp-2">
                {productName}
              </h3>
            </Link>

            {product.subtitle && (
              <p className="mt-1 text-[12.5px] text-muted-text line-clamp-2">
                {product.subtitle}
              </p>
            )}
          </div>

          <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-[20px] font-black text-action-red tracking-tight">
                {formatCurrency(displayPrice, isArabic)}
              </span>
              {hasDiscount && (
                <span className="text-[12px] font-medium text-muted-text line-through">
                  {formatCurrency(originalPrice, isArabic)}
                </span>
              )}
              {!isOutOfStock && canPurchase && (
                <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  {isArabic ? 'متوفر' : 'In Stock'}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {canPurchase ? (
                <>
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className={`min-h-10 px-4 py-2 rounded-xl text-[12px] font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                      isAdded
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-slate-50 hover:bg-charcoal text-charcoal hover:text-white border border-slate-200 hover:border-charcoal'
                    }`}
                  >
                    {isAdded && <CartAddMorphIcon added className="w-3.5 h-3.5 shrink-0" />}
                    <span>{isAdded ? (isArabic ? 'تمت الإضافة' : 'Added') : (isArabic ? 'أضف للسلة' : 'Add to Cart')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleBuyNow}
                    className="min-h-10 px-4 py-2 rounded-xl bg-action-red hover:bg-[#a81228] text-[12px] font-semibold text-white shadow-xs transition-all cursor-pointer"
                  >
                    {isArabic ? 'اشترِ الآن' : 'Buy Now'}
                  </button>
                </>
              ) : (
                <Link
                  href={`/products/${productId}`}
                  className="min-h-10 px-4 py-2 rounded-xl bg-charcoal hover:bg-action-red text-[12px] font-semibold text-white inline-flex items-center justify-center transition-colors"
                >
                  {isArabic ? 'عرض التفاصيل' : 'View Details'}
                </Link>
              )}
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="h-full group bg-white rounded-2xl border border-slate-200/80 p-3 sm:p-3.5 flex flex-col justify-between shadow-[0_2px_10px_rgba(16,19,24,0.04)] hover:shadow-[0_14px_32px_rgba(16,19,24,0.09)] hover:border-slate-300/80 hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
    >
      <div className="relative z-10">
        {/* Clean Product Image Container */}
        <div className="relative rounded-xl bg-[#F7F8FA] p-2.5 mb-3 overflow-hidden border border-slate-100">
          <div className="flex items-center justify-between gap-1.5 z-10 min-h-[28px] relative">
            <div className="flex items-center gap-1.5 flex-wrap">
              {isOutOfStock ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-charcoal text-white text-[10px] font-bold">
                  {isArabic ? 'غير متوفر' : 'Out of Stock'}
                </span>
              ) : conditionLabel ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white text-charcoal text-[10.5px] font-semibold shadow-2xs border border-slate-200/60">
                  {conditionLabel}
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => toggleWishlist(productId)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`min-h-9 min-w-9 -mr-1 -mt-1 rounded-full bg-white/85 hover:bg-white shadow-2xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-action-red ${isWishlisted
                ? 'text-action-red'
                : 'text-muted-text hover:text-action-red'
                }`}
            >
              <MorphHeartIcon filled={isWishlisted} />
            </button>
          </div>

          <Link
            href={`/products/${productId}`}
            className="relative py-2 flex items-center justify-center h-[195px] sm:h-[210px] transition-transform duration-300 group-hover:scale-[1.04] cursor-pointer overflow-hidden"
          >
            {showImage ? (
              <>
                <img
                  src={activeSrc}
                  alt={productName}
                  onError={() => setFailedSrc(activeSrc)}
                  className={`w-full h-[180px] sm:h-[196px] object-contain mix-blend-multiply transition-opacity duration-300 ${
                    isHovered && secondaryImageUrl && activePhotoIdx === 0 ? 'opacity-0' : 'opacity-100'
                  }`}
                  loading="lazy"
                />
                {secondaryImageUrl && activePhotoIdx === 0 && (
                  <img
                    src={secondaryImageUrl}
                    alt=""
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 m-auto w-full h-[180px] sm:h-[196px] object-contain mix-blend-multiply p-1.5 transition-opacity duration-300 ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                    loading="lazy"
                  />
                )}
              </>
            ) : (
              <ProductPhotoFallback isArabic={isArabic} />
            )}
          </Link>

          {/* Touch-friendly photo dots when multiple images exist */}
          {images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-1 rounded-full bg-white/85 px-2 py-0.5 backdrop-blur-xs lg:group-hover:opacity-0 transition-opacity duration-200">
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
          <div className="absolute bottom-2 right-2 rtl:right-auto rtl:left-2 lg:inset-x-0 lg:bottom-3 z-20 flex items-center justify-center gap-2.5 lg:opacity-0 lg:translate-y-2 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 lg:group-focus-within:opacity-100 lg:group-focus-within:translate-y-0 transition-all duration-250">
            <button
              type="button"
              disabled={!canPurchase}
              onClick={handleAddToCart}
              aria-label={isArabic ? 'أضف إلى السلة' : 'Add to cart'}
              style={{
                backgroundColor: isAdded ? '#047857' : '#101318',
                color: '#FFFFFF',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.22)',
                opacity: !canPurchase ? 0.65 : 1,
              }}
              className={`w-11 h-11 rounded-full hidden lg:flex items-center justify-center transition-transform duration-200 ${
                !canPurchase ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-105'
              }`}
            >
              <CartAddMorphIcon added={isAdded} className="w-[18px] h-[18px]" />
            </button>

            <button
              type="button"
              onClick={(e) => openQuickView(product, e.currentTarget)}
              aria-label={isArabic ? 'معاينة سريعة' : 'Quick view'}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#101318',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.18)',
              }}
              className="group/expand h-10 lg:h-11 px-2.5 lg:px-3 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span className="pcs-expand-label text-[11.5px] font-bold text-charcoal">
                {isArabic ? 'معاينة' : 'Preview'}
              </span>
            </button>
          </div>
        </div>

        {/* Clean Brand & Title (Full specs shown on Product Detail page) */}
        <div className="px-0.5">
          {product.brand && (
            <p className="text-[11px] font-bold text-muted-text uppercase tracking-wider">
              {product.brand}
            </p>
          )}

          <Link href={`/products/${productId}`} className="block mt-1">
            <h3 className="min-h-[44px] text-[15px] sm:text-[15.5px] font-bold text-charcoal line-clamp-2 leading-snug group-hover:text-action-red transition-colors">
              {productName}
            </h3>
          </Link>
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

        <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
        {canPurchase ? (
          <>
            <button
              type="button"
              onClick={handleAddToCart}
              className={`min-h-10 min-w-0 w-full text-[12px] font-semibold py-2 px-2 rounded-xl flex items-center justify-center gap-1 whitespace-nowrap overflow-hidden transition-all cursor-pointer ${
                isAdded
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  : 'bg-slate-50 hover:bg-charcoal text-charcoal hover:text-white border border-slate-200 hover:border-charcoal'
              }`}
            >
              {isAdded && <CartAddMorphIcon added className="w-3.5 h-3.5 shrink-0" />}
              <span className="truncate">
                {isAdded
                  ? (isArabic ? 'تمت الإضافة' : 'Added')
                  : (isArabic ? 'أضف للسلة' : 'Add to Cart')}
              </span>
            </button>
            <button
              type="button"
              onClick={handleBuyNow}
              className="min-h-10 min-w-0 w-full rounded-xl bg-action-red hover:bg-[#a81228] px-2 py-2 text-[12px] font-semibold text-white whitespace-nowrap overflow-hidden shadow-xs hover:shadow-md active:scale-[0.98] transition-all cursor-pointer"
            >
              <span className="truncate">{isArabic ? 'اشترِ الآن' : 'Buy Now'}</span>
            </button>
          </>
        ) : (
          <>
            <Link
              href={`/products/${productId}`}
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
                  ? (isArabic ? 'نفد المخزون' : 'Out of Stock')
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
