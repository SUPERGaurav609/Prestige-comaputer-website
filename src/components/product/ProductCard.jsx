'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getProductImageUrl, isProductReadyForSale } from '../../services/productApi'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { formatCurrency } from '../../utils/formatCurrency'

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

function HeartIcon({ filled }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-[18px] h-[18px]"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 20.4s-7.5-4.8-9.3-9.3C1.4 7.8 3.6 4.5 7.1 4.5c2 0 3.7 1.1 4.9 2.7 1.2-1.6 2.9-2.7 4.9-2.7 3.5 0 5.7 3.3 4.4 6.6-1.8 4.5-9.3 9.3-9.3 9.3Z" />
    </svg>
  )
}

function MiniCartIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 4h2.5l2.2 10.2a1.5 1.5 0 0 0 1.46 1.2h8.84a1.5 1.5 0 0 0 1.45-1.13L20.5 7.5H6.2" />
      <circle cx="9.2" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="17.2" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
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

  const prodId = product.slug || product.id || product._id
  const prodName = product.name || product.title || 'Computer System'

  const rawImage =
    product.image ||
    (typeof product.images?.[0] === 'string'
      ? product.images[0]
      : product.images?.[0]?.url) ||
    ''
  const resolvedImageUrl = getProductImageUrl(rawImage)

  // Stock
  const stock = typeof product.stock === 'number' ? product.stock : 0
  const isOutOfStock =
    stock <= 0 ||
    product.inStock === false ||
    product.status === 'Out of Stock'
  const canPurchase = !isOutOfStock && isProductReadyForSale(product)

  // Is Pre-Owned?
  const displayPrice = Number(product.price ?? 0)

  const [isAdded, setIsAdded] = useState(false)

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
    <article className="group bg-white rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative">
      <div>
        {/* Product Image Well (#F5F5F7 like iConnectQatar) with Top Badges & Wishlist */}
        <div className="relative rounded-xl bg-[#F5F5F7] p-3 mb-3 overflow-hidden">
          <div className="flex items-center justify-between gap-1.5 min-h-[28px] relative z-10">
            <div className="flex items-center gap-1.5 flex-wrap">
              {isOutOfStock ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-charcoal text-white text-[10px] font-bold">
                  {isArabic ? 'غير متوفر' : 'Out of Stock'}
                </span>
              ) : product.condition === 'Pre-Owned' || product.condition === 'Brand-New' ? (
                <span className="inline-flex items-center rounded-full bg-white/95 px-2.5 py-0.5 text-[10.5px] font-semibold text-charcoal shadow-2xs">
                  {product.condition === 'Pre-Owned'
                    ? (isArabic ? 'مستعمل' : 'Pre-Owned')
                    : (isArabic ? 'جديد' : 'Brand-New')}
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={handleWishlist}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className={`min-h-11 min-w-11 -mr-1.5 -mt-1.5 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${isWishlisted
                ? 'text-action-red'
                : 'text-muted-text hover:text-action-red'
                }`}
            >
              <HeartIcon filled={isWishlisted} />
            </button>
          </div>

          <Link
            href={`/products/${prodId}`}
            className="block py-2 transition-transform duration-300 group-hover:scale-[1.03] cursor-pointer min-h-[140px] max-h-[140px] flex items-center justify-center overflow-hidden"
          >
            {resolvedImageUrl ? (
              <img
                src={resolvedImageUrl}
                alt={prodName}
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                }}
                className="max-h-[136px] max-w-full object-contain"
                loading="lazy"
              />
            ) : (
              <ProductPlaceholder />
            )}
          </Link>

          {/* Bottom Slide-Up Circular Hover Actions with Tooltips (iConnectQatar style) */}
          <div className="pcs-card-actions absolute inset-x-0 bottom-3 z-20 flex items-center justify-center gap-2.5">
            <div className="pcs-action-wrap">
              <span className="pcs-action-tooltip px-2.5 py-1 rounded-md bg-[#1E1E1E] text-white text-[11px] font-semibold shadow-md after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-[#1E1E1E]">
                {isOutOfStock
                  ? (isArabic ? 'غير متوفر' : 'Out of stock')
                  : !canPurchase
                    ? (isArabic ? 'التفاصيل مطلوبة' : 'Details required')
                    : isAdded
                      ? (isArabic ? 'تمت الإضافة' : 'Added!')
                      : (isArabic ? 'أضف إلى السلة' : 'Add to cart')}
              </span>
              <button
                type="button"
                disabled={!canPurchase}
                onClick={handleBuy}
                aria-label={isArabic ? 'أضف إلى السلة' : 'Add to cart'}
                className={`w-11 h-11 rounded-full shadow-md flex items-center justify-center transition-all duration-200 active:scale-95 ${
                  !canPurchase
                    ? 'bg-white/90 text-muted-text opacity-70 cursor-not-allowed'
                    : isAdded
                      ? 'bg-[#047857] text-white cursor-pointer'
                      : 'bg-white text-charcoal hover:bg-[#1E1E1E] hover:text-white cursor-pointer'
                }`}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]" aria-hidden="true">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                  <path d="M3 6h18" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </button>
            </div>

            <div className="pcs-action-wrap">
              <span className="pcs-action-tooltip px-2.5 py-1 rounded-md bg-[#1E1E1E] text-white text-[11px] font-semibold shadow-md after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-[#1E1E1E]">
                {isArabic ? 'عرض المنتج' : 'Quick view'}
              </span>
              <Link
                href={`/products/${prodId}`}
                aria-label={isArabic ? 'عرض المنتج' : 'Quick view'}
                className="w-11 h-11 rounded-full bg-white text-charcoal hover:bg-[#1E1E1E] hover:text-white shadow-md flex items-center justify-center transition-all duration-200 active:scale-95"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]" aria-hidden="true">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Brand & Title */}
        <div className="px-0.5">
          {product.brand && (
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted-text">
              {product.brand}
            </p>
          )}

          <Link href={`/products/${prodId}`} className="block mt-0.5">
            <h3 className="min-h-11 text-base font-semibold leading-snug text-charcoal line-clamp-2 group-hover:text-action-red">
              {prodName}
            </h3>
          </Link>

          <div className="mt-2 flex items-center text-sm text-muted-text">
            {isOutOfStock ? null : canPurchase ? (
              <span className="flex items-center gap-2 font-medium text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-600" />
                {isArabic ? 'متوفر' : 'In Stock'}
              </span>
            ) : (
              <span className="text-xs text-muted-text">
                {isArabic ? 'تفاصيل البيع قيد التحقق' : 'Sale details being verified'}
              </span>
            )}
          </div>

          {/* Price Row (QAR Currency) */}
          <div className="mt-2.5 pt-1 flex items-baseline justify-between gap-1 flex-wrap">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[19px] font-extrabold text-action-red tracking-tight">
                {formatCurrency(displayPrice, isArabic)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3.5 pt-1">
        <div className="grid grid-cols-2 gap-2">
          {canPurchase ? (<>
            <button
              type="button"
              disabled={!canPurchase}
              onClick={handleBuy}
              className={`min-h-11 whitespace-nowrap rounded-full px-2 py-2 text-[11px] font-bold inline-flex items-center justify-center gap-1 shadow-xs hover:shadow-md active:scale-[0.98] transition-all cursor-pointer ${isOutOfStock
                ? 'bg-soft-grey text-muted-text cursor-not-allowed shadow-none'
                : isAdded
                  ? 'bg-[#ECFDF5] text-[#047857]'
                  : 'bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-charcoal'
                }`}
            >
              {isAdded ? (
                <span>{isArabic ? 'تمت الإضافة' : 'Added'}</span>
              ) : (
                <>
                  <MiniCartIcon />
                  <span>{isOutOfStock ? (isArabic ? 'غير متوفر' : 'Out of Stock') : (isArabic ? 'أضف للسلة' : 'Add to Cart')}</span>
                </>
              )}
            </button>
            <button
              type="button"
              disabled={!canPurchase}
              onClick={handleBuyNow}
              className="min-h-11 whitespace-nowrap rounded-full bg-gradient-to-r from-[#1E293B] to-[#0F172A] hover:from-action-red hover:to-[#9F1239] px-2 py-2 text-[11px] font-bold text-white shadow-xs hover:shadow-md active:scale-[0.98] transition-all disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
            >
              {isArabic ? 'اشترِ الآن' : 'Buy Now'}
            </button>
          </>) : (
            <>
              <Link
                href={`/products/${prodId}`}
                className="min-h-11 whitespace-nowrap rounded-full border border-border px-2 py-2 text-[11px] font-semibold inline-flex items-center justify-center text-charcoal hover:bg-soft-grey"
              >
                {isArabic ? 'عرض التفاصيل' : 'View Details'}
              </Link>
              <button
                type="button"
                disabled
                className="min-h-11 whitespace-nowrap rounded-full bg-soft-grey px-2 py-2 text-[11px] font-semibold text-muted-text"
              >
                {isOutOfStock
                  ? (isArabic ? 'غير متوفر' : 'Out of Stock')
                  : (isArabic ? 'التفاصيل مطلوبة' : 'Details Required')}
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  )
}
