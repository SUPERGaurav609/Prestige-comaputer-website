'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { formatCurrency } from '../../utils/formatCurrency'
import AnimatedCounter from '../common/AnimatedCounter'
import { MorphHeartIcon } from '../common/MorphIcons'

/* Micro Spec Icons */
function CpuIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
    </svg>
  )
}

function RamIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <path d="M6 10v4M10 10v4M14 10v4M18 10v4M6 18v2M10 18v2M14 18v2M18 18v2" />
    </svg>
  )
}

function SsdIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="7" cy="8" r="1" fill="currentColor" />
      <circle cx="7" cy="12" r="1" fill="currentColor" />
      <path d="M12 8h5M12 12h5M7 16h10" />
    </svg>
  )
}

function DisplayIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  )
}

function GpuIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <circle cx="8" cy="12" r="2.5" />
      <circle cx="16" cy="12" r="2.5" />
    </svg>
  )
}

function TrashIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
    </svg>
  )
}

/**
 * Robust Dynamic Normalizer for Any Cart Item (Database, API, or Custom Variant)
 */
export function normalizeCartItem(item) {
  if (!item) return null

  const rawId = item.id || item._id || item.slug || ''
  const id = rawId
  const title = item.name || item.title || 'Product'
  const price = Number(item.price ?? 0)

  // Image resolution: handles both local /uploads/ and remote URLs
  const firstImage = Array.isArray(item.images) ? item.images[0] : ''
  let image = item.image || (typeof firstImage === 'string' ? firstImage : firstImage?.url) || ''
  if (image && !image.startsWith('http') && !image.startsWith('/')) {
    image = `/${image}`
  }

  // Specs resolution
  let specs = []
  if (Array.isArray(item.specs)) {
    specs = item.specs.map((s) =>
      typeof s === 'string'
        ? { icon: CpuIcon, label: s }
        : { icon: s.icon || CpuIcon, label: s.label || String(s) }
    )
  } else if (item.specs && typeof item.specs === 'object') {
    if (item.specs.cpu || item.specs.processor) {
      specs.push({ icon: CpuIcon, label: item.specs.cpu || item.specs.processor })
    }
    if (item.specs.ram) {
      specs.push({ icon: RamIcon, label: item.specs.ram })
    }
    if (item.specs.storage) {
      specs.push({ icon: SsdIcon, label: item.specs.storage })
    }
    if (item.specs.display) {
      specs.push({ icon: DisplayIcon, label: item.specs.display })
    }
    if (item.specs.graphics) {
      specs.push({ icon: GpuIcon, label: item.specs.graphics })
    }
  } else if (typeof item.specs === 'string' && item.specs.trim()) {
    specs = item.specs
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => ({ icon: CpuIcon, label: s }))
  }

  return {
    ...item,
    id,
    title,
    name: title,
    price,
    condition: item.condition || '',
    image,
    specs,
    quantity: Math.max(1, Number(item.quantity || 1)),
    selected: item.selected !== false,
  }
}

