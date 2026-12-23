'use client'

import Link from 'next/link'
import ContactFormCard from './ContactFormCard'
import ScrollReveal from '../common/ScrollReveal'
import { useLanguage } from '../../context/LanguageContext'

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Tower%201%2C%202nd%20Floor%2C%20Office%20No%20201%20Al-Mirqab%20Mall%2C%20Al%20Mirqab%20Al%20Jadeed%20St%2C%20Doha'
const WHATSAPP_URL =
  'https://api.whatsapp.com/send/?phone=97466919155&type=phone_number&app_absent=0'

export default function ContactView() {
  const { isRtl } = useLanguage()

  return (
    <div className="w-full bg-white min-h-screen">
      {/* BAND 1: HERO SECTION (Full-width white band with generous breathing room) */}
      <section className="w-full bg-white pt-5 pb-14 sm:pb-16">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-6 text-[12.5px] text-muted-text">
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
            <div className="relative overflow-hidden rounded-3xl bg-charcoal text-white shadow-xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Copy */}
                <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-10">
                  <div>
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-[11.5px] font-bold uppercase tracking-wider text-rose-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-action-red" />
                      Contact us
                    </span>
                    <h1 className="mt-5 text-[32px] sm:text-[42px] lg:text-[46px] font-extrabold leading-[1.12] tracking-tight">
                      We&apos;re Here To <span className="text-action-red">Help You</span>
                    </h1>
                    <p className="mt-4 text-[15px] sm:text-[16px] text-slate-300 max-w-xl leading-relaxed">
                      Have questions about our weekly flyers, products, or need expert advice? Our team is ready to assist you.
                    </p>
                  </div>

                  {/* 3 Trust Pillars */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="rounded-2xl bg-white/8 backdrop-blur-xs p-5">
                      <div className="text-[14px] font-bold text-white">Trusted Store</div>
                      <div className="mt-1 text-[12.5px] text-slate-300">Serving Doha customers</div>
                    </div>
                    <div className="rounded-2xl bg-white/8 backdrop-blur-xs p-5">
                      <div className="text-[14px] font-bold text-white">Expert Support</div>
                      <div className="mt-1 text-[12.5px] text-slate-300">Quick, practical advice</div>
                    </div>
                    <div className="rounded-2xl bg-white/8 backdrop-blur-xs p-5">
                      <div className="text-[14px] font-bold text-white">Business Ready</div>
                      <div className="mt-1 text-[12.5px] text-slate-300">Bulk supply and leasing</div>
                    </div>
                  </div>
                </div>

                {/* Right Showroom Image Card */}
                <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full">
                  <img
                    src="/contact-showroom.jpg"
                    alt="Prestige Computers Showroom at Al Mirqab Mall, Doha"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent flex flex-col justify-end p-6 sm:p-8">
                    <div className="rounded-2xl bg-white/95 backdrop-blur-md text-charcoal p-5 shadow-lg flex items-center justify-between gap-4">
                      <div>
                        <div className="text-[15.5px] font-extrabold text-charcoal">
                          Prestige Computers
                        </div>
                        <div className="text-[12.5px] text-muted-text mt-0.5">
                          Al Mirqab Mall, Doha
                        </div>
                      </div>
                      <a
                        href={MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 px-4 py-2.5 rounded-xl bg-action-red hover:bg-[#a81228] text-white text-[12.5px] font-bold transition-colors shadow-xs"
                      >
                        Visit Our Store
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* BAND 2: GET IN TOUCH (Soft Slate Band with balanced 3 + 2 grid) */}
      <section aria-label="Get In Touch" className="w-full bg-[#F8FAFC] py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
          <ScrollReveal>
            <div className="max-w-2xl mb-10">
              <span className="text-[12px] font-bold uppercase tracking-wider text-action-red">
                Direct Channels
              </span>
              <h2 className="mt-1.5 text-[26px] sm:text-[32px] font-extrabold text-charcoal tracking-tight">
                Get In Touch
              </h2>
              <p className="mt-2 text-[14.5px] text-muted-text">
                All the direct ways to reach our team.
              </p>
            </div>

            {/* Top Row: 3 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Store Address */}
              <div className="bg-white rounded-2xl p-7 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-rose-50 text-action-red flex items-center justify-center mb-5">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5" aria-hidden="true">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <h3 className="text-[17px] font-bold text-charcoal">Store Address</h3>
                  <p className="mt-2 text-[13.5px] text-muted-text leading-relaxed">
                    Tower 1, 2nd Floor, Office No 201 Al-Mirqab Mall, Al Mirqab Al Jadeed St, Doha
                  </p>
                </div>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-action-red hover:underline"
                >
                  Get Directions →
                </a>
              </div>

              {/* Phone */}
              <div className="bg-white rounded-2xl p-7 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 text-charcoal flex items-center justify-center mb-5">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <h3 className="text-[17px] font-bold text-charcoal">Phone</h3>
                  <div className="mt-2 space-y-1 text-[14.5px] font-semibold text-charcoal">
                    <div>+974 6691 9155</div>
                    <div>+974 4145-3868</div>
                  </div>
                </div>
                <a
                  href="tel:+97466919155"
                  className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-action-red hover:underline"
                >
                  Call Us →
                </a>
              </div>

              {/* WhatsApp */}
              <div className="bg-white rounded-2xl p-7 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#25D366] flex items-center justify-center mb-5">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
                    </svg>
                  </div>
                  <h3 className="text-[17px] font-bold text-charcoal">WhatsApp</h3>
                  <p className="mt-2 text-[14.5px] font-semibold text-charcoal">+974 6691 9155</p>
                  <p className="mt-1 text-[13.5px] text-muted-text">Chat with us on WhatsApp</p>
                </div>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#128C7E] hover:underline"
                >
                  Chat Now →
                </a>
              </div>
            </div>

            {/* Bottom Row: 2 Balanced Cards */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Business Sales / B2B */}
              <div className="bg-white rounded-2xl p-7 shadow-xs hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5" aria-hidden="true">
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-[17px] font-bold text-charcoal">Business Sales / B2B</h3>
                    <p className="mt-1 text-[14.5px] font-semibold text-charcoal">b2bsales@pcsdoha.net</p>
                    <p className="mt-1 text-[13.5px] text-muted-text">
                      Quotes, leasing, bulk orders, and procurement
                    </p>
                  </div>
                </div>
                <a
                  href="mailto:b2bsales@pcsdoha.net"
                  className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-action-red text-charcoal hover:text-white text-[13px] font-bold transition-colors"
                >
                  Email Business Sales
                </a>
              </div>

              {/* General Enquiries */}
              <div className="bg-white rounded-2xl p-7 shadow-xs hover:shadow-md transition-shadow flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5" aria-hidden="true">
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-[17px] font-bold text-charcoal">General Enquiries</h3>
                    <p className="mt-1 text-[14.5px] font-semibold text-charcoal">info@pcsdoha.net</p>
                    <p className="mt-1 text-[13.5px] text-muted-text">
                      Products, availability, and general assistance
                    </p>
                  </div>
                </div>
                <a
                  href="mailto:info@pcsdoha.net"
                  className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-action-red text-charcoal hover:text-white text-[13px] font-bold transition-colors"
                >
                  Send Email
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* BAND 3: MESSAGE FORM + TALK TO OUR TEAM + STORE HOURS (White Band) */}
      <section aria-label="Message Form and Quick Team Contacts" className="w-full bg-white py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left: Existing Enquiry Form */}
              <div className="lg:col-span-6 rounded-3xl bg-[#F8FAFC] p-2 sm:p-3">
                <ContactFormCard />
              </div>

              {/* Right: Talk to our team + Store Hours */}
              <div className="lg:col-span-6 space-y-6">
                <div className="bg-[#F8FAFC] rounded-3xl p-7 sm:p-9">
                  <span className="text-[12px] font-bold uppercase tracking-wider text-action-red">
                    Talk to our team
                  </span>
                  <h2 className="mt-1.5 text-[24px] sm:text-[28px] font-extrabold text-charcoal tracking-tight">
                    Choose what suits you
                  </h2>
                  <p className="mt-1.5 text-[14px] text-muted-text">
                    Sales, support, directions, and business enquiries.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-2xl bg-[#ECFDF5] hover:bg-[#D1FAE5] p-5 transition-colors block shadow-2xs"
                    >
                      <div className="text-[15px] font-bold text-[#065F46]">Chat on WhatsApp</div>
                      <div className="text-[12.5px] text-[#047857] mt-1">Get quick answers</div>
                    </a>

                    <a
                      href="tel:+97466919155"
                      className="rounded-2xl bg-white hover:bg-slate-100 p-5 transition-colors block shadow-2xs"
                    >
                      <div className="text-[15px] font-bold text-charcoal">Call Now</div>
                      <div className="text-[12.5px] text-muted-text mt-1">
                        +974 6691 9155 / +974 4145-3868
                      </div>
                    </a>

                    <a
                      href="mailto:b2bsales@pcsdoha.net"
                      className="rounded-2xl bg-white hover:bg-slate-100 p-5 transition-colors block shadow-2xs"
                    >
                      <div className="text-[15px] font-bold text-charcoal">Email B2B Sales</div>
                      <div className="text-[12.5px] text-muted-text mt-1">b2bsales@pcsdoha.net</div>
                    </a>

                    <a
                      href={MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-2xl bg-rose-50/80 hover:bg-rose-100/80 p-5 transition-colors block shadow-2xs"
                    >
                      <div className="text-[15px] font-bold text-action-red">Visit Store</div>
                      <div className="text-[12.5px] text-charcoal/80 mt-1">Al Mirqab Mall, Doha</div>
                    </a>
                  </div>
                </div>

                {/* Store Hours Card */}
                <div className="bg-charcoal text-white rounded-3xl p-7 sm:p-8 shadow-md">
                  <div className="flex items-center gap-3.5 mb-2.5">
                    <div className="w-11 h-11 rounded-2xl bg-white/10 text-rose-300 flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                    </div>
                    <h3 className="text-[19px] font-bold">Store Hours</h3>
                  </div>
                  <p className="text-[14.5px] text-slate-200 leading-relaxed">
                    Saturday to Thursday 10:00 AM - 10:00 PM. Friday 2:30 PM - 10:30 PM.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* BAND 4: SOLUTIONS BUILT FOR YOUR BUSINESS (Soft Slate Band) */}
      <section className="w-full bg-[#F8FAFC] py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
          <ScrollReveal>
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-5 relative min-h-[280px]">
                  <img
                    src="/contact-b2b.jpg"
                    alt="Prestige Computers Business & Enterprise IT Procurement"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
                  <span className="text-[12px] font-bold uppercase tracking-wider text-action-red">
                    Business &amp; Enterprise
                  </span>
                  <h2 className="mt-1.5 text-[26px] sm:text-[30px] font-extrabold text-charcoal tracking-tight">
                    Solutions Built for Your Business
                  </h2>
                  <p className="mt-2 text-[14.5px] text-muted-text">
                    Reliable IT equipment and practical procurement support.
                  </p>

                  <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-2xl bg-[#F8FAFC] p-5">
                      <div className="text-[15.5px] font-bold text-charcoal">Bulk Supply</div>
                      <div className="text-[13px] text-muted-text mt-1">Volume pricing</div>
                    </div>
                    <div className="rounded-2xl bg-[#F8FAFC] p-5">
                      <div className="text-[15.5px] font-bold text-charcoal">IT Leasing</div>
                      <div className="text-[13px] text-muted-text mt-1">Flexible solutions</div>
                    </div>
                    <div className="rounded-2xl bg-[#F8FAFC] p-5">
                      <div className="text-[15.5px] font-bold text-charcoal">Quote Requests</div>
                      <div className="text-[13px] text-muted-text mt-1">Fast quotations</div>
                    </div>
                    <div className="rounded-2xl bg-[#F8FAFC] p-5">
                      <div className="text-[15.5px] font-bold text-charcoal">Procurement</div>
                      <div className="text-[13px] text-muted-text mt-1">End-to-end support</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* BAND 5: OUR LOCATION — VISIT PRESTIGE COMPUTERS (White Band) */}
      <section className="w-full bg-white py-14 sm:py-16">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <span className="text-[12px] font-bold uppercase tracking-wider text-action-red">
                    Our location
                  </span>
                  <h2 className="mt-1.5 text-[26px] sm:text-[32px] font-extrabold text-charcoal tracking-tight">
                    Visit Prestige Computers
                  </h2>
                 
                </div>

                <div className="rounded-2xl bg-[#F8FAFC] p-6 space-y-2.5">
                  <div className="text-[17px] font-bold text-charcoal">Al Mirqab Mall</div>
                  <p className="text-[14px] text-muted-text leading-relaxed">
                    Tower 1, 2nd Floor, Office No 201 Al-Mirqab Mall, Al Mirqab Al Jadeed St, Doha
                  </p>
                  <div className="pt-2 flex flex-wrap gap-2">
                    <span className="px-3.5 py-1.5 rounded-full bg-white text-[12px] font-semibold text-charcoal shadow-2xs">
                      Easy access
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-white text-[12px] font-semibold text-charcoal shadow-2xs">
                      Customer parking
                    </span>
                    <span className="px-3.5 py-1.5 rounded-full bg-white text-[12px] font-semibold text-charcoal shadow-2xs">
                      Expert staff
                    </span>
                  </div>
                </div>

                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-action-red hover:bg-[#a81228] text-white text-[14px] font-bold transition-colors shadow-xs"
                >
                  Open Directions
                </a>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl overflow-hidden shadow-md h-[340px] sm:h-[400px] bg-slate-100">
                  <iframe
                    title="Prestige Computers Al Mirqab Mall Doha Map"
                    src="https://maps.google.com/maps?q=Al%20Mirqab%20Mall%2C%20Al%20Mirqab%20Al%20Jadeed%20St%2C%20Doha&t=&z=15&ie=UTF8&iwloc=&output=embed"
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
