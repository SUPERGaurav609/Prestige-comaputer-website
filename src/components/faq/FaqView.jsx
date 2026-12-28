'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getPolicyBySlug } from '../../services/policyApi'
import { useLanguage } from '../../context/LanguageContext'
import companyInfo from '../../data/companyInfo'

const FAQ_DATA = [
  // 1. Ordering & Delivery
  {
    category: 'Ordering & Delivery',
    categoryAr: 'الطلب والتوصيل',
    question: 'How long does delivery take for laptops and custom PCs?',
    questionAr: 'كم من الوقت يستغرق توصيل الحواسيب المحمولة وأجهزة الكمبيوتر المخصصة؟',
    answer:
      'Standard delivery across Doha and Qatar takes 24 to 48 hours, with same-day pickup available directly at our Al-Mirqab Mall showroom. Custom PC builds require an additional 24-48 hours for rigorous hardware stress testing and QA before dispatch.',
    answerAr:
      'يستغرق التوصيل العادي في جميع أنحاء الدوحة وقطر من 24 إلى 48 ساعة، مع إمكانية الاستلام في نفس اليوم مباشرة من معرضنا في المرقاب مول. تتطلب أجهزة الكمبيوتر المخصصة 24-48 ساعة إضافية لاختبارات الإجهاد وضمان الجودة قبل الإرسال.',
  },
  {
    category: 'Ordering & Delivery',
    categoryAr: 'الطلب والتوصيل',
    question: 'Can I track my shipment in real-time?',
    questionAr: 'هل يمكنني تتبع شحنتي في الوقت الفعلي؟',
    answer:
      'Yes! As soon as your order is dispatched, you receive a real-time tracking number via SMS and WhatsApp. You can also visit our Track Order page (/track-order) and enter your Order ID to see exact live milestones from packing to doorstep delivery.',
    answerAr:
      'نعم! بمجرد إرسال طلبك، تتلقى رقم تتبع مباشر عبر الرسائل النصية القصيرة وواتساب. يمكنك أيضاً زيارة صفحة تتبع الطلب وإدخال رقم طلبك لمعرفة المراحل الدقيقة وصولاً إلى باب منزلك.',
  },
  {
    category: 'Ordering & Delivery',
    categoryAr: 'الطلب والتوصيل',
    question: 'Do you offer Cash on Delivery (COD)?',
    questionAr: 'هل توفرون خدمة الدفع عند الاستلام؟',
    answer:
      'Available payment methods and eligibility are shown for each order during checkout.',
    answerAr:
      'تظهر طرق الدفع المتاحة وشروطها لكل طلب أثناء إتمام الشراء.',
  },

  // 2. Custom PC Assembly & Build
  {
    category: 'Custom PC Assembly',
    categoryAr: 'تجميع الحواسيب المخصصة',
    question: 'Can I customize hardware specifications for my PC?',
    questionAr: 'هل يمكنني تخصيص مواصفات العتاد لجهاز الكمبيوتر الخاص بي؟',
    answer:
      'Yes! Prestige Computers is famous for custom PC rigs. You can choose your processor (Intel Core or AMD Ryzen), graphics card (NVIDIA RTX 4060 through RTX 4090), DDR5 RAM, NVMe Gen4 storage, liquid AIO coolers, and ARGB cabinets. Our certified engineers assemble and wire-manage your build with surgical precision.',
    answerAr:
      'نعم! تشتهر بريستيج كمبيوترز بأجهزة الكمبيوتر المخصصة. يمكنك اختيار المعالج وبطاقة الرسومات وذاكرة RAM ومساحة التخزين والتبريد السائل. يقوم مهندسونا المعتمدون بتجميع الجهاز وإدارة الأسلاك بدقة متناهية.',
  },
  {
    category: 'Custom PC Assembly',
    categoryAr: 'تجميع الحواسيب المخصصة',
    question: 'Do custom PC builds include thermal stress testing?',
    questionAr: 'هل تتضمن أجهزة الكمبيوتر المخصصة اختبارات الإجهاد الحراري؟',
    answer:
      'Every single custom rig built at our Doha tech lab undergoes a compulsory 48-hour benchmark burn-in test (Cinebench, 3DMark TimeSpy, FurMark) to guarantee zero thermal throttling, optimal fan curves, and 100% hardware stability before leaving our premises.',
    answerAr:
      'يخضع كل جهاز مخصص يتم بناؤه في مختبرنا الفني بالدوحة لاختبار تشغيل معياري إلزامي لمدة 48 ساعة لضمان استقرار العتاد والأداء بنسبة 100% قبل التسليم.',
  },

  // 3. Payment, EMI & Invoicing
  {
    category: 'Payments & EMI',
    categoryAr: 'الدفع والأقساط',
    question: 'What payment methods do you accept?',
    questionAr: 'ما هي طرق الدفع التي تقبلونها؟',
    answer:
      'We accept all major payment methods: Credit and Debit Cards (Visa, MasterCard), QPay, Apple Pay, Net Banking, EMI installment plans, and corporate bank wire transfers.',
    answerAr:
      'نقبل جميع وسائل الدفع الرئيسية: بطاقات الائتمان والخصم (Visa وMasterCard)، وQPay، وApple Pay، والتحويلات المصرفية المباشرة، وخيارات التقسيط الميسرة.',
  },
  {
    category: 'Payments & EMI',
    categoryAr: 'الدفع والأقساط',
    question: 'Is Installment EMI available on laptops and gaming PCs?',
    questionAr: 'هل يتوفر تقسيط بدون فوائد على الحواسيب المحمولة وأجهزة الألعاب؟',
    answer:
      'Yes! We offer 3, 6, 9, and 12-month installment options in partnership with leading local banks in Qatar. You can select your preferred bank and installment tenure directly on the Checkout page.',
    answerAr:
      'نعم! نقدم خيارات تقسيط لمدة 3 و6 و9 و12 شهراً بالتعاون مع البنوك الرائدة في دولة قطر. يمكنك اختيار البنك المفضل وخطة التقسيط مباشرة عند الدفع.',
  },
  {
    category: 'Payments & EMI',
    categoryAr: 'الدفع والأقساط',
    question: 'Can I claim corporate tax invoicing on business purchases?',
    questionAr: 'هل يمكنني الحصول على فواتير ضريبية للمشتريات التجارية والشركات؟',
    answer:
      'Yes! At checkout, simply select "Business / Institution" and provide your registered company name and CR / Tax Registration number. We will issue an official B2B Tax Invoice with itemized breakdown.',
    answerAr:
      'نعم! عند الدفع، ما عليك سوى اختيار "شركة / مؤسسة" وتزويدنا باسم شركتك ورقم السجل التجاري وسنصدر فاتورة ضريبية رسمية للشركات B2B.',
  },

  // 4. Returns, Refunds & Warranty
  {
    category: 'Returns & Warranty',
    categoryAr: 'الإرجاع والضمان',
    question: 'What is your return and replacement policy?',
    questionAr: 'ما هي سياسة الإرجاع والاستبدال لديكم؟',
    answer:
      'We offer a 7-day hassle-free return or replacement policy for any manufacturing defect, transit damage, or specification mismatch. Our technical team will inspect the issue and initiate an instant replacement or full refund.',
    answerAr:
      'نقدم سياسة استبدال أو إرجاع ميسرة لمدة 7 أيام لأي عيب تصنيع أو تلف أثناء النقل أو عدم تطابق في المواصفات، مع استبدال فوري أو استرداد كامل للمبلغ وفقاً للوائح حماية المستهلك بدولة قطر.',
  },
  {
    category: 'Returns & Warranty',
    categoryAr: 'الإرجاع والضمان',
    question: 'What warranty is included with my purchase?',
    questionAr: 'ما هو الضمان المشمول مع مشترياتي؟',
    answer:
      'All laptops and pre-built PCs come with 1 to 3 Years official brand warranty (Dell, HP, Lenovo, ASUS, Apple) plus complimentary 1-Year Prestige Computers Care assistance. In addition, you get lifetime technical support and labor-free cleaning diagnostics at our service hubs.',
    answerAr:
      'تأتي جميع أجهزة الكمبيوتر واللابتوبات مع ضمان رسمي من العلامة التجارية من سنة إلى 3 سنوات (Dell وHP وLenovo وASUS وApple) بالإضافة إلى دعم بريستيج كمبيوترز كير المجاني ودعم فني مستمر في مراكز خدمتنا.',
  },
]

