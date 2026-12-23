'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  DELIVERY_COUNTRIES,
  MAIN_NAV_LINKS,
} from '../../constants/navigation'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { getActiveCategories, getCategoryImageUrl } from '../../services/categoryApi'
import { getProducts, getProductImageUrl, isProductReadyForSale } from '../../services/productApi'
import { formatCurrency } from '../../utils/formatCurrency'
import HeaderSearchBar from './HeaderSearchBar'

const ACCESSORY_GROUPS = [
  { slug: 'keyboards', en: 'Keyboards', ar: 'لوحات المفاتيح', terms: ['keyboard', 'لوحة مفاتيح'] },
  { slug: 'mice', en: 'Mice', ar: 'الفأرات', terms: ['mouse', 'mice', 'فأرة', 'ماوس'] },
  { slug: 'chargers', en: 'Chargers', ar: 'الشواحن', terms: ['charger', 'شاحن'] },
  { slug: 'bags', en: 'Bags', ar: 'الحقائب', terms: ['bag', 'backpack', 'حقيبة'] },
  { slug: 'cables', en: 'Cables', ar: 'الكابلات', terms: ['cable', 'كابل', 'سلك'] },
]

function GlobeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.2" />
      <path d="M2.8 12h18.4" />
      <path d="M12 2.8a14.5 14.5 0 0 1 0 18.4 14.5 14.5 0 0 1 0-18.4Z" />
    </svg>
  )
}

function TruckIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 7h11v9H2z" />
      <path d="M13 10h4.5l3 3.2V16H13v-6Z" />
      <circle cx="6.5" cy="17.5" r="2" />
      <circle cx="17" cy="17.5" r="2" />
    </svg>
  )
}

function ShieldCheckIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 5 6v6c0 4.5 3 8 7 9.3 4-1.3 7-4.8 7-9.3V6l-7-3Z" />
      <path d="m9 12.2 2 2 4-4.2" />
    </svg>
  )
}

function HeadsetIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 13a8 8 0 0 1 16 0" />
      <rect x="3" y="13" width="3.2" height="5.5" rx="1.4" />
      <rect x="17.8" y="13" width="3.2" height="5.5" rx="1.4" />
      <path d="M19.4 18.5A3 3 0 0 1 16.5 21H13" />
    </svg>
  )
}

function SearchIcon({ className = 'w-[18px] h-[18px]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  )
}

function HeartIcon({ className = 'w-[22px] h-[22px]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.4s-7.5-4.8-9.3-9.3C1.4 7.8 3.6 4.5 7.1 4.5c2 0 3.7 1.1 4.9 2.7 1.2-1.6 2.9-2.7 4.9-2.7 3.5 0 5.7 3.3 4.4 6.6-1.8 4.5-9.3 9.3-9.3 9.3Z" />
    </svg>
  )
}

function CartIcon({ className = 'w-[23px] h-[23px]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 4h2.5l2.2 10.2a1.5 1.5 0 0 0 1.46 1.2h8.84a1.5 1.5 0 0 0 1.45-1.13L20.5 7.5H6.2" />
      <circle cx="9.2" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="17.2" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

function MenuIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 6.5h17" />
      <path d="M3.5 12h17" />
      <path d="M3.5 17.5h17" />
    </svg>
  )
}

function CloseIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  )
}

