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
    title: flyer.title || 'Campaign Banner',
    titleAr: flyer.titleAr || flyer.title || 'بنر الحملة',
    ctaLink: flyer.isBanner
      ? resolveHeroBannerLink(flyer)
      : (flyer.link || `/flyers/${flyer._id || flyer.id}`),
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

  // Smooth auto-play slider every 3.5 seconds (pauses on hover)
  useEffect(() => {
    if (slides.length <= 1 || isPaused) return
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 3500)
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
      <section className="hero-banner-section bg-white pt-[20px] pb-2 sm:pb-2.5">
        <div className="max-w-[1450px] mx-auto px-4 lg:px-6">
          <div
            style={{ borderRadius: '15px' }}
            className="w-full aspect-[5/2] rounded-[15px] bg-slate-200/80 animate-pulse"
          />
        </div>
      </section>
    )
  }

  if (!slide) {
    return null
  }

  const isSingleSlide = slides.length === 1

  return (
    <section className="hero-banner-section bg-white pt-[20px] pb-2 sm:pb-2.5">
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6">
        {/* Clean Modern Image-Only Hero Carousel */}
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
            borderRadius: '15px',
            overflow: 'hidden',
            backgroundColor: '#FFFFFF',
          }}
          className={`select-none group rounded-[15px] border border-slate-200/80 shadow-[0_8px_28px_rgba(16,19,24,0.08)] ${
            isSingleSlide ? '' : 'aspect-[5/2]'
          }`}
        >
          {/* Horizontal Sliding Image Track */}
          <div
            style={{
              display: 'flex',
              width: '100%',
              height: isSingleSlide ? 'auto' : '100%',
              transform: `translateX(${isRtl ? currentSlide * 100 : -currentSlide * 100}%)`,
              transition: 'transform 380ms cubic-bezier(0.25, 1, 0.5, 1)',
              willChange: 'transform',
            }}
          >
            {slides.map((s, idx) => (
              <div
                key={s.id}
                style={{
                  flex: '0 0 100%',
                  width: '100%',
                  height: isSingleSlide ? 'auto' : '100%',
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
                      height: isSingleSlide ? 'auto' : '100%',
                      display: 'block',
                      objectFit: 'cover',
                      objectPosition: 'center',
                    }}
                  />
                ) : (
                  <img
                    src={s.image}
                    alt={isArabic ? s.titleAr : s.title}
                    style={{
                      width: '100%',
                      height: isSingleSlide ? 'auto' : '100%',
                      display: 'block',
                      objectFit: isSingleSlide ? 'contain' : 'cover',
                      objectPosition: 'center',
                    }}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Full-Slide Clickable Link (No Text Overlay) */}
          <Link
            href={slide.ctaLink}
            aria-label={isArabic ? slide.titleAr : slide.title}
            style={{ zIndex: 15 }}
            className="absolute inset-0 block"
          />

          {/* Side Arrow Buttons (Mobile + Desktop, Clean Glass Circles) */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                style={{
                  position: 'absolute',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  left: isRtl ? 'auto' : '12px',
                  right: isRtl ? '12px' : 'auto',
                  backgroundColor: 'rgba(255, 255, 255, 0.92)',
                  color: 'var(--charcoal)',
                  border: '1px solid rgba(16, 19, 24, 0.08)',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.14)',
                  cursor: 'pointer',
                  zIndex: 35,
                }}
                className="hero-arrow-btn flex items-center justify-center w-8 h-8 min-w-8 min-h-8 sm:w-10 sm:h-10 sm:min-w-10 sm:min-h-10 rounded-full opacity-75 group-hover:opacity-100 hover:scale-105 transition-all duration-200 hover:bg-white backdrop-blur-xs"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    width: '16px',
                    height: '16px',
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
                  right: isRtl ? 'auto' : '12px',
                  left: isRtl ? '12px' : 'auto',
                  backgroundColor: 'rgba(255, 255, 255, 0.92)',
                  color: 'var(--charcoal)',
                  border: '1px solid rgba(16, 19, 24, 0.08)',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.14)',
                  cursor: 'pointer',
                  zIndex: 35,
                }}
                className="hero-arrow-btn flex items-center justify-center w-8 h-8 min-w-8 min-h-8 sm:w-10 sm:h-10 sm:min-w-10 sm:min-h-10 rounded-full opacity-75 group-hover:opacity-100 hover:scale-105 transition-all duration-200 hover:bg-white backdrop-blur-xs"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{
                    width: '16px',
                    height: '16px',
                    color: 'var(--charcoal)',
                    transform: isRtl ? 'rotate(180deg)' : 'none',
                  }}
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  )
}

