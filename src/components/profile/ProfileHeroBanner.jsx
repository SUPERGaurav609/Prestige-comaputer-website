'use client'

import { useEffect, useState } from 'react'
import { useStore } from '../../context/StoreContext'
import { useLanguage } from '../../context/LanguageContext'
import { getMyOrders } from '../../services/orderApi'
import { getUserAddresses } from '../../services/authApi'

export default function ProfileHeroBanner({ activeTab = 'personal', onSelectTab }) {
  const { currentUser, wishlistIds } = useStore()
  const { isArabic } = useLanguage()

  const userName = currentUser?.name || (isArabic ? 'حساب العميل' : 'Customer Profile')
  const userEmail = currentUser?.email || (isArabic ? 'لا يوجد بريد إلكتروني' : 'No email added')
  const userPhone = currentUser?.phone || currentUser?.mobile || (isArabic ? 'لا يوجد رقم جوال' : 'No mobile added')

  const [orderCount, setOrderCount] = useState(0)
  const [addressCount, setAddressCount] = useState(0)

  useEffect(() => {
    let ignore = false
    getMyOrders()
      .then((orders) => {
        if (!ignore && Array.isArray(orders)) {
          setOrderCount(orders.length)
        }
      })
      .catch(() => {})

    getUserAddresses()
      .then((addrs) => {
        if (!ignore && Array.isArray(addrs)) {
          setAddressCount(addrs.length)
        }
      })
      .catch(() => {})

    return () => {
      ignore = true
    }
  }, [currentUser])

  const stats = [
    {
      id: 'orders',
      label: isArabic ? 'طلباتي' : 'My Orders',
      value: isArabic
        ? `${orderCount} طلب`
        : `${orderCount} ${orderCount === 1 ? 'Order' : 'Orders'}`,
      accentClass: 'text-white',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
        </svg>
      ),
    },
    {
      id: 'wishlist',
      label: isArabic ? 'المفضلة' : 'Wishlist',
      value: isArabic ? `${wishlistIds.length} محفوظ` : `${wishlistIds.length} Saved`,
      accentClass: 'text-rose-400',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      ),
    },
    {
      id: 'addresses',
      label: isArabic ? 'العناوين' : 'Addresses',
      value: isArabic ? `${addressCount} محفوظ` : `${addressCount} Saved`,
      accentClass: 'text-white',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4.5 h-4.5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      ),
    },
  ]

  return (
    <section
      aria-label="Customer Account Header"
      className="relative w-full bg-[#101318] text-white py-7 sm:py-9 border-b border-white/10 overflow-hidden"
    >
      {/* Subtle Architectural Glow & Sheen */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 82% 20%, rgba(197, 22, 48, 0.22) 0%, rgba(16, 19, 24, 0) 48%), radial-gradient(circle at 12% 90%, rgba(197, 22, 48, 0.14) 0%, rgba(16, 19, 24, 0) 42%)',
        }}
      />

      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* Left: Eyebrow + Avatar + Clean Profile Summary */}
          <div className="flex items-center gap-4 sm:gap-5 min-w-0">
            <div className="relative shrink-0">
              <div className="w-16 h-16 sm:w-[78px] sm:h-[78px] rounded-2xl bg-gradient-to-br from-action-red to-rose-700 p-[2px] shadow-[0_8px_24px_rgba(197,22,48,0.3)] flex items-center justify-center">
                <div className="w-full h-full bg-[#1B1F27] rounded-[14px] overflow-hidden flex items-center justify-center text-white text-[26px] sm:text-[30px] font-bold">
                  {currentUser?.avatar ? (
                    <img
                      src={currentUser.avatar}
                      alt={userName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    userName.charAt(0).toUpperCase()
                  )}
                </div>
              </div>
              <span
                title="Verified Account"
                className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-[#101318] flex items-center justify-center"
              >
                <svg viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 text-white" aria-hidden="true">
                  <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                </svg>
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-4 h-[2px] bg-action-red rounded-full" />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-300">
                  {isArabic ? 'حسابي الشخصي' : 'My Account'}
                </span>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-[22px] sm:text-[26px] font-bold text-white tracking-tight capitalize truncate">
                  {userName}
                </h1>
                <span className="inline-flex items-center gap-1 bg-action-red text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-xs">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3" aria-hidden="true">
                    <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z" clipRule="evenodd" />
                  </svg>
                  <span>{isArabic ? 'عضو بريستيج' : 'Prestige Member'}</span>
                </span>
              </div>

              <div className="flex items-center gap-3 text-[12.5px] sm:text-[13px] text-slate-300 mt-1.5 flex-wrap">
                <span className="inline-flex items-center gap-1.5">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <span>{userEmail}</span>
                </span>
                <span className="text-white/25 hidden sm:inline">•</span>
                <span className="inline-flex items-center gap-1.5" dir="ltr">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>{userPhone}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right: Interactive Stat Cards with Icons & Active State */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3.5 shrink-0">
            {stats.map((item) => {
              const isSelected = activeTab === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab?.(item.id)}
                  className={`rounded-2xl px-3.5 sm:px-5 py-3 text-left rtl:text-right border transition-all duration-200 cursor-pointer group flex items-center gap-3 min-w-[110px] sm:min-w-[155px] ${
                    isSelected
                      ? 'bg-white/15 border-action-red/70 shadow-[0_8px_24px_rgba(197,22,48,0.2)]'
                      : 'bg-white/[0.07] hover:bg-white/[0.12] border-white/15 hover:border-white/25'
                  }`}
                >
                  <span
                    className={`hidden sm:inline-flex w-9 h-9 rounded-xl items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-action-red text-white'
                        : 'bg-white/10 text-slate-300 group-hover:text-white'
                    }`}
                  >
                    {item.icon}
                  </span>
                  <div className="min-w-0">
                    <span className="text-[10.5px] uppercase font-bold text-slate-300 block tracking-wider truncate">
                      {item.label}
                    </span>
                    <span className={`text-[15px] sm:text-[17px] font-bold block leading-tight mt-0.5 truncate ${item.accentClass}`}>
                      {item.value}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
