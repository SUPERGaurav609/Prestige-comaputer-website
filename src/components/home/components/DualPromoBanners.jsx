'use client'

import Link from 'next/link'
import { useLanguage } from '../../../context/LanguageContext'

export default function DualPromoBanners() {
  const { isArabic, isRtl } = useLanguage()

  const promos = [
    {
      id: 'gaming-systems',
      theme: 'light',
      image: '/banner/offer1.png',
      eyebrow: isArabic ? 'أداء فائق للألعاب' : 'Custom Gaming Rigs',
      title: isArabic ? 'تجميعات الألعاب ومحطات العمل' : 'Gaming PCs & Workstations',
      subtitle: isArabic
        ? 'أجهزة مخصصة بأحدث كروت الشاشة جاهزة في معرض المرقاب مول.'
        : 'Custom-built RTX systems ready at Al-Mirqab Mall showroom.',
      specs: isArabic
        ? ['كروت RTX الحديثة', 'جاهز بالمعرض']
        : ['RTX Series', 'Showroom Ready'],
      cta: isArabic ? 'تصفح الألعاب' : 'Shop Gaming',
      href: '/products?category=gaming',
    },
    {
      id: 'business-systems',
      theme: 'dark',
      image: '/banner/offer2.png',
      eyebrow: isArabic ? 'أجهزة الأعمال والشركات' : 'Enterprise & Business',
      title: isArabic ? 'أجهزة لابتوب للأعمال والدراسة' : 'Business & Pre-Owned Laptops',
      subtitle: isArabic
        ? 'أجهزة مفحوصة بالكامل مع ضمان رسمي وخيارات للشركات.'
        : 'Fully tested systems with official warranty and B2B support.',
      specs: isArabic
        ? ['فحص شامل', 'ضمان رسمي']
        : ['Certified Tested', 'Official Warranty'],
      cta: isArabic ? 'تصفح الأعمال' : 'Shop Business',
      href: '/products?category=business',
    },
  ]

  return (
    <section className="w-full bg-white py-6 sm:py-8" aria-label="Featured Collections">
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
          {promos.map((promo) => {
            const isLight = promo.theme === 'light'
            const surfaceHex = isLight ? '#F6F7FA' : '#0E0B10'
            const fadeDirection = isRtl ? 'to left' : 'to right'

            return (
              <Link
                key={promo.id}
                href={promo.href}
                className={`group relative overflow-hidden rounded-3xl border transition-all duration-300 flex flex-col-reverse sm:flex-row sm:items-stretch sm:min-h-[270px] ${
                  isLight
                    ? 'bg-[#F6F7FA] border-slate-200/90 hover:border-slate-300 shadow-[0_8px_28px_-12px_rgba(16,19,24,0.10)] hover:shadow-[0_18px_40px_-14px_rgba(16,19,24,0.16)]'
                    : 'bg-[#0E0B10] border-white/10 hover:border-action-red/40 shadow-[0_12px_32px_-12px_rgba(14,11,16,0.45)] hover:shadow-[0_20px_44px_-12px_rgba(197,22,48,0.24)]'
                }`}
              >
                {/* Content Pane */}
                <div className="relative z-10 flex flex-col justify-between p-6 sm:p-8 sm:w-[50%] shrink-0">
                  <div>
                    <div
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-3.5 ${
                        isLight
                          ? 'bg-white text-action-red border border-action-red/15 shadow-xs'
                          : 'bg-white/10 text-white border border-white/15 backdrop-blur-sm'
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-action-red shrink-0" />
                      <span>{promo.eyebrow}</span>
                    </div>

                    <h3
                      className={`text-xl sm:text-[23px] font-extrabold leading-[1.2] tracking-tight ${
                        isLight ? 'text-charcoal' : 'text-white'
                      }`}
                    >
                      {promo.title}
                    </h3>

                    <p
                      className={`mt-2.5 text-xs sm:text-[13.5px] leading-relaxed line-clamp-2 ${
                        isLight ? 'text-slate-600' : 'text-slate-300'
                      }`}
                    >
                      {promo.subtitle}
                    </p>
                  </div>

                  <div
                    className={`mt-5 pt-4 border-t flex flex-wrap items-center justify-between gap-2.5 ${
                      isLight ? 'border-slate-200/80' : 'border-white/10'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all duration-200 ${
                        isLight
                          ? 'bg-charcoal text-white group-hover:bg-action-red shadow-sm'
                          : 'bg-white text-charcoal group-hover:bg-action-red group-hover:text-white shadow-sm'
                      }`}
                    >
                      <span>{promo.cta}</span>
                      <svg
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isRtl
                            ? 'rotate-180 group-hover:-translate-x-0.5'
                            : 'group-hover:translate-x-0.5'
                        }`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </span>

                    <div className="flex items-center gap-1.5">
                      {promo.specs.map((spec) => (
                        <span
                          key={spec}
                          className={`px-2.5 py-1 rounded-full text-[10.5px] font-semibold whitespace-nowrap ${
                            isLight
                              ? 'bg-slate-200/70 text-slate-700'
                              : 'bg-white/8 text-slate-300 border border-white/10'
                          }`}
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hardware Visual Pane */}
                <div className="relative h-[190px] sm:h-auto sm:flex-1 overflow-hidden">
                  <img
                    src={promo.image}
                    alt={promo.title}
                    className="w-full h-full object-cover object-right transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  {/* Soft edge blend on desktop so hardware transitions cleanly into the content surface */}
                  <div
                    className="hidden sm:block absolute inset-y-0 w-16 pointer-events-none"
                    style={{
                      background: `linear-gradient(${fadeDirection}, ${surfaceHex} 0%, transparent 100%)`,
                      left: isRtl ? 'auto' : 0,
                      right: isRtl ? 0 : 'auto',
                    }}
                  />
                  {/* Soft bottom edge blend on mobile stacked view */}
                  <div
                    className="sm:hidden absolute inset-x-0 bottom-0 h-10 pointer-events-none"
                    style={{
                      background: `linear-gradient(to top, ${surfaceHex} 0%, transparent 100%)`,
                    }}
                  />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

