'use client'

import Link from 'next/link'
import { useLanguage, CATEGORY_TRANSLATIONS } from '../../context/LanguageContext'

export default function ProductBreadcrumbs({
  category = '',
  categorySlug = '',
  brand = '',
  productName = '',
}) {
  const { isArabic } = useLanguage()

  const catLower = (category || '').toLowerCase().trim()
  const categoryAr = (CATEGORY_TRANSLATIONS && CATEGORY_TRANSLATIONS[catLower]) || category

  return (
    <nav aria-label="Breadcrumb" className="py-2.5 text-[12.5px] text-muted-text">
      <ol className="flex items-center flex-wrap gap-1.5 sm:gap-2">
        <li className="flex items-center gap-1.5">
          <Link
            href="/"
            className="hover:text-action-red transition-colors flex items-center gap-1"
          >
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              className="w-3.5 h-3.5 text-muted-text"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M9.293 2.293a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 17 11h-1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6H3a1 1 0 0 1-.707-1.707l7-7Z"
                clipRule="evenodd"
              />
            </svg>
            <span>{isArabic ? 'الرئيسية' : 'Home'}</span>
          </Link>
          <span className="text-muted-text rtl:rotate-180 inline-block">&gt;</span>
        </li>

        {category && (
        <li className="flex items-center gap-1.5">
          <Link
            href={`/products?category=${encodeURIComponent(categorySlug || category.toLowerCase())}`}
            className="hover:text-action-red transition-colors"
          >
            {isArabic ? categoryAr : category}
          </Link>
          <span className="text-muted-text rtl:rotate-180 inline-block">&gt;</span>
        </li>
        )}

        {brand && (
          <li className="flex items-center gap-1.5">
            <Link
              href={`/products?brand=${encodeURIComponent(brand)}`}
              className="hover:text-action-red transition-colors"
            >
              {brand}
            </Link>
            <span className="text-muted-text rtl:rotate-180 inline-block">&gt;</span>
          </li>
        )}

        <li className="font-semibold text-charcoal truncate max-w-[240px] sm:max-w-none" aria-current="page">
          {productName}
        </li>
      </ol>
    </nav>
  )
}
