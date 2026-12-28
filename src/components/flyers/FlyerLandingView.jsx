'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'
import { getFlyerById, getFlyerImageUrl } from '../../services/flyerApi'
import { getProducts } from '../../services/productApi'
import ProductGridItem from '../products/ProductGridItem'

export default function FlyerLandingView({ flyerId }) {
  const { isArabic } = useLanguage()
  const [flyer, setFlyer] = useState(null)
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true

    async function loadCampaign() {
      try {
        const campaign = await getFlyerById(flyerId)
        if (!campaign || !active) return

        let currentProducts
        if (campaign.productSkus?.length) {
          const results = await Promise.all(
            campaign.productSkus.map((sku) => getProducts({ search: sku, limit: 200 }))
          )
          const bySku = new Map(
            results
              .flatMap((result) => result.products || [])
              .filter((product) => product.stock > 0 && product.status === 'Active')
              .map((product) => [product.sku, product])
          )
          currentProducts = campaign.productSkus
            .map((sku) => bySku.get(sku))
            .filter(Boolean)
        } else {
          const result = await getProducts({
            categorySlug: campaign.categorySlug,
            limit: 100,
          })
          currentProducts = (result.products || []).filter(
            (product) => product.stock > 0 && product.status === 'Active'
          )
        }

        if (active) {
          setFlyer(campaign)
          setProducts(currentProducts)
          setStatus('ready')
        }
      } catch {
        if (active) setStatus('unavailable')
      }
    }

    loadCampaign()
    return () => { active = false }
  }, [flyerId])

  if (status === 'loading') {
    return (
      <main className="site-container py-10 space-y-6 animate-pulse">
        <div className="h-52 sm:h-64 rounded-2xl bg-slate-200/80" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="rounded-2xl bg-white border border-slate-200/80 p-4 space-y-3">
              <div className="h-44 rounded-xl bg-slate-200/70" />
              <div className="h-4 w-3/4 rounded bg-slate-200/70" />
              <div className="h-9 rounded-lg bg-slate-100" />
            </div>
          ))}
        </div>
      </main>
    )
  }

  if (status === 'unavailable' || !flyer) {
    return (
      <main className="site-container py-12">
        <h1 className="text-2xl font-bold text-charcoal">{isArabic ? 'الحملة غير متاحة' : 'Campaign unavailable'}</h1>
        <p className="mt-2 text-muted-text">{isArabic ? 'انتهت هذه الحملة أو لم تعد متاحة.' : 'This campaign has expired or is no longer available.'}</p>
        <Link href="/products" className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-action-red px-5 font-semibold text-white">
          {isArabic ? 'تصفح المنتجات الحالية' : 'Browse current products'}
        </Link>
      </main>
    )
  }

  const title = isArabic ? flyer.titleAr || flyer.title : flyer.title
  const cover = isArabic && flyer.coverImageAr ? flyer.coverImageAr : flyer.coverImage

  return (
    <main className="site-container py-8 sm:py-12">
      <header className="mb-8 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(260px,420px)] md:items-center">
        <div>
          <p className="text-sm font-semibold text-muted-text">{isArabic ? flyer.categoryAr || flyer.category : flyer.category}</p>
          <h1 className="mt-2 text-3xl font-bold text-charcoal">{title}</h1>
          {(isArabic ? flyer.subtitleAr || flyer.subtitle : flyer.subtitle) && (
            <p className="mt-3 max-w-2xl text-muted-text">
              {isArabic ? flyer.subtitleAr || flyer.subtitle : flyer.subtitle}
            </p>
          )}
          {flyer.validUntil && (
            <p className="mt-3 text-sm text-muted-text">
              {isArabic ? 'سارية حتى ' : 'Valid until '}
              <time dateTime={flyer.validUntil}>
                {new Date(flyer.validUntil).toLocaleDateString(isArabic ? 'ar-QA' : 'en-QA')}
              </time>
            </p>
          )}
          {flyer.pdfUrl && (
            <a href={flyer.pdfUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-border px-4 font-semibold text-charcoal hover:border-action-red hover:text-action-red">
              {isArabic ? 'فتح النشرة الكاملة' : 'Open full flyer'}
            </a>
          )}
        </div>
        <img
          src={getFlyerImageUrl(cover)}
          alt={title}
          className="max-h-72 w-full rounded-xl border border-border bg-white object-contain p-2"
        />
      </header>

      <section aria-labelledby="campaign-products-heading">
        <h2 id="campaign-products-heading" className="mb-5 text-2xl font-bold text-charcoal">
          {isArabic ? 'منتجات الحملة المتوفرة' : 'In-stock campaign products'}
        </h2>
        {products.length ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-5">
            {products.map((product) => (
              <ProductGridItem key={product._id || product.sku} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-border bg-soft-grey p-5 text-muted-text">
            {isArabic ? 'لا توجد منتجات متاحة حالياً في هذه الحملة.' : 'No in-stock products are currently available in this campaign.'}
            <Link href="/products" className="ms-2 font-semibold text-action-red underline">
              {isArabic ? 'تصفح جميع المنتجات' : 'Browse all products'}
            </Link>
          </div>
        )}
      </section>
    </main>
  )
}