const CATEGORIES_MAP = [
  { en: 'All', ar: 'جميع الأسئلة' },
  { en: 'Ordering & Delivery', ar: 'الطلب والتوصيل' },
  { en: 'Custom PC Assembly', ar: 'تجميع الحواسيب المخصصة' },
  { en: 'Payments & EMI', ar: 'الدفع والأقساط' },
  { en: 'Returns & Warranty', ar: 'الإرجاع والضمان' },
]

export default function FaqView() {
  const { isArabic, isRtl } = useLanguage()
  const [dynamicFaqs, setDynamicFaqs] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [openIndexes, setOpenIndexes] = useState([0, 1])

  useEffect(() => {
    let isMounted = true
    getPolicyBySlug('faq')
      .then((data) => {
        if (isMounted && data?.faqs?.length) {
          setDynamicFaqs(data.faqs)
        }
      })
      .catch(() => {})
    return () => {
      isMounted = false
    }
  }, [])

  const activeFaqs = (dynamicFaqs.length > 0 ? dynamicFaqs : FAQ_DATA).filter(
    (faq) =>
      !/rental|renting|lease|leasing|تأجير|استئجار|الإيجار/i.test(
        [
          faq.category,
          faq.categoryAr,
          faq.question,
          faq.questionAr,
          faq.answer,
          faq.answerAr,
        ]
          .filter(Boolean)
          .join(' '),
      ),
  )

  const toggleAccordion = (idx) => {
    setOpenIndexes((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    )
  }

  const filteredFaqs = activeFaqs.filter(
    (faq) => selectedCategory === 'All' || faq.category === selectedCategory,
  )

  const getCategoryCount = (catEn) =>
    catEn === 'All'
      ? activeFaqs.length
      : activeFaqs.filter((faq) => faq.category === catEn).length

  return (
    <div className="w-full bg-[#F8FAFC] min-h-screen pb-16 sm:pb-24 text-charcoal overflow-x-clip">
      {/* BAND 1: FULL-WIDTH BLENDED HERO BANNER (Matches Contact Us, About Us & Track Order) */}
      <section
        aria-label="Help Center and FAQ Banner"
        className="relative w-full overflow-hidden bg-charcoal text-white min-h-[260px] sm:min-h-[300px] lg:min-h-[330px] flex items-stretch border-b border-white/10"
      >
        {/* Right Showcase Visual with Gradient Blend */}
        <div
          className={`absolute top-0 ${isRtl ? 'left-0' : 'right-0'} w-full sm:w-[62%] lg:w-[58%] h-full`}
        >
          <img
            src="/banner/product.png"
            alt="Prestige Computers Technical Support & Hardware"
            className="w-full h-full object-cover object-center"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-t ${
              isRtl ? 'sm:bg-gradient-to-l' : 'sm:bg-gradient-to-r'
            } from-charcoal via-charcoal/70 sm:via-charcoal/20 to-transparent`}
          />
        </div>

        {/* Left Dark Angled Backdrop + Aligned Content */}
        <div className="relative z-10 w-full flex items-stretch">
          <div
            className={`w-full ${
              isRtl ? 'bg-gradient-to-l' : 'bg-gradient-to-r'
            } from-charcoal via-charcoal/95 sm:via-charcoal/88 to-charcoal/40 sm:to-transparent`}
          >
            <div className="max-w-[1450px] mx-auto px-4 lg:px-6 h-full flex flex-col justify-center py-8 sm:py-10 lg:py-12">
              <div className="max-w-[580px]">
                {/* Eyebrow */}
                <div className="flex items-center gap-2 mb-2.5 sm:mb-3">
                  <span className="w-5 sm:w-6 h-[2px] bg-action-red" />
                  <span className="text-[11px] sm:text-[12px] font-bold text-[#e5e7eb] uppercase tracking-[0.14em]">
                    {isArabic ? 'قاعدة المعرفة والإجابات الفورية' : 'Help Center & Knowledge Base'}
                  </span>
                </div>

                {/* Bold Italic Heading */}
                <h1 className="text-[32px] sm:text-[42px] lg:text-[50px] font-bold italic tracking-[-0.03em] leading-[1.08] text-white">
                  {isArabic ? (
                    <>
                      الأسئلة <span className="text-action-red">الشائعة</span>
                    </>
                  ) : (
                    <>
                      Frequently Asked <span className="text-action-red">Questions</span>
                    </>
                  )}
                </h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: MODERN 2-COLUMN FAQ WORKSPACE */}
      <div className="max-w-[1450px] mx-auto px-4 lg:px-6 pt-8 sm:pt-10">
        {/* Mobile Category Filter Pills */}
        <div className="flex lg:hidden items-center gap-2 overflow-x-auto pb-4 mb-5 no-scrollbar">
          {CATEGORIES_MAP.map((catObj) => {
            const isSelected = selectedCategory === catObj.en
            const count = getCategoryCount(catObj.en)
            const label = isArabic ? catObj.ar : catObj.en

            return (
              <button
                key={catObj.en}
                type="button"
                onClick={() => setSelectedCategory(catObj.en)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${
                  isSelected
                    ? 'bg-action-red border-action-red text-white shadow-sm'
                    : 'bg-white border-slate-200/90 text-charcoal hover:border-slate-300'
                }`}
              >
                {label} ({count})
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Desktop Left Sidebar: Category Filter Card + Direct Support Card */}
          <aside className="hidden lg:flex lg:col-span-4 lg:sticky lg:top-24 flex-col gap-5">
            <div className="bg-white rounded-[20px] border border-slate-200/90 p-5 shadow-[0_8px_24px_-8px_rgba(16,19,24,0.06)]">
              <div className="pb-3 mb-3 border-b border-slate-100">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-action-red">
                  {isArabic ? 'التصنيفات' : 'Topics'}
                </span>
                <h2 className="mt-0.5 text-[18px] font-extrabold text-charcoal tracking-tight">
                  {isArabic ? 'تصفح حسب الفئة' : 'Browse by Category'}
                </h2>
              </div>

              <div className="space-y-1.5">
                {CATEGORIES_MAP.map((catObj) => {
                  const isSelected = selectedCategory === catObj.en
                  const count = getCategoryCount(catObj.en)
                  const label = isArabic ? catObj.ar : catObj.en

                  return (
                    <button
                      key={catObj.en}
                      type="button"
                      onClick={() => setSelectedCategory(catObj.en)}
                      className={`w-full px-3.5 py-2.5 rounded-xl text-[13px] font-bold flex items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-action-red text-white shadow-[0_6px_14px_-4px_rgba(197,22,48,0.4)]'
                          : 'bg-[#F8FAFC] hover:bg-slate-100 text-charcoal border border-slate-200/70'
                      }`}
                    >
                      <span>{label}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-white text-slate-600 border border-slate-200/80'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Compact Showroom Support Card */}
            <div className="bg-white rounded-[20px] border border-slate-200/90 p-5 shadow-[0_8px_24px_-8px_rgba(16,19,24,0.06)] space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-2xl bg-[#FEF2F2] text-action-red inline-flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" className="w-5 h-5" aria-hidden="true">
                    <path d="M4 13a8 8 0 0 1 16 0" />
                    <rect x="3" y="13" width="3.2" height="5.5" rx="1.4" />
                    <rect x="17.8" y="13" width="3.2" height="5.5" rx="1.4" />
                    <path d="M19.4 18.5A3 3 0 0 1 16.5 21H13" />
                  </svg>
                </span>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-action-red">
                    {isArabic ? 'فريق الدوحة' : 'Doha Hardware Desk'}
                  </div>
                  <div className="text-[15px] font-extrabold text-charcoal">
                    {isArabic ? 'تحتاج لمساعدة مباشرة؟' : 'Need direct assistance?'}
                  </div>
                </div>
              </div>
              <p className="text-[12.5px] text-slate-600 leading-relaxed">
                {isArabic
                  ? 'تواصل مع مركز المرقاب مول لأي استفسارات تقنية أو طلبات الشركات.'
                  : 'Reach our Al-Mirqab Mall team for product advice, stock codes, or corporate quotes.'}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={companyInfo.phones.callUrl}
                  className="min-h-10 px-3 rounded-full bg-charcoal hover:bg-black text-white text-xs font-bold inline-flex items-center justify-center transition-colors"
                >
                  {isArabic ? 'اتصال مباشر' : 'Call Support'}
                </a>
                <a
                  href={companyInfo.phones.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-10 px-3 rounded-full bg-[#F8FAFC] hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400 text-charcoal hover:text-emerald-800 text-xs font-bold inline-flex items-center justify-center transition-colors"
                >
                  {isArabic ? 'واتساب' : 'WhatsApp'}
                </a>
              </div>
            </div>
          </aside>

          {/* Right Column: Question Cards & Expandable Accordions */}
          <div className="lg:col-span-8 space-y-3.5">
            <div className="flex items-center justify-between gap-3 px-1 pb-1">
              <div className="text-xs sm:text-[13px] font-bold text-slate-500">
                {isArabic
                  ? `عرض ${filteredFaqs.length} سؤال`
                  : `Showing ${filteredFaqs.length} ${filteredFaqs.length === 1 ? 'question' : 'questions'}`}
              </div>
              {filteredFaqs.length > 0 && (
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndexes((prev) =>
                      prev.length === filteredFaqs.length ? [] : filteredFaqs.map((_, i) => i),
                    )
                  }
                  className="text-xs font-bold text-action-red hover:underline cursor-pointer"
                >
                  {openIndexes.length === filteredFaqs.length
                    ? (isArabic ? 'إغلاق الكل' : 'Collapse All')
                    : (isArabic ? 'فتح الكل' : 'Expand All')}
                </button>
              )}
            </div>

            {filteredFaqs.length === 0 ? (
              <div className="bg-white rounded-[20px] border border-slate-200/90 p-10 text-center shadow-xs">
                <p className="text-sm font-semibold text-slate-600">
                  {isArabic
                    ? 'لم يتم العثور على أسئلة في هذا التصنيف.'
                    : 'No questions found in this category.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCategory('All')}
                  className="mt-4 px-5 py-2 rounded-full bg-action-red text-white text-xs font-bold hover:bg-[#a81228] transition-colors cursor-pointer"
                >
                  {isArabic ? 'عرض جميع الأسئلة' : 'View all questions'}
                </button>
              </div>
            ) : (
              filteredFaqs.map((faq, idx) => {
                const isOpen = openIndexes.includes(idx)
                const qText = isArabic ? (faq.questionAr || faq.question) : faq.question
                const aText = isArabic ? (faq.answerAr || faq.answer) : faq.answer
                const catText = isArabic ? (faq.categoryAr || faq.category) : faq.category

                return (
                  <div
                    key={idx}
                    className={`bg-white rounded-[15px] border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? 'border-action-red/30 shadow-[0_12px_28px_-8px_rgba(16,19,24,0.10)]'
                        : 'border-slate-200/90 shadow-[0_4px_14px_-4px_rgba(16,19,24,0.05)] hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleAccordion(idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left rtl:text-right flex items-start justify-between gap-4 cursor-pointer hover:bg-[#F8FAFC]/70 transition-colors"
                    >
                      <div className="space-y-1.5 min-w-0">
                        {catText && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-slate-200/80 text-[10.5px] font-bold uppercase tracking-wider text-action-red">
                            {catText}
                          </span>
                        )}
                        <h3 className="text-[14.5px] sm:text-[16px] font-extrabold text-charcoal leading-snug">
                          {qText}
                        </h3>
                      </div>
                      <span
                        className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-200 ${
                          isOpen
                            ? 'bg-action-red border-action-red text-white rotate-180 shadow-xs'
                            : 'bg-[#F8FAFC] border-slate-200 text-slate-600'
                        }`}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="w-4 h-4">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-6 pb-5 pt-3 text-[13px] sm:text-[14px] text-slate-600 leading-relaxed border-t border-slate-100 text-left rtl:text-right bg-white">
                        {aText}
                      </div>
                    )}
                  </div>
                )
              })
            )}
          </div>
        </div>

        {/* BAND 3: BOTTOM CTA CARD */}
        <div className="mt-10 sm:mt-12 relative overflow-hidden bg-charcoal rounded-[20px] border border-white/10 p-6 sm:p-8 lg:p-10 text-white shadow-[0_14px_36px_-10px_rgba(16,19,24,0.3)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="absolute -right-12 -bottom-16 w-72 h-72 rounded-full bg-action-red/20 blur-3xl pointer-events-none" />
          <div className="relative z-10 text-left rtl:text-right max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-action-red text-white">
              {isArabic ? 'دعم معرض الدوحة' : 'Al-Mirqab Showroom Support'}
            </span>
            <h3 className="text-xl sm:text-2xl lg:text-[26px] font-extrabold mt-3 tracking-tight">
              {isArabic
                ? 'هل ما زالت لديك استفسارات أو تحتاج لعرض أسعار مخصص؟'
                : 'Still have questions or need a custom quotation?'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
              {isArabic
                ? 'فريقنا في الدوحة جاهز لمساعدتك في مواصفات المنتجات وطلبات الشركات.'
                : 'Our Doha team can help with product specifications, bulk corporate orders, and warranty questions.'}
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap sm:flex-nowrap gap-3 shrink-0 w-full md:w-auto">
            <a
              href={companyInfo.phones.callUrl}
              className="flex-1 md:flex-initial min-h-11 px-5 py-3 bg-action-red hover:bg-[#a81228] text-white text-xs sm:text-sm font-bold rounded-full shadow-sm hover:shadow-md transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>
                {isArabic ? 'اتصل بنا: ' : 'Call '}
                <bdi dir="ltr">{companyInfo.phones.primary}</bdi>
              </span>
            </a>
            <Link
              href="/contact"
              className="flex-1 md:flex-initial min-h-11 px-5 py-3 bg-white text-charcoal hover:bg-soft-grey text-xs sm:text-sm font-bold rounded-full transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 shrink-0" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{isArabic ? 'تواصل معنا' : 'Contact Us'}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
