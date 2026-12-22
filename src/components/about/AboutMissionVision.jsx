'use client'

import { useLanguage } from '../../context/LanguageContext'

function TargetIcon({ className = 'w-7 h-7' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--action-red)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  )
}

function EyeIcon({ className = 'w-7 h-7' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="var(--action-red)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

export default function AboutMissionVision() {
  const { isRtl } = useLanguage()

  return (
    <section aria-label="Our Mission and Vision" className="mb-14 sm:mb-18">
      {/* Centered Heading with Red Lines */}
      <div className="flex items-center justify-center gap-3 sm:gap-4 mb-8 sm:mb-10 text-center">
        <span className="w-8 sm:w-12 h-[2px] bg-action-red" />
        <h2 className="text-[22px] sm:text-[28px] lg:text-[32px] font-bold text-charcoal tracking-[-0.02em]">
          {isRtl ? (
            <>
              رسالتنا <span className="text-action-red">ورؤيتنا</span>
            </>
          ) : (
            <>
              Our <span className="text-action-red">Mission</span> &amp; Vision
            </>
          )}
        </h2>
        <span className="w-8 sm:w-12 h-[2px] bg-action-red" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {/* Card 1: Our Mission */}
        <div className="relative overflow-hidden bg-white rounded-2xl border border-border p-7 sm:p-9 shadow-sm hover:shadow-sm transition-all flex flex-col justify-between">
          <div>
            <div className="w-14 h-14 rounded-2xl bg-soft-grey border border-border flex items-center justify-center mb-5">
              <TargetIcon className="w-7 h-7 text-action-red" />
            </div>

            <h3 className="text-[20px] sm:text-[23px] font-bold text-charcoal leading-tight">
              {isRtl ? (
                <>
                  رسالتنا <span className="text-action-red">الأساسية</span>
                </>
              ) : (
                <>
                  Our <span className="text-action-red">Mission</span>
                </>
              )}
            </h3>

            <p className="mt-3 text-[14px] sm:text-[15px] text-muted-text leading-relaxed">
              {isRtl
                ? 'إتاحة أحدث تقنيات الكمبيوتر وأكثرها موثوقية للجميع بأفضل قيمة، مع التوجيه المهني والدعم الفني المتميز والضمان الحقيقي.'
                : 'To make the latest and most reliable computing technology accessible to everyone with the best value, guidance and support.'}
            </p>
          </div>

          <div className="mt-6 flex justify-end">
            <span className="h-1.5 w-16 rounded-full bg-action-red" />
          </div>
        </div>

        {/* Card 2: Our Vision */}
        <div className="relative overflow-hidden bg-white rounded-2xl border border-border p-7 sm:p-9 shadow-sm hover:shadow-sm transition-all flex flex-col justify-between">
          <div>
            <div className="w-14 h-14 rounded-2xl bg-soft-grey border border-border flex items-center justify-center mb-5">
              <EyeIcon className="w-7 h-7 text-action-red" />
            </div>

            <h3 className="text-[20px] sm:text-[23px] font-bold text-charcoal leading-tight">
              {isRtl ? (
                <>
                  رؤيتنا <span className="text-action-red">المستقبلية</span>
                </>
              ) : (
                <>
                  Our <span className="text-action-red">Vision</span>
                </>
              )}
            </h3>

            <p className="mt-3 text-[14px] sm:text-[15px] text-muted-text leading-relaxed">
              {isRtl
                ? 'أن نكون الوجهة الرائدة والأكثر ثقة لشراء أجهزة تكنولوجيا المعلومات في قطر، والمعروفة بجودتها الفائقة وخدماتها الاحترافية ورضا العملاء.'
                : 'To be a leading and trusted IT retailer in Qatar, known for quality, service, and customer satisfaction.'}
            </p>
          </div>

          <div className="mt-6 flex justify-end">
            <span className="h-1.5 w-16 rounded-full bg-action-red" />
          </div>
        </div>
      </div>
    </section>
  )
}
