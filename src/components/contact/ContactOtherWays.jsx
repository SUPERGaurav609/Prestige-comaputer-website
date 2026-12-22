export default function ContactOtherWays() {
  const cards = [
    {
      id: 'sales',
      title: 'Sales Enquiry',
      desc: 'Get product details, best offers and bulk quotes.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--action-red)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
          <path d="M4 13a8 8 0 0 1 16 0" />
          <rect x="3" y="13" width="3.2" height="5.5" rx="1.4" />
          <rect x="17.8" y="13" width="3.2" height="5.5" rx="1.4" />
          <path d="M19.4 18.5A3 3 0 0 1 16.5 21H13" />
        </svg>
      ),
    },
    {
      id: 'tech',
      title: 'Technical Support',
      desc: 'Need help with setup, installation or any technical issue?',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--action-red)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
    },
    {
      id: 'bulk',
      title: 'Business & Bulk Orders',
      desc: 'Custom IT solutions for businesses, schools and institutions.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--action-red)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6" aria-hidden="true">
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <line x1="9" y1="6" x2="15" y2="6" />
          <line x1="9" y1="10" x2="15" y2="10" />
          <line x1="9" y1="14" x2="15" y2="14" />
          <line x1="9" y1="18" x2="15" y2="18" />
        </svg>
      ),
    },
  ]

  return (
    <section aria-label="Other Ways We Can Help" className="mb-14 sm:mb-16">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-[20px] sm:text-[24px] font-bold text-charcoal flex items-center justify-center gap-3">
          <span className="w-8 sm:w-12 h-[2px] bg-action-red/70 inline-block" />
          <span>
            Other Ways <span className="text-action-red">We Can Help</span>
          </span>
          <span className="w-8 sm:w-12 h-[2px] bg-action-red/70 inline-block" />
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((c) => (
          <div
            key={c.id}
            className="group bg-white rounded-2xl border border-border p-5 sm:p-6 transition-all duration-200  hover:shadow-sm hover:border-action-red/40 flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 rounded-2xl bg-soft-grey border border-border flex items-center justify-center mb-4 transition-transform ">
                {c.icon}
              </div>
              <h3 className="text-[15px] sm:text-[16px] font-bold text-charcoal leading-snug">
                {c.title}
              </h3>
              <p className="mt-1.5 text-[12px] sm:text-[12.5px] text-muted-text leading-relaxed">
                {c.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
