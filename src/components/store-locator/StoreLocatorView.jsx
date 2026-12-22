'use client'

import { useState } from 'react'
import Link from 'next/link'
import companyInfo from '../../data/companyInfo'
import { useLanguage } from '../../context/LanguageContext'

const STORE_LOCATIONS = [
  {
    id: 'doha-flagship',
    city: 'Doha',
    name: 'Prestige Computers Showroom',
    type: 'Showroom & Customer Support',
    badge: 'Visit Our Store',
    address: companyInfo.location.fullAddress,
    phone: companyInfo.phones.primary,
    whatsapp: companyInfo.phones.whatsapp,
    email: companyInfo.emails.general,
    hours: companyInfo.workingHours.compact,
    mapQuery: companyInfo.location.googlePlaceId,
    googleMapsUrl: companyInfo.location.googleMapsUrl,
    services: [
      'Shop stocked computers and accessories',
      'Warranty and returns support',
      'Business product quotes',
    ],
  },
]

export default function StoreLocatorView() {
  const { isRtl } = useLanguage()
  const [selectedCity, setSelectedCity] = useState('All')
  const [selectedStoreId, setSelectedStoreId] = useState('doha-flagship')
  const [searchQuery, setSearchQuery] = useState('')

  const cities = ['All', 'Doha']

  const filteredStores = STORE_LOCATIONS.filter((s) => {
    const matchCity = selectedCity === 'All' || s.city === selectedCity
    const matchQuery =
      !searchQuery ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.city.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCity && matchQuery
  })

  const activeStore =
    STORE_LOCATIONS.find((s) => s.id === selectedStoreId) || STORE_LOCATIONS[0]

  return (
    <div className="w-full bg-soft-grey min-h-screen pb-16 text-charcoal">
      <div className="max-w-[1380px] mx-auto px-4 lg:px-6 pt-4 sm:pt-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4 text-[13px] text-muted-text">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-action-red transition-colors">
                {isRtl ? 'الرئيسية' : 'Home'}
              </Link>
            </li>
            <li>/</li>
            <li className="font-semibold text-charcoal">{isRtl ? 'فروعنا ومعارضنا' : 'Store Locator'}</li>
          </ol>
        </nav>

        {/* Hero Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold bg-soft-grey text-action-red mb-3">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {isRtl ? 'صالة عرض بريستيج كمبيوترز' : 'Prestige Computers Showroom'}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-charcoal">
            {isRtl ? (
              <>فروع <span className="text-action-red">بريستيج للكمبيوتر</span> في قطر</>
            ) : (
              <>Find a <span className="text-action-red">Prestige Computers</span> Store</>
            )}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-muted-text">
            {isRtl
              ? 'تفضل بزيارة صالة عرضنا في مول المرقاب بالدوحة للتسوق والتواصل مع فريق الدعم.'
              : 'Visit our Al Mirqab Mall showroom in Doha to shop and speak with our support team.'}
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-white rounded-2xl border border-border p-4 sm:p-5 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* City Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto no-scrollbar">
            {cities.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCity(c)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCity === c
                    ? 'bg-action-red text-white shadow-sm'
                    : 'bg-soft-grey text-muted-text hover:bg-[#e2e8f0]'
                }`}
              >
                {c === 'All' ? `All Locations (${STORE_LOCATIONS.length})` : c}
              </button>
            ))}
          </div>

          {/* Search by location or keyword */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by area, pincode or city..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-border text-xs sm:text-sm focus:border-action-red focus:ring-2 focus:ring-action-red/20 outline-none text-charcoal"
            />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4 text-muted-text absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
        </div>

        {/* 2-Column Store Explorer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Stores Cards List (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-4 max-h-[820px] overflow-y-auto pr-1">
            {filteredStores.length === 0 ? (
              <div className="bg-white rounded-2xl border border-border p-8 text-center">
                <p className="text-sm font-semibold text-muted-text">
                  No stores found matching your search.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCity('All')
                    setSearchQuery('')
                  }}
                  className="mt-3 text-xs text-action-red font-bold hover:underline"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              filteredStores.map((store) => (
                <div
                  key={store.id}
                  onClick={() => setSelectedStoreId(store.id)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer text-left ${
                    selectedStoreId === store.id
                      ? 'bg-white border-action-red shadow-sm ring-2 ring-action-red/15'
                      : 'bg-white border-border hover:border-[#cbd5e1] hover:shadow-sm'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-soft-grey text-action-red">
                      {store.badge}
                    </span>
                    <span className="text-xs text-muted-text font-medium">{store.city}</span>
                  </div>

                  <h3 className="text-base font-bold text-charcoal leading-snug">
                    {store.name}
                  </h3>
                  <p className="text-xs text-muted-text mt-1 line-clamp-2">
                    {store.address}
                  </p>

                  <div className="mt-3 pt-3 border-t border-border text-xs text-muted-text space-y-1">
                    <p className="flex items-center gap-1.5">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-[#16a34a] shrink-0" aria-hidden="true">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <span className="truncate">{store.hours}</span>
                    </p>
                    <p className="flex items-center gap-1.5 font-semibold text-charcoal">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-action-red shrink-0" aria-hidden="true">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                      <span>{store.phone}</span>
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Right Column: Selected Store Highlight & Map Embed (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-sm">
            {/* Store Detailed Banner */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-action-red text-white">
                  {activeStore.badge}
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-charcoal mt-2">
                  {activeStore.name}
                </h2>
                <p className="text-xs sm:text-sm text-muted-text mt-1 max-w-xl">
                  {activeStore.address}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 shrink-0">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(activeStore.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 px-5 py-2.5 bg-action-red hover:bg-charcoal  text-white text-xs font-bold rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5"
                >
                  <span>Get Directions</span>
                  <span>↗</span>
                </a>
                <a
                  href={`tel:${activeStore.phone.replace(/[^0-9+]/g, '')}`}
                  className="min-h-11 px-4 py-2.5 border border-border hover:bg-soft-grey text-charcoal text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>Call Store</span>
                </a>
              </div>
            </div>

            {/* Timings & Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-b border-border text-xs">
              <div className="bg-soft-grey p-4 rounded-xl border border-border">
                <h4 className="font-bold text-charcoal mb-1.5 flex items-center gap-1.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-[#16a34a] shrink-0" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>Store Hours</span>
                </h4>
                <p className="text-muted-text leading-relaxed">{activeStore.hours}</p>
                <p className="text-[#16a34a] font-semibold mt-1.5">● Open Today for Walk-ins</p>
              </div>

              <div className="bg-soft-grey p-4 rounded-xl border border-border">
                <h4 className="font-bold text-charcoal mb-1.5 flex items-center gap-1.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-action-red shrink-0" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>Direct Contact</span>
                </h4>
                <p className="text-muted-text">Phone: <strong className="text-charcoal">{activeStore.phone}</strong></p>
                <p className="text-muted-text">Email: <strong className="text-charcoal">{activeStore.email}</strong></p>
              </div>
            </div>

            {/* In-Store Services Available */}
            <div className="py-6 border-b border-border">
              <h4 className="text-sm font-bold text-charcoal mb-3">
                Services Available at this Outlet
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeStore.services.map((srv, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg bg-soft-grey border border-border text-xs font-medium text-charcoal flex items-center gap-1.5"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-[#16a34a] shrink-0" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{srv}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Map Visual Box */}
            <div className="mt-6">
              <div className="relative w-full h-[260px] rounded-2xl overflow-hidden border border-border bg-soft-grey flex flex-col items-center justify-center p-6 text-center">
                {/* Visual Map Backdrop */}
                <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-70" />
                
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-action-red text-white flex items-center justify-center shadow-sm ">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-white" aria-hidden="true">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <h4 className="font-bold text-charcoal text-base mt-2">
                    {activeStore.name}
                  </h4>
                  <p className="text-xs text-muted-text max-w-sm mt-0.5">
                    {activeStore.address}
                  </p>
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(activeStore.address)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 min-h-11 px-5 py-2 bg-charcoal hover:bg-charcoal text-white text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>Open in Google Maps</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