function ChevronDownIcon({ className = 'w-3.5 h-3.5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

function SocialIcons() {
  return (
    <div className="flex items-center gap-2.5">
      {/* Facebook */}
      <a
        href="https://facebook.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="w-[18px] h-[18px] rounded-full bg-white text-charcoal hover:bg-action-red hover:text-white flex items-center justify-center transition-colors"
      >
        <svg viewBox="0 0 24 24" className="w-[11px] h-[11px] fill-current" aria-hidden="true">
          <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3Z" />
        </svg>
      </a>

      {/* Instagram */}
      <a
        href="https://instagram.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="w-[18px] h-[18px] text-white hover:text-action-red flex items-center justify-center transition-colors"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-[16px] h-[16px]"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </a>

      {/* YouTube */}
      <a
        href="https://youtube.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="w-[18px] h-[18px] text-white hover:text-action-red flex items-center justify-center transition-colors"
      >
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-current" aria-hidden="true">
          <path d="M21.58 7.19a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.68.49a2.7 2.7 0 0 0-1.9 1.9C2 8.87 2 12 2 12s0 3.13.42 4.81a2.7 2.7 0 0 0 1.9 1.9c1.68.49 7.68.49 7.68.49s6 0 7.68-.49a2.7 2.7 0 0 0 1.9-1.9c.42-1.68.42-4.81.42-4.81s0-3.13-.42-4.81ZM9.9 15.2V8.8l5.6 3.2-5.6 3.2Z" />
        </svg>
      </a>

      {/* LinkedIn */}
      <a
        href="https://linkedin.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn"
        className="w-[18px] h-[18px] text-white hover:text-action-red flex items-center justify-center transition-colors"
      >
        <svg viewBox="0 0 24 24" className="w-[16px] h-[16px] fill-current" aria-hidden="true">
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
        </svg>
      </a>
    </div>
  )
}

export default function Navbar({
  wishlistCount,
  cartCount,
  onSearch,
}) {
  const store = useStore()
  const { language, setLanguage, isRtl, isArabic, t } = useLanguage()
  const pathname = usePathname()
  const router = useRouter()

  const displayWishlist = wishlistCount ?? store.wishlistIds.length
  const displayCart = cartCount ?? store.cartCount

  const [country, setCountry] = useState('Qatar')
  const [countryOpen, setCountryOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [openDropdownId, setOpenDropdownId] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [liveCategories, setLiveCategories] = useState(null)
  const [stockedAccessoryGroups, setStockedAccessoryGroups] = useState([])
  const [megaProducts, setMegaProducts] = useState([])
  const [megaPage, setMegaPage] = useState(0)

  const headerRef = useRef(null)

  useEffect(() => {
    let isMounted = true
    getActiveCategories().then((data) => {
      if (isMounted) {
        const categories = Array.isArray(data) ? data : []
        setLiveCategories(
          categories.filter((category) => {
            const text = [
              category.name,
              category.slug,
              category.description,
              category.type,
            ]
              .filter(Boolean)
              .join(' ')
            return (
              category.type !== 'Rent Only' &&
              !/\b(rental|rentals|renting|rent|leasing|lease)\b|تأجير|استئجار|الإيجار/i.test(text)
            )
          }),
        )
      }
    })
    return () => {
      isMounted = false
    }
  }, [])

  useEffect(() => {
    let isMounted = true
    getProducts({ limit: 100 }).then((result) => {
      if (!isMounted) return
      const products = Array.isArray(result?.products) ? result.products : []
      const stockedProducts = products.filter(
        (product) =>
          product.isActive !== false &&
          product.inStock !== false &&
          Number(product.stock ?? product.stockQuantity ?? 0) > 0,
      )
      const availableGroups = ACCESSORY_GROUPS.filter((group) =>
        stockedProducts.some((product) => {
          const category = `${product.categorySlug || ''} ${product.categoryName || ''}`.toLowerCase()
          const listingText = [
            product.name,
            product.title,
            product.subtitle,
            product.description,
            product.categorySlug,
            product.categoryName,
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase()
          const isAccessoryListing =
            /\b(accessor(y|ies)|peripheral)\b/i.test(category) ||
            ACCESSORY_GROUPS.some((candidate) =>
              candidate.terms.some((term) => category.includes(term)),
            )
          return (
            isAccessoryListing &&
            group.terms.some((term) => listingText.includes(term.toLowerCase()))
          )
        }),
      )
      setStockedAccessoryGroups(availableGroups)
      setMegaProducts(stockedProducts.filter(isProductReadyForSale).slice(0, 8))
    })
    return () => {
      isMounted = false
    }
  }, [])
  useEffect(() => {
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setCountryOpen(false)
        setLangOpen(false)
        setCategoriesOpen(false)
        setOpenDropdownId(null)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const query = searchValue.trim()
    if (query) {
      router.push(`/products?search=${encodeURIComponent(query)}`)
    } else {
      router.push('/products')
    }
    onSearch?.(query)
  }

  return (
    <header ref={headerRef} className="sticky top-0 z-50 w-full bg-white text-charcoal shadow-xs [&_a]:min-h-11 [&_a]:min-w-11 [&_a]:inline-flex [&_a]:items-center [&_button]:min-h-11 [&_button]:inline-flex [&_button]:items-center [&_button]:justify-center">
      {/* TIER 1: TOP UTILITY BAR (Light slate background with matching icon buttons) */}
      <div style={{ backgroundColor: '#F1F5F9', color: '#101318' }} className="w-full border-b border-slate-200/70">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6 h-10 flex items-center justify-between gap-3">
          {/* Left Contact Icons (Call, WhatsApp & Email) */}
          <div className="flex items-center gap-1.5">
            <a
              href="tel:+97441453868"
              title="+974 4145 3868"
              aria-label="Call +974 4145 3868"
              style={{ color: '#C51630' }}
              className="w-8 h-8 min-w-8 min-h-8 rounded-full bg-transparent hover:bg-slate-200/80 inline-flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
            <a
              href="https://wa.me/97466919155"
              target="_blank"
              rel="noopener noreferrer"
              title={`${t('whatsapp')} +974 6691 9155`}
              aria-label={`${t('whatsapp')} +974 6691 9155`}
              style={{ color: '#25D366' }}
              className="w-8 h-8 min-w-8 min-h-8 rounded-full bg-transparent hover:bg-slate-200/80 inline-flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5" aria-hidden="true">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
              </svg>
            </a>
            <a
              href="mailto:info@pcsdoha.net"
              title="info@pcsdoha.net"
              aria-label="Email info@pcsdoha.net"
              style={{ color: '#1D4ED8' }}
              className="w-8 h-8 min-w-8 min-h-8 rounded-full bg-transparent hover:bg-slate-200/80 inline-flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>

          {/* Right Quick Action Icons (Track Order, Need Help?, Store Locator) */}
          <div className="flex items-center gap-1.5">
            <Link
              href="/track-order"
              title={t('trackOrder')}
              aria-label={t('trackOrder')}
              style={{ color: '#101318' }}
              className="w-8 h-8 min-w-8 min-h-8 rounded-full bg-transparent hover:bg-slate-200/80 inline-flex items-center justify-center transition-colors"
            >
              <TruckIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/faq"
              title={t('needHelp')}
              aria-label={t('needHelp')}
              style={{ color: '#101318' }}
              className="w-8 h-8 min-w-8 min-h-8 rounded-full bg-transparent hover:bg-slate-200/80 inline-flex items-center justify-center transition-colors"
            >
              <HeadsetIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/store-locator"
              title={t('storeLocator')}
              aria-label={t('storeLocator')}
              style={{ color: '#C51630' }}
              className="w-8 h-8 min-w-8 min-h-8 rounded-full bg-transparent hover:bg-slate-200/80 inline-flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* TIER 2: MAIN HEADER BAR (LOGO + SEARCH + ACCOUNT / CART / LANGUAGE DROPDOWN) */}
      <div className="bg-white">
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6 py-3 flex flex-wrap lg:flex-nowrap items-center justify-between gap-y-3 gap-x-4 lg:gap-x-6">
          {/* Left: Bigger Brand Logo (no left menu toggle) */}
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/" className="flex items-center shrink-0">
              <img
                src="/logo.png"
                alt="Prestige Computers — A Tiny City Full of Amazing Computers"
                className="h-[64px] sm:h-[76px] w-auto object-contain"
                width={240}
                height={76}
              />
            </Link>
          </div>

          {/* Center: Pill Search Bar */}
          <div className="order-3 lg:order-2 w-full lg:flex-1 lg:max-w-[590px]">
            <HeaderSearchBar onSearchSubmit={onSearch} />
          </div>

          {/* Right: Track Order, Wishlist, Cart and language */}
          <div className="order-2 lg:order-3 flex items-center gap-3.5 sm:gap-5 shrink-0">
            <div className="relative hidden sm:block">
              <Link
                href="/track-order"
                onClick={() => {
                  setCountryOpen(false)
                  setCategoriesOpen(false)
                }}
                className="min-h-11 flex items-center gap-2.5 text-left rtl:text-right group cursor-pointer"
              >
                <TruckIcon className="w-[26px] h-[26px] text-muted-text group-hover:text-action-red transition-colors shrink-0" />
                <div className="leading-tight">
                  <div className="text-[12px] font-bold text-gray-900 group-hover:text-action-red transition-colors">
                    {isArabic ? 'تتبع طلبك' : 'Track Order'}
                  </div>
                  <div className="text-[12px] text-gray-500 inline-flex items-center gap-1 mt-0.5">
                    <span>{isArabic ? 'رقم الطلب والبريد' : 'Order number & email'}</span>
                    <ChevronDownIcon className="w-3 h-3 text-muted-text" />
                  </div>
                </div>
              </Link>
            </div>

            <span
              className="hidden lg:block h-7 w-px bg-gray-200"
              aria-hidden="true"
            />


            {/* Cart */}
            <Link
              href="/cart"
              aria-label={t('cart')}
              className="relative min-w-11 justify-center flex items-center gap-2 text-gray-700 hover:text-action-red transition-colors cursor-pointer pt-1 pr-1"
            >
              <span className="relative inline-flex items-center">
                <CartIcon className="w-[23px] h-[23px]" />
                <span className="absolute -top-2 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-action-red text-white text-[10.5px] font-semibold flex items-center justify-center leading-none shadow-xs">
                  {displayCart}
                </span>
              </span>
              <span className="hidden lg:inline text-[12.5px] font-medium">
                {t('cart')}
              </span>
            </Link>
            {/* Language Dropdown (opens on hover & click) */}
            <div
              className="relative"
              onMouseEnter={() => {
                setLangOpen(true)
                setCategoriesOpen(false)
                setOpenDropdownId(null)
              }}
              onMouseLeave={() => setLangOpen(false)}
            >
              <button
                type="button"
                onClick={() => {
                  setLangOpen((prev) => !prev)
                  setCategoriesOpen(false)
                  setOpenDropdownId(null)
                }}
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label={isArabic ? 'تغيير اللغة' : 'Switch language'}
                className="min-h-11 inline-flex items-center gap-2 rounded-full bg-[#F5F5F7] hover:bg-[#EAECEF] px-4 py-2 text-[12.5px] font-semibold text-charcoal transition-colors cursor-pointer"
              >
                <GlobeIcon className="w-4 h-4 text-action-red shrink-0" />
                <span>{language === 'ar' ? 'العربية' : 'English'}</span>
                <ChevronDownIcon className={`w-3.5 h-3.5 text-muted-text transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
              </button>

              {langOpen && (
                <div className="absolute right-0 rtl:right-auto rtl:left-0 top-full pt-2 z-50">
                  <div
                    role="listbox"
                    aria-label={isArabic ? 'اختر اللغة' : 'Select language'}
                    className="w-48 rounded-2xl bg-white shadow-xl py-1.5 overflow-hidden"
                  >
                    <div className="px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-muted-text">
                      {isArabic ? 'اللغة' : 'Language'}
                    </div>
                    <button
                      type="button"
                      role="option"
                      aria-selected={language === 'en'}
                      onClick={() => {
                        setLanguage('en')
                        setLangOpen(false)
                      }}
                      className={`w-full px-3.5 py-2.5 flex items-center justify-between text-[13px] font-semibold transition-colors cursor-pointer ${language === 'en'
                        ? 'bg-[#FEF2F2] text-action-red'
                        : 'text-charcoal hover:bg-[#F5F5F7]'
                        }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#F5F5F7] text-charcoal">EN</span>
                        <span>English</span>
                      </span>
                      {language === 'en' && (
                        <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-action-red" aria-hidden="true">
                          <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                    <button
                      type="button"
                      role="option"
                      aria-selected={language === 'ar'}
                      onClick={() => {
                        setLanguage('ar')
                        setLangOpen(false)
                      }}
                      className={`w-full px-3.5 py-2.5 flex items-center justify-between text-[13px] font-semibold transition-colors cursor-pointer ${language === 'ar'
                        ? 'bg-[#FEF2F2] text-action-red'
                        : 'text-charcoal hover:bg-[#F5F5F7]'
                        }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#F5F5F7] text-charcoal">AR</span>
                        <span>العربية</span>
                      </span>
                      {language === 'ar' && (
                        <svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-action-red" aria-hidden="true">
                          <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* TIER 3: MAIN NAVIGATION MENU BAR (full-width mega-dropdown) */}
      <nav
        className="bg-[#F8FAFC] border-t border-b border-slate-200/80 relative z-40"
        onMouseLeave={() => setCategoriesOpen(false)}
      >
        <div className="max-w-[1380px] mx-auto px-4 lg:px-6 h-[52px] flex items-center gap-3 lg:gap-5">
          {/* All Categories Button (Opens full-width mega-menu on Hover & Click) */}
          <div
            className="shrink-0"
            onMouseEnter={() => {
              setCategoriesOpen(true)
              setOpenDropdownId(null)
              setLangOpen(false)
            }}
          >
            <button
              type="button"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              aria-expanded={categoriesOpen}
              className="min-h-9 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-charcoal hover:bg-action-red text-white text-[13px] font-bold shadow-2xs transition-colors whitespace-nowrap cursor-pointer"
            >
              <MenuIcon className="w-4 h-4" />
              <span>{t('allCategories')}</span>
              <ChevronDownIcon
                className={`w-3.5 h-3.5 transition-transform duration-200 ${categoriesOpen ? 'rotate-180' : ''
                  }`}
              />
            </button>
          </div>

          <span className="hidden lg:block h-5 w-px bg-slate-300/80 shrink-0" aria-hidden="true" />

          {/* MAIN MENU LINKS (Horizontally scrollable on small screens without clipping All Categories) */}
          <ul className="flex-1 flex items-center gap-1 lg:gap-2 overflow-x-auto lg:overflow-visible no-scrollbar">
            {MAIN_NAV_LINKS.map((link) => {
              const isOpen = openDropdownId === link.id
              const isCurrent =
                link.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(link.href)
              const displayLabel = isRtl && link.labelAr ? link.labelAr : link.label
              const displayBadge = isRtl && link.badgeAr ? link.badgeAr : link.badge

              if (link.hasDropdown) {
                return (
                  <li
                    key={link.id}
                    className="relative shrink-0"
                    onMouseEnter={() => setOpenDropdownId(link.id)}
                    onMouseLeave={() => setOpenDropdownId(null)}
                  >
                    <div className="flex items-center">
                      <Link
                        href={link.href}
                        className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13.5px] font-semibold whitespace-nowrap transition-colors ${isCurrent
                          ? 'text-action-red bg-white shadow-2xs'
                          : 'text-slate-700 hover:text-action-red hover:bg-white/80'
                          }`}
                      >
                        <span>{displayLabel}</span>
                        <ChevronDownIcon className="w-3 h-3 text-muted-text" />
                      </Link>
                    </div>

                    {isOpen && (
                      <div className="hidden lg:block absolute top-full left-0 rtl:left-auto rtl:right-0 pt-2 z-50">
                        <div className="w-60 rounded-2xl bg-white shadow-xl py-2 overflow-hidden">
                          <div className="px-4 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-muted-text mb-1">
                            {displayLabel}
                          </div>
                          {link.items.map((subItem) => (
                            <Link
                              key={subItem.label}
                              href={subItem.href}
                              onClick={() => setOpenDropdownId(null)}
                              className="flex items-center gap-2.5 w-full px-4 py-2.5 text-left rtl:text-right text-[13px] font-semibold text-charcoal hover:bg-[#FEF2F2] hover:text-action-red transition-colors"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-border shrink-0" />
                              <span>{subItem.label}</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                )
              }

              return (
                <li key={link.id} className="shrink-0">
                  <Link
                    href={link.href}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[13.5px] font-semibold whitespace-nowrap transition-colors ${isCurrent
                      ? 'text-action-red bg-white shadow-2xs'
                      : 'text-slate-700 hover:text-action-red hover:bg-white/80'
                      }`}
                  >
                    <span>{displayLabel}</span>
                    {link.badge && (
                      <span className="ml-1 rtl:ml-0 rtl:mr-1 px-2 py-0.5 rounded-full bg-action-red text-white text-[10px] font-semibold leading-none shadow-xs">
                        {displayBadge}
                      </span>
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Compact Landscape Mega-Dropdown */}
        {categoriesOpen && (
          <div className="max-w-[1380px] mx-auto px-4 lg:px-6 relative">
            <div className={`absolute left-4 lg:left-6 rtl:left-auto rtl:right-4 rtl:lg:right-6 top-0 pt-1.5 z-50 w-[min(92vw,780px)] ${megaProducts.length > 0 ? 'max-w-[780px]' : 'max-w-[460px]'}`}>
              <div className="rounded-2xl bg-white shadow-2xl p-5">
                <div className={`grid gap-6 items-start ${megaProducts.length > 0 ? 'grid-cols-1 md:grid-cols-[0.95fr_1.15fr]' : 'grid-cols-1'}`}>
                  {/* Left: Clean Category Links from Database */}
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-muted-text mb-2">
                      {isRtl ? 'التصنيفات' : 'Categories'}
                    </div>
                    {!liveCategories ? (
                      <div className="py-3 text-[13px] text-muted-text flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full border-2 border-soft-grey border-t-action-red animate-spin" />
                        <span>{t('loadingCategories')}</span>
                      </div>
                    ) : liveCategories.length > 0 ? (
                      <div className="grid grid-cols-2 gap-x-5 gap-y-1">
                        {liveCategories.map((cat) => {
                          const catName = isRtl ? (cat.nameAr || cat.name) : cat.name
                          return (
                            <Link
                              key={cat.slug || cat._id}
                              href={`/products?category=${cat.slug}`}
                              onClick={() => setCategoriesOpen(false)}
                              className="min-h-9 inline-flex items-center text-[13.5px] font-medium text-charcoal hover:text-action-red transition-colors"
                            >
                              {catName}
                            </Link>
                          )
                        })}
                        {stockedAccessoryGroups.map((group) => (
                          <Link
                            key={group.slug}
                            href={`/products?category=accessories&search=${encodeURIComponent(group.slug)}`}
                            onClick={() => setCategoriesOpen(false)}
                            className="min-h-9 inline-flex items-center text-[13.5px] font-medium text-muted-text hover:text-action-red transition-colors"
                          >
                            {isRtl ? group.ar : group.en}
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="py-2 text-[13px] text-muted-text">{t('noCategoriesFound')}</p>
                    )}

                    <div className="mt-3 pt-2.5">
                      <Link
                        href="/categories"
                        onClick={() => setCategoriesOpen(false)}
                        className="text-[12.5px] font-bold text-action-red hover:underline"
                      >
                        {isRtl ? 'عرض جميع التصنيفات ←' : 'View All Categories →'}
                      </Link>
                    </div>
                  </div>

                  {/* Right: Compact Featured Products Mini-Carousel */}
                  {megaProducts.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <h3 className="text-[13.5px] font-bold text-charcoal">
                          {isRtl ? 'الأكثر مبيعاً' : 'Featured'}
                        </h3>
                        {megaProducts.length > 2 && (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                setMegaPage((prev) =>
                                  prev === 0 ? Math.ceil(megaProducts.length / 2) - 1 : prev - 1,
                                )
                              }
                              aria-label="Previous featured products"
                              className="w-7 h-7 min-w-7 min-h-7 rounded-full border border-border bg-white hover:border-charcoal text-charcoal flex items-center justify-center transition-colors cursor-pointer text-sm"
                            >
                              ‹
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setMegaPage((prev) =>
                                  (prev + 1) % Math.ceil(megaProducts.length / 2),
                                )
                              }
                              aria-label="Next featured products"
                              className="w-7 h-7 min-w-7 min-h-7 rounded-full border border-border bg-white hover:border-charcoal text-charcoal flex items-center justify-center transition-colors cursor-pointer text-sm"
                            >
                              ›
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        {megaProducts
                          .slice(megaPage * 2, megaPage * 2 + 2)
                          .map((prod) => {
                            const prodId = prod.slug || prod.id || prod._id
                            const rawImg =
                              prod.image ||
                              (typeof prod.images?.[0] === 'string'
                                ? prod.images[0]
                                : prod.images?.[0]?.url) ||
                              ''
                            const imgUrl = getProductImageUrl(rawImg)
                            const prodName = prod.name || prod.title || 'Product'
                            return (
                              <Link
                                key={prodId}
                                href={`/products/${prodId}`}
                                onClick={() => setCategoriesOpen(false)}
                                className="group !block w-full"
                              >
                                <div className="rounded-xl bg-[#F5F5F7] p-2.5 h-[108px] flex items-center justify-center overflow-hidden">
                                  {imgUrl && (
                                    <img
                                      src={imgUrl}
                                      alt={prodName}
                                      className="max-h-[88px] max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                                    />
                                  )}
                                </div>
                                <div className="mt-1.5 text-[12px] font-medium text-charcoal group-hover:text-action-red line-clamp-2 leading-snug transition-colors">
                                  {prodName}
                                </div>
                                <div className="mt-0.5 text-[12.5px] font-extrabold text-action-red">
                                  {formatCurrency(prod.price, isArabic)}
                                </div>
                              </Link>
                            )
                          })}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* MOBILE SLIDE-OVER DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/65 backdrop-blur-[1px]"
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[290px] max-w-[85vw] h-full bg-white text-gray-900 flex flex-col shadow-sm">
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                <img
                  src="/logo.png"
                  alt="Prestige Computers"
                  className="h-9 w-auto object-contain"
                  width={120}
                  height={36}
                />
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-1.5 rounded-lg text-muted-text hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Account CTA */}
            <Link
              href="/track-order"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 border-b border-gray-100 flex items-center gap-3 bg-white/[0.03] hover:bg-white/[0.06] transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-action-red/20 border border-action-red/40 text-action-red flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <p className="text-[13px] font-medium text-white">
                  {isArabic ? 'تتبع طلبك' : 'Track Order'}
                </p>
                <p className="text-[11.5px] text-muted-text">
                  {isArabic ? 'رقم الطلب والبريد الإلكتروني' : 'Order number and email'}
                </p>
              </div>
            </Link>

            {/* Mobile Navigation Links */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-3 py-3 space-y-1">
              <div className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-text">
                {isRtl ? 'القائمة الرئيسية' : 'Main Navigation'}
              </div>
              {MAIN_NAV_LINKS.map((link) => {
                const displayLabel = isRtl && link.labelAr ? link.labelAr : link.label
                const displayBadge = isRtl && link.badgeAr ? link.badgeAr : link.badge
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-[13.5px] font-medium transition-colors ${pathname === link.href
                      ? 'bg-action-red/20 text-action-red'
                      : 'text-gray-800 hover:bg-gray-100 hover:text-action-red'
                      }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      <span>{displayLabel}</span>
                      {displayBadge && (
                        <span className="px-2 py-0.5 rounded-full bg-action-red text-white text-[10px] font-semibold leading-none">
                          {displayBadge}
                        </span>
                      )}
                    </span>
                    <ChevronDownIcon className={`w-3.5 h-3.5 ${isRtl ? 'rotate-90' : '-rotate-90'} text-muted-text`} />
                  </Link>
                )
              })}
              <Link
                href="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-[13.5px] font-medium transition-colors ${pathname === '/cart'
                  ? 'bg-action-red/20 text-action-red'
                  : 'text-gray-800 hover:bg-gray-100 hover:text-action-red'
                  }`}
              >
                <span className="inline-flex items-center gap-2">
                  <span>My Cart</span>
                  <span className="px-2 py-0.5 rounded-full bg-action-red text-white text-[10px] font-semibold leading-none">
                    {displayCart}
                  </span>
                </span>
                <ChevronDownIcon className="w-3.5 h-3.5 -rotate-90 text-muted-text" />
              </Link>

              {/* Mobile Quick Categories Section */}
              <div className="pt-3 border-t border-gray-100">
                <div className="px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-text">
                  Explore Categories
                </div>
                {liveCategories && liveCategories.length > 0 ? (
                  liveCategories.slice(0, 6).map((c) => (
                    <Link
                      key={c.slug || c._id}
                      href={`/products?category=${c.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full px-3 py-2 rounded-lg flex items-center justify-between text-[12.5px] text-[#cbd5e1] hover:text-white hover:bg-white/[0.05] transition-colors"
                    >
                      <span>{c.name}</span>
                      {c.productCount ? (
                        <span className="text-[10.5px] text-muted-text">
                          {c.productCount} Items
                        </span>
                      ) : null}
                    </Link>
                  ))
                ) : null}
                <Link
                  href="/categories"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full px-3 py-2 rounded-lg flex items-center justify-between text-[12.5px] font-semibold text-action-red hover:bg-white/[0.05] transition-colors"
                >
                  <span>View All Categories</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Mobile Trust Footer */}
            <div className="px-4 py-3.5 border-t border-gray-100 space-y-2 text-[11.5px] text-[#d1d5db] bg-[#08080a]">
              <p className="flex items-center gap-2">
                <TruckIcon className="w-3.5 h-3.5 text-action-red" />
                <span>{isArabic ? 'شروط التوصيل حسب المنطقة' : 'Delivery terms vary by Qatar area'}</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-action-red" />
                <span>{isArabic ? 'تختلف شروط الضمان والإرجاع حسب المنتج' : 'Warranty and returns vary by product'}</span>
              </p>
            </div>
          </aside>
        </div>
      )}
    </header>
  )
}
