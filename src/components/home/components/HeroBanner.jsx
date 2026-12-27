'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLanguage } from '../../../context/LanguageContext'
import { getFlyerImageUrl, getWeeklyFlyers } from '../../../services/flyerApi'

const DIVISION_LINK_MAP = {
  gaming: '/products?category=gaming',
  business: '/products?category=business',
  'pre-owned': '/products?category=pre-owned',
  accessories: '/products?category=accessories',
  all: '/products',
}

function inferBannerDivision(flyer) {
  const titleAndCategory = [
    flyer?.title,
    flyer?.titleAr,
    flyer?.category,
    flyer?.categoryAr,
    flyer?.subtitle,
  ]
    .filter(Boolean)
    .join(' ')

  if (/pre-?owned|certified\s+pre-?owned|مستعمل/i.test(titleAndCategory)) {
    return 'pre-owned'
  }
  if (/business|enterprise|workstation|أعمال/i.test(titleAndCategory)) {
    return 'business'
  }
  if (/accessor|peripheral|ملحقات/i.test(titleAndCategory)) {
    return 'accessories'
  }
  if (/gaming|rtx|ألعاب|جيمنج/i.test(titleAndCategory)) {
    return 'gaming'
  }

  const slug = String(flyer?.categorySlug || '').trim().toLowerCase()
  if (slug && DIVISION_LINK_MAP[slug]) return slug
  return slug && slug !== 'banner' ? slug : ''
}

