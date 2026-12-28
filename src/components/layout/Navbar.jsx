'use client'

import { Suspense, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import {
  DELIVERY_COUNTRIES,
  MAIN_NAV_LINKS,
} from '../../constants/navigation'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { getActiveCategories } from '../../services/categoryApi'
import HeaderSearchBar from './HeaderSearchBar'
import AnimatedCounter from '../common/AnimatedCounter'
import { MenuMorphIcon } from '../common/MorphIcons'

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

function BellNavIcon({ className = 'w-[21px] h-[21px]' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75v-.7V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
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

function NavTabIcon({ id, className = 'w-[16px] h-[16px] shrink-0' }) {
  switch (id) {
    case 'home':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <path d="M15 21v-6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v6" />
        </svg>
      )
    case 'gaming':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="6" x2="10" y1="11" y2="11" />
          <line x1="8" x2="8" y1="9" y2="13" />
          <line x1="15" x2="15.01" y1="12" y2="12" />
          <line x1="18" x2="18.01" y1="10" y2="10" />
          <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" />
        </svg>
      )
    case 'business':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
          <rect width="20" height="14" x="2" y="6" rx="2" />
        </svg>
      )
    case 'pre-owned':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
          <path d="m9.5 12 2 2 4-4" />
        </svg>
      )
    case 'laptops':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" />
        </svg>
      )
    case 'accessories':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
        </svg>
      )
    case 'components':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="16" height="16" x="4" y="4" rx="2" />
          <rect width="6" height="6" x="9" y="9" rx="1" />
          <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
        </svg>
      )
    case 'products':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      )
    case 'contact':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
      )
    case 'about':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      )
    case 'blog':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      )
    default:
      return null
  }
}

function NavSearchParamsSync({ onQueryChange }) {
  const searchParams = useSearchParams()
  const serialized = searchParams?.toString() || ''

  useEffect(() => {
    onQueryChange(serialized)
  }, [serialized, onQueryChange])

  return null
}