export default function CartItemsList() {
  const { isArabic } = useLanguage()
  const {
    cartItems,
    updateCartItemQuantity,
    removeFromCart,
    clearCart,
    toggleCartItemSelection,
    wishlistIds,
    toggleWishlist,
  } = useStore()

  // Match items dynamically from cartItems
  const items = (Array.isArray(cartItems) ? cartItems : [])
    .map(normalizeCartItem)
    .filter(Boolean)

  const [removingIds, setRemovingIds] = useState([])
  const removeTimersRef = useRef(new Map())

  useEffect(() => {
    const timers = removeTimersRef.current
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId))
      timers.clear()
    }
  }, [])

  const handleAnimatedRemove = (itemId) => {
    const key = String(itemId)
    if (removingIds.includes(key)) return
    setRemovingIds((prev) => [...prev, key])
    const timerId = window.setTimeout(() => {
      removeTimersRef.current.delete(key)
      removeFromCart(itemId)
      setRemovingIds((prev) => prev.filter((id) => id !== key))
    }, 220)
    removeTimersRef.current.set(key, timerId)
  }

  return (
    <section className="flex-1 min-w-0" aria-label="Cart Items">
      {/* Top Bar: "Cart Items (X)" + "Clear Cart" */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-150 mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
          {isArabic ? 'عناصر السلة' : 'Cart Items'}{' '}
          <span className="text-action-red font-semibold text-lg sm:text-xl">
            (<AnimatedCounter value={items.length} />)
          </span>
        </h2>

        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-action-red hover:text-action-red hover:bg-red-50/80 px-2.5 py-1.5 rounded-lg border border-red-200 transition-colors cursor-pointer"
          >
            <TrashIcon className="w-4 h-4 shrink-0" />
            <span>{isArabic ? 'مسح السلة' : 'Clear Cart'}</span>
          </button>
        )}
      </div>

      {/* Empty State */}
      {items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-gray-250 p-8 sm:p-12 text-center shadow-xs">
          <div className="w-16 h-16 rounded-full bg-red-50 text-action-red flex items-center justify-center mx-auto mb-4">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.7 2.822-7.1H5.106m2.394 7.1L5.106 5.272M7.5 21a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm10.5 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-900">
            {isArabic ? 'سلة التسوق فارغة' : 'Your shopping cart is empty'}
          </h3>
          <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
            {isArabic
              ? 'يبدو أنك لم تضف أي منتج إلى سلتك حتى الآن. استعرض أحدث أجهزة الكمبيوتر والمعدات وابدأ التسوق!'
              : 'Looks like you haven\'t added anything to your cart yet. Browse our top computing catalog to start shopping!'}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3 flex-wrap">
            <Link
              href="/products"
              className="min-h-11 px-5 py-2.5 rounded-xl bg-action-red hover:bg-charcoal text-white text-sm font-semibold shadow-xs transition-colors"
            >
              {isArabic ? 'استكشف المنتجات' : 'Explore Products'}
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-3.5">
          {items.map((item) => {
            const isWishlisted = wishlistIds.includes(item.id)
            const isRemoving = removingIds.includes(String(item.id))

            return (
              <article
                key={item.id}
                className={`bg-white rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-sm transition-all duration-220 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6 overflow-hidden ${
                  isRemoving
                    ? 'opacity-0 -translate-x-5 rtl:translate-x-5 scale-[0.98] pointer-events-none'
                    : 'opacity-100 translate-x-0 scale-100'
                }`}
              >
                {/* Left Side: Checkbox + Thumbnail + Product Info */}
                <div className="flex-1 flex items-center gap-3 sm:gap-4 min-w-0 overflow-hidden">
                  {/* Red Square Checkbox */}
                  <button
                    type="button"
                    onClick={() => toggleCartItemSelection(item.id)}
                    aria-label={`Select ${item.title}`}
                    className={`w-11 h-11 rounded-md flex items-center justify-center shrink-0 transition-colors cursor-pointer border ${
                      item.selected
                        ? 'bg-action-red border-action-red text-white'
                        : 'bg-white border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {item.selected && (
                      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.8" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 8.5l3 3 6-7" />
                      </svg>
                    )}
                  </button>

                  {/* Thumbnail */}
                  <Link
                    href={`/products/${item.slug || item.id}`}
                    className="w-24 h-20 sm:w-28 sm:h-24 bg-gray-50/80 rounded-xl border border-gray-100 flex items-center justify-center p-2 shrink-0 hover:border-action-red/40 transition-colors overflow-hidden relative"
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                          const fallbackNode = e.currentTarget.parentElement?.querySelector('.visual-fallback')
                          if (fallbackNode) fallbackNode.style.display = 'flex'
                        }}
                      />
                    ) : null}
                    <div
                      className={`visual-fallback w-full h-full items-center justify-center ${item.image ? 'hidden' : 'flex'}`}
                    >
                      <svg viewBox="0 0 24 24" className="w-8 h-8 text-muted-text" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                        <rect x="2" y="3" width="20" height="14" rx="2" />
                        <path d="M8 21h8M12 17v4" />
                      </svg>
                    </div>
                  </Link>

                  {/* Details */}
                  <div className="min-w-0">
                    {item.condition && (
                      <span className="mb-1 inline-block rounded-md bg-soft-grey px-2 py-0.5 text-[10.5px] font-semibold text-charcoal">
                        {item.condition}
                      </span>
                    )}

                    {/* Title */}
                    <Link href={`/products/${item.slug || item.id}`} className="block">
                      <h3 className="text-[15px] sm:text-[16px] font-bold text-gray-900 truncate hover:text-action-red transition-colors">
                        {item.title}
                      </h3>
                    </Link>
                    {item.sku && (
                      <p className="mt-0.5 text-[11px] text-muted-text">
                        SKU: <bdi dir="ltr">{item.sku}</bdi>
                      </p>
                    )}

                    {/* Specs */}
                    {item.specs.length > 0 && (
                      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] sm:text-[12px] text-gray-600 font-medium max-w-full overflow-hidden">
                      {item.specs.map((spec, sIdx) => {
                        const SpecIcon = spec.icon || CpuIcon
                        return (
                          <div key={sIdx} className="inline-flex items-center gap-1 max-w-full min-w-0">
                            <SpecIcon className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                            <span className="truncate">{spec.label}</span>
                          </div>
                        )
                      })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Side: Price + Quantity Stepper + Heart / Trash Actions */}
                <div className="flex items-center justify-between md:justify-end gap-3 sm:gap-4 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-gray-100">
                  {/* Pricing */}
                  <div className="text-left md:text-right shrink-0">
                    <div className="text-lg sm:text-xl font-black text-action-red leading-tight whitespace-nowrap">
                      {formatCurrency(item.price, isArabic)}
                    </div>
                    <span className="text-[11px] font-medium text-muted-text block mt-0.5 whitespace-nowrap">
                      {isArabic ? 'رسوم التوصيل عند الدفع' : 'Delivery at checkout'}
                    </span>
                  </div>

                  {/* Quantity Stepper: [-] Qty [+] */}
                  <div className="flex items-center border border-gray-250 rounded-xl bg-gray-50/60 overflow-hidden shadow-xs">
                    <button
                      type="button"
                      onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                      aria-label={isArabic ? 'تقليل الكمية' : 'Decrease quantity'}
                      className="w-11 h-11 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors font-bold text-sm cursor-pointer"
                    >
                      &minus;
                    </button>
                    <span className="w-8 text-center text-xs sm:text-sm font-bold text-gray-900 select-none">
                      <AnimatedCounter value={item.quantity} />
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                      aria-label={isArabic ? 'زيادة الكمية' : 'Increase quantity'}
                      className="w-11 h-11 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 transition-colors font-bold text-sm cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  {/* Wishlist Heart Icon Button (expands label on hover/focus) */}
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item.id)}
                    aria-label={`Save ${item.title} to wishlist`}
                    className={`group/expand inline-flex items-center justify-center px-2.5 py-2 rounded-xl border transition-colors cursor-pointer ${
                      isWishlisted
                        ? 'border-action-red/30 bg-red-50/60 text-action-red'
                        : 'border-gray-200 text-gray-500 hover:text-action-red hover:bg-red-50/50'
                    }`}
                  >
                    <MorphHeartIcon filled={isWishlisted} className="w-4 h-4 shrink-0" />
                    <span className="pcs-expand-label text-[11.5px] font-semibold">
                      {isWishlisted
                        ? (isArabic ? 'محفوظ' : 'Saved')
                        : (isArabic ? 'حفظ' : 'Save')}
                    </span>
                  </button>

                  {/* Trash Icon Button (expands label on hover/focus) */}
                  <button
                    type="button"
                    onClick={() => handleAnimatedRemove(item.id)}
                    aria-label={`Remove ${item.title} from cart`}
                    className="group/expand inline-flex items-center justify-center px-2.5 py-2 rounded-xl border border-red-200 text-action-red hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <TrashIcon className="w-4 h-4 shrink-0" />
                    <span className="pcs-expand-label text-[11.5px] font-semibold">
                      {isArabic ? 'حذف' : 'Remove'}
                    </span>
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