function resolveHeroBannerLink(flyer) {
  const rawLink = String(flyer?.link || '').trim()
  const inferredSlug = inferBannerDivision(flyer)
  const inferredLink = inferredSlug
    ? DIVISION_LINK_MAP[inferredSlug] || `/products?category=${encodeURIComponent(inferredSlug)}`
    : '/products'

  if (!rawLink || rawLink === '/products' || rawLink === '/shop') {
    return inferredLink
  }

  const catMatch = rawLink.match(/^\/(?:products|shop)\?(?:.*&)?category=([^&#]+)/i)
  if (catMatch) {
    const linkCategory = decodeURIComponent(catMatch[1]).trim().toLowerCase()
    if (inferredSlug && linkCategory !== inferredSlug) {
      return inferredLink
    }
    return rawLink
  }

  return rawLink
}

function MagneticPromoLink({ href, style, className, children }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)
    setOffset({
      x: Math.max(-4, Math.min(4, relX * 4)),
      y: Math.max(-3, Math.min(3, relY * 3)),
    })
  }

  return (
    <Link
      href={href}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      className="inline-block rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <span
        style={{
          ...style,
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transition: 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className={className}
      >
        {children}
      </span>
    </Link>
  )
}

const COLLECTION_SLIDES = [
  {
    id: 'collection-1',
    image: '/banner/1.png',
    video: null,
    titleLine1: 'Shop',
    titleLine1Ar: 'تسوق',
    titleLine2: 'Computers',
    titleLine2Ar: 'الكمبيوتر',
    subtitle: 'Browse in-stock laptops, desktops, and accessories in Doha.',
    subtitleAr: 'تصفح أجهزة الكمبيوتر والمحمول والملحقات المتوفرة في الدوحة.',
    ctaText: 'Shop Now',
    ctaTextAr: 'تسوق الآن',
    ctaLink: '/products',
    viewLink: null,
  },
  {
    id: 'collection-2',
    image: '/banner/2.png',
    video: null,
    titleLine1: 'Gaming &',
    titleLine1Ar: 'أجهزة الألعاب',
    titleLine2: 'Workstations',
    titleLine2Ar: 'ومحطات العمل',
    subtitle: 'Custom-built RTX systems and certified performance rigs at Al-Mirqab Mall.',
    subtitleAr: 'تجميعات RTX مخصصة وأجهزة عالية الأداء في المرقاب مول.',
    ctaText: 'Shop Now',
    ctaTextAr: 'تسوق الآن',
    ctaLink: '/products?category=gaming',
    viewLink: null,
  },
  {
    id: 'collection-3',
    image: '/banner/3.png',
    video: null,
    titleLine1: 'Business &',
    titleLine1Ar: 'أجهزة الأعمال',
    titleLine2: 'Pre-Owned',
    titleLine2Ar: 'والمستعمل المضمون',
    subtitle: 'Tested enterprise laptops and genuine pre-owned systems with warranty.',
    subtitleAr: 'أجهزة أعمال مفحوصة وأجهزة مستعملة أصلية مع ضمان.',
    ctaText: 'Shop Now',
    ctaTextAr: 'تسوق الآن',
    ctaLink: '/products?category=business',
    viewLink: null,
  },
]

export default function HeroBanner() {
  const { isArabic, isRtl } = useLanguage()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [activeFlyers, setActiveFlyers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isPaused, setIsPaused] = useState(false)
  const touchStartX = useRef(null)

  const slides = activeFlyers.map((flyer) => ({
    id: flyer._id || flyer.id,
    isPureBanner: Boolean(flyer.isBanner),
    image: getFlyerImageUrl(isArabic && flyer.coverImageAr ? flyer.coverImageAr : flyer.coverImage),
    video: flyer.videoUrl || flyer.video || null,
    titleLine1: flyer.isBanner && (!flyer.title || flyer.title === 'Home Banner') ? '' : (flyer.title || 'Current'),
    titleLine1Ar: flyer.titleAr || flyer.title || '',
    titleLine2: flyer.isBanner && (!flyer.title || flyer.title === 'Home Banner') ? '' : (flyer.category || 'Campaign'),
    titleLine2Ar: flyer.categoryAr || '',
    subtitle: flyer.isBanner ? (flyer.subtitle || '') : (flyer.subtitle || 'Explore the current Prestige Computers collection.'),
    subtitleAr: flyer.isBanner ? (flyer.subtitleAr || '') : (flyer.subtitleAr || 'اكتشف حملة بريستيج كمبيوترز الحالية.'),
    ctaText: 'Shop Now',
    ctaTextAr: 'تسوق الآن',
    ctaLink: resolveHeroBannerLink(flyer),
    viewLink: flyer.isBanner ? null : `/flyers/${flyer._id || flyer.id}`,
  }))

  useEffect(() => {
    let active = true
    getWeeklyFlyers()
      .then((items) => {
        if (active) setActiveFlyers(items)
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => { active = false }
  }, [])

  // Fast Flipkart-style auto-play slider every 2 seconds (pauses on hover)
  useEffect(() => {
    if (slides.length <= 1 || isPaused) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [slides.length, isPaused])

  useEffect(() => {
    if (currentSlide >= slides.length) setCurrentSlide(0)
  }, [currentSlide, slides.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const slide = slides[currentSlide]

  if (isLoading) {
    return (
      <section className="bg-[#F7F8FA] py-3 sm:py-5">
        <div className="site-container">
          <div className="w-full h-[260px] sm:h-[clamp(360px,38vw,520px)] bg-slate-200/80 animate-pulse" />
        </div>
      </section>
    )
  }

  if (!slide) {
    return null
  }

  return (
    <section className="bg-[#F7F8FA] py-3 sm:py-5">
      <div className="site-container">
        {/* Full-bleed Hero Card (uniform fixed height across all slides) */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={(event) => {
            touchStartX.current = event.changedTouches[0]?.clientX ?? null
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return
            const distance = event.changedTouches[0]?.clientX - touchStartX.current
            if (Math.abs(distance) > 48) {
              if (distance < 0) nextSlide()
              else prevSlide()
            }
            touchStartX.current = null
          }}
          aria-roledescription="carousel"
          aria-label={isArabic ? 'الحملة الحالية' : 'Current campaign'}
          style={{
            position: 'relative',
            width: '100%',
            borderRadius: '0',
            overflow: 'hidden',
            backgroundColor: slide.isPureBanner ? '#FFFFFF' : 'var(--charcoal)',
            boxShadow: '0 18px 48px rgb(16 19 24 / 14%)',
          }}
          className="select-none group h-[260px] sm:h-[clamp(360px,38vw,520px)]"
        >
          {/* Horizontal Flipkart-style Sliding Track */}
          <div
            style={{
              display: 'flex',
              width: '100%',
              height: '100%',
              transform: `translateX(${isRtl ? currentSlide * 100 : -currentSlide * 100}%)`,
              transition: 'transform 300ms cubic-bezier(0.25, 1, 0.5, 1)',
              willChange: 'transform',
            }}
          >
            {slides.map((s, idx) => {
              const isActive = idx === currentSlide
              return (
                <div
                  key={s.id}
                  style={{
                    flex: '0 0 100%',
                    width: '100%',
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  {s.video ? (
                    <video
                      src={s.video}
                      poster={s.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                      }}
                    />
                  ) : (
                    <img
                      src={s.image}
                      alt={`${s.titleLine1} ${s.titleLine2}`}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: s.isPureBanner ? 'fill' : 'cover',
                        objectPosition: 'center',
                        transform: s.isPureBanner ? 'none' : (isActive ? 'scale(1.03)' : 'scale(1)'),
                        transition: 'transform 4s ease-out',
                      }}
                      loading={idx === 0 ? 'eager' : 'lazy'}
                    />
                  )}
                </div>
              )
            })}
          </div>

          {/* Deep dark gradient scrim for crystal clear readability (hidden on pure uploaded banners) */}
          {!slide.isPureBanner && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: isRtl
                  ? 'linear-gradient(to left, rgb(16 19 24 / 90%) 0%, rgb(16 19 24 / 58%) 52%, rgb(16 19 24 / 16%) 100%)'
                  : 'linear-gradient(to right, rgb(16 19 24 / 90%) 0%, rgb(16 19 24 / 58%) 52%, rgb(16 19 24 / 16%) 100%)',
                pointerEvents: 'none',
                zIndex: 5,
              }}
            />
          )}

          {/* Top-Left: Small Brand Logo (hidden on pure uploaded banners) */}
          {!slide.isPureBanner && (
            <div
              className={`absolute top-3 sm:top-6 z-25 ${
                isRtl ? 'right-4 sm:right-[clamp(24px,4vw,44px)]' : 'left-4 sm:left-[clamp(24px,4vw,44px)]'
              }`}
            >
              <Link href="/" className="min-h-9 sm:min-h-11 min-w-9 sm:min-w-11 inline-flex items-center justify-center transition-opacity hover:opacity-90">
                <img
                  src="/logo-white.png"
                  alt="Prestige Computers — A Tiny City Full of Amazing Computers"
                  className="h-6 sm:h-[clamp(32px,3.5vw,44px)] w-auto object-contain"
                  width={150}
                  height={44}
                />
              </Link>
            </div>
          )}

          {/* Banner dedicated page link */}
          <Link
            href={slide.ctaLink}
            aria-label={
              slide.titleLine1
                ? `${isArabic ? slide.titleLine1Ar : slide.titleLine1} ${isArabic ? slide.titleLine2Ar : slide.titleLine2}`
                : (isArabic ? 'تسوق الآن' : 'Shop Now')
            }
            style={{ zIndex: 15 }}
            className="absolute inset-0 block"
          />

          {/* Left Column: Big Bold Typography & Subtitle (hidden on pure uploaded banners unless custom title added) */}
          {(!slide.isPureBanner || slide.titleLine1) && (
          <div
            className={`absolute z-40 flex flex-col justify-center pointer-events-auto top-11 bottom-3 inset-x-4 sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2 ${
              isRtl
                ? 'sm:right-[clamp(72px,8vw,110px)] sm:left-auto'
                : 'sm:left-[clamp(72px,8vw,110px)] sm:right-auto'
            } sm:max-w-[min(580px,calc(100%-144px))]`}
          >
            {/* Line 1: White */}
            <span
              style={{ fontFamily: 'var(--font-sans)' }}
              className="block text-[22px] sm:text-[clamp(30px,3.8vw,56px)] font-black leading-[1.04] sm:leading-[0.96] tracking-[-0.025em] text-white capitalize"
            >
              {isArabic ? slide.titleLine1Ar : slide.titleLine1}
            </span>

            {/* Line 2: Vibrant Prestige Red */}
            <span
              style={{ fontFamily: 'var(--font-sans)' }}
              className="block text-[22px] sm:text-[clamp(30px,3.8vw,56px)] font-black leading-[1.04] sm:leading-[0.96] tracking-[-0.025em] text-action-red capitalize mt-0.5 sm:mt-1"
            >
              {isArabic ? slide.titleLine2Ar : slide.titleLine2}
            </span>

            {/* Subtitle */}
            <p
              style={{
                fontFamily: isArabic ? 'var(--font-arabic-family)' : 'var(--font-sans)',
              }}
              className="text-[12.5px] sm:text-[clamp(15px,1.1vw,16px)] font-medium leading-[1.35] sm:leading-[1.4] text-[#f3f4f6]/92 mt-2 sm:mt-4 max-w-[460px] line-clamp-2 sm:line-clamp-none"
            >
              {isArabic ? slide.subtitleAr : slide.subtitle}
            </p>

            {/* Campaign actions right below subtitle (promotional buttons with fixed click target) */}
            <div className="mt-3 sm:mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
              <MagneticPromoLink
                href={slide.ctaLink}
                style={{
                  backgroundColor: '#C51630',
                  color: '#FFFFFF',
                  borderRadius: '9999px',
                  boxShadow: '0 6px 18px rgba(16, 19, 24, 0.28)',
                }}
                className="inline-flex min-h-10 sm:min-h-11 items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-1.5 sm:py-2.5 text-xs sm:text-sm font-extrabold hover:bg-[#a81228] hover:scale-[1.02]"
              >
                <span>{isArabic ? slide.ctaTextAr : slide.ctaText}</span>
                <span aria-hidden="true" className={isRtl ? 'rotate-180' : ''}>→</span>
              </MagneticPromoLink>
              {slide.viewLink && (
                <MagneticPromoLink
                  href={slide.viewLink}
                  style={{
                    backgroundColor: '#FFFFFF',
                    color: '#101318',
                    borderRadius: '9999px',
                    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.25)',
                  }}
                  className="inline-flex min-h-10 sm:min-h-11 items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-1.5 sm:py-2.5 text-xs sm:text-sm font-bold hover:bg-soft-grey"
                >
                  {isArabic ? 'عرض النشرة' : 'View Flyer'}
                </MagneticPromoLink>
              )}
            </div>
          </div>
          )}

          {/* Desktop Side Arrow Circles (hidden on mobile so they never overlap text) */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            style={{
              position: 'absolute',
              top: '50%',
              transform: 'translateY(-50%)',
              left: isRtl ? 'auto' : '16px',
              right: isRtl ? '16px' : 'auto',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              color: 'var(--charcoal)',
              border: 'none',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.16)',
              cursor: 'pointer',
              zIndex: 35,
            }}
            className="hidden sm:flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 hover:bg-soft-grey"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                width: '18px',
                height: '18px',
                color: 'var(--charcoal)',
                transform: isRtl ? 'rotate(180deg)' : 'none',
              }}
              aria-hidden="true"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            style={{
              position: 'absolute',
              top: '50%',
              transform: 'translateY(-50%)',
              right: isRtl ? 'auto' : '16px',
              left: isRtl ? '16px' : 'auto',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              color: 'var(--charcoal)',
              border: 'none',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.16)',
              cursor: 'pointer',
              zIndex: 35,
            }}
            className="hidden sm:flex items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 hover:bg-soft-grey"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                width: '18px',
                height: '18px',
                color: 'var(--charcoal)',
                transform: isRtl ? 'rotate(180deg)' : 'none',
              }}
              aria-hidden="true"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* Desktop Bottom Center Slide Dots Indicator */}
          <div
            style={{
              position: 'absolute',
              gap: '0px',
              zIndex: 35,
            }}
            className={`hidden sm:flex items-center bottom-5 hero-slide-dots ${isRtl ? 'is-rtl' : 'is-ltr'}`}
          >
            {slides.map((s, idx) => {
              const isActive = currentSlide === idx
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCurrentSlide(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  aria-current={isActive ? 'true' : 'false'}
                  style={{
                    height: '44px',
                    width: '44px',
                    borderRadius: '50%',
                    backgroundColor: 'transparent',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'none',
                    padding: 0,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'block',
                      height: '8px',
                      width: isActive ? '24px' : '8px',
                      borderRadius: '9999px',
                      backgroundColor: isActive ? 'var(--action-red)' : 'rgba(255, 255, 255, 0.7)',
                      transition: 'width 150ms ease',
                    }}
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Mobile Controls Bar Below Slider (prevents dots/arrows from covering banner image) */}
        {slides.length > 1 && (
          <div className="sm:hidden flex items-center justify-between bg-white px-2 py-1 border-t border-slate-100 shadow-xs">
            <div className="flex items-center">
              {slides.map((s, idx) => {
                const isActive = currentSlide === idx
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Slide ${idx + 1}`}
                    aria-current={isActive ? 'true' : 'false'}
                    style={{
                      height: '44px',
                      width: '32px',
                      backgroundColor: 'transparent',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        display: 'block',
                        height: '7px',
                        width: isActive ? '20px' : '7px',
                        borderRadius: '9999px',
                        backgroundColor: isActive ? 'var(--action-red)' : '#CBD5E1',
                        transition: 'width 150ms ease',
                      }}
                    />
                  </button>
                )
              })}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="w-11 h-11 rounded-full bg-[#F4F5F7] hover:bg-slate-200 text-charcoal flex items-center justify-center cursor-pointer active:scale-95"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="w-11 h-11 rounded-full bg-[#F4F5F7] hover:bg-slate-200 text-charcoal flex items-center justify-center cursor-pointer active:scale-95"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

