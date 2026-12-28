'use client'

import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'

function PhoneOutlineIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function WhatsAppIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
    </svg>
  )
}

function MailOutlineIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function LocationPinIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

function LinkChevronIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-3.5 h-3.5 text-[#DC1414] shrink-0 transition-transform group-hover:translate-x-0.5 rtl:rotate-180"
      aria-hidden="true"
    >
      <path d="m7.5 5 5 5-5 5" />
    </svg>
  )
}

export default function FooterClient() {
  const { isArabic } = useLanguage()

  const shopLinks = [
    { href: '/products', label: isArabic ? 'جميع المنتجات' : 'All Products' },
    { href: '/products?category=gaming', label: isArabic ? 'أجهزة الألعاب' : 'Gaming' },
    { href: '/products?category=business', label: isArabic ? 'أجهزة الأعمال' : 'Business' },
    { href: '/products?category=pre-owned', label: isArabic ? 'مستعمل مضمون' : 'Pre-Owned' },
    { href: '/products?category=accessories', label: isArabic ? 'الملحقات' : 'Accessories' },
    { href: '/track-order', label: isArabic ? 'تتبع الطلب' : 'Track Order' },
    { href: '/contact', label: isArabic ? 'اتصل بنا' : 'Contact Us' },
  ]

  const supportLinks = [
    { href: '/about', label: isArabic ? 'عن المتجر' : 'About PCS' },
    { href: '/warranty', label: isArabic ? 'الضمان' : 'Warranty' },
    { href: '/policies', label: isArabic ? 'السياسات' : 'Policies' },
    { href: '/refund-policy', label: isArabic ? 'الاستبدال والإرجاع' : 'Refund & Return' },
    { href: '/shipping-policy', label: isArabic ? 'سياسة التوصيل' : 'Delivery Policy' },
    { href: '/faq', label: isArabic ? 'الأسئلة الشائعة' : 'FAQ' },
  ]

  return (
    <footer className="w-full overflow-x-clip bg-white text-[#101318] border-t-2 border-[#DC1414]">
      {/* Section 1: 4 Elevated Contact Pill Cards */}
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 pt-6 sm:pt-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <a
            href="tel:+97441453868"
            className="rounded-2xl px-4 py-3 bg-gradient-to-b from-white to-[#F5F7FA] hover:to-white text-charcoal shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_22px_rgba(220,20,20,0.1)] border border-slate-200/80 transition-all flex items-center gap-3.5 group"
          >
            <span className="w-10 h-10 rounded-full bg-[#DC1414] text-white flex items-center justify-center shrink-0 shadow-xs">
              <PhoneOutlineIcon className="w-[18px] h-[18px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                {isArabic ? 'اتصل بنا' : 'CALL US'}
              </div>
              <div className="text-[14px] font-extrabold text-charcoal group-hover:text-[#DC1414] truncate transition-colors">
                <bdi dir="ltr">+974 4145 3868</bdi>
              </div>
            </div>
          </a>

          <a
            href="https://wa.me/97466919155"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-2xl px-4 py-3 bg-gradient-to-b from-white to-[#F5F7FA] hover:to-white text-charcoal shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_22px_rgba(220,20,20,0.1)] border border-slate-200/80 transition-all flex items-center gap-3.5 group"
          >
            <span className="w-10 h-10 rounded-full bg-[#DC1414] text-white flex items-center justify-center shrink-0 shadow-xs">
              <WhatsAppIcon className="w-5 h-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                {isArabic ? 'واتساب' : 'WHATSAPP'}
              </div>
              <div className="text-[14px] font-extrabold text-charcoal group-hover:text-[#DC1414] truncate transition-colors">
                <bdi dir="ltr">+974 6691 9155</bdi>
              </div>
            </div>
          </a>

          <a
            href="mailto:info@pcsdoha.net"
            className="rounded-2xl px-4 py-3 bg-gradient-to-b from-white to-[#F5F7FA] hover:to-white text-charcoal shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_22px_rgba(220,20,20,0.1)] border border-slate-200/80 transition-all flex items-center gap-3.5 group"
          >
            <span className="w-10 h-10 rounded-full bg-[#DC1414] text-white flex items-center justify-center shrink-0 shadow-xs">
              <MailOutlineIcon className="w-[18px] h-[18px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                {isArabic ? 'البريد الإلكتروني' : 'MAIL SUPPORT'}
              </div>
              <div className="text-[14px] font-extrabold text-charcoal group-hover:text-[#DC1414] truncate transition-colors">
                info@pcsdoha.net
              </div>
            </div>
          </a>

          <Link
            href="/store-locator"
            className="rounded-2xl px-4 py-3 bg-gradient-to-b from-white to-[#F5F7FA] hover:to-white text-charcoal shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_22px_rgba(220,20,20,0.1)] border border-slate-200/80 transition-all flex items-center gap-3.5 group"
          >
            <span className="w-10 h-10 rounded-full bg-[#DC1414] text-white flex items-center justify-center shrink-0 shadow-xs">
              <LocationPinIcon className="w-[18px] h-[18px]" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                {isArabic ? 'المعرض' : 'SHOWROOM'}
              </div>
              <div className="text-[14px] font-extrabold text-charcoal group-hover:text-[#DC1414] truncate transition-colors">
                {isArabic ? 'المرقاب مول، الدوحة' : 'Al-Mirqab Mall, Doha'}
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* Section 2: Main 4-Column Footer Body */}
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 pt-7 sm:pt-8 pb-4 sm:pb-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-0 items-stretch">
          {/* Column 1: Logo + Description + Social Icons + Visa/Mastercard */}
          <div className="lg:col-span-3 lg:pe-6 flex flex-col justify-between text-center sm:text-start">
            <div>
              <Link href="/" className="inline-block">
                <img
                  src="/logo.png"
                  alt="Prestige Computers"
                  className="h-24 sm:h-28 lg:h-[116px] w-auto object-contain mx-auto sm:mx-0"
                  width={360}
                  height={124}
                />
              </Link>
              <p className="mt-2.5 text-[13px] leading-relaxed text-slate-700 max-w-[300px] mx-auto sm:mx-0">
                {isArabic
                  ? 'وجهتك الموثوقة في الدوحة لأجهزة الكمبيوتر والملحقات المتوفرة مع دعم محلي مباشر.'
                  : 'Trusted in Doha for in-stock computers, accessories, and direct local support.'}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <a
                href="https://www.facebook.com/pcsdoha/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-[#1877F2] shadow-[0_3px_12px_rgba(15,23,42,0.08)] border border-slate-200/80 flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]" aria-hidden="true">
                  <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3Z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/pcsdoha/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-[#E4405F] shadow-[0_3px_12px_rgba(15,23,42,0.08)] border border-slate-200/80 flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px]" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>

              <a
                href="https://wa.me/97466919155"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-[#16A34A] shadow-[0_3px_12px_rgba(15,23,42,0.08)] border border-slate-200/80 flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-[18px] h-[18px]" />
              </a>

              <a
                href="tel:+97441453868"
                aria-label="Call Us"
                className="w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-[#DC1414] shadow-[0_3px_12px_rgba(15,23,42,0.08)] border border-slate-200/80 flex items-center justify-center transition-all hover:-translate-y-0.5"
              >
                <PhoneOutlineIcon className="w-[18px] h-[18px]" />
              </a>
            </div>
          </div>

          {/* Columns 2 & 3: Shop & Links + Support & Policies */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-5 sm:gap-6 lg:border-s lg:border-[#DC1414]/30">
            {/* Shop & Links */}
            <div className="lg:px-6">
              <div className="inline-flex items-center gap-2 pb-2 mb-3 border-b-[1.5px] border-[#DC1414]/70">
                <span className="w-7 h-7 rounded-lg bg-[#DC1414] text-white flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                </span>
                <h3 className="text-[12px] sm:text-[13px] font-extrabold uppercase tracking-wide text-charcoal whitespace-nowrap">
                  {isArabic ? 'التسوق والروابط' : 'SHOP & LINKS'}
                </h3>
              </div>
              <ul className="space-y-1.5 text-[13.5px] font-medium text-slate-800">
                {shopLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2 py-0.5 hover:text-[#DC1414] transition-colors"
                    >
                      <LinkChevronIcon />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support & Policies */}
            <div className="lg:px-6 lg:border-s lg:border-[#DC1414]/30">
              <div className="inline-flex items-center gap-2 pb-2 mb-3 border-b-[1.5px] border-[#DC1414]/70">
                <span className="w-7 h-7 rounded-lg bg-[#DC1414] text-white flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                  </svg>
                </span>
                <h3 className="text-[12px] sm:text-[13px] font-extrabold uppercase tracking-wide text-charcoal whitespace-nowrap">
                  {isArabic ? 'الدعم والسياسات' : 'SUPPORT & POLICIES'}
                </h3>
              </div>
              <ul className="space-y-1.5 text-[13.5px] font-medium text-slate-800">
                {supportLinks.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-center gap-2 py-0.5 hover:text-[#DC1414] transition-colors"
                    >
                      <LinkChevronIcon />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Showroom Address Card with Studio Device Collage */}
          <div className="lg:col-span-5 lg:ps-6">
            <div className="relative h-full rounded-2xl bg-white border border-[#DC1414]/35 shadow-[0_6px_22px_rgba(15,23,42,0.06)] overflow-hidden flex flex-col sm:flex-row items-center justify-between">
              {/* Soft blush-pink curved backdrop behind the devices */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -end-10 top-1/2 -translate-y-1/2 w-60 h-60 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-[#FDE7E9] via-[#FDF2F2] to-white"
              />

              {/* Left Text & CTA */}
              <div className="relative z-10 w-full sm:w-[58%] p-5 sm:p-6">
                <div className="inline-flex items-center gap-2 bg-[#DC1414] text-white px-4 py-1.5 rounded-full text-[11.5px] font-extrabold uppercase tracking-wider shadow-xs">
                  <LocationPinIcon className="w-4 h-4 shrink-0" />
                  <span>{isArabic ? 'عنوان المعرض' : 'SHOWROOM ADDRESS'}</span>
                </div>

                <div className="mt-3.5 text-[14.5px] font-extrabold text-charcoal leading-snug">
                  {isArabic
                    ? 'مكتب 201، برج 1، المرقاب مول، الدوحة'
                    : 'Office 201, Tower 1, Al Mirqab Mall, Doha'}
                </div>

                <div className="mt-2 flex items-start gap-2 text-[12px] text-slate-700 font-medium">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#DC1414] shrink-0 mt-0.5" aria-hidden="true">
                    <circle cx="12" cy="12" r="9.5" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                  <span>
                    {isArabic
                      ? 'السبت–الخميس 10:00 ص – 10:00 م | الجمعة 2:30 م – 10:30 م'
                      : 'Sat–Thu 10:00 am – 10:00 pm | Fri 2:30 pm – 10:30 pm'}
                  </span>
                </div>

                <div className="mt-4">
                  <a
                    href="https://wa.me/97466919155?text=Hello%20Prestige%20Computers,%20please%20subscribe%20me%20to%20weekly%20flyer%20updates"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#DC1414] hover:bg-[#B81111] text-white ps-4 pe-2.5 py-2 rounded-full text-[12.5px] font-bold shadow-sm transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{isArabic ? 'نشرات واتساب' : 'WhatsApp Flyers'}</span>
                    <span className="w-5 h-5 rounded-full bg-white text-[#DC1414] inline-flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 rtl:rotate-180" aria-hidden="true">
                        <path d="m7.5 5 5 5-5 5" />
                      </svg>
                    </span>
                  </a>
                </div>

                <div className="mt-3">
                  <a
                    href="mailto:qc@pcsdoha.net"
                    className="inline-flex items-center gap-2 text-[12.5px] font-medium text-slate-700 hover:text-[#DC1414] transition-colors break-all"
                  >
                    <MailOutlineIcon className="w-4 h-4 text-[#DC1414] shrink-0" />
                    <span>qc@pcsdoha.net</span>
                  </a>
                </div>
              </div>

              {/* Right Generated Device Collage */}
              <div className="relative z-10 w-full sm:w-[42%] flex items-end justify-center sm:justify-end px-4 sm:px-0 sm:pe-3 pb-4 sm:pb-2">
                <img
                  src="/banner/footer-devices.webp"
                  alt="Prestige Computers Laptops, Headphones & Devices"
                  className="w-[190px] sm:w-[215px] lg:w-[225px] h-auto object-contain mix-blend-multiply select-none pointer-events-none"
                  width={700}
                  height={525}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Sweeping Red & Black Wave Transition + Dark Bottom Copyright Bar */}
      <div className="relative w-full overflow-hidden">
        {/* Flowing Red + Black Wave SVG */}
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-14"
          aria-hidden="true"
        >
          {/* Red upper ribbon wave */}
          <path
            d="M0,12 C180,52 380,4 680,30 C980,56 1220,24 1440,2 L1440,70 L0,70 Z"
            fill="#DC1414"
          />
          {/* Black base wave */}
          <path
            d="M0,48 C220,34 450,52 760,36 C1060,20 1260,34 1440,14 L1440,70 L0,70 Z"
            fill="#0B0C0F"
          />
        </svg>

        <div className="relative bg-[#0B0C0F] text-white">
          {/* Subtle Doha Skyline Line-Art Silhouette on Right */}
          <svg
            viewBox="0 0 360 90"
            fill="none"
            className="pointer-events-none hidden lg:block absolute bottom-0 end-4 w-64 h-16 opacity-60"
            aria-hidden="true"
          >
            <path
              d="M0,88 L22,88 L22,68 L36,68 L36,88 L46,88 L46,52 L54,44 L62,52 L62,88 L76,88 L76,34 L94,26 L94,88 L108,88 L108,48 L124,48 L124,88 L138,88 L138,22 C144,12 152,12 158,22 L158,88 L174,88 L174,40 L190,40 L190,88 L206,88 L206,28 C212,18 220,18 226,28 L226,88 L244,88 L244,54 L260,54 L260,88 L278,88 L284,18 L289,4 L294,18 L300,88 L316,88 L316,60 L336,60 L336,88 L360,88"
              stroke="#DC1414"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="relative z-10 max-w-[1450px] mx-auto px-4 lg:px-6 pt-1 pb-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[12.5px] text-center md:text-start">
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2 sm:gap-3 text-slate-200">
              <span className="inline-flex items-center gap-2">
                <span className="w-5 h-5 rounded-full border border-white/60 inline-flex items-center justify-center text-[10px] font-bold">
                  C
                </span>
                <span>
                  {isArabic
                    ? '2026 برستيج كمبيوترز (PCS Doha). جميع الحقوق محفوظة.'
                    : '2026 Prestige Computers (PCS Doha). All rights reserved.'}
                </span>
              </span>
              <span className="hidden sm:inline text-white/30">|</span>
              <span>
                {isArabic ? 'تصميم' : 'Designed by'}{' '}
                <a
                  href="https://www.worknestconnect.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#EF4444] hover:underline"
                >
                  Worknest Connect
                </a>
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-semibold text-slate-200 lg:pe-56">
              <Link href="/terms" className="hover:text-[#EF4444] transition-colors">
                {isArabic ? 'الشروط' : 'Terms'}
              </Link>
              <span className="text-white/30">|</span>
              <Link href="/privacy" className="hover:text-[#EF4444] transition-colors">
                {isArabic ? 'الخصوصية' : 'Privacy'}
              </Link>
              <span className="text-white/30">|</span>
              <Link href="/policies" className="hover:text-[#EF4444] transition-colors">
                {isArabic ? 'السياسات' : 'Policies'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
