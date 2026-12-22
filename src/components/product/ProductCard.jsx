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
    <article className="group surface-card flex flex-col justify-between p-4 transition-colors hover:border-action-red relative">
      <div>
        {/* Top Badges & Wishlist */}
        <div className="flex items-center justify-between min-h-[24px] gap-1.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            {isOutOfStock ? (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-charcoal text-white text-[10px] font-bold shadow-xs">
                {isArabic ? 'غير متوفر' : 'Out of Stock'}
              </span>
            ) : product.condition === 'Pre-Owned' || product.condition === 'Brand-New' ? (
              <span className="inline-flex items-center rounded-full bg-soft-grey px-2.5 py-1 text-xs font-semibold text-charcoal">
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
            className={`min-h-11 min-w-11 inline-flex items-center justify-center rounded-full transition-colors cursor-pointer ${
              isWishlisted
                ? 'text-action-red'
                : 'text-muted-text hover:text-action-red'
            }`}
          >
            <HeartIcon filled={isWishlisted} />
          </button>
        </div>

        {/* Product Photo */}
        <Link
          href={`/products/${prodId}`}
          className="block py-2  transition-transform duration-300 cursor-pointer min-h-[120px] max-h-[120px] flex items-center justify-center overflow-hidden"
        >
          {resolvedImageUrl ? (
            <img
              src={resolvedImageUrl}
              alt={prodName}
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
              className="max-h-[120px] max-w-[185px] object-contain"
              loading="lazy"
            />
          ) : (
            <ProductPlaceholder />
          )}
        </Link>

        {/* Brand & Title */}
        <div className="mt-1.5">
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
          <div className="mt-2.5 pt-2 border-t border-border flex items-baseline justify-between gap-1 flex-wrap">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-bold text-action-red">
                {formatCurrency(displayPrice, isArabic)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-1">
        <div className="grid grid-cols-2 gap-2">
          {canPurchase ? (<>
            <button
            type="button"
            disabled={!canPurchase}
            onClick={handleBuy}
            className={`min-h-11 rounded-lg px-2 py-2 text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              isOutOfStock
                ? 'bg-soft-grey text-muted-text border border-border cursor-not-allowed'
                : isAdded
                  ? 'bg-soft-grey text-charcoal border border-border'
                  : 'bg-white border border-action-red text-action-red hover:bg-soft-grey'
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
            className="min-h-11 rounded-lg bg-action-red px-2 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-charcoal disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600"
          >
            {isArabic ? 'اشترِ الآن' : 'Buy Now'}
            </button>
          </>) : (
            <>
              <Link
                href={`/products/${prodId}`}
                className="min-h-11 rounded-lg border border-border px-2 py-2 text-[12px] font-semibold inline-flex items-center justify-center text-charcoal hover:bg-soft-grey"
              >
                {isArabic ? 'عرض التفاصيل' : 'View Details'}
              </Link>
              <button
                type="button"
                disabled
                className="min-h-11 rounded-lg bg-soft-grey border border-border px-2 py-2 text-[12px] font-semibold text-muted-text"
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
