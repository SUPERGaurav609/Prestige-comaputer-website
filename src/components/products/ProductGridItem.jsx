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
  extractCardQuickSpecs,
  extractProductCardImages,
  getPreOwnedBadgeText,
  isPreOwnedProduct,
} from '../../utils/productCardHelpers'
import { CartAddMorphIcon, MorphHeartIcon } from '../common/MorphIcons'

export default function ProductGridItem({ product }) {
  const router = useRouter()
  const { wishlistIds, toggleWishlist, addToCart, buyNow } = useStore()
  const { isArabic } = useLanguage()
  const { openQuickView } = useQuickView()
  const productId = product.slug || product.id || product._id
  const isWishlisted = wishlistIds.includes(productId)

  const images = extractProductCardImages(product)
  const resolvedImageUrl = images[0] || ''
  const secondaryImageUrl = images[1] || ''
  const quickSpecs = extractCardQuickSpecs(product, isArabic)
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

  const [isAdded, setIsAdded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const [activePhotoIdx, setActivePhotoIdx] = useState(0)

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

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="h-full group bg-white rounded-2xl border border-border/70 p-3 sm:p-3.5 flex flex-col justify-between shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
    >
      <div className="relative z-10">
        {/* Product Image Well (#F5F5F7 like iConnectQatar) with Top Badges & Wishlist */}
        <div className="relative rounded-xl bg-[#F5F5F7] p-2 sm:p-2.5 mb-3 overflow-hidden">
          <div className="flex items-center justify-between gap-1.5 z-10 min-h-[28px]">
            <div className="flex items-center gap-1.5 flex-wrap">
              {isOutOfStock ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-charcoal text-white text-[10px] font-bold">
                  {isArabic ? 'غير متوفر' : 'Out of Stock'}
                </span>
              ) : conditionLabel ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-white/95 text-charcoal text-[10.5px] font-semibold shadow-2xs">
                  {conditionLabel}
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => toggleWishlist(productId)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`w-11 h-11 -mr-1.5 -mt-1.5 rounded-full flex items-center justify-center transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-action-red ${isWishlisted
                ? 'text-action-red'
                : 'text-muted-text hover:text-action-red'
                }`}
            >
              <MorphHeartIcon filled={isWishlisted} />
            </button>
          </div>

          <Link
            href={`/products/${productId}`}
            className="relative py-1.5 flex items-center justify-center h-[185px] sm:h-[200px] transition-transform duration-300 group-hover:scale-[1.03] cursor-pointer overflow-hidden"
          >
            {resolvedImageUrl ? (
              <>
                <img
                  src={images[activePhotoIdx] || resolvedImageUrl}
                  alt={productName}
                  className={`w-full h-[175px] sm:h-[190px] object-contain transition-opacity duration-300 ${
                    isHovered && secondaryImageUrl && activePhotoIdx === 0 ? 'opacity-0' : 'opacity-100'
                  }`}
                  loading="lazy"
                />
                {secondaryImageUrl && activePhotoIdx === 0 && (
                  <img
                    src={secondaryImageUrl}
                    alt=""
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 m-auto w-full h-[175px] sm:h-[190px] object-contain p-1.5 transition-opacity duration-300 ${
                      isHovered ? 'opacity-100' : 'opacity-0'
                    }`}
                    loading="lazy"
                  />
                )}
              </>
            ) : (
              <div className="w-full h-[175px] sm:h-[190px] rounded-lg bg-white/70 border border-border/60 flex flex-col items-center justify-center text-muted-text">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#cbd5e1]" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
                <span className="text-[11px] mt-1 font-medium text-muted-text">
                  {isArabic ? 'صورة المنتج' : 'Product Photo'}
                </span>
              </div>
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

        {/* Brand, Title & Aligned Specs */}
        <div>
          {product.brand && (
            <p className="text-[11px] font-bold text-muted-text uppercase tracking-wider">
              {product.brand}
            </p>
          )}

          <Link href={`/products/${productId}`} className="block">
            <h3 className="mt-0.5 text-[13.5px] font-bold text-charcoal line-clamp-2 leading-[1.3] group-hover:text-action-red transition-colors min-h-11">
              {productName}
            </h3>
          </Link>

          {quickSpecs.length > 0 && (
            <dl className="mt-2 grid grid-cols-1 gap-y-1 text-[11.5px] leading-snug text-muted-text border-t border-slate-100 pt-2">
              {quickSpecs.map((spec) => (
                <div key={spec.key} className="flex items-baseline gap-1 min-w-0">
                  <dt className="font-semibold text-charcoal/80 shrink-0">{spec.label}:</dt>
                  <dd className="min-w-0 truncate" dir="auto">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>

      {/* Aligned Bottom Block: Stock, Price, Pre-Owned Terms & Action Buttons */}
      <div className="mt-3 pt-2 border-t border-slate-100/80">
        <div className="flex items-center justify-between text-[11.5px] text-muted-text">
          {isOutOfStock ? null : canPurchase ? (
            <span className="text-[10.5px] font-medium text-emerald-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {isArabic ? 'متوفر بالمعرض' : 'In Stock'}
            </span>
          ) : (
            <span className="text-[10.5px] text-muted-text">
              {isArabic ? 'تفاصيل البيع قيد التحقق' : 'Sale details being verified'}
            </span>
          )}
        </div>

        <div className="mt-1.5 mb-3 flex items-baseline justify-between gap-1.5 flex-wrap">
          <div className="flex items-baseline gap-1.5">
            <span className="text-[17px] font-extrabold text-action-red">
              {formatCurrency(product.price, isArabic)}
            </span>
          </div>
          {preOwnedNote && (
            <span className="text-[10px] font-semibold text-charcoal/80 bg-[#F4F5F7] px-2 py-0.5 rounded-full">
              {preOwnedNote}
            </span>
          )}
        </div>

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
