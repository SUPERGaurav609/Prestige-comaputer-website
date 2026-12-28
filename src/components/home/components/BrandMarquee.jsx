'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useLanguage } from '../../../context/LanguageContext'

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
  const { isArabic } = useLanguage()

  const trackItems = useMemo(() => [...BRAND_LOGOS, ...BRAND_LOGOS], [])

  return (
    <section
      aria-label={isArabic ? 'العلامات التجارية المتوفرة' : 'Available Brands'}
      className="brand-marquee-section w-full bg-white border-y border-slate-100 py-3 sm:py-4 overflow-hidden"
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
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6">
        {/* Scrolling Brand Logos from /public/Logos */}
        <div className="pcs-brand-marquee w-full relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_3%,black_97%,transparent)]" dir="ltr">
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
    </section>
  )
}
