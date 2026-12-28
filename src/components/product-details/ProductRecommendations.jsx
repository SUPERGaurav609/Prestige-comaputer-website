'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { getProductImageUrl, getProducts, isProductReadyForSale } from '../../services/productApi'
import { formatCurrency } from '../../utils/formatCurrency'
import { CartAddMorphIcon, MorphHeartIcon } from '../common/MorphIcons'

export default function ProductRecommendations({ relatedProducts = [] }) {
  const router = useRouter()
  const { isArabic, isRtl } = useLanguage()
  const { wishlistIds, toggleWishlist, addToCart, buyNow } = useStore()
  const [fallbackProducts, setFallbackProducts] = useState([])
  const [addedId, setAddedId] = useState(null)

  useEffect(() => {
    let isMounted = true
    if (!relatedProducts || relatedProducts.length < 4) {
      getProducts({ limit: 8, sort: 'popularity' })
        .then((res) => {
          if (isMounted && res?.products && Array.isArray(res.products)) {
            setFallbackProducts(res.products)
          }
        })
        .catch((err) => {
          console.warn('Could not load related recommendations:', err.message)
        })
    }
    return () => {
      isMounted = false
    }
  }, [relatedProducts])

  const sourceList = useMemo(() => {
    const primary = Array.isArray(relatedProducts) ? relatedProducts : []
    const seen = new Set(primary.map((p) => String(p.slug || p._id || p.id)))
    const combined = [...primary]
    for (const p of fallbackProducts) {
      if (combined.length >= 4) break
      const key = String(p.slug || p._id || p.id)
      if (!seen.has(key)) {
        seen.add(key)
        combined.push(p)
      }
    }
    return combined.slice(0, 4)
  }, [relatedProducts, fallbackProducts])

  const items = useMemo(() => {
    return sourceList.filter(isProductReadyForSale).map((p) => {
      const rawImg =
        p.image ||
        (typeof p.images?.[0] === 'string' ? p.images[0] : p.images?.[0]?.url) ||
        ''
      const imgUrl = getProductImageUrl(rawImg)
      const targetId = p.slug || p._id || p.id
      const price = Number(p.price) || 0
      const hasStockField = typeof p.stock === 'number'
      const inStock = hasStockField ? p.stock > 0 && p.inStock !== false : p.inStock !== false
      return {
        raw: p,
        id: targetId,
        brand: p.brand || '',
        condition: p.condition || '',
        name: p.name || p.title || 'Product',
        price,
        inStock,
        imgUrl,
        href: `/products/${targetId}`,
      }
    })
  }, [sourceList])

  if (items.length === 0) return null

  const gridColsClass =
    items.length === 1
      ? 'grid-cols-1 max-w-sm'
      : items.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : items.length === 3
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'

  const handleAdd = (prod) => {
    if (!prod.inStock) return
    if (addToCart(prod.raw) !== false) {
      setAddedId(prod.id)
      setTimeout(() => setAddedId(null), 1800)
    }
  }

  const handleBuy = (prod) => {
    if (!prod.inStock) return
    if (buyNow({ ...prod.raw, id: prod.id, quantity: 1 })) {
      router.push('/checkout')
    }
  }

  return (
    <section className="mt-12 sm:mt-14 pt-8 border-t border-slate-100">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2.5">
          <span className="w-1.5 h-6 rounded-full bg-action-red shrink-0" aria-hidden="true" />
          <h2 className="text-[20px] sm:text-[24px] font-black text-charcoal tracking-tight">
            {isArabic ? 'قد يعجبك أيضاً' : 'You Might Also Like'}
          </h2>
        </div>

        <Link
          href="/products"
          className="group min-h-10 px-4 rounded-full bg-[#F8FAFC] hover:bg-action-red text-action-red hover:text-white border border-slate-200/90 hover:border-action-red text-[12.5px] font-bold inline-flex items-center gap-1.5 shadow-2xs transition-all whitespace-nowrap"
        >
          <span>{isArabic ? 'عرض المزيد' : 'View More'}</span>
          <span
            aria-hidden="true"
            className={`inline-block transition-transform ${
              isRtl ? 'rotate-180 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'
            }`}
          >
            →
          </span>
        </Link>
      </div>

      {/* Cards Grid */}
      <div className={`w-full grid ${gridColsClass} gap-4 sm:gap-5`}>
        {items.map((prod) => {
          const isWishlisted = wishlistIds.includes(prod.id)
          const isJustAdded = addedId === prod.id
          return (
            <article
              key={prod.id}
              className="group bg-white rounded-[15px] border border-slate-200/90 p-3.5 sm:p-4 flex flex-col justify-between shadow-[0_6px_20px_-4px_rgba(16,19,24,0.08),0_2px_6px_-2px_rgba(16,19,24,0.04)] hover:shadow-[0_18px_38px_-8px_rgba(16,19,24,0.14),0_6px_14px_-4px_rgba(16,19,24,0.06)] hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden"
            >
              <div>
                {/* Clean White Image Stage */}
                <div className="relative rounded-[12px] bg-white px-1 pt-1 pb-2 mb-2.5 overflow-hidden">
                  <div className="flex items-center justify-between gap-1.5 min-h-[28px]">
                    {prod.condition ? (
                      <span className="inline-flex items-center rounded-full bg-[#F8FAFC] px-2.5 py-0.5 text-[10.5px] font-semibold text-charcoal border border-slate-200/80">
                        {prod.condition === 'Pre-Owned'
                          ? (isArabic ? 'مستعمل' : 'Pre-Owned')
                          : (isArabic ? 'جديد' : 'Brand-New')}
                      </span>
                    ) : <span />}

                    <button
                      type="button"
                      onClick={() => toggleWishlist(prod.id)}
                      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                      className={`min-h-9 min-w-9 rounded-full bg-[#F8FAFC] hover:bg-white border border-slate-200/80 shadow-xs flex items-center justify-center transition-colors cursor-pointer ${
                        isWishlisted ? 'text-action-red' : 'text-slate-500 hover:text-action-red'
                      }`}
                    >
                      <MorphHeartIcon filled={isWishlisted} />
                    </button>
                  </div>

                  <Link
                    href={prod.href}
                    className="w-full h-[180px] sm:h-[195px] flex items-center justify-center overflow-hidden py-2 transition-transform duration-300 group-hover:scale-[1.04]"
                  >
                    {prod.imgUrl ? (
                      <img
                        src={prod.imgUrl}
                        alt={prod.name}
                        className="w-full h-full object-contain px-2"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300">
                        <svg className="w-10 h-10 stroke-current" fill="none" viewBox="0 0 24 24">
                          <rect x="3" y="4" width="18" height="12" rx="2" strokeWidth="1.5" />
                          <path d="M7 20h10M12 16v4" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </div>
                    )}
                  </Link>
                </div>

                {/* Brand & Title */}
                <div className="px-0.5">
                  {prod.brand && (
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      {prod.brand}
                    </p>
                  )}
                  <Link href={prod.href} className="block mt-1">
                    <h3 className="min-h-[42px] text-[15px] font-extrabold text-charcoal group-hover:text-action-red transition-colors line-clamp-2 leading-[1.35]">
                      {prod.name}
                    </h3>
                  </Link>
                </div>
              </div>

              {/* Price & Actions */}
              <div className="mt-3 pt-2.5 border-t border-slate-100">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[19px] font-black text-action-red tracking-tight">
                    {formatCurrency(prod.price, isArabic)}
                  </span>
                  {prod.inStock && (
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      {isArabic ? 'متوفر' : 'In Stock'}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={!prod.inStock}
                    onClick={() => handleAdd(prod)}
                    className={`min-h-10 min-w-0 w-full rounded-xl px-2 py-2 text-[12px] font-semibold inline-flex items-center justify-center gap-1 whitespace-nowrap overflow-hidden transition-all cursor-pointer ${
                      !prod.inStock
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : isJustAdded
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-slate-50 hover:bg-charcoal text-charcoal hover:text-white border border-slate-200 hover:border-charcoal'
                    }`}
                  >
                    {isJustAdded ? (
                      <span className="inline-flex items-center gap-1 truncate">
                        <CartAddMorphIcon added className="w-3.5 h-3.5 shrink-0" />
                        <span>{isArabic ? 'تمت الإضافة' : 'Added'}</span>
                      </span>
                    ) : (
                      <span className="truncate">{isArabic ? 'أضف للسلة' : 'Add to Cart'}</span>
                    )}
                  </button>
                  <button
                    type="button"
                    disabled={!prod.inStock}
                    onClick={() => handleBuy(prod)}
                    className="min-h-10 min-w-0 w-full rounded-xl bg-action-red hover:bg-[#a81228] px-2 py-2 text-[12px] font-semibold text-white whitespace-nowrap overflow-hidden shadow-xs hover:shadow-md active:scale-[0.98] transition-all disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                  >
                    <span className="truncate">{isArabic ? 'اشترِ الآن' : 'Buy Now'}</span>
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
