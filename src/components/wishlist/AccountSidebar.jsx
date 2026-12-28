'use client'

import Link from 'next/link'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'

function WishlistIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
    </svg>
  )
}

function TrackOrderIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h11v10H3zM14 10h4l3 3v4h-7z" />
      <circle cx="7.5" cy="18" r="1.5" />
      <circle cx="17.5" cy="18" r="1.5" />
    </svg>
  )
}

export default function AccountSidebar() {
  const { wishlistIds } = useStore()
  const { isArabic } = useLanguage()

  const navItems = [
    {
      href: '/profile?tab=wishlist',
      label: isArabic ? `قائمة الرغبات (${wishlistIds.length})` : `Wishlist (${wishlistIds.length})`,
      icon: WishlistIcon,
      active: true,
    },
    {
      href: '/track-order',
      label: isArabic ? 'تتبع الطلب' : 'Track Order',
      icon: TrackOrderIcon,
    },
  ]

  return (
    <aside className="w-full lg:w-[280px] shrink-0">
      <div className="rounded-2xl border border-border bg-white p-5">
        <h2 className="text-[17px] font-bold text-charcoal">
          {isArabic ? 'عناصر محفوظة' : 'Saved Items'}
        </h2>
        <p className="mt-1 text-[12px] text-muted-text">
          {isArabic ? 'احفظ المنتجات التي تريد الرجوع إليها.' : 'Keep products you want to revisit.'}
        </p>
        <nav className="mt-4 space-y-1" aria-label={isArabic ? 'التنقل' : 'Shopping navigation'}>
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? 'page' : undefined}
                className={`flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-semibold transition-colors ${
                  item.active
                    ? 'bg-soft-grey text-action-red'
                    : 'text-muted-text hover:bg-soft-grey hover:text-charcoal'
                }`}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}
