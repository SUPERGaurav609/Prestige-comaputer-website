'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { getProductImageUrl, isProductReadyForSale } from '../../services/productApi'
import { formatCurrency } from '../../utils/formatCurrency'

export default function ProductGridItem({ product }) {
  const router = useRouter()
  const { wishlistIds, toggleWishlist, addToCart, buyNow } = useStore()
  const { isArabic } = useLanguage()
  const productId = product.slug || product.id || product._id
  const isWishlisted = wishlistIds.includes(productId)

  const rawImage =
    product.image ||
    (typeof product.images?.[0] === 'string'
      ? product.images[0]
      : product.images?.[0]?.url) ||
    ''
  const resolvedImageUrl = getProductImageUrl(rawImage)
  const productName = product.name || product.title || 'Computer System'

  const stock = typeof product.stock === 'number' ? product.stock : 0
  const isOutOfStock =
    stock <= 0 ||
    product.inStock === false ||
    product.status === 'Out of Stock'
  const canPurchase = !isOutOfStock && isProductReadyForSale(product)
  const conditionLabel = product.condition === 'Brand-New'
    ? (isArabic ? 'جديد' : 'Brand-New')
    : product.condition === 'Pre-Owned'
      ? (isArabic ? 'مستعمل' : 'Pre-Owned')
      : product.condition

  const [isAdded, setIsAdded] = useState(false)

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
    <article className="group bg-white rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative">
      <div>
        {/* Product Image Well (#F5F5F7 like iConnectQatar) with Top Badges & Wishlist */}
        <div className="relative rounded-xl bg-[#F5F5F7] p-3 mb-3 overflow-hidden">
          <div className="flex items-center justify-between gap-1.5 z-10 min-h-[28px]">
            <div className="flex items-center gap-1.5 flex-wrap">
              {isOutOfStock ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-charcoal text-white text-[10px] font-bold">
                  {isArabic ? 'غير متوفر' : 'Out of Stock'}
                </span>
              ) : product.condition ? (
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
              <svg
                viewBox="0 0 24 24"
                fill={isWishlisted ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth="2"
                className="w-[18px] h-[18px]"
                aria-hidden="true"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </button>
          </div>

          <Link
            href={`/products/${productId}`}
            className="py-2 flex items-center justify-center min-h-[140px] max-h-[140px] transition-transform duration-300 group-hover:scale-[1.03] cursor-pointer overflow-hidden"
          >
            {resolvedImageUrl ? (
              <img
                src={resolvedImageUrl}
                alt={productName}
                className="max-h-[136px] max-w-full object-contain"
                loading="lazy"
              />
            ) : (
              <div className="w-full h-[120px] rounded-lg bg-white/70 border border-border/60 flex flex-col items-center justify-center text-muted-text">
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
                onClick={handleAddToCart}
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
                href={`/products/${productId}`}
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

          <div className="mt-2 flex items-center justify-between text-[11.5px] text-muted-text">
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

          {/* Pricing Row in QAR */}
          <div className="mt-2.5 pt-1 flex items-baseline justify-between gap-1 flex-wrap">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[17px] font-extrabold text-action-red">
                {formatCurrency(product.price, isArabic)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3.5 pt-1 grid grid-cols-2 gap-2">
        <button
          type="button"
          disabled={!canPurchase}
          onClick={handleAddToCart}
          className={`min-h-11 whitespace-nowrap text-[11px] font-bold py-2 px-2 rounded-full flex items-center justify-center gap-1 shadow-xs hover:shadow-md active:scale-[0.98] transition-all cursor-pointer ${isOutOfStock
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
            : isAdded
              ? 'bg-[#ECFDF5] text-[#047857]'
              : 'bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-charcoal'
            }`}
        >
          {isOutOfStock
            ? (isArabic ? 'نفد المخزون' : 'Out of Stock')
            : !canPurchase
              ? (isArabic ? 'التفاصيل مطلوبة' : 'Details Required')
              : isAdded
                ? (isArabic ? 'تمت الإضافة' : 'Added')
                : (isArabic ? 'أضف للسلة' : 'Add to Cart')}
        </button>
        <button
          type="button"
          disabled={!canPurchase}
          onClick={handleBuyNow}
          className="min-h-11 whitespace-nowrap rounded-full bg-gradient-to-r from-[#1E293B] to-[#0F172A] hover:from-action-red hover:to-[#9F1239] px-2 py-2 text-[11px] font-bold text-white shadow-xs hover:shadow-md active:scale-[0.98] transition-all disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
        >
          {isArabic ? 'اشترِ الآن' : 'Buy Now'}
        </button>
      </div>
    </article>
  )
}
