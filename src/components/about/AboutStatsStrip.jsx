'use client'

import { useLanguage } from '../../context/LanguageContext'

function CalendarIcon({ className = 'w-9 h-9' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--action-red)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" strokeWidth="2.4" />
    </svg>
  )
}

function UsersIcon({ className = 'w-9 h-9' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--action-red)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}

function BoxIcon({ className = 'w-9 h-9' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--action-red)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
    </svg>
  )
}

function BadgeIcon({ className = 'w-9 h-9' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--action-red)"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M15.48 13.99 18 22l-6-3.5L6 22l2.52-8.01" />
    </svg>
  )
}

const STATS = [
  {
    id: 'established',
    value: 'Est. 2020',
    valueAr: 'منذ 2020',
    label: 'Qatar Incorporated',
    labelAr: 'شركة معتمدة في قطر',
    Icon: CalendarIcon,
  },
  {
    id: 'inventory',
    value: '1,200+',
    valueAr: '+1,200',
    label: 'Ready Computers in Stock',
    labelAr: 'جهاز جاهز بالمخزون',
    Icon: BoxIcon,
  },
  {
    id: 'iso',
    value: 'ISO QC',
    valueAr: 'فحص ISO',
    label: 'Al-Mirqab Service Centre',
    labelAr: 'مركز جودة معتمد بالدوحة',
    Icon: BadgeIcon,
  },
  {
    id: 'brands',
    value: '7+ Brands',
    valueAr: '+7 علامات',
    label: 'Dell, HP, Lenovo, Apple & More',
    labelAr: 'ديل، إتش بي، لينوفو، أبل وغيرها',
    Icon: UsersIcon,
  },
]

export default function AboutStatsStrip() {
  const { isRtl } = useLanguage()

  return (
    <section aria-label="Key Statistics" className="mb-14 sm:mb-16">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {STATS.map(({ id, value, valueAr, label, labelAr, Icon }) => (
          <div
            key={id}
            className="bg-white rounded-[15px] border border-slate-200/90 p-5 sm:p-6 shadow-[0_6px_20px_-4px_rgba(16,19,24,0.06)] hover:shadow-md hover:border-action-red/30 transition-all duration-200 flex items-center gap-4 group"
          >
            <div className="w-14 h-14 rounded-xl bg-red-50/80 border border-red-100 flex items-center justify-center shrink-0">
              <Icon className="w-7 h-7" />
            </div>
            <div className="min-w-0">
              <div className="text-[22px] sm:text-[24px] font-black text-charcoal tracking-tight leading-tight">
                {isRtl ? valueAr : value}
              </div>
              <div className="mt-1 text-[12.5px] font-medium text-muted-text leading-snug">
                {isRtl ? labelAr : label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
