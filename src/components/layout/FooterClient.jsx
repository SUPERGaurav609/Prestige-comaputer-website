'use client'

import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'

export default function FooterClient() {
  const { isArabic } = useLanguage()

  return (
    <footer
      style={{ backgroundColor: '#FFFFFF', color: '#101318' }}
      className="w-full overflow-x-clip border-t border-slate-200"
    >
      {/* Section 1: Compact Responsive Contact Strip */}
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 pt-6 sm:pt-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          <a
            href="tel:+97441453868"
            className="min-h-12 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F8FAFC] hover:bg-white text-charcoal shadow-xs hover:shadow-md border border-slate-200/90 hover:border-slate-300 transition-all flex items-center gap-3 group"
          >
            <span
              style={{ backgroundColor: '#FEF2F2', color: '#C51630' }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                {isArabic ? 'اتصل بنا' : 'Call Us'}
              </div>
              <div className="text-[13.5px] font-extrabold text-charcoal group-hover:text-action-red truncate transition-colors">
                <bdi dir="ltr">+974 4145 3868</bdi>
              </div>
            </div>
          </a>

          <a
            href="https://wa.me/97466919155"
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-12 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F8FAFC] hover:bg-white text-charcoal shadow-xs hover:shadow-md border border-slate-200/90 hover:border-slate-300 transition-all flex items-center gap-3 group"
          >
            <span
              style={{ backgroundColor: '#ECFDF5', color: '#15803D' }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5" aria-hidden="true">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                {isArabic ? 'واتساب' : 'WhatsApp'}
              </div>
              <div className="text-[13.5px] font-extrabold text-charcoal group-hover:text-[#15803D] truncate transition-colors">
                <bdi dir="ltr">+974 6691 9155</bdi>
              </div>
            </div>
          </a>

          <a
            href="mailto:info@pcsdoha.net"
            className="min-h-12 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F8FAFC] hover:bg-white text-charcoal shadow-xs hover:shadow-md border border-slate-200/90 hover:border-slate-300 transition-all flex items-center gap-3 group"
          >
            <span
              style={{ backgroundColor: '#EFF6FF', color: '#1D4ED8' }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                {isArabic ? 'البريد الإلكتروني' : 'Mail Support'}
              </div>
              <div className="text-[13.5px] font-extrabold text-charcoal group-hover:text-[#1D4ED8] truncate transition-colors">
                info@pcsdoha.net
              </div>
            </div>
          </a>

          <Link
            href="/store-locator"
            className="min-h-12 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 bg-[#F8FAFC] hover:bg-white text-charcoal shadow-xs hover:shadow-md border border-slate-200/90 hover:border-slate-300 transition-all flex items-center gap-3 group"
          >
            <span
              style={{ backgroundColor: '#FEFCE8', color: '#B45309' }}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                {isArabic ? 'المعرض' : 'Showroom'}
              </div>
              <div className="text-[13.5px] font-extrabold text-charcoal group-hover:text-action-red truncate transition-colors">
                {isArabic ? 'المرقاب مول، الدوحة' : 'Al-Mirqab Mall, Doha'}
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Section 2: Main Responsive Footer */}
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 py-7 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start">
          {/* Column 1: Brand + Socials + Payment Pills */}
          <div className="lg:col-span-4 text-center sm:text-start">
            <Link href="/" className="inline-block">
              <img
                src="/logo.png"
                alt="Prestige Computers"
                className="h-14 sm:h-20 w-auto object-contain mx-auto sm:mx-0"
                width={280}
                height={96}
              />
            </Link>
            <p className="mt-2.5 text-[13px] leading-relaxed text-slate-600 max-w-[340px] mx-auto sm:mx-0">
              {isArabic
                ? 'وجهتك الموثوقة في الدوحة لأجهزة الكمبيوتر والملحقات المتوفرة مع دعم محلي مباشر.'
                : 'Trusted in Doha for in-stock computers, accessories, and direct local support.'}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <a
                href="https://www.facebook.com/pcsdoha/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                style={{ color: '#1877F2' }}
                className="w-9 h-9 rounded-full bg-[#F8FAFC] hover:bg-white shadow-xs hover:shadow-md border border-slate-200/90 hover:border-slate-300 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3Z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/pcsdoha/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                style={{ color: '#C51630' }}
                className="w-9 h-9 rounded-full bg-[#F8FAFC] hover:bg-white shadow-xs hover:shadow-md border border-slate-200/90 hover:border-slate-300 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/@prestigecomputers.qa"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                style={{ color: '#101318' }}
                className="w-9 h-9 rounded-full bg-[#F8FAFC] hover:bg-white shadow-xs hover:shadow-md border border-slate-200/90 hover:border-slate-300 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.41a6.33 6.33 0 0 0-.85-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 9.3 5.56 6.27 6.27 0 0 0 3.38-5.59V8.71a8.28 8.28 0 0 0 4.88 1.58V6.84a4.85 4.85 0 0 1-1.11-.15Z" />
                </svg>
              </a>
              <span
                style={{ color: '#1A1F71' }}
                className="px-2.5 py-1 rounded-md text-[11px] font-extrabold bg-[#F8FAFC] shadow-xs border border-slate-200/90"
              >
                VISA
              </span>
              <span
                style={{ color: '#EB001B' }}
                className="px-2.5 py-1 rounded-md text-[11px] font-extrabold bg-[#F8FAFC] shadow-xs border border-slate-200/90"
              >
                Mastercard
              </span>
            </div>
          </div>

          {/* Columns 2 & 3: Side-by-side 2-column grid on mobile, separate cols on desktop */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6 sm:gap-8">
            {/* Shop & Links */}
            <div>
              <h3 className="text-[12px] font-extrabold uppercase tracking-wider text-charcoal mb-2.5">
                {isArabic ? 'التسوق والروابط' : 'Shop & Links'}
              </h3>
              <ul className="space-y-1.5 text-[13.5px] font-medium text-slate-600">
                <li><Link href="/products" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'جميع المنتجات' : 'All Products'}</Link></li>
                <li><Link href="/products?category=gaming" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'أجهزة الألعاب' : 'Gaming'}</Link></li>
                <li><Link href="/products?category=business" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'أجهزة الأعمال' : 'Business'}</Link></li>
                <li><Link href="/products?category=pre-owned" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'مستعمل مضمون' : 'Pre-Owned'}</Link></li>
                <li><Link href="/products?category=accessories" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'الملحقات' : 'Accessories'}</Link></li>
                <li><Link href="/track-order" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'تتبع الطلب' : 'Track Order'}</Link></li>
                <li><Link href="/contact" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'اتصل بنا' : 'Contact Us'}</Link></li>
              </ul>
            </div>

            {/* Policies & Support */}
            <div>
              <h3 className="text-[12px] font-extrabold uppercase tracking-wider text-charcoal mb-2.5">
                {isArabic ? 'الدعم والسياسات' : 'Support & Policies'}
              </h3>
              <ul className="space-y-1.5 text-[13.5px] font-medium text-slate-600">
                <li><Link href="/about" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'عن المتجر' : 'About PCS'}</Link></li>
                <li><Link href="/warranty" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'الضمان' : 'Warranty'}</Link></li>
                <li><Link href="/policies" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'السياسات' : 'Policies'}</Link></li>
                <li><Link href="/refund-policy" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'الاستبدال والإرجاع' : 'Refund & Return'}</Link></li>
                <li><Link href="/shipping-policy" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'سياسة التوصيل' : 'Delivery Policy'}</Link></li>
                <li><Link href="/faq" className="inline-block py-0.5 hover:text-action-red transition-colors">{isArabic ? 'الأسئلة الشائعة' : 'FAQ'}</Link></li>
              </ul>
            </div>
          </div>

          {/* Column 4: Showroom & Flyer Updates Card */}
          <div
            className="lg:col-span-4 rounded-2xl p-4 sm:p-5 bg-[#F8FAFC] text-charcoal shadow-xs border border-slate-200/90 space-y-2.5"
          >
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-action-red">
              {isArabic ? 'معلومات المعرض' : 'Showroom Address'}
            </div>
            <div className="text-[13px] font-extrabold text-charcoal leading-snug">
              {isArabic
                ? 'مكتب 201، برج 1، المرقاب مول، الدوحة'
                : 'Office 201, Tower 1, Al Mirqab Mall, Doha'}
            </div>
            <div className="text-[12px] text-slate-600 leading-relaxed">
              {isArabic
                ? 'السبت–الخميس 10:00 ص – 10:00 م · الجمعة 2:30 م – 10:30 م'
                : 'Sat–Thu 10:00 am – 10:00 pm · Fri 2:30 pm – 10:30 pm'}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1.5">
              <a
                href="https://wa.me/97466919155?text=Hello%20Prestige%20Computers,%20please%20subscribe%20me%20to%20weekly%20flyer%20updates"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-10 px-4 py-2 rounded-full bg-charcoal hover:bg-action-red text-white font-bold text-[12px] transition-colors inline-flex items-center justify-center"
              >
                {isArabic ? 'اشتراك النشرات' : 'WhatsApp Flyers'}
              </a>
              <a
                href="mailto:qc@pcsdoha.net"
                className="text-[12.5px] font-semibold text-slate-600 hover:text-action-red break-all transition-colors"
              >
                qc@pcsdoha.net
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Bottom Copyright Bar */}
      <div className="w-full bg-[#F8FAFC] text-slate-600 border-t border-slate-200">
        <div className="max-w-[1450px] mx-auto px-4 lg:px-6 py-3.5 flex flex-col md:flex-row items-center justify-between gap-2.5 text-[12px] sm:text-[12.5px] text-center md:text-start">
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-1 sm:gap-2">
            <span>
              {isArabic
                ? '© 2026 برستيج كمبيوترز (PCS Doha). جميع الحقوق محفوظة.'
                : '© 2026 Prestige Computers (PCS Doha). All rights reserved.'}
            </span>
            <span className="hidden sm:inline">·</span>
            <span>
              {isArabic ? 'تصميم' : 'Designed by'}{' '}
              <a
                href="https://www.worknestconnect.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#C51630' }}
                className="font-bold hover:underline"
              >
                Worknest Connect
              </a>
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 font-semibold">
            <Link href="/terms" className="py-0.5 hover:text-action-red transition-colors">
              {isArabic ? 'الشروط' : 'Terms'}
            </Link>
            <Link href="/privacy" className="py-0.5 hover:text-action-red transition-colors">
              {isArabic ? 'الخصوصية' : 'Privacy'}
            </Link>
            <Link href="/policies" className="py-0.5 hover:text-action-red transition-colors">
              {isArabic ? 'السياسات' : 'Policies'}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
