'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '../../context/LanguageContext'

function ArrowRightIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function ChevronLeftIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

function ChevronRightIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

const GALLERY_PHOTOS = [
  {
    id: 1,
    title: 'Al-Mirqab Mall Showroom',
    titleAr: 'صالة عرض المرقاب مول',
    src: '/banner/storefront.png',
  },
  {
    id: 2,
    title: 'Custom Gaming Rigs',
    titleAr: 'تجميعات الألعاب الاحترافية',
    src: '/banner/1.png',
  },
  {
    id: 3,
    title: 'Laptops & Workstations',
    titleAr: 'اللابتوبات ومحطات العمل',
    src: '/banner/about.png',
  },
]

export default function AboutJourneyGallery() {
  const { isRtl } = useLanguage()
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : GALLERY_PHOTOS.length - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < GALLERY_PHOTOS.length - 1 ? prev + 1 : 0))
  }

  return (
    <section aria-label="A Glimpse of Prestige Computers" className="mb-14 sm:mb-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column: Heading, Description, Button */}
        <div className="lg:col-span-4 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <span className="w-5 h-[2px] bg-action-red" />
            <span className="text-[11.5px] sm:text-[12px] font-bold text-action-red uppercase tracking-[0.14em]">
              {isRtl ? 'رحلتنا منذ 2020' : 'Our Journey Since 2020'}
            </span>
          </div>

          <h2 className="text-[20px] sm:text-[23px] lg:text-[25px] font-bold text-charcoal tracking-[-0.015em] leading-snug">
            {isRtl ? 'لمحة عن بريستيج للكمبيوتر' : 'A Glimpse of Prestige Computers'}
          </h2>

          <p className="mt-4 text-[13.5px] sm:text-[14.5px] text-muted-text leading-relaxed">
            {isRtl
              ? 'من متجر محلي في الدوحة إلى وجهة موثوقة لتقنية المعلومات، تركز رحلتنا دائماً على جودة الفحص وخدمة العملاء وتوفير أفضل الأجهزة فوراً.'
              : 'From our showroom counter in Doha to serving enterprise B2B and gaming setups across Qatar, every system is backed by our in-house QC centre.'}
          </p>

          <div className="mt-6 sm:mt-7">
            <Link
              href="/store-locator"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-action-red/80 text-action-red hover:bg-action-red hover:text-white font-semibold text-[13.5px] shadow-xs hover:shadow-sm transition-all whitespace-nowrap cursor-pointer group"
            >
              <span>{isRtl ? 'موقع المعرض بالدوحة' : 'Visit Al-Mirqab Mall'}</span>
              <ArrowRightIcon className={`w-4 h-4 shrink-0 transition-transform ${isRtl ? 'rotate-180 group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'}`} />
            </Link>
          </div>
        </div>

        {/* Right Column: 3-Image Carousel Showcase */}
        <div className="lg:col-span-8 relative">
          {/* Carousel Arrows */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous gallery image"
            className="absolute -left-3 sm:-left-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-charcoal shadow-sm border border-border flex items-center justify-center hover:bg-action-red hover:text-white transition-all cursor-pointer"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next gallery image"
            className="absolute -right-3 sm:-right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white text-charcoal shadow-sm border border-border flex items-center justify-center hover:bg-action-red hover:text-white transition-all cursor-pointer"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>

          {/* 3 Images Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 overflow-hidden px-2">
            {GALLERY_PHOTOS.map((photo, idx) => {
              const isSelected = idx === currentIndex
              return (
                <div
                  key={photo.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={[
                    'relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer bg-charcoal shadow-sm group',
                    isSelected
                      ? 'border-action-red ring-2 ring-action-red/30'
                      : 'border-border hover:border-action-red/40 opacity-90 hover:opacity-100',
                  ].join(' ')}
                >
                  <img
                    src={photo.src}
                    alt={isRtl ? photo.titleAr : photo.title}
                    className="w-full h-[180px] sm:h-[190px] xl:h-[210px] object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent px-3.5 py-2.5">
                    <p className="text-[12px] font-bold text-white truncate">
                      {isRtl ? photo.titleAr : photo.title}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Dots Indicator */}
          <div className="mt-4 flex items-center justify-center gap-1.5" role="tablist" aria-label="Gallery slides">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                aria-label={`Go to photo ${idx + 1}`}
                onClick={() => setCurrentIndex(idx)}
                className={[
                  'h-2 rounded-full transition-all cursor-pointer',
                  idx === currentIndex ? 'w-6 bg-action-red' : 'w-2 bg-[#d1d5db] hover:bg-[#9ca3af]',
                ].join(' ')}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
