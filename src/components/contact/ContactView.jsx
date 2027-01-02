'use client'

import companyInfo from '../../data/companyInfo'
import { useLanguage } from '../../context/LanguageContext'

export default function ContactView() {
  const { isArabic } = useLanguage()

  const heroFeatures = [
    {
      title: isArabic ? 'متجر موثوق' : 'Trusted Store',
      desc: isArabic ? 'خدمة عملاء الدوحة' : 'Serving Doha customers',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'دعم متخصص' : 'Expert Support',
      desc: isArabic ? 'استشارات سريعة وعملية' : 'Quick, practical advice',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M4 13a8 8 0 0 1 16 0" />
          <rect x="3" y="13" width="3.2" height="5.5" rx="1.4" />
          <rect x="17.8" y="13" width="3.2" height="5.5" rx="1.4" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'جاهز للأعمال' : 'Business Ready',
      desc: isArabic ? 'توريد الجملة والتأجير' : 'Bulk supply and leasing',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
  ]

  const getInTouchCards = [
    {
      id: 'address',
      title: isArabic ? 'عنوان المتجر' : 'Store Address',
      line1: isArabic
        ? 'البرج 1، الطابق الثاني، مكتب 201، مول المرقاب، شارع المرقاب الجديد، الدوحة'
        : 'Tower 1, 2nd Floor, Office No 201 Al-Mirqab Mall, Al Mirqab Al Jadeed St, Doha',
      cta: isArabic ? 'احصل على الاتجاهات' : 'Get Directions',
      href: companyInfo.location.googleMapsUrl,
      external: true,
      iconBg: 'bg-rose-50 text-action-red',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
    },
    {
      id: 'phone',
      title: isArabic ? 'الهاتف' : 'Phone',
      line1: companyInfo.phones.whatsapp,
      line2: companyInfo.phones.primary,
      cta: isArabic ? 'اتصل بنا' : 'Call Us',
      href: companyInfo.phones.callUrl,
      external: false,
      ltr: true,
      iconBg: 'bg-rose-50 text-action-red',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    },
    {
      id: 'whatsapp',
      title: isArabic ? 'واتساب' : 'WhatsApp',
      line1: companyInfo.phones.whatsapp,
      line2: isArabic ? 'تحدث معنا عبر واتساب' : 'Chat with us on WhatsApp',
      cta: isArabic ? 'ابدأ المحادثة' : 'Chat Now',
      href: companyInfo.phones.whatsappUrl,
      external: true,
      ltr: true,
      iconBg: 'bg-emerald-50 text-[#15803D]',
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
        </svg>
      ),
    },
    {
      id: 'b2b',
      title: isArabic ? 'مبيعات الشركات / B2B' : 'Business Sales / B2B',
      line1: companyInfo.emails.b2b,
      line2: isArabic
        ? 'عروض الأسعار، التأجير، طلبات الجملة، والمشتريات'
        : 'Quotes, leasing, bulk orders, and procurement',
      cta: isArabic ? 'مراسلة مبيعات الشركات' : 'Email Business Sales',
      href: `mailto:${companyInfo.emails.b2b}`,
      external: false,
      ltr: true,
      iconBg: 'bg-rose-50 text-action-red',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
    {
      id: 'general',
      fullSpan: true,
      title: isArabic ? 'الاستفسارات العامة' : 'General Enquiries',
      line1: companyInfo.emails.general,
      line2: isArabic
        ? 'المنتجات، التوفر، والمساعدة العامة'
        : 'Products, availability, and general assistance',
      cta: isArabic ? 'إرسال بريد إلكتروني' : 'Send Email',
      href: `mailto:${companyInfo.emails.general}`,
      external: false,
      ltr: true,
      iconBg: 'bg-rose-50 text-action-red',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
  ]

  const businessSolutions = [
    {
      title: isArabic ? 'توريد الجملة' : 'Bulk Supply',
      desc: isArabic ? 'تسعير الكميات' : 'Volume pricing',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'تأجير الأجهزة' : 'IT Leasing',
      desc: isArabic ? 'حلول مرنة' : 'Flexible solutions',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'طلبات عروض الأسعار' : 'Quote Requests',
      desc: isArabic ? 'عروض أسعار سريعة' : 'Fast quotations',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'المشتريات' : 'Procurement',
      desc: isArabic ? 'دعم متكامل' : 'End-to-end support',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
  ]

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen text-charcoal" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 py-6 sm:py-8 space-y-6">
        {/* 1. Hero Split Card */}
        <section className="rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-8 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-action-red">
              {isArabic ? 'اتصل بنا' : 'CONTACT US'}
            </p>
            <h1 className="text-3xl sm:text-[46px] font-black leading-[1.08] tracking-tight">
              <span className="block text-charcoal">{isArabic ? 'نحن هنا' : "We're Here"}</span>
              <span className="block text-action-red">{isArabic ? 'لمساعدتك دائماً' : 'To Help You'}</span>
            </h1>
            <p className="max-w-lg text-sm sm:text-[15px] leading-relaxed text-slate-600">
              {isArabic
                ? 'هل لديك أسئلة حول عروضنا الأسبوعية أو منتجاتنا أو تحتاج إلى استشارة متخصصة؟ فريقنا جاهز لمساعدتك.'
                : 'Have questions about our weekly flyers, products, or need expert advice? Our team is ready to assist you.'}
            </p>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {heroFeatures.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3 flex items-start gap-2.5"
                >
                  <span className="w-8 h-8 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0">
                    {feat.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-charcoal">{feat.title}</p>
                    <p className="text-[11px] text-muted-text leading-snug mt-0.5">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 shadow-md aspect-[16/10] bg-charcoal">
              <img
                src="/contact-showroom.jpg"
                alt="Prestige Computers Showroom at Al Mirqab Mall, Doha"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-wrap items-end justify-between gap-3 text-white">
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-white/80">
                    PRESTIGE COMPUTERS
                  </p>
                  <p className="text-lg sm:text-xl font-black text-white">
                    {isArabic ? 'مول المرقاب، الدوحة' : 'Al Mirqab Mall, Doha'}
                  </p>
                </div>
                <a
                  href="#our-location"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-white/25 bg-black/55 hover:bg-action-red px-4 text-xs font-bold text-white backdrop-blur-xs transition-colors"
                >
                  <span>{isArabic ? 'زيارة متجرنا' : 'Visit Our Store'}</span>
                  <span aria-hidden="true">{isArabic ? '←' : '→'}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Get In Touch + Talk To Our Team */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Get In Touch */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-7 shadow-2xs space-y-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-charcoal">
                {isArabic ? 'تواصل معنا' : 'Get In Touch'}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                {isArabic ? 'جميع الطرق المباشرة للتواصل مع فريقنا.' : 'All the direct ways to reach our team.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {getInTouchCards.map((card) => (
                <div
                  key={card.id}
                  className={`rounded-xl border border-slate-200/90 bg-white p-4 flex flex-col justify-between gap-3 ${
                    card.fullSpan ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${card.iconBg}`}>
                      {card.icon}
                    </span>
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="text-sm font-extrabold text-charcoal">{card.title}</h3>
                      <p className="text-xs text-slate-600 break-words" dir={card.ltr ? 'ltr' : undefined}>
                        {card.line1}
                      </p>
                      {card.line2 && (
                        <p className="text-xs text-slate-600 break-words" dir={card.ltr ? 'ltr' : undefined}>
                          {card.line2}
                        </p>
                      )}
                    </div>
                  </div>

                  <a
                    href={card.href}
                    target={card.external ? '_blank' : undefined}
                    rel={card.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-action-red hover:underline self-start ps-12"
                  >
                    <span>{card.cta}</span>
                    <span aria-hidden="true">{isArabic ? '←' : '→'}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dark Talk To Our Team Card */}
          <div className="lg:col-span-5 rounded-2xl bg-[#101318] text-white p-5 sm:p-7 shadow-md flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-action-red">
                  {isArabic ? 'تحدث مع فريقنا' : 'TALK TO OUR TEAM'}
                </p>
                <h2 className="mt-1 text-2xl sm:text-[28px] font-black text-white leading-tight">
                  {isArabic ? 'اختر ما يناسبك' : 'Choose what suits you'}
                </h2>
                <p className="mt-1.5 text-xs sm:text-[13px] text-white/75">
                  {isArabic
                    ? 'المبيعات والدعم والاتجاهات واستفسارات الشركات.'
                    : 'Sales, support, directions, and business enquiries.'}
                </p>
              </div>

              <div className="space-y-2.5">
                <a
                  href={companyInfo.phones.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full rounded-xl bg-action-red hover:bg-[#a81228] px-4 py-3 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">{isArabic ? 'تحدث عبر واتساب' : 'Chat on WhatsApp'}</p>
                      <p className="text-[11px] text-white/85">{isArabic ? 'احصل على إجابات سريعة' : 'Get quick answers'}</p>
                    </div>
                  </div>
                  <span aria-hidden="true" className="text-white">{isArabic ? '←' : '→'}</span>
                </a>

                <a
                  href={companyInfo.phones.callUrl}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] px-4 py-3 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-white/10 text-white/85 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">{isArabic ? 'اتصل الآن' : 'Call Now'}</p>
                      <p className="text-[11px] text-white/70" dir="ltr">
                        {companyInfo.phones.whatsapp} / {companyInfo.phones.primary}
                      </p>
                    </div>
                  </div>
                  <span aria-hidden="true" className="text-white/80">{isArabic ? '←' : '→'}</span>
                </a>

                <a
                  href={`mailto:${companyInfo.emails.b2b}`}
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] px-4 py-3 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-white/10 text-white/85 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">{isArabic ? 'راسل مبيعات الشركات' : 'Email B2B Sales'}</p>
                      <p className="text-[11px] text-white/70" dir="ltr">{companyInfo.emails.b2b}</p>
                    </div>
                  </div>
                  <span aria-hidden="true" className="text-white/80">{isArabic ? '←' : '→'}</span>
                </a>

                <a
                  href="#our-location"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] px-4 py-3 flex items-center justify-between gap-3 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-white/10 text-white/85 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                        <path d="M3 9l2.4-4.8A2 2 0 0 1 7.2 3h9.6a2 2 0 0 1 1.8 1.2L21 9" />
                        <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-sm font-bold text-white">{isArabic ? 'زيارة المعرض' : 'Visit Store'}</p>
                      <p className="text-[11px] text-white/70">
                        {isArabic ? 'مول المرقاب، الدوحة' : 'Al Mirqab Mall, Doha'}
                      </p>
                    </div>
                  </div>
                  <span aria-hidden="true" className="text-white/80">{isArabic ? '←' : '→'}</span>
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-start gap-3">
              <span className="w-8 h-8 rounded-full bg-white/10 text-action-red flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
              </span>
              <div className="text-xs">
                <p className="font-bold text-white">{isArabic ? 'ساعات العمل' : 'Store Hours'}</p>
                <p className="text-white/75 mt-0.5">
                  {isArabic
                    ? 'السبت إلى الخميس 10:00 ص - 10:00 م. الجمعة 2:30 م - 10:30 م.'
                    : 'Saturday to Thursday 10:00 AM - 10:00 PM. Friday 2:30 PM - 10:30 PM.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Solutions Built for Your Business Strip */}
        <section className="rounded-2xl bg-white border border-slate-200/80 px-5 py-5 sm:px-7 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-3">
            <h2 className="text-base font-extrabold text-charcoal">
              {isArabic ? 'حلول مصممة لأعمالك' : 'Solutions Built for Your Business'}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              {isArabic
                ? 'معدات تقنية موثوقة ودعم مشتريات عملي.'
                : 'Reliable IT equipment and practical procurement support.'}
            </p>
          </div>

          <div className="lg:col-span-9 grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {businessSolutions.map((sol) => (
              <div key={sol.title} className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0">
                  {sol.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-charcoal">{sol.title}</p>
                  <p className="text-[11px] text-muted-text truncate">{sol.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Our Location / Visit Prestige Computers */}
        <section
          id="our-location"
          className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-2xs"
        >
          <div className="px-5 py-5 sm:px-7 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-action-red">
                {isArabic ? 'موقعنا' : 'OUR LOCATION'}
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-black text-charcoal">
                {isArabic ? 'تفضل بزيارة برستيج كمبيوترز' : 'Visit Prestige Computers'}
              </h2>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
                {isArabic ? 'تجدنا داخل مول المرقاب في الدوحة.' : 'Find us inside Al Mirqab Mall in Doha.'}
              </p>
            </div>

            <a
              href={companyInfo.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white hover:border-action-red hover:text-action-red px-4 text-xs font-bold text-charcoal transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{isArabic ? 'فتح الاتجاهات' : 'Open Directions'}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between bg-white">
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src="/banner/storefront.png"
                  alt="Al Mirqab Mall Exterior"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6 space-y-3">
                <h3 className="text-lg font-extrabold text-charcoal">
                  {isArabic ? 'مول المرقاب' : 'Al Mirqab Mall'}
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-600">
                  {isArabic
                    ? 'البرج 1، الطابق الثاني، مكتب 201، مول المرقاب، شارع المرقاب الجديد، الدوحة'
                    : 'Tower 1, 2nd Floor, Office No 201 Al-Mirqab Mall, Al Mirqab Al Jadeed St, Doha'}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    isArabic ? 'وصول سهل' : 'Easy access',
                    isArabic ? 'مواقف للعملاء' : 'Customer parking',
                    isArabic ? 'فريق متخصص' : 'Expert staff',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-[#F8FAFC] border border-slate-200/80 text-[11px] font-semibold text-charcoal"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[300px] sm:min-h-[380px] bg-slate-100">
              <iframe
                title={isArabic ? 'خريطة برستيج كمبيوترز في مول المرقاب الدوحة' : 'Prestige Computers Al Mirqab Mall Doha Map'}
                src={companyInfo.location.googleMapsEmbed}
                className="w-full h-full min-h-[300px] border-0"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </section>
      </div>

      {/* 5. Bottom Dark Info Bar */}
      <div className="w-full bg-[#101318] text-white border-t border-white/10">
        <div className="max-w-[1450px] mx-auto px-4 lg:px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-5 divide-y md:divide-y-0 md:divide-x divide-white/10">
          <div className="flex items-start gap-3 pt-2 md:pt-0">
            <span className="w-9 h-9 rounded-full bg-action-red text-white flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <div className="text-xs">
              <p className="font-bold uppercase tracking-wider text-white/60">
                {isArabic ? 'زيارة متجرنا' : 'VISIT OUR STORE'}
              </p>
              <p className="mt-0.5 text-white/90 leading-relaxed">
                {isArabic
                  ? 'البرج 1، الطابق الثاني، مكتب 201، مول المرقاب، شارع المرقاب الجديد، الدوحة'
                  : 'Tower 1, 2nd Floor, Office No 201 Al-Mirqab Mall, Al Mirqab Al Jadeed St, Doha'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 pt-4 md:pt-0 md:ps-6">
            <span className="w-9 h-9 rounded-full bg-action-red text-white flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <div className="text-xs">
              <p className="font-bold uppercase tracking-wider text-white/60">
                {isArabic ? 'الاتصال وواتساب' : 'CALL & WHATSAPP'}
              </p>
              <p className="mt-0.5 text-white/90" dir="ltr">
                {companyInfo.phones.whatsapp} / {companyInfo.phones.primary}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 pt-4 md:pt-0 md:ps-6">
            <span className="w-9 h-9 rounded-full bg-action-red text-white flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </span>
            <div className="text-xs">
              <p className="font-bold uppercase tracking-wider text-white/60">
                {isArabic ? 'ساعات العمل' : 'STORE HOURS'}
              </p>
              <p className="mt-0.5 text-white/90 leading-relaxed">
                {isArabic
                  ? 'السبت إلى الخميس 10:00 ص - 10:00 م. الجمعة 2:30 م - 10:30 م.'
                  : 'Saturday to Thursday 10:00 AM - 10:00 PM. Friday 2:30 PM - 10:30 PM.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
