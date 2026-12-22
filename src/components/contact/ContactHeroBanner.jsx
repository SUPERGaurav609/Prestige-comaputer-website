'use client'

import companyInfo from '../../data/companyInfo'
import { useLanguage } from '../../context/LanguageContext'

export default function ContactHeroBanner() {
  const { isRtl } = useLanguage()

  return (
    <section
      aria-label="Contact Us Hero Banner"
      className="relative overflow-hidden rounded-2xl sm:rounded-2xl bg-[#090204] border border-white/10 shadow-sm mb-8 sm:mb-10 min-h-[260px] sm:min-h-[300px] lg:min-h-[330px] flex items-stretch"
    >
      {/* Showroom exterior */}
      <img
        src="/banner/storefront.png"
        alt="Prestige Computers showroom exterior"
        className="absolute inset-0 w-full h-full object-cover object-right sm:object-center pointer-events-none"
      />

      {/* Dark Gradient Overlay for Crisp Text Readability */}
      <div className={`absolute inset-0 ${isRtl ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-charcoal/95 via-charcoal/80 sm:via-charcoal/50 to-transparent pointer-events-none`} />

      {/* Content */}
      <div className="relative z-10 w-full sm:w-[60%] lg:w-[48%] flex flex-col justify-center px-6 sm:px-10 lg:px-12 py-8 sm:py-10">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-2 sm:mb-3">
          <span className="w-5 sm:w-6 h-[2.5px] bg-action-red" />
          <span className="text-[11px] sm:text-[12px] font-bold text-[#e5e7eb] uppercase tracking-[0.14em]">
            {isRtl ? 'ابقَ على تواصل' : 'Get In Touch'}
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-[34px] sm:text-[46px] lg:text-[52px] font-bold italic tracking-[-0.03em] leading-[1.08] text-white">
          {isRtl ? (
            <>
              تواصل <span className="text-action-red ">معنا</span>
            </>
          ) : (
            <>
              Contact <span className="text-action-red ">Us</span>
            </>
          )}
        </h1>

        {/* Subtitle */}
        <p className="mt-3 sm:mt-3.5 text-[13.5px] sm:text-[15px] lg:text-[15.5px] text-[#e5e7eb] font-normal leading-relaxed max-w-[420px]">
          {isRtl
            ? 'هل لديك أي استفسار أو ترغب في عرض أسعار؟ نحن هنا لمساعدتك.'
            : 'Have questions or need a product quote? Our team is here to help.'}
        </p>
        <a
          href={companyInfo.location.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-action-red px-5 text-sm font-bold text-white transition-colors hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {isRtl ? 'زر متجرنا' : 'Visit Our Store'} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}
