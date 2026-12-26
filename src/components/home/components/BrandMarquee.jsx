'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { getProducts, getProductImageUrl } from '../../../services/productApi'
import { useLanguage } from '../../../context/LanguageContext'

const FALLBACK_FLYER_IMAGES = [
  '/uploads/apple-macbook-air-m2.jpg',
  '/uploads/category-accessories.jpg',
  '/uploads/dell-latitude-7420.jpg',
  '/uploads/asus-rog-strix-g16.jpg',
  '/uploads/hp-elitebook-840.jpg',
  '/uploads/lenovo-thinkpad-t14.jpg',
]

function BrandLogoMark({ brand }) {
  const key = String(brand || '').trim().toLowerCase()

  if (key === 'dell') {
    return (
      <svg viewBox="0 0 64 64" className="w-8 h-8 shrink-0" aria-label="Dell">
        <circle cx="32" cy="32" r="28" fill="none" stroke="#007DB8" strokeWidth="3.8" />
        <g fill="#007DB8">
          <path d="M11 24.5h6.1c4.5 0 7.4 2.8 7.4 7.5s-2.9 7.5-7.4 7.5H11V24.5Zm4 3.4v8.2h1.9c2.2 0 3.5-1.4 3.5-4.1s-1.3-4.1-3.5-4.1H15Z" />
          <g transform="rotate(-28 31 32)">
            <path d="M25.6 25.5h9.4v3h-5.8v2h5.2v2.8h-5.2v2.1h5.8v3h-9.4V25.5Z" />
          </g>
          <path d="M38.5 24.5h3.9v11.6h4.8v3.4h-8.7V24.5Z" />
          <path d="M47.7 24.5h3.9v11.6h4.8v3.4h-8.7V24.5Z" />
        </g>
      </svg>
    )
  }

  if (key === 'hp') {
    return (
      <div className="flex items-center gap-2 shrink-0">
        <svg viewBox="0 0 64 64" className="w-7 h-7 shrink-0" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="#0096D6" />
          <g fill="#ffffff">
            <path d="M26.6 4.6 17.5 46h5.5l3.7-16.8h4.2L27.2 46h5.5l4-18.3c.6-2.9-1.2-5.2-4.2-5.2h-4.6l4-17.9h-5.3Z" />
            <path d="M40.3 22.5 31.8 59.5h5.5l3.1-13.5h5.1c3.8 0 6.8-2.4 7.7-6.3l2.2-10c.9-4.1-1.3-7.2-5.4-7.2h-9.7Zm4.2 4.6h3.4c1.3 0 2 1 1.7 2.4l-2 9.2c-.3 1.5-1.3 2.4-2.8 2.4h-3.4l3.1-14Z" />
          </g>
        </svg>
        <span className="text-[13.5px] font-extrabold text-[#101318] tracking-tight">HP</span>
      </div>
    )
  }

  if (key === 'lenovo') {
    return (
      <span
        style={{ backgroundColor: '#E2231A', color: '#FFFFFF' }}
        className="px-3 py-1 rounded font-extrabold text-[13.5px] leading-none tracking-tight shrink-0"
      >
        Lenovo
      </span>
    )
  }

  if (key === 'asus') {
    return (
      <svg width="72" height="17" viewBox="0 0 100 24" className="w-[72px] h-[17px] shrink-0" aria-label="ASUS">
        <g fill="#101318">
          <path d="M13 3.5 3.5 20h5l2.3-4.2h9.7L22.8 20h5L17.5 3.5h-4.5Zm-.8 8.8 3.2-6 3.2 6h-6.4Z" />
          <path d="M31 3.8c-3.6 0-6 1.9-6 4.7 0 3 2.1 4.3 6.4 4.9l5.3.7c1.6.2 2.1.7 2.1 1.4 0 .9-.9 1.4-2.6 1.4H25.3v3.8h12c4.3 0 6.7-2.1 6.7-5.2 0-2.9-2-4.3-6.3-5l-5.3-.7c-1.5-.2-2.1-.6-2.1-1.3 0-.8.7-1.3 2.3-1.3H42.5V3.8H31Z" />
          <path d="M49 3.8h4.8v10.5c0 1.6.8 2.4 2.6 2.4s2.6-.8 2.6-2.4V3.8h4.8v10.8c0 3.8-2.5 5.8-7.4 5.8s-7.4-2-7.4-5.8V3.8Z" />
          <path d="M77 3.8c-3.6 0-6 1.9-6 4.7 0 3 2.1 4.3 6.4 4.9l5.3.7c1.6.2 2.1.7 2.1 1.4 0 .9-.9 1.4-2.6 1.4H71.3v3.8h12c4.3 0 6.7-2.1 6.7-5.2 0-2.9-2-4.3-6.3-5l-5.3-.7c-1.5-.2-2.1-.6-2.1-1.3 0-.8.7-1.3 2.3-1.3H88.5V3.8H77Z" />
        </g>
      </svg>
    )
  }

  if (key === 'apple') {
    return (
      <div className="flex items-center gap-2 shrink-0">
        <svg viewBox="0 0 170 170" className="w-5 h-5 fill-[#000000] shrink-0" aria-hidden="true">
          <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.6-7.77-11.73-14.19-6.9-10.63-12.08-22.75-15.54-36.35-3.46-13.6-5.19-26.23-5.19-37.9 0-14.78 3.58-27.18 10.74-37.2 7.16-10.02 16.2-15.15 27.12-15.39 5.37 0 11.2 1.34 17.5 4.02 6.3 2.68 10.36 4.08 12.18 4.2 2.02-.24 6.27-1.68 12.74-4.33 6.47-2.65 12.18-3.85 17.13-3.6 12.74.84 22.84 5.86 30.3 15.06-11.05 6.69-16.48 15.77-16.3 27.23.24 9.17 3.75 16.89 10.53 23.16 6.78 6.27 14.86 9.8 24.23 10.59-2.02 6.04-4.48 12.13-7.39 18.27zm-32.96-107.4c0-7.38 2.68-14.34 8.04-20.89 5.36-6.55 11.95-10.63 19.78-12.24.48 2.05.73 4.1.73 6.16 0 7.38-2.68 14.47-8.04 21.26-5.36 6.8-12.01 10.9-19.96 12.3-.12-2.18-.55-4.37-.55-6.59z" />
        </svg>
        <span className="text-[13.5px] font-bold text-[#101318] whitespace-nowrap">Apple</span>
      </div>
    )
  }

  if (key === 'acer') {
    return (
      <span className="text-[#83B81A] font-black italic text-[19px] tracking-tight leading-none -skew-x-12 shrink-0">
        acer
      </span>
    )
  }

  if (key === 'msi') {
    return (
      <div className="flex items-center gap-2 shrink-0">
        <svg viewBox="0 0 46 44" className="w-7 h-7 shrink-0" aria-hidden="true">
          <path
            d="M23 2 C30 4.5, 40 7.5, 43 14 C44.5 17, 44 21, 42 24.5 C39 29.5, 34 33, 31 35.5 C28 38, 25 41.5, 23 43 C21 41.5, 18 38, 15 35.5 C12 33, 7 29.5, 4 24.5 C2 21, 1.5 17, 3 14 C6 7.5, 16 4.5, 23 2 Z"
            fill="none"
            stroke="#E21B22"
            strokeWidth="2.8"
          />
          <path
            d="M17 14 C18 10, 23 9, 27 10.5 C30 11.8, 32 14, 31 17 C30 20, 26 21, 28 23.5 C30 25.5, 32 24, 31 27 C30 30.5, 24 31, 22 27.5 C20 24, 22 22, 19.5 19.5 C17 17.5, 15 17, 17 14 Z"
            fill="#E21B22"
          />
          <circle cx="25" cy="13" r="1.3" fill="#ffffff" />
          <path d="M23 28 L19 35 L27 35 Z" fill="#E21B22" />
        </svg>
        <span className="text-[13.5px] font-black text-[#101318] tracking-wide">MSI</span>
      </div>
    )
  }

  if (key === 'lg') {
    return (
      <div className="flex items-center gap-2 shrink-0">
        <svg viewBox="0 0 30 30" className="w-[26px] h-[26px] shrink-0" aria-hidden="true">
          <circle cx="15" cy="15" r="14" fill="#A50034" />
          <path
            d="M15 7v9h7"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10.5" cy="11.5" r="1.6" fill="#ffffff" />
        </svg>
        <span style={{ color: '#A50034' }} className="font-black text-[17px] tracking-wide leading-none">
          LG
        </span>
      </div>
    )
  }

  if (key === 'samsung') {
    return (
      <span style={{ color: '#034EA2' }} className="font-black text-[14.5px] tracking-[0.14em] leading-none shrink-0">
        SAMSUNG
      </span>
    )
  }

  if (key === 'intel') {
    return (
      <span style={{ color: '#0068B5' }} className="font-black text-[19px] tracking-tight leading-none shrink-0">
        intel<span className="text-[22px] leading-none">.</span>
      </span>
    )
  }

  if (key === 'amd') {
    return (
      <div className="flex items-center gap-1.5 shrink-0">
        <span className="text-[#101318] font-black text-[16px] tracking-tight">AMD</span>
        <svg viewBox="0 0 20 20" className="w-4 h-4 fill-[#101318] shrink-0" aria-hidden="true">
          <polygon points="0,0 9,0 18,9 9,18 0,18 9,9" />
          <polygon points="11,9 20,18 16,18 7,9" />
        </svg>
      </div>
    )
  }

  if (key === 'nvidia') {
    return (
      <div className="flex items-center gap-1.5 shrink-0">
        <svg width="32" height="22" viewBox="0 0 54 38" className="w-[32px] h-[22px] shrink-0" aria-hidden="true">
          <path
            d="M26 6 C12 6, 2 16, 2 26 C2 33, 9 37, 18 37 C21 37, 23.5 36.6, 26 36 L26 30.5 C23.5 31, 21 31.4, 18.5 31.4 C13 31.4, 8 28.5, 8 23 C8 16.5, 14 12, 26 12 L26 6 Z"
            fill="#76B900"
          />
          <path
            d="M26 14 C18.5 14, 13 18.5, 13 23.5 C13 27, 16.5 29.5, 21 29.5 C22.8 29.5, 24.5 29.2, 26 28.7 L26 24 C24.5 24.5, 23 24.8, 21.5 24.8 C19 24.8, 17.5 23.8, 17.5 22.2 C17.5 19.8, 20.5 18.5, 26 18.5 L26 14 Z"
            fill="#76B900"
          />
          <path d="M26 20.2 C23.2 20.2, 21 21.4, 21 22.8 C21 24.2, 23.2 25.2, 26 25.2 L26 20.2 Z" fill="#76B900" />
        </svg>
        <span style={{ color: '#101318' }} className="font-black text-[13.5px] tracking-tight">NVIDIA</span>
      </div>
    )
  }

  if (key === 'microsoft') {
    return (
      <div className="flex items-center gap-2 shrink-0">
        <div className="grid grid-cols-2 gap-0.5 w-4 h-4 shrink-0" aria-hidden="true">
          <span className="bg-[#F25022]" />
          <span className="bg-[#7FBA00]" />
          <span className="bg-[#00A4EF]" />
          <span className="bg-[#FFB900]" />
        </div>
        <span className="text-[#5E5E5E] font-bold text-[13.5px] whitespace-nowrap">Microsoft</span>
      </div>
    )
  }

  if (key === 'canon') {
    return (
      <span style={{ color: '#CC0000' }} className="font-black text-[18px] tracking-tight font-serif leading-none shrink-0">
        Canon
      </span>
    )
  }

  if (key === 'logitech') {
    return (
      <span className="font-extrabold text-[15px] tracking-tight text-[#101318] shrink-0">
        logi<span style={{ color: '#00B8FC' }}>tech</span>
      </span>
    )
  }

  if (key.includes('pcs') || key.includes('prestige')) {
    return (
      <div className="flex items-center gap-2 shrink-0">
        <img
          src="/logo.png"
          alt="Prestige Computers"
          className="h-6 w-auto object-contain shrink-0"
        />
        <span className="text-[13px] font-bold text-[#101318] whitespace-nowrap">{brand}</span>
      </div>
    )
  }

  const initials = String(brand || 'PC')
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')

  return (
    <div className="flex items-center gap-2 shrink-0">
      <span className="w-7 h-7 rounded-lg bg-action-red/10 text-action-red font-extrabold text-[11px] flex items-center justify-center shrink-0">
        {initials}
      </span>
      <span className="text-[13.5px] font-bold text-charcoal whitespace-nowrap">{brand}</span>
    </div>
  )
}

