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

const BRAND_LOGOS = [
  { name: 'Dell', src: '/Logos/Dell_Logo.svg (1).webp', href: '/products?brand=Dell' },
  { name: 'HP', src: '/Logos/HP_logo_2012.svg (1).webp', href: '/products?brand=HP' },
  { name: 'Lenovo', src: '/Logos/LenovoLogo_POS-Red-H.webp', href: '/products?brand=Lenovo' },
  { name: 'Apple', src: '/Logos/747.png', href: '/products?brand=Apple' },
  { name: 'ASUS', src: '/Logos/asus_logo_icon_168565.webp', href: '/products?brand=ASUS' },
  { name: 'Acer', src: '/Logos/Acer_2011.svg.webp', href: '/products?brand=Acer' },
  { name: 'MSI', src: '/Logos/MSI-Logo (1).jpg', href: '/products?brand=MSI' },
  { name: 'ROG', src: '/Logos/ROG logo_red.png', href: '/products?search=ROG' },
  { name: 'Alienware', src: '/Logos/alienware-logo.png', href: '/products?search=Alienware' },
  { name: 'Samsung', src: '/Logos/360_197_1.avif', href: '/products?brand=Samsung' },
  { name: 'Microsoft', src: '/Logos/Microsoft_logo_(2012).svg.webp', href: '/products?brand=Microsoft' },
  { name: 'Intel', src: '/Logos/Intel_logo_2023.svg.webp', href: '/products?search=Intel' },
  { name: 'AMD', src: '/Logos/amd_logo_icon_168657.webp', href: '/products?search=AMD' },
  { name: 'NVIDIA', src: '/Logos/Nvidia_logo.svg.webp', href: '/products?search=NVIDIA' },
]

export default function BrandMarquee() {
  const { isArabic, isRtl } = useLanguage()
  const [flyerShowcaseImages, setFlyerShowcaseImages] = useState(FALLBACK_FLYER_IMAGES)
  const [activeImageIdx, setActiveImageIdx] = useState(0)

  useEffect(() => {
    let active = true
    getProducts({ limit: 250 }).then((res) => {
      if (!active) return
      const items = Array.isArray(res?.products) ? res.products : []
      const laptopImages = []
      const accessoryImages = []

      items.forEach((p) => {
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

  const trackItems = useMemo(() => [...BRAND_LOGOS, ...BRAND_LOGOS], [])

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

          {/* Scrolling Brand Logos from /public/Logos */}
          <div className="pcs-brand-marquee flex-1 min-w-0 relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]" dir="ltr">
            <div className="pcs-brand-marquee-track items-center gap-4">
              {trackItems.map((logo, idx) => (
                <Link
                  key={`${logo.name}-${idx}`}
                  href={logo.href}
                  aria-label={logo.name}
                  className="shrink-0 inline-flex items-center justify-center min-h-11 h-[54px] px-5 py-2 rounded-xl bg-[#F8FAFC] hover:bg-rose-50/70 transition-colors shadow-2xs"
                >
                  <img
                    src={encodeURI(logo.src)}
                    alt={logo.name}
                    className="max-h-8 sm:max-h-9 w-auto max-w-[152px] object-contain mix-blend-multiply"
                    loading="lazy"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
