'use client'

import Link from 'next/link'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'

export default function ProfileSidebar({ activeTab = 'personal', onSelectTab }) {
  const { logout, wishlistIds, cartCount, unreadNotificationCount } = useStore()
  const { isArabic } = useLanguage()

  const navItems = [
    {
      id: 'personal',
      label: 'Personal Information',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
      ),
    },
    {
      id: 'orders',
      label: 'My Orders',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      ),
    },
    {
      id: 'cart',
      label: 'My Cart',
      badge: cartCount > 0 ? cartCount : null,
      badgeColor: 'bg-action-red text-white',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 4h2.5l2.2 10.2a1.5 1.5 0 0 0 1.46 1.2h8.84a1.5 1.5 0 0 0 1.45-1.13L20.5 7.5H6.2" />
          <circle cx="9.2" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="17.2" cy="19.5" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      id: 'wishlist',
      label: 'My Wishlist',
      badge: wishlistIds.length > 0 ? wishlistIds.length : null,
      badgeColor: 'bg-soft-grey text-action-red',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      ),
    },
    {
      id: 'addresses',
      label: 'Saved Addresses',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
    },
    {
      id: 'security',
      label: 'Security & Password',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      ),
    },
    {
      id: 'notifications',
      label: 'Notifications',
      badge: unreadNotificationCount > 0 ? unreadNotificationCount : null,
      badgeColor: 'bg-action-red text-white',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
        </svg>
      ),
    },
  ]

  const handleLogoutClick = () => {
    logout('/')
  }

  return (
    <aside className="w-full lg:w-72 shrink-0 bg-white rounded-2xl border border-border p-3 shadow-2xs">
      <div className="flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id

          if (item.isLink) {
            return (
              <Link
                key={item.id}
                href={item.href}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-semibold text-muted-text hover:text-charcoal hover:bg-soft-grey transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-muted-text">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-soft-grey text-action-red font-bold shadow-2xs'
                  : 'text-muted-text hover:text-charcoal hover:bg-soft-grey'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={isActive ? 'text-action-red' : 'text-muted-text'}>{item.icon}</span>
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${item.badgeColor}`}>
                  {item.badge}
                </span>
              )}
            </button>
          )
        })}

        {/* Divider */}
        <div className="my-2 border-t border-border" />

        {/* Logout Button */}
        <button
          type="button"
          onClick={handleLogoutClick}
          className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold text-action-red hover:bg-soft-grey transition-colors cursor-pointer w-full text-left"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15M12 9l-3 3m0 0l3 3m-3-3h12.75" />
          </svg>
          <span>{isArabic ? 'تسجيل الخروج' : 'Sign Out'}</span>
        </button>
      </div>
    </aside>
  )
}
