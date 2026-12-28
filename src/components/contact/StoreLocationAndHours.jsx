'use client'

import companyInfo from '../../data/companyInfo'
import { useLanguage } from '../../context/LanguageContext'

export default function StoreLocationAndHours() {
  const { isRtl } = useLanguage()

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
      {/* 1. Store Location Card */}
      <div className="bg-white rounded-2xl border border-border p-5 shadow-sm flex flex-col justify-between">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-soft-grey border border-border flex items-center justify-center text-action-red">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <h3 className="text-[15px] font-bold text-charcoal">
            {isRtl ? 'موقع صالة العرض' : 'Showroom Location'}
          </h3>
        </div>

        <iframe
          title={isRtl ? 'خريطة موقع متجر برستيج كمبيوترز' : 'Prestige Computers store map'}
          src={companyInfo.location.googleMapsEmbed}
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-[180px] w-full rounded-xl border border-border"
        />
        <a
          href={companyInfo.location.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-action-red px-4 text-sm font-bold text-white hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-red"
        >
          {isRtl ? 'افتح الاتجاهات' : 'Open Directions'} <span aria-hidden="true">↗</span>
        </a>
      </div>

      {/* 2. Business Hours Card */}
      <div className="bg-white rounded-2xl border border-border p-5 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-soft-grey border border-border flex items-center justify-center text-action-red">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3 className="text-[15px] font-bold text-charcoal">
              {isRtl ? 'ساعات عمل صالة العرض' : 'Showroom Working Hours'}
            </h3>
          </div>

          <div className="space-y-2 mt-4 text-[12.5px]">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-charcoal">
                {isRtl ? 'السبت – الخميس' : 'Sat–Thu'}
              </span>
              <span className="text-charcoal font-medium">
                {isRtl ? '10:00 ص – 10:00 م' : '10:00 am – 10:00 pm'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-charcoal">
                {isRtl ? 'الجمعة' : 'Fri'}
              </span>
              <span className="text-charcoal font-medium">
                {isRtl ? '2:30 م – 10:30 م' : '2:30 pm – 10:30 pm'}
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