function isNavLinkActive(linkHref, pathname, queryString) {
  if (!linkHref || !pathname) return false
  if (linkHref === '/') return pathname === '/'

  const [basePath, rawQuery] = linkHref.split('?')
  if (rawQuery) {
    const targetParams = new URLSearchParams(rawQuery)
    const targetCategory = (targetParams.get('category') || '').toLowerCase()
    const currentParams = new URLSearchParams(queryString || '')
    const currentCategory = (currentParams.get('category') || currentParams.get('cat') || '').toLowerCase()
    return pathname === basePath && Boolean(targetCategory) && currentCategory === targetCategory
  }

  if (basePath === '/products') {
    const currentParams = new URLSearchParams(queryString || '')
    const currentCategory = currentParams.get('category') || currentParams.get('cat') || ''
    if (pathname === '/products' && currentCategory) {
      return false
    }
    return pathname.startsWith('/products')
  }

  return pathname.startsWith(basePath)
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
  const [queryString, setQueryString] = useState('')

  const displayWishlist = wishlistCount ?? store.wishlistIds.length
  const displayCart = cartCount ?? store.cartCount
  const displayNotifications = store.unreadNotificationCount || 0
  const currentUser = store.currentUser
  const firstUserName = (currentUser?.name || '').trim().split(/\s+/)[0] || (isArabic ? 'حسابي' : 'Account')

  const [country, setCountry] = useState('Qatar')
  const [countryOpen, setCountryOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [openDropdownId, setOpenDropdownId] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchValue, setSearchValue] = useState('')
  const [liveCategories, setLiveCategories] = useState(null)
  const [showHeader, setShowHeader] = useState(true)

  const topHeaderRef = useRef(null)
  const headerRef = useRef(null)
  const lastScrollYRef = useRef(0)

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
            const slugOrName = String(category.slug || category.name || '').trim()
            return (
              category.type !== 'Rent Only' &&
              !/\b(rental|rentals|renting|rent|leasing|lease)\b|تأجير|استئجار|الإيجار/i.test(text) &&
              !/^desktops?$/i.test(slugOrName)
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
    let rafId = null

    const updateVisibility = () => {
      rafId = null
      const currentY = Math.max(0, window.scrollY || 0)
      const lastY = lastScrollYRef.current
      const diff = currentY - lastY

      const isInputFocused =
        typeof document !== 'undefined' &&
        headerRef.current?.contains(document.activeElement) &&
        document.activeElement?.tagName === 'INPUT'

      if (currentY <= 24 || mobileMenuOpen || langOpen || accountOpen || openDropdownId || isInputFocused) {
        setShowHeader(true)
        lastScrollYRef.current = currentY
        return
      }

      if (diff > 6 && currentY > 80) {
        setShowHeader(false)
        setCountryOpen(false)
        setLangOpen(false)
        setAccountOpen(false)
        setOpenDropdownId(null)
        lastScrollYRef.current = currentY
      } else if (diff < -3) {
        setShowHeader(true)
        lastScrollYRef.current = currentY
      }
    }

    const handleScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateVisibility)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafId !== null) window.cancelAnimationFrame(rafId)
    }
  }, [mobileMenuOpen, langOpen, accountOpen, openDropdownId])

  useEffect(() => {
    const handleOutside = (e) => {
      const insideTop = topHeaderRef.current?.contains(e.target)
      const insideSticky = headerRef.current?.contains(e.target)
      if (!insideTop && !insideSticky) {
        setCountryOpen(false)
        setLangOpen(false)
        setAccountOpen(false)
        setOpenDropdownId(null)
      }
    }
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setCountryOpen(false)
        setLangOpen(false)
        setAccountOpen(false)
        setOpenDropdownId(null)
        setMobileMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEsc)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEsc)
    }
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

  const renderLanguageDropdown = (variant = 'default') => {
    const mobileCompact = variant === true || variant === 'mobile'
    const topBarCompact = variant === 'topbar'
    const buttonClasses = topBarCompact
      ? '!min-h-7 h-7 gap-1.5 px-2.5 py-0.5 text-[11.5px] bg-white hover:bg-slate-100 border border-slate-200/90 shadow-2xs'
      : mobileCompact
        ? 'min-h-10 gap-1.5 px-2.5 py-1.5 text-[12px] bg-[#F1F5F9] hover:bg-[#E2E8F0]'
        : 'min-h-10 gap-2 px-4 py-2 text-[12.5px] bg-[#F1F5F9] hover:bg-[#E2E8F0]'

    return (
    <div
      className="relative"
      onMouseEnter={() => {
        setLangOpen(true)
        setOpenDropdownId(null)
      }}
      onMouseLeave={() => setLangOpen(false)}
    >
      <button
        type="button"
        onClick={() => {
          setLangOpen((prev) => !prev)
          setOpenDropdownId(null)
        }}
        aria-expanded={langOpen}
        aria-haspopup="listbox"
        aria-label={isArabic ? 'تغيير اللغة' : 'Switch language'}
        className={`inline-flex items-center rounded-full font-semibold text-charcoal transition-colors cursor-pointer ${buttonClasses}`}
      >
        <GlobeIcon className={`${topBarCompact ? 'w-3.5 h-3.5' : 'w-4 h-4'} text-action-red shrink-0`} />
        <span>{language === 'ar' ? 'العربية' : 'English'}</span>
        <ChevronDownIcon className={`${topBarCompact ? 'w-3 h-3' : 'w-3.5 h-3.5'} text-muted-text transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`} />
      </button>

      {langOpen && (
        <div
          className={`pcs-menu-enter absolute top-full pt-2 z-[60] ${
            topBarCompact
              ? 'left-0 rtl:left-auto rtl:right-0'
              : 'right-0 rtl:right-auto rtl:left-0'
          }`}
        >
          <div
            role="listbox"
            aria-label={isArabic ? 'اختر اللغة' : 'Select language'}
            className="w-48 rounded-2xl bg-white shadow-xl border border-slate-100 py-1.5 overflow-hidden"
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
    )
  }

  return (
    <>
    <Suspense fallback={null}>
      <NavSearchParamsSync onQueryChange={setQueryString} />
    </Suspense>

    {/* NON-STICKY TOP STRIP + MOBILE TOP BRAND BAR (Only visible when scrolled to top) */}
    <div ref={topHeaderRef} className="w-full bg-white text-charcoal relative z-[55]">
      {/* TIER 1: TOP UTILITY BAR */}
      <div
        style={{ backgroundColor: '#F8FAFC', color: '#334155' }}
        className="w-full border-b border-slate-200/80 [&_a]:!min-h-7 [&_a]:!min-w-7"
      >
        <div className="max-w-[1450px] mx-auto px-4 lg:px-6 h-9 flex items-center justify-between gap-3 text-[12px]">
          {/* Left Showroom Location (hidden on phone) */}
          <div className="hidden sm:block min-w-0">
            <Link
              href="/store-locator"
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-action-red transition-colors truncate"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="#C51630" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="truncate">{isArabic ? 'المرقاب مول، الدوحة' : 'Al Mirqab Mall, Doha'}</span>
            </Link>
          </div>

          {/* Right Links + Soft-Tinted Call & WhatsApp Buttons */}
          <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0">
            <div className="flex items-center gap-3 sm:gap-4">
              <div className="hidden lg:inline-flex items-center">
                {renderLanguageDropdown('topbar')}
              </div>
              <Link
                href="/track-order"
                className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-action-red transition-colors whitespace-nowrap"
              >
                <TruckIcon className="w-3.5 h-3.5 text-slate-500" />
                <span>{isArabic ? 'تتبع الطلب' : 'Track order'}</span>
              </Link>
              <Link
                href="/faq"
                className="inline-flex items-center font-medium text-slate-600 hover:text-action-red transition-colors whitespace-nowrap"
              >
                {isArabic ? 'المساعدة والدعم' : 'Help & Support'}
              </Link>
            </div>

            <div className="flex items-center gap-1.5">
              <a
                href="tel:+97441453868"
                title="+974 4145 3868"
                aria-label="Call +974 4145 3868"
                className="w-7 h-7 rounded-[6px] bg-rose-50 border border-rose-200 text-action-red hover:bg-action-red hover:text-white inline-flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </a>
              <a
                href="https://wa.me/97466919155"
                target="_blank"
                rel="noopener noreferrer"
                title={`${t('whatsapp')} +974 6691 9155`}
                aria-label={`${t('whatsapp')} +974 6691 9155`}
                className="w-7 h-7 rounded-[6px] bg-emerald-50 border border-emerald-200 text-[#15803D] hover:bg-[#15803D] hover:text-white inline-flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE TOP LOGO + BLACK ICONS + LANGUAGE (Scrolls off naturally, NOT sticky) */}
      <div className="lg:hidden bg-white">
        <div className="max-w-[1450px] mx-auto px-4 pt-2.5 pb-1.5 flex items-center justify-between gap-2">
          <Link href="/" className="inline-flex items-center shrink-0">
            <img
              src="/logo.png"
              alt="Prestige Computers"
              className="h-[46px] sm:h-[58px] w-auto object-contain"
              width={200}
              height={58}
            />
          </Link>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <Link
              href={currentUser ? '/profile' : '/login'}
              aria-label={currentUser ? (isArabic ? 'حسابي' : 'My Account') : (isArabic ? 'تسجيل الدخول' : 'Sign In')}
              className="relative w-9 h-9 inline-flex items-center justify-center text-charcoal hover:text-action-red transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" className="w-[21px] h-[21px]" aria-hidden="true">
                <path d="M20 21a8 8 0 1 0-16 0" />
                <circle cx="12" cy="8" r="4" />
              </svg>
            </Link>

            {currentUser && (
              <Link
                href="/profile?tab=notifications"
                aria-label={isArabic ? 'الإشعارات' : 'Notifications'}
                className="relative w-9 h-9 inline-flex items-center justify-center text-charcoal hover:text-action-red transition-colors"
              >
                <BellNavIcon className="w-[21px] h-[21px]" />
                {displayNotifications > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-action-red text-white text-[10px] font-bold flex items-center justify-center leading-none border border-white">
                    <AnimatedCounter value={displayNotifications} />
                  </span>
                )}
              </Link>
            )}

            <Link
              href={currentUser ? '/profile?tab=wishlist' : '/register?next=%2Fprofile%3Ftab%3Dwishlist'}
              aria-label={isArabic ? 'المفضلة' : 'Wishlist'}
              className="relative w-9 h-9 inline-flex items-center justify-center text-charcoal hover:text-action-red transition-colors"
            >
              <HeartIcon className="w-[21px] h-[21px]" />
              {displayWishlist > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-charcoal text-white text-[10px] font-bold flex items-center justify-center leading-none border border-white">
                  <AnimatedCounter value={displayWishlist} />
                </span>
              )}
            </Link>

            <Link
              href={currentUser ? '/profile?tab=cart' : '/register?next=%2Fprofile%3Ftab%3Dcart'}
              aria-label={t('cart')}
              className="relative w-9 h-9 inline-flex items-center justify-center text-charcoal hover:text-action-red transition-colors"
            >
              <CartIcon className="w-[21px] h-[21px]" />
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-action-red text-white text-[10px] font-bold flex items-center justify-center leading-none border border-white">
                <AnimatedCounter value={displayCart} />
              </span>
            </Link>

            {renderLanguageDropdown(true)}
          </div>
        </div>
      </div>
    </div>

    {/* STICKY HEADER (Always pinned at top on Desktop; auto-hides on scroll down & reveals on scroll up on Mobile) */}
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full bg-white text-charcoal shadow-xs transition-transform duration-200 ease-out will-change-transform ${
        showHeader ? 'translate-y-0' : '-translate-y-full lg:translate-y-0'
      }`}
    >
      {/* TIER 2: DESKTOP MAIN BAR (Logo + Search + Track/Wishlist/Cart/Language) & MOBILE SEARCH BAR (Toggle + Search ONLY) */}
      <div className="bg-white">
        <div className="max-w-[1450px] mx-auto px-4 lg:px-6 py-2.5 lg:py-3 flex items-center justify-between gap-3 lg:gap-6">
          {/* Desktop Brand Logo */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link href="/" className="inline-flex items-center shrink-0">
              <img
                src="/logo.png"
                alt="Prestige Computers — A Tiny City Full of Amazing Computers"
                className="h-[68px] w-auto object-contain"
                width={240}
                height={68}
              />
            </Link>
          </div>

          {/* Search Bar (+ Mobile Menu Toggle on mobile/tablet) */}
          <div className="w-full lg:flex-1 lg:max-w-[590px] flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={isArabic ? 'فتح القائمة' : 'Open menu'}
              className="lg:hidden !min-h-[46px] h-[46px] w-11 rounded-[10px] border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-charcoal inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            >
              <MenuMorphIcon open={mobileMenuOpen} className="w-5 h-5" />
            </button>
            <div className="flex-1 min-w-0">
              <HeaderSearchBar onSearchSubmit={onSearch} />
            </div>
          </div>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-5 shrink-0">
            <Link
              href="/track-order"
              onClick={() => {
                setCountryOpen(false)
              }}
              className="min-h-11 inline-flex items-center gap-2 text-left rtl:text-right group cursor-pointer"
            >
              <span className="w-8 h-8 text-charcoal group-hover:text-action-red inline-flex items-center justify-center transition-colors shrink-0">
                <TruckIcon className="w-[21px] h-[21px]" />
              </span>
              <span className="leading-tight hidden xl:block">
                <span className="block text-[12.5px] font-bold text-charcoal group-hover:text-action-red transition-colors">
                  {isArabic ? 'تتبع طلبك' : 'Track Order'}
                </span>
                <span className="block text-[11px] text-muted-text mt-0.5">
                  {isArabic ? 'رقم الطلب والبريد' : 'Order number'}
                </span>
              </span>
            </Link>

            <Link
              href={currentUser ? '/profile?tab=wishlist' : '/register?next=%2Fprofile%3Ftab%3Dwishlist'}
              aria-label={isArabic ? 'المفضلة' : 'Wishlist'}
              className="relative min-h-11 inline-flex items-center gap-2 text-charcoal hover:text-action-red transition-colors cursor-pointer group"
            >
              <span className="relative w-8 h-8 text-charcoal group-hover:text-action-red inline-flex items-center justify-center transition-colors shrink-0">
                <HeartIcon className="w-[21px] h-[21px]" />
                {displayWishlist > 0 && (
                  <span className="absolute -top-1 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-charcoal text-white text-[10px] font-bold flex items-center justify-center leading-none shadow-xs border border-white">
                    <AnimatedCounter value={displayWishlist} />
                  </span>
                )}
              </span>
              <span className="text-[13px] font-bold">
                {isArabic ? 'المفضلة' : 'Wishlist'}
              </span>
            </Link>

            <Link
              href={currentUser ? '/profile?tab=cart' : '/register?next=%2Fprofile%3Ftab%3Dcart'}
              aria-label={t('cart')}
              className="relative min-h-11 inline-flex items-center gap-2 text-charcoal hover:text-action-red transition-colors cursor-pointer group"
            >
              <span className="relative w-8 h-8 text-charcoal group-hover:text-action-red inline-flex items-center justify-center transition-colors shrink-0">
                <CartIcon className="w-[21px] h-[21px]" />
                <span className="absolute -top-1 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-action-red text-white text-[10px] font-bold flex items-center justify-center leading-none shadow-xs border border-white">
                  <AnimatedCounter value={displayCart} />
                </span>
              </span>
              <span className="text-[13px] font-bold">
                {t('cart')}
              </span>
            </Link>

            {currentUser && (
              <Link
                href="/profile?tab=notifications"
                aria-label={isArabic ? 'الإشعارات' : 'Notifications'}
                title={isArabic ? 'الإشعارات' : 'Notifications'}
                className="relative w-10 h-10 rounded-full hover:bg-slate-100 inline-flex items-center justify-center text-charcoal hover:text-action-red transition-colors"
              >
                <BellNavIcon className="w-[21px] h-[21px]" />
                {displayNotifications > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-action-red text-white text-[10px] font-bold flex items-center justify-center leading-none shadow-xs border border-white">
                    <AnimatedCounter value={displayNotifications} />
                  </span>
                )}
              </Link>
            )}

            {/* Account / Sign In Menu */}
            {currentUser ? (
              <div
                className="relative"
                onMouseEnter={() => {
                  setAccountOpen(true)
                  setLangOpen(false)
                }}
                onMouseLeave={() => setAccountOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setAccountOpen((prev) => !prev)}
                  aria-expanded={accountOpen}
                  aria-haspopup="menu"
                  className="min-h-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200/80 text-[12.5px] font-bold text-charcoal transition-colors cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full bg-action-red text-white text-[11px] font-black flex items-center justify-center shrink-0 overflow-hidden">
                    {currentUser.avatar ? (
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.name || 'Profile'}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      firstUserName.charAt(0).toUpperCase()
                    )}
                  </span>
                  <span className="max-w-[92px] truncate">{firstUserName}</span>
                  <ChevronDownIcon className={`w-3.5 h-3.5 text-muted-text transition-transform ${accountOpen ? 'rotate-180' : ''}`} />
                </button>

                {accountOpen && (
                  <div className="pcs-menu-enter absolute right-0 rtl:right-auto rtl:left-0 top-full pt-2 z-[60]">
                    <div
                      role="menu"
                      className="w-52 rounded-2xl bg-white shadow-xl border border-slate-100 py-1.5 overflow-hidden"
                    >
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-[12.5px] font-bold text-charcoal truncate">{currentUser.name}</p>
                        <p className="text-[11px] text-muted-text truncate">{currentUser.email}</p>
                      </div>
                      <Link
                        href="/profile"
                        onClick={() => setAccountOpen(false)}
                        className="block px-4 py-2 text-[13px] font-semibold text-charcoal hover:bg-[#FEF2F2] hover:text-action-red transition-colors"
                      >
                        {isArabic ? 'حسابي' : 'My Profile'}
                      </Link>
                      <Link
                        href="/profile?tab=orders"
                        onClick={() => setAccountOpen(false)}
                        className="block px-4 py-2 text-[13px] font-semibold text-charcoal hover:bg-[#FEF2F2] hover:text-action-red transition-colors"
                      >
                        {isArabic ? 'طلباتي' : 'My Orders'}
                      </Link>
                      <Link
                        href="/profile?tab=addresses"
                        onClick={() => setAccountOpen(false)}
                        className="block px-4 py-2 text-[13px] font-semibold text-charcoal hover:bg-[#FEF2F2] hover:text-action-red transition-colors"
                      >
                        {isArabic ? 'العناوين المحفوظة' : 'Saved Addresses'}
                      </Link>
                      <Link
                        href="/profile?tab=notifications"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center justify-between px-4 py-2 text-[13px] font-semibold text-charcoal hover:bg-[#FEF2F2] hover:text-action-red transition-colors"
                      >
                        <span>{isArabic ? 'الإشعارات' : 'Notifications'}</span>
                        {displayNotifications > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-action-red text-white text-[10px] font-bold leading-none">
                            {displayNotifications}
                          </span>
                        )}
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setAccountOpen(false)
                          store.logout('/')
                        }}
                        className="w-full text-left rtl:text-right px-4 py-2 mt-1 border-t border-slate-100 text-[13px] font-bold text-action-red hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        {isArabic ? 'تسجيل الخروج' : 'Sign Out'}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="min-h-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 bg-white hover:border-action-red hover:text-action-red text-[12.5px] font-bold text-charcoal transition-colors whitespace-nowrap"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
                  <path d="M20 21a8 8 0 1 0-16 0" />
                  <circle cx="12" cy="8" r="4" />
                </svg>
                <span>{isArabic ? 'تسجيل الدخول' : 'Sign In'}</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* TIER 3: MAIN NAVIGATION MENU BAR */}
      <nav
        style={{ backgroundColor: '#101318', color: '#FFFFFF' }}
        className="bg-charcoal border-t border-b border-white/10 text-[#FFFFFF] relative z-40"
      >
        <div className="max-w-[1450px] mx-auto px-4 lg:px-6 h-[54px] flex items-center gap-2 lg:gap-4">
          {/* MAIN MENU LINKS */}
          <ul className="w-full flex items-center justify-start lg:justify-center gap-1 lg:gap-2.5 xl:gap-3 overflow-x-auto lg:overflow-visible no-scrollbar">
            {MAIN_NAV_LINKS.map((link) => {
              const isOpen = openDropdownId === link.id
              const isCurrent = isNavLinkActive(link.href, pathname, queryString)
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
                        style={{ color: '#FFFFFF' }}
                        className={`group relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border text-[12.5px] xl:text-[13px] whitespace-nowrap transition-all duration-200 ${isCurrent
                          ? 'bg-action-red border-action-red text-[#FFFFFF] font-bold shadow-xs'
                          : 'border-transparent text-[#FFFFFF] font-semibold hover:bg-white/10 hover:border-white/20 hover:text-[#FFFFFF]'
                          }`}
                      >
                        <NavTabIcon id={link.id} />
                        <span>{displayLabel}</span>
                        <ChevronDownIcon className="w-3 h-3 text-[#FFFFFF] transition-transform duration-200 group-hover:translate-y-0.5" />
                        {!isCurrent && (
                          <span
                            aria-hidden="true"
                            style={{
                              background: 'linear-gradient(90deg, #FFFFFF 0%, #FF3B5C 100%)',
                            }}
                            className="pointer-events-none absolute left-3 right-3 bottom-[3px] h-[2px] rounded-full origin-left rtl:origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-250 ease-out"
                          />
                        )}
                      </Link>
                    </div>

                    {isOpen && (
                      <div className="pcs-menu-enter hidden lg:block absolute top-full left-0 rtl:left-auto rtl:right-0 pt-2 z-50">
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
                    style={{ color: '#FFFFFF' }}
                    className={`group relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border text-[12.5px] xl:text-[13px] whitespace-nowrap transition-all duration-200 ${isCurrent
                      ? 'bg-action-red border-action-red text-[#FFFFFF] font-bold shadow-xs'
                      : 'border-transparent text-[#FFFFFF] font-semibold hover:bg-white/10 hover:border-white/20 hover:text-[#FFFFFF]'
                      }`}
                  >
                    <NavTabIcon id={link.id} />
                    <span>{displayLabel}</span>
                    {link.badge && (
                      <span className="ml-1 rtl:ml-0 rtl:mr-1 px-2 py-0.5 rounded-full bg-action-red text-white text-[10px] font-semibold leading-none shadow-xs">
                        {displayBadge}
                      </span>
                    )}
                    {!isCurrent && (
                      <span
                        aria-hidden="true"
                        style={{
                          background: 'linear-gradient(90deg, #FFFFFF 0%, #FF3B5C 100%)',
                        }}
                        className="pointer-events-none absolute left-3 right-3 bottom-[3px] h-[2px] rounded-full origin-left rtl:origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-250 ease-out"
                      />
                    )}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      </nav>
    </header>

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
                className="p-1.5 rounded-lg text-muted-text hover:text-charcoal hover:bg-slate-100 cursor-pointer"
              >
                <MenuMorphIcon open={mobileMenuOpen} className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Account / Track Order Quick Actions */}
            {currentUser ? (
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between gap-2 bg-slate-50">
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 min-w-0"
                >
                  <span className="w-9 h-9 rounded-full bg-action-red text-white text-sm font-black flex items-center justify-center shrink-0 overflow-hidden">
                    {currentUser.avatar ? (
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.name || 'Profile'}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      firstUserName.charAt(0).toUpperCase()
                    )}
                  </span>
                  <div className="min-w-0 leading-tight">
                    <p className="text-[13px] font-bold text-charcoal truncate">{currentUser.name}</p>
                    <p className="text-[11px] text-muted-text">{isArabic ? 'عرض الملف الشخصي' : 'View Profile & Orders'}</p>
                  </div>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false)
                    store.logout('/')
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-red-50 text-action-red text-[11.5px] font-bold shrink-0 cursor-pointer"
                >
                  {isArabic ? 'خروج' : 'Logout'}
                </button>
              </div>
            ) : (
              <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2 bg-slate-50">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 min-h-9 rounded-lg bg-action-red text-white text-[12.5px] font-bold flex items-center justify-center"
                >
                  {isArabic ? 'تسجيل الدخول' : 'Sign In'}
                </Link>
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex-1 min-h-9 rounded-lg bg-white border border-slate-200 text-charcoal text-[12.5px] font-bold flex items-center justify-center"
                >
                  {isArabic ? 'إنشاء حساب' : 'Register'}
                </Link>
              </div>
            )}

            {/* Mobile Track Order CTA */}
            <Link
              href="/track-order"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-3 border-b border-gray-100 flex items-center gap-3 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-rose-50 border border-rose-200 text-action-red flex items-center justify-center shrink-0">
                <TruckIcon className="w-5 h-5" />
              </div>
              <div className="leading-tight">
                <p className="text-[13px] font-bold text-charcoal">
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
                const isCurrentMobile = isNavLinkActive(link.href, pathname, queryString)
                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-[13.5px] font-medium transition-colors ${isCurrentMobile
                      ? 'bg-action-red/20 text-action-red'
                      : 'text-gray-800 hover:bg-gray-100 hover:text-action-red'
                      }`}
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <NavTabIcon id={link.id} className="w-4 h-4 shrink-0" />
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
                href={currentUser ? '/profile?tab=cart' : '/register?next=%2Fprofile%3Ftab%3Dcart'}
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-[13.5px] font-medium transition-colors ${pathname === '/profile'
                  ? 'bg-action-red/20 text-action-red'
                  : 'text-gray-800 hover:bg-gray-100 hover:text-action-red'
                  }`}
              >
                <span className="inline-flex items-center gap-2">
                  <span>My Cart</span>
                  <span className="px-2 py-0.5 rounded-full bg-action-red text-white text-[10px] font-semibold leading-none">
                    <AnimatedCounter value={displayCart} />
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
                      className="w-full px-3 py-2 rounded-lg flex items-center justify-between text-[12.5px] font-medium text-charcoal hover:text-action-red hover:bg-slate-100 transition-colors"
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
                  className="w-full px-3 py-2 rounded-lg flex items-center justify-between text-[12.5px] font-semibold text-action-red hover:bg-rose-50 transition-colors"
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
    </>
  )
}
