'use client'

import Link from 'next/link'
import ContactFormCard from './ContactFormCard'
import ScrollReveal from '../common/ScrollReveal'
import companyInfo from '../../data/companyInfo'
import { useLanguage } from '../../context/LanguageContext'

export default function ContactView() {
  const { isRtl } = useLanguage()

  const directChannels = [
    {
      id: 'phone',
      label: isRtl ? 'الهاتف المباشر' : 'Call Directly',
      primary: companyInfo.phones.primary,
      secondary: companyInfo.phones.additionalPhone,
      href: companyInfo.phones.callUrl,
      external: false,
      accentBg: 'bg-rose-50',
      accentText: 'text-action-red',
      ltr: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      ),
    },
    {
      id: 'whatsapp',
      label: isRtl ? 'واتساب الرسمي' : 'Official WhatsApp',
      primary: companyInfo.phones.whatsapp,
      secondary: isRtl ? 'رد فوري على الاستفسارات والطلبات' : 'Fast response for stock & enquiries',
      href: companyInfo.phones.whatsappUrl,
      external: true,
      accentBg: 'bg-emerald-50',
      accentText: 'text-[#15803D]',
      ltr: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
        </svg>
      ),
    },
    {
      id: 'general-email',
      label: isRtl ? 'الاستفسارات العامة' : 'General Enquiries',
      primary: companyInfo.emails.general,
      secondary: isRtl ? 'توافر المنتجات والطلبات' : 'Product availability & support',
      href: `mailto:${companyInfo.emails.general}`,
      external: false,
      accentBg: 'bg-blue-50',
      accentText: 'text-[#1D4ED8]',
      ltr: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
    {
      id: 'b2b-email',
      label: isRtl ? 'مبيعات الشركات B2B' : 'Business & Corporate',
      primary: companyInfo.emails.b2b,
      secondary: isRtl ? 'عروض الأسعار وطلبات الجملة' : 'Bulk procurement & quotations',
      href: `mailto:${companyInfo.emails.b2b}`,
      external: false,
      accentBg: 'bg-amber-50',
      accentText: 'text-[#B45309]',
      ltr: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <rect x="2" y="7" width="20" height="14" rx="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      ),
    },
    {
      id: 'qc-email',
      label: isRtl ? 'الضمان ومراقبة الجودة' : 'Warranty & Service Desk',
      primary: companyInfo.emails.qc,
      secondary: isRtl ? 'الأحد–الخميس 10:00 ص – 5:00 م' : 'Sun–Thu 10:00 am – 5:00 pm',
      href: `mailto:${companyInfo.emails.qc}`,
      external: false,
      accentBg: 'bg-slate-100',
      accentText: 'text-charcoal',
      ltr: true,
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
  ]

  const b2bHighlights = [
    {
      title: isRtl ? 'توريد الكميات' : 'Bulk Supply',
      desc: isRtl ? 'تسعير مخصص للشركات والمؤسسات' : 'Competitive volume pricing',
    },
    {
      title: isRtl ? 'تجهيز حسب الطلب' : 'Custom Systems',
      desc: isRtl ? 'محطات عمل وأجهزة مهيأة لاحتياجك' : 'Tailored workstation builds',
    },
    {
      title: isRtl ? 'عروض أسعار سريعة' : 'Fast Quotations',
      desc: isRtl ? 'عروض رسمية واضحة خلال وقت قصير' : 'Official formal quotes fast',
    },
    {
      title: isRtl ? 'دعم المشتريات' : 'End-to-End Support',
      desc: isRtl ? 'تنسيق التوريد والتسليم بالدوحة' : 'Smooth Doha procurement',
    },
  ]

  return (
    <div className="w-full bg-white min-h-screen overflow-x-clip">
      {/* BAND 1: CLEAN MODERN HERO SPLIT */}
      <section className="w-full bg-white pt-4 pb-10 sm:pt-6 sm:pb-14">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6 text-[12.5px] text-muted-text">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-action-red transition-colors">
                  {isRtl ? 'الرئيسية' : 'Home'}
                </Link>
              </li>
              <li>/</li>
              <li className="font-semibold text-charcoal">
                {isRtl ? 'اتصل بنا' : 'Contact Us'}
              </li>
            </ol>
          </nav>

          <ScrollReveal>
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-charcoal text-white border border-charcoal/10 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Copy & Instant Actions */}
                <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-7">
                  <div>
                    <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold uppercase tracking-wider text-rose-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-action-red" />
                      {isRtl ? 'معرض المرقاب مول • الدوحة' : 'Showroom · Doha, Qatar'}
                    </span>
                    <h1 className="mt-4 text-[28px] sm:text-[38px] lg:text-[44px] font-extrabold leading-[1.14] tracking-tight">
                      {isRtl ? (
                        <>نحن هنا <span className="text-action-red">لمساعدتك</span></>
                      ) : (
                        <>We&apos;re Here To <span className="text-action-red">Help You</span></>
                      )}
                    </h1>
                    <p className="mt-3 text-[14px] sm:text-[15.5px] text-slate-300 max-w-xl leading-relaxed">
                      {isRtl
                        ? 'هل لديك استفسار حول الأجهزة المتوفرة، المواصفات، الطلبات، أو عروض الشركات؟ تواصل مع فريقنا في الدوحة مباشرة.'
                        : 'Questions about in-stock systems, specifications, order tracking, or business quotes? Reach our Doha team directly.'}
                    </p>

                    {/* Primary Quick Action Buttons */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={companyInfo.phones.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-11 px-5 py-2.5 rounded-xl bg-action-red hover:bg-[#a81228] text-white text-[13.5px] font-bold transition-colors inline-flex items-center gap-2 shadow-xs"
                      >
                        <span>{isRtl ? 'محادثة واتساب' : 'Chat on WhatsApp'}</span>
                        <span aria-hidden="true">→</span>
                      </a>
                      <a
                        href={companyInfo.phones.callUrl}
                        className="min-h-11 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[13.5px] font-semibold transition-colors inline-flex items-center gap-2 border border-white/15"
                      >
                        <bdi dir="ltr">{companyInfo.phones.primary}</bdi>
                      </a>
                    </div>
                  </div>

                  {/* Clean Trust Metrics Bar */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10">
                    <div className="rounded-xl bg-white/[0.06] px-4 py-3">
                      <div className="text-[13.5px] font-bold text-white">
                        {isRtl ? '+1,200 جهاز متوفر' : '1,200+ Ready Systems'}
                      </div>
                      <div className="mt-0.5 text-[12px] text-slate-300">
                        {isRtl ? 'متوفر للاستلام بالدوحة' : 'In stock in Doha'}
                      </div>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] px-4 py-3">
                      <div className="text-[13.5px] font-bold text-white">
                        {isRtl ? 'دعم محلي مباشر' : 'Direct Local Support'}
                      </div>
                      <div className="mt-0.5 text-[12px] text-slate-300">
                        {isRtl ? 'استشارات فنية واضحة' : 'Practical product advice'}
                      </div>
                    </div>
                    <div className="rounded-xl bg-white/[0.06] px-4 py-3">
                      <div className="text-[13.5px] font-bold text-white">
                        {isRtl ? 'مبيعات الشركات B2B' : 'Business Ready'}
                      </div>
                      <div className="mt-0.5 text-[12px] text-slate-300">
                        {isRtl ? 'طلبات الجملة وعروض الأسعار' : 'Bulk supply & quotes'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Showroom Card */}
                <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[300px] lg:min-h-full">
                  <img
                    src="/contact-showroom.jpg"
                    alt="Prestige Computers Showroom at Al Mirqab Mall, Doha"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/25 to-transparent flex flex-col justify-end p-4 sm:p-6">
                    <div className="rounded-2xl bg-white/95 backdrop-blur-md text-charcoal p-4 shadow-lg flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-[14.5px] font-extrabold text-charcoal truncate">
                          {isRtl ? 'برستيج كمبيوترز' : 'Prestige Computers'}
                        </div>
                        <div className="text-[12px] text-muted-text truncate mt-0.5">
                          {isRtl ? 'المرقاب مول، الدوحة' : 'Al Mirqab Mall, Doha'}
                        </div>
                      </div>
                      <a
                        href={companyInfo.location.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 min-h-10 px-3.5 py-2 rounded-xl bg-action-red hover:bg-[#a81228] text-white text-[12.5px] font-bold transition-colors inline-flex items-center"
                      >
                        {isRtl ? 'الاتجاهات' : 'Directions'} ↗
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* BAND 2: MESSAGE FORM + DIRECT CHANNELS & WORKING HOURS */}
      <section aria-label="Message Form and Direct Contact Channels" className="w-full bg-[#F6F7F9] py-10 sm:py-14 border-y border-[#E6E9EE]">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Left: Clean Enquiry Form */}
              <div className="lg:col-span-7">
                <ContactFormCard />
              </div>

              {/* Right: Consolidated Direct Contact Card + Store Hours */}
              <div className="lg:col-span-5 space-y-5">
                <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E2E5E9] p-5 sm:p-7 shadow-xs">
                  <div className="pb-4 border-b border-[#F1F3F5]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-action-red">
                      {isRtl ? 'قنوات التواصل المباشرة' : 'Direct Channels'}
                    </span>
                    <h2 className="mt-1 text-[20px] sm:text-[22px] font-extrabold text-charcoal tracking-tight">
                      {isRtl ? 'تواصل معنا فوراً' : 'Get In Touch'}
                    </h2>
                  </div>

                  <div className="divide-y divide-[#F1F3F5]">
                    {directChannels.map((ch) => (
                      <a
                        key={ch.id}
                        href={ch.href}
                        target={ch.external ? '_blank' : undefined}
                        rel={ch.external ? 'noopener noreferrer' : undefined}
                        className="py-3.5 first:pt-4 last:pb-1 flex items-center gap-3.5 group"
                      >
                        <div className={`w-10 h-10 rounded-xl ${ch.accentBg} ${ch.accentText} flex items-center justify-center shrink-0`}>
                          {ch.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-[11.5px] font-bold uppercase tracking-wider text-muted-text">
                            {ch.label}
                          </div>
                          <div className="text-[14px] font-extrabold text-charcoal group-hover:text-action-red transition-colors truncate mt-0.5">
                            {ch.ltr ? <bdi dir="ltr">{ch.primary}</bdi> : ch.primary}
                          </div>
                          <div className="text-[12px] text-muted-text truncate">
                            {ch.secondary}
                          </div>
                        </div>
                        <span className="text-muted-text group-hover:text-action-red group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-all shrink-0 text-sm font-bold">
                          →
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Store Hours Card */}
                <div className="bg-charcoal text-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-xs">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 text-rose-300 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-[17px] font-bold leading-tight">
                        {isRtl ? 'ساعات العمل' : 'Showroom Hours'}
                      </h3>
                      <p className="text-[12px] text-slate-300 mt-0.5">
                        {isRtl ? 'توقيت الدوحة (GMT+3)' : 'Doha Local Time (GMT+3)'}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2 text-[13.5px]">
                    <div className="flex items-center justify-between gap-2 py-1.5 border-b border-white/10">
                      <span className="text-slate-300">{isRtl ? 'السبت – الخميس' : 'Saturday – Thursday'}</span>
                      <span className="font-bold text-white">{isRtl ? '10:00 ص – 10:00 م' : '10:00 AM – 10:00 PM'}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className="text-slate-300">{isRtl ? 'الجمعة' : 'Friday'}</span>
                      <span className="font-bold text-white">{isRtl ? '2:30 م – 10:30 م' : '2:30 PM – 10:30 PM'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* BAND 3: SOLUTIONS BUILT FOR YOUR BUSINESS */}
      <section className="w-full bg-white py-10 sm:py-14">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
          <ScrollReveal>
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E2E5E9] overflow-hidden shadow-xs">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 relative aspect-[16/10] lg:aspect-auto lg:min-h-[320px]">
                  <img
                    src="/contact-b2b.jpg"
                    alt="Prestige Computers Business and Enterprise IT Procurement"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center">
                  <span className="text-[11.5px] font-bold uppercase tracking-wider text-action-red">
                    {isRtl ? 'الشركات والمؤسسات' : 'Business & Enterprise'}
                  </span>
                  <h2 className="mt-1.5 text-[24px] sm:text-[28px] font-extrabold text-charcoal tracking-tight">
                    {isRtl ? 'حلول تقنية مصممة لأعمالك' : 'Solutions Built for Your Business'}
                  </h2>
                  <p className="mt-2 text-[14px] text-muted-text max-w-xl">
                    {isRtl
                      ? 'تجهيز مكتبي موثوق ودعم عملي لطلبات الشركات والمدارس والمؤسسات في قطر.'
                      : 'Reliable IT equipment, workstations, and practical procurement support for Qatar organizations.'}
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {b2bHighlights.map((item) => (
                      <div key={item.title} className="rounded-xl bg-[#F6F7F9] border border-[#EBEEF2] p-4">
                        <div className="text-[14.5px] font-bold text-charcoal">{item.title}</div>
                        <div className="text-[12.5px] text-muted-text mt-1">{item.desc}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <a
                      href={`mailto:${companyInfo.emails.b2b}?subject=Corporate%20Quote%20Request`}
                      className="min-h-11 px-5 py-2.5 rounded-xl bg-charcoal hover:bg-action-red text-white text-[13.5px] font-bold transition-colors inline-flex items-center gap-2"
                    >
                      <span>{isRtl ? 'اطلب عرض سعر للشركات' : 'Request Business Quote'}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* BAND 4: SHOWROOM LOCATION & EMBEDDED MAP */}
      <section className="w-full bg-[#F6F7F9] py-10 sm:py-14 border-t border-[#E6E9EE]">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <span className="text-[11.5px] font-bold uppercase tracking-wider text-action-red">
                    {isRtl ? 'موقع المعرض' : 'Our Location'}
                  </span>
                  <h2 className="mt-1.5 text-[24px] sm:text-[30px] font-extrabold text-charcoal tracking-tight">
                    {isRtl ? 'تفضل بزيارة برستيج كمبيوترز' : 'Visit Prestige Computers'}
                  </h2>
                </div>

                <div className="rounded-2xl bg-white border border-[#E2E5E9] p-5 sm:p-6 space-y-3 shadow-xs">
                  <div className="text-[16.5px] font-extrabold text-charcoal">
                    {isRtl ? 'مول المرقاب، الدوحة' : companyInfo.location.mall}
                  </div>
                  <p className="text-[13.5px] text-muted-text leading-relaxed">
                    {isRtl
                      ? 'البرج 1، الطابق الثاني، مكتب 201، مول المرقاب، شارع المرقاب الجديد، الدوحة، قطر'
                      : companyInfo.location.fullAddress}
                  </p>
                  <div className="pt-1 flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#F6F7F9] border border-[#E2E5E9] text-[12px] font-semibold text-charcoal">
                      {isRtl ? 'وصول سهل' : 'Easy Access'}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#F6F7F9] border border-[#E2E5E9] text-[12px] font-semibold text-charcoal">
                      {isRtl ? 'مواقف للعملاء' : 'Customer Parking'}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#F6F7F9] border border-[#E2E5E9] text-[12px] font-semibold text-charcoal">
                      {isRtl ? 'استلام وفحص بالمعرض' : 'In-Store Pickup'}
                    </span>
                  </div>
                </div>

                <a
                  href={companyInfo.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto min-h-11 inline-flex items-center justify-center px-6 py-3 rounded-xl bg-action-red hover:bg-[#a81228] text-white text-[14px] font-bold transition-colors shadow-xs"
                >
                  {isRtl ? 'فتح الاتجاهات على خرائط جوجل' : 'Open Directions'} ↗
                </a>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E2E5E9] shadow-sm h-[280px] sm:h-[380px] bg-white">
                  <iframe
                    title={isRtl ? 'خريطة برستيج كمبيوترز في مول المرقاب الدوحة' : 'Prestige Computers Al Mirqab Mall Doha Map'}
                    src={companyInfo.location.googleMapsEmbed}
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
