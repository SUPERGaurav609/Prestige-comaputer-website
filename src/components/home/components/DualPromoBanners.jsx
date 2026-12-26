'use client'

import Link from 'next/link'
import { useLanguage } from '../../../context/LanguageContext'

export default function DualPromoBanners() {
  const { isArabic, isRtl } = useLanguage()

  const promos = [
    {
      id: 'gaming-systems',
      image: '/banner/offer1.png',
      eyebrow: isArabic ? 'أداء فائق للألعاب' : 'CUSTOM GAMING RIGS',
      title: isArabic ? 'تجميعات الألعاب ومحطات العمل' : 'Gaming PCs & Workstations',
      subtitle: isArabic
        ? 'أجهزة مخصصة بأحدث كروت الشاشة جاهزة في معرض المرقاب مول.'
        : 'Custom-built RTX systems ready at Al-Mirqab Mall showroom.',
      cta: isArabic ? 'تصفح الألعاب' : 'Shop Gaming',
      href: '/products?category=gaming',
    },
    {
      id: 'business-systems',
      image: '/banner/offer2.png',
      eyebrow: isArabic ? 'أجهزة الأعمال والشركات' : 'ENTERPRISE & BUSINESS',
      title: isArabic ? 'أجهزة لابتوب للأعمال والدراسة' : 'Business & Pre-Owned Laptops',
      subtitle: isArabic
        ? 'أجهزة مفحوصة بالكامل مع ضمان رسمي وخيارات للشركات.'
        : 'Fully tested systems with official warranty and B2B support.',
      cta: isArabic ? 'تصفح الأعمال' : 'Shop Business',
      href: '/products?category=business',
    },
  ]

  return (
    <section className="w-full bg-white py-5 sm:py-7" aria-label="Featured Collections">
      <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {promos.map((promo) => (
            <Link
              key={promo.id}
              href={promo.href}
              className="group relative rounded-2xl overflow-hidden bg-charcoal min-h-[210px] sm:min-h-[240px] flex items-end p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={promo.image}
                alt={promo.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: isRtl
                    ? 'linear-gradient(to left, rgba(16,19,24,0.92) 0%, rgba(16,19,24,0.45) 60%, rgba(16,19,24,0.2) 100%)'
                    : 'linear-gradient(to right, rgba(16,19,24,0.92) 0%, rgba(16,19,24,0.45) 60%, rgba(16,19,24,0.2) 100%)',
                }}
              />
              <div className="relative z-10 max-w-[380px] text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-action-red text-white text-[10.5px] font-extrabold uppercase tracking-wider mb-2">
                  {promo.eyebrow}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold leading-tight">
                  {promo.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-gray-200 line-clamp-2">
                  {promo.subtitle}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-charcoal text-xs font-bold group-hover:bg-action-red group-hover:text-white transition-colors">
                  <span>{promo.cta}</span>
                  <span aria-hidden="true" className={isRtl ? 'rotate-180' : ''}>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