export default function BrandMarquee() {
  const { isArabic, isRtl } = useLanguage()
  const [brands, setBrands] = useState([])
  const [flyerShowcaseImages, setFlyerShowcaseImages] = useState(FALLBACK_FLYER_IMAGES)
  const [activeImageIdx, setActiveImageIdx] = useState(0)

  useEffect(() => {
    let active = true
    getProducts({ limit: 250 }).then((res) => {
      if (!active) return
      const items = Array.isArray(res?.products) ? res.products : []
      const seen = new Map()
      const laptopImages = []
      const accessoryImages = []

      items.forEach((p) => {
        const raw = String(p?.brand || '').trim()
        if (raw) {
          const key = raw.toLowerCase()
          if (!seen.has(key)) {
            seen.set(key, raw)
          }
        }

        const rawImg =
          p?.image ||
          (typeof p?.images?.[0] === 'string' ? p.images[0] : p?.images?.[0]?.url) ||
          ''
        const resolvedImg = getProductImageUrl(rawImg)
        if (!resolvedImg) return

        const text = `${p?.categorySlug || ''} ${p?.categoryName || ''} ${p?.name || ''} ${p?.title || ''}`.toLowerCase()
        if (/accessor|keyboard|mouse|mice|charger|bag|cable|headset|dock/i.test(text)) {
          if (!accessoryImages.includes(resolvedImg)) accessoryImages.push(resolvedImg)
        } else if (/laptop|notebook|macbook|thinkpad|latitude|elitebook|zenbook|inspiron/i.test(text)) {
          if (!laptopImages.includes(resolvedImg)) laptopImages.push(resolvedImg)
        }
      })

      setBrands(Array.from(seen.values()))

      const combined = []
      const maxLen = Math.max(laptopImages.length, accessoryImages.length)
      for (let i = 0; i < maxLen && combined.length < 8; i++) {
        if (laptopImages[i]) combined.push(laptopImages[i])
        if (accessoryImages[i]) combined.push(accessoryImages[i])
      }
      if (combined.length >= 2) {
        setFlyerShowcaseImages(combined)
      }
    })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (flyerShowcaseImages.length <= 1) return
    const timer = setInterval(() => {
      setActiveImageIdx((prev) => (prev + 1) % flyerShowcaseImages.length)
    }, 1800)
    return () => clearInterval(timer)
  }, [flyerShowcaseImages.length])

  const trackItems = useMemo(() => {
    if (brands.length === 0) return []
    const repeated = [...brands]
    while (repeated.length < 10) {
      repeated.push(...brands)
    }
    return [...repeated, ...repeated]
  }, [brands])

  return (
    <section
      aria-label={isArabic ? 'النشرات والعلامات التجارية' : 'Flyer and Available Brands'}
      className="w-full bg-white border-b border-slate-100 py-4 sm:py-5 overflow-hidden"
    >
      <style>{`
        @keyframes pcsBrandMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .pcs-brand-marquee-track {
          display: flex;
          width: max-content;
          animation: pcsBrandMarquee 32s linear infinite;
        }
        .pcs-brand-marquee:hover .pcs-brand-marquee-track {
          animation-play-state: paused;
        }
      `}</style>
      <div className="max-w-[1380px] mx-auto px-4 lg:px-6">
        <div className="flex items-center gap-5">
          {/* Fixed Flyer Circle on the Left: Animated Laptops & Laptop Accessories */}
          <Link
            href="/offers"
            style={{ flexShrink: 0, width: '92px' }}
            className="group flex flex-col items-center text-center cursor-pointer"
          >
            <div
              style={{
                width: '82px',
                height: '82px',
                borderRadius: '9999px',
                backgroundColor: '#FFFFFF',
                border: '2px solid #E2E8F0',
                boxShadow: '0 6px 18px rgba(15, 23, 42, 0.12)',
                overflow: 'hidden',
                position: 'relative',
              }}
              className="group-hover:scale-105 group-hover:border-action-red transition-all duration-200"
            >
              {flyerShowcaseImages.map((imgSrc, idx) => {
                const isCurrent = idx === activeImageIdx % flyerShowcaseImages.length
                return (
                  <img
                    key={`${imgSrc}-${idx}`}
                    src={imgSrc}
                    alt={isArabic ? 'لابتوب وملحقات' : 'Laptops and Accessories Flyer'}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      padding: '8px',
                      opacity: isCurrent ? 1 : 0,
                      transform: isCurrent ? 'scale(1.06)' : 'scale(0.95)',
                      transition: 'opacity 500ms ease, transform 1800ms ease-out',
                    }}
                  />
                )
              })}
            </div>
            <span className="mt-2 text-[12px] font-bold text-charcoal group-hover:text-action-red leading-tight transition-colors">
              {isRtl ? 'النشرات' : 'Flyer'}
            </span>
          </Link>

          {/* Scrolling Database Brands with Authentic Original Logos */}
          {trackItems.length > 0 && (
            <div className="pcs-brand-marquee flex-1 min-w-0 relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]" dir="ltr">
              <div className="pcs-brand-marquee-track items-center gap-4">
                {trackItems.map((brand, idx) => (
                  <Link
                    key={`${brand}-${idx}`}
                    href={`/products?brand=${encodeURIComponent(brand)}`}
                    aria-label={brand}
                    className="shrink-0 inline-flex items-center justify-center min-h-11 px-4 py-2 rounded-xl bg-[#F8FAFC] hover:bg-rose-50/70 transition-colors shadow-2xs"
                  >
                    <BrandLogoMark brand={brand} />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
