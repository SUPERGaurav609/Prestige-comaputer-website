'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'
import { pcsPolicies } from '../../data/pcsPolicies'
import companyInfo from '../../data/companyInfo'

export default function AboutView() {
  const { isArabic, language, setLanguage } = useLanguage()
  const [openBrandNew, setOpenBrandNew] = useState('warranty')
  const [openPreOwned, setOpenPreOwned] = useState('warranty')

  const brandNewContent = isArabic ? pcsPolicies.brandNew.ar : pcsPolicies.brandNew.en
  const preOwnedContent = isArabic ? pcsPolicies.preOwned.ar : pcsPolicies.preOwned.en

  const navPills = [
    { id: 'about-pcs', en: 'About PCS', ar: 'عن برستيج' },
    { id: 'policy-centre', en: 'Policy Centre', ar: 'مركز السياسات' },
    { id: 'full-policy-details', en: 'Full Policy Details', ar: 'تفاصيل السياسات' },
    { id: 'terms-conditions', en: 'Terms & Conditions', ar: 'الشروط والأحكام' },
    { id: 'business-sales', en: 'Business Sales', ar: 'مبيعات الشركات' },
    { id: 'support-service', en: 'Support & Service', ar: 'الدعم والخدمة' },
  ]

  const whoWeAreCards = [
    {
      title: isArabic ? 'منتجات أصلية' : 'Authentic Products',
      desc: isArabic
        ? 'توريد عبر العلامات التجارية وقنوات التوزيع الموثوقة.'
        : 'Supplied through trusted brand and distribution channels.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'ضمان رسمي' : 'Official Warranty',
      desc: isArabic
        ? 'ضمان الشركة المصنعة وقنوات خدمة موثوقة.'
        : 'Proper manufacturer warranty and reliable service channels.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'توريد الجملة والشركات' : 'Bulk & Enterprise Supply',
      desc: isArabic
        ? 'دعم طلبات الشركات والجهات الحكومية والتعليم والفعاليات.'
        : 'Supporting corporate, government, education, and event orders.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'خدمة موثوقة' : 'Reliable Service',
      desc: isArabic
        ? 'دعم محلي مخصص ومراقبة جودة في قطر.'
        : 'Dedicated local support and quality control in Qatar.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <path d="M4 13a8 8 0 0 1 16 0" />
          <rect x="3" y="13" width="3.2" height="5.5" rx="1.4" />
          <rect x="17.8" y="13" width="3.2" height="5.5" rx="1.4" />
        </svg>
      ),
    },
  ]

  const policyCentreLinks = [
    {
      title: isArabic ? 'الأجهزة الجديدة' : 'Brand-New Devices',
      desc: isArabic ? 'ضمان المصنع، الإرجاع، الاستبدال، والاسترداد' : 'Manufacturer warranty, returns, exchanges, and refunds',
      target: '#full-policy-details',
      onClick: () => setOpenBrandNew('warranty'),
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5" />
          <path d="M12 22V12" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'الأجهزة المستعملة المضمونة' : 'Pre-Owned Devices',
      desc: isArabic ? 'ضمان محدود، الإرجاع، الاستبدال، والاسترداد' : 'Limited warranty, returns, exchanges, and refunds',
      target: '#full-policy-details',
      onClick: () => setOpenPreOwned('warranty'),
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M3 9l2.4-4.8A2 2 0 0 1 7.2 3h9.6a2 2 0 0 1 1.8 1.2L21 9" />
          <path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'سياسة الضمان' : 'Warranty Policy',
      desc: isArabic ? 'تغطية المنتجات الجديدة والمستعملة' : 'Coverage for brand-new and pre-owned products',
      target: '#full-policy-details',
      onClick: () => {
        setOpenBrandNew('warranty')
        setOpenPreOwned('warranty')
      },
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'الإرجاع والاستبدال' : 'Returns & Exchanges',
      desc: isArabic ? 'الأهلية، الحالة، والمدد الزمنية' : 'Eligibility, condition, and time limits',
      target: '#full-policy-details',
      onClick: () => {
        setOpenBrandNew('returns')
        setOpenPreOwned('returns')
      },
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M3 12a9 9 0 0 1 15-6.7L21 8" />
          <path d="M21 3v5h-5" />
          <path d="M21 12a9 9 0 0 1-15 6.7L3 16" />
          <path d="M8 16H3v5" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'استرداد الأموال' : 'Refunds',
      desc: isArabic ? 'الموافقة، طريقة الدفع، والرسوم المطبقة' : 'Approval, payment method, and applicable fees',
      target: '#full-policy-details',
      onClick: () => {
        setOpenBrandNew('refunds')
        setOpenPreOwned('refunds')
      },
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'التوصيل والاستلام' : 'Delivery & Pickup',
      desc: isArabic ? 'تفاصيل التوصيل والاستلام ومركز الخدمة' : 'Delivery, collection, and service-centre details',
      target: '#full-policy-details',
      onClick: () => setOpenBrandNew('warranty'),
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
          <path d="M15 18H9" />
          <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
          <circle cx="17" cy="18" r="2" />
          <circle cx="7" cy="18" r="2" />
        </svg>
      ),
    },
    {
      title: isArabic ? 'الدعم والخدمة' : 'Support & Service',
      desc: isArabic ? 'مساعدة الضمان والخدمة والإرجاع والاسترداد' : 'Warranty, service, return, and refund assistance',
      target: '#support-service',
      onClick: undefined,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
          <path d="M4 13a8 8 0 0 1 16 0" />
          <rect x="3" y="13" width="3.2" height="5.5" rx="1.4" />
          <rect x="17.8" y="13" width="3.2" height="5.5" rx="1.4" />
        </svg>
      ),
    },
  ]

  const termsPoints = isArabic
    ? [
        'الملحقات مثل الشواحن والكابلات والحقائب غير قابلة للإرجاع ولا يشملها الضمان.',
        'لا يُقبل إرجاع المنتجات التالفة أو غير المكتملة أو التي تفتقد الملحقات أو المستندات.',
        'يسقط الضمان أو الاسترداد في حال تلف الجهاز بعد البيع أو إصلاحه في جهة أخرى أو إزالة/العبث بملصق باركود PCS.',
        'يتم إصلاح المنتجات المعيبة المشمولة بالضمان خلال 21–42 يوم عمل.',
        'قد تُطبق رسوم على الإصلاحات خارج الضمان.',
      ]
    : [
        'Accessories such as chargers, cables, bags, etc., are non-returnable and do not carry warranty.',
        'Returns are not accepted for damaged or incomplete goods, or missing accessories/documentation.',
        'Warranty/refund is void if the device is damaged after sale, repaired elsewhere, or if the PCS barcode is removed/tampered.',
        'Under Warranty defective products are repaired within 21–42 business days.',
        'Out-of-warranty repairs may incur a fee.',
      ]

  const renderAccordionSection = (content, activeKey, setActiveKey, prefix) => {
    const rows = [
      {
        key: 'warranty',
        title: isArabic ? 'سياسة الضمان' : 'Warranty Policy',
        subtitle: isArabic ? 'التغطية ومسؤوليات الخدمة' : 'Coverage and service responsibilities',
        body: content.warranty.text,
      },
      {
        key: 'returns',
        title: isArabic ? 'الإرجاع والاستبدال' : 'Returns & Exchanges',
        subtitle: isArabic ? 'الأهلية، الحالة، والمدد الزمنية' : 'Eligibility, condition, and time limits',
        body: content.returns.text,
      },
      {
        key: 'refunds',
        title: isArabic ? 'استرداد الأموال' : 'Refunds',
        subtitle: isArabic ? 'الموافقة، طريقة الدفع، والرسوم المطبقة' : 'Approval, payment method, and applicable fees',
        body: content.refunds.text,
      },
    ]

    return (
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-start gap-3.5">
          <span className="w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              <path d="m3.3 7 8.7 5 8.7-5" />
              <path d="M12 22V12" />
            </svg>
          </span>
          <div>
            <h3 className="text-lg font-extrabold text-charcoal">
              {prefix === 'brandNew'
                ? isArabic ? 'الأجهزة الجديدة' : 'Brand-New Devices'
                : isArabic ? 'الأجهزة المستعملة المضمونة' : 'Pre-Owned Devices'}
            </h3>
            <p className="text-xs text-muted-text mt-0.5">
              {prefix === 'brandNew'
                ? isArabic ? 'ضمان المصنع، الإرجاع، الاستبدال، والاسترداد' : 'Manufacturer warranty, returns, exchanges, and refunds'
                : isArabic ? 'ضمان محدود، الإرجاع، الاستبدال، والاسترداد' : 'Limited warranty, returns, exchanges, and refunds'}
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {rows.map((row) => {
            const isOpen = activeKey === row.key
            return (
              <div
                key={row.key}
                className="rounded-xl border border-slate-200/90 bg-white overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setActiveKey(isOpen ? '' : row.key)}
                  aria-expanded={isOpen}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-start hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-charcoal">{row.title}</p>
                      <p className="text-xs text-muted-text truncate">{row.subtitle}</p>
                    </div>
                  </div>
                  <svg
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  >
                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 pt-3 border-t border-slate-100 text-[13.5px] leading-relaxed text-slate-700">
                    {row.body}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen py-6 sm:py-8 text-charcoal" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 space-y-6">
        {/* 1. Dark Hero Banner */}
        <section className="relative overflow-hidden rounded-2xl bg-[#101318] text-white shadow-lg">
          <img
            src="/banner/about.png"
            alt="Prestige Computers Showroom"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background: isArabic
                ? 'linear-gradient(to left, rgba(16,19,24,0.96) 40%, rgba(16,19,24,0.65) 100%)'
                : 'linear-gradient(to right, rgba(16,19,24,0.96) 40%, rgba(16,19,24,0.65) 100%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-action-red">
                {isArabic ? 'من نحن والسياسات' : 'ABOUT & POLICIES'}
              </p>

              {/* Inline Language Pill Toggle matching screenshot */}
              <div className="inline-flex items-center rounded-xl border border-white/15 bg-black/50 p-1 backdrop-blur-xs">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    language === 'en' ? 'bg-action-red text-white' : 'text-white/80 hover:text-white'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('ar')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    language === 'ar' ? 'bg-action-red text-white' : 'text-white/80 hover:text-white'
                  }`}
                >
                  العربية
                </button>
              </div>
            </div>

            <h1 className="mt-4 text-3xl sm:text-[44px] font-black leading-[1.1] tracking-tight">
              <span className="block">{isArabic ? 'عن برستيج كمبيوترز' : 'About Prestige Computers'}</span>
              <span className="block text-action-red">{isArabic ? 'وسياساتنا المعتمدة' : '& Our Policies'}</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-white/80">
              {isArabic
                ? 'كل ما تحتاج معرفته عن هويتنا، وطريقة عملنا، والسياسات التي تدعم مشترياتك.'
                : 'Everything you need to know about who we are, how we work, and the policies that support your purchase.'}
            </p>

            <div className="mt-7 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-white/10 border border-white/25 p-1.5 flex items-center justify-center shrink-0">
                <img src="/logo.png" alt="PCS Seal" className="w-full h-full object-contain" />
              </div>
              <div>
                <p className="text-sm sm:text-base font-extrabold text-white">
                  {isArabic ? 'وجهتك المثلى للتسوق القيم' : 'The Ultimate Value Shopping Destination'}
                </p>
                <p className="text-xs text-white/70">
                  {isArabic ? 'الأصالة، الثقة، والقيمة الاستثنائية.' : 'Authenticity, trust, and exceptional value.'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Section Anchor Navigation Pills */}
        <nav
          aria-label={isArabic ? 'أقسام الصفحة' : 'Page sections'}
          className="rounded-2xl bg-white border border-slate-200/80 px-4 py-3 shadow-2xs flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
        >
          {navPills.map((pill) => (
            <a
              key={pill.id}
              href={`#${pill.id}`}
              className="px-4 py-2 rounded-full border border-slate-200/90 bg-white hover:border-action-red hover:text-action-red text-xs font-bold text-charcoal transition-colors"
            >
              {isArabic ? pill.ar : pill.en}
            </a>
          ))}
        </nav>

        {/* 3. WHO WE ARE */}
        <section
          id="about-pcs"
          className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-6 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-action-red">
              {isArabic ? 'من نحن' : 'WHO WE ARE'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-charcoal tracking-tight">
              {isArabic ? 'موثوقون منذ عام 2020 في قطر' : 'Trusted Since 2020 in Qatar'}
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
              {isArabic ? pcsPolicies.aboutUs.ar.content : pcsPolicies.aboutUs.en.content}
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {whoWeAreCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 sm:p-5 space-y-2"
              >
                <span className="w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center">
                  {card.icon}
                </span>
                <h3 className="text-sm sm:text-[15px] font-extrabold text-charcoal">{card.title}</h3>
                <p className="text-xs leading-relaxed text-slate-600">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Policy Centre + Terms & Business Procurement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Policy Centre */}
          <section
            id="policy-centre"
            className="lg:col-span-6 rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-2xs space-y-4"
          >
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-action-red">
                {isArabic ? 'مركز السياسات' : 'POLICY CENTRE'}
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-black text-charcoal">
                {isArabic ? 'مركز السياسات' : 'Policy Centre'}
              </h2>
              <p className="mt-1 text-xs sm:text-[13px] text-slate-600">
                {isArabic
                  ? 'وصول واضح لمعلومات الضمان والإرجاع والاسترداد والتوصيل والخدمة.'
                  : 'Clear access to warranty, return, refund, delivery, and service information.'}
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {policyCentreLinks.map((item) => (
                <a
                  key={item.title}
                  href={item.target}
                  onClick={item.onClick}
                  className="py-3.5 flex items-center justify-between gap-3 group hover:bg-slate-50/70 px-2 -mx-2 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0">
                      {item.icon}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-charcoal group-hover:text-action-red transition-colors">
                        {item.title}
                      </p>
                      <p className="text-xs text-muted-text truncate">{item.desc}</p>
                    </div>
                  </div>
                  <svg viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 text-slate-400 shrink-0 ${isArabic ? 'rotate-180' : ''}`} aria-hidden="true">
                    <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                  </svg>
                </a>
              ))}
            </div>
          </section>

          {/* Right: Terms & Conditions + Business & Procurement Services */}
          <div className="lg:col-span-6 space-y-6">
            <section
              id="terms-conditions"
              className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-2xs space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-action-red">
                    {isArabic ? 'الشروط والأحكام' : 'TERMS & CONDITIONS'}
                  </p>
                  <h2 className="text-xl font-black text-charcoal">
                    {isArabic ? 'الشروط والأحكام' : 'Terms & Conditions'}
                  </h2>
                </div>
              </div>

              <ul className="space-y-2.5 text-[13px] leading-relaxed text-slate-700">
                {termsPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-action-red shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                <p>
                  {isArabic
                    ? 'يسعدنا اختيارك لنا ونتطلع لخدمتك في المزيد من المشتريات!!'
                    : 'We are honored to gain you as a customer and hope to serve you with many more purchases!!'}
                </p>
                <p>
                  {isArabic
                    ? 'الثقة والنزاهة والموثوقية في كل معاملة هي وعدنا لك.'
                    : 'Trust, integrity, and reliability in every transaction are our promise to you.'}
                </p>
              </div>
            </section>

            {/* Dark Business & Procurement Services Card */}
            <section
              id="business-sales"
              className="relative overflow-hidden rounded-2xl bg-[#101318] text-white p-6 sm:p-7 shadow-md"
            >
              <img
                src="/banner/storefront.png"
                alt="Business & Procurement Services"
                className="absolute inset-0 h-full w-full object-cover opacity-20"
              />
              <div className="relative z-10 space-y-4">
                <span className="w-10 h-10 rounded-full bg-white/10 text-action-red flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                </span>

                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-white">
                    {isArabic ? 'خدمات الأعمال والمشتريات' : 'Business & Procurement Services'}
                  </h2>
                  <p className="mt-1.5 text-xs sm:text-[13.5px] leading-relaxed text-white/80">
                    {isArabic
                      ? 'دعم التوريد والمشتريات للشركات والجهات الحكومية والتعليمية والفعاليات في جميع أنحاء قطر.'
                      : 'Supply and procurement support for corporate, government, education, and event clients across Qatar.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-semibold text-white/90">
                  {[
                    isArabic ? 'توريد الكميات والطلبات الكبيرة' : 'Bulk supply & volume orders',
                    isArabic ? 'توريد معدات تكنولوجيا المعلومات' : 'IT equipment procurement',
                    isArabic ? 'دعم المشاريع والتجهيز' : 'Project & rollout support',
                    isArabic ? 'شبكة توزيع قوية' : 'Strong distribution network',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-action-red shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-action-red hover:bg-[#a81228] px-5 text-xs sm:text-sm font-bold text-white transition-colors"
                  >
                    <span>{isArabic ? 'تواصل مع مبيعات الشركات' : 'Talk to Business Sales'}</span>
                    <span aria-hidden="true">{isArabic ? '←' : '→'}</span>
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* 5. Full Policy Details */}
        <section
          id="full-policy-details"
          className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-6"
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-action-red">
              {isArabic ? 'تفاصيل السياسات الكاملة' : 'FULL POLICY DETAILS'}
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-black text-charcoal">
              {isArabic ? 'تفاصيل السياسات الكاملة' : 'Full Policy Details'}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              {isArabic ? 'شكراً جزيلاً لتسوقكم معنا.' : 'Thank you so much for shopping with us.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {renderAccordionSection(brandNewContent, openBrandNew, setOpenBrandNew, 'brandNew')}
            {renderAccordionSection(preOwnedContent, openPreOwned, setOpenPreOwned, 'preOwned')}
          </div>
        </section>

        {/* 6. Need Help? */}
        <section
          id="support-service"
          className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-5"
        >
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-charcoal">
              {isArabic ? 'هل تحتاج مساعدة؟' : 'Need Help?'}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              {isArabic
                ? 'فريقنا هنا لمساعدتك في أي استفسارات حول المنتجات والسياسات والضمان والخدمة.'
                : 'Our team is here to help with questions about products, policies, warranty, or service.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <a
              href={companyInfo.phones.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-slate-200/90 bg-white hover:border-emerald-300 p-4 flex items-center justify-between gap-3 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-full bg-emerald-50 text-[#15803D] flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-charcoal">{isArabic ? 'دعم واتساب' : 'WhatsApp Support'}</p>
                  <p className="text-xs font-semibold text-[#15803D]">{isArabic ? 'تحدث مع فريقنا' : 'Chat with our team'}</p>
                </div>
              </div>
              <span aria-hidden="true" className="text-slate-400 group-hover:text-charcoal">{isArabic ? '←' : '→'}</span>
            </a>

            <a
              href="tel:+97466919155"
              className="rounded-2xl border border-slate-200/90 bg-white hover:border-action-red/40 p-4 flex items-center justify-between gap-3 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-charcoal">{isArabic ? 'الدعم الهاتفي' : 'Call Support'}</p>
                  <p className="text-xs font-semibold text-action-red" dir="ltr">{companyInfo.phones.whatsapp}</p>
                </div>
              </div>
              <span aria-hidden="true" className="text-slate-400 group-hover:text-charcoal">{isArabic ? '←' : '→'}</span>
            </a>

            <a
              href={`mailto:${companyInfo.emails.qc}`}
              className="rounded-2xl border border-slate-200/90 bg-white hover:border-action-red/40 p-4 flex items-center justify-between gap-3 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-charcoal">{isArabic ? 'الدعم عبر البريد' : 'Email Support'}</p>
                  <p className="text-xs font-semibold text-action-red truncate" dir="ltr">{companyInfo.emails.qc}</p>
                </div>
              </div>
              <span aria-hidden="true" className="text-slate-400 group-hover:text-charcoal">{isArabic ? '←' : '→'}</span>
            </a>

            <Link
              href="/store-locator"
              className="rounded-2xl border border-slate-200/90 bg-white hover:border-action-red/40 p-4 flex items-center justify-between gap-3 transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-charcoal">{isArabic ? 'زيارة معرضنا' : 'Visit Our Store'}</p>
                  <p className="text-xs font-semibold text-action-red truncate">
                    {isArabic ? 'مول المرقاب، الدوحة' : 'Al Mirqab Mall, Doha'}
                  </p>
                </div>
              </div>
              <span aria-hidden="true" className="text-slate-400 group-hover:text-charcoal">{isArabic ? '←' : '→'}</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
