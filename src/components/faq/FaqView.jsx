'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { getPolicyBySlug } from '../../services/policyApi'
import { useLanguage } from '../../context/LanguageContext'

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
  const { isArabic } = useLanguage()
  const [dynamicFaqs, setDynamicFaqs] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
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

  const filteredFaqs = activeFaqs.filter((faq) => {
    const matchCategory =
      selectedCategory === 'All' || faq.category === selectedCategory
    const qText = isArabic ? (faq.questionAr || faq.question) : faq.question
    const aText = isArabic ? (faq.answerAr || faq.answer) : faq.answer
    const matchQuery =
      !searchQuery ||
      qText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      aText.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCategory && matchQuery
  })

  return (
    <div className="w-full bg-soft-grey min-h-screen pb-16 text-charcoal">
      <div className="max-w-[1100px] mx-auto px-4 lg:px-6 pt-4 sm:pt-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4 text-[13px] text-muted-text">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-action-red transition-colors">
                {isArabic ? 'الرئيسية' : 'Home'}
              </Link>
            </li>
            <li>/</li>
            <li className="font-semibold text-charcoal">
              {isArabic ? 'مركز المساعدة والأسئلة الشائعة' : 'Help Center & FAQ'}
            </li>
          </ol>
        </nav>

        {/* Hero Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-bold bg-soft-grey text-action-red mb-3">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
              <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
              <path d="M9 18h6" />
              <path d="M10 22h4" />
            </svg>
            {isArabic ? 'قاعدة المعرفة والإجابات الفورية' : 'Knowledge Base & Answers'}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-charcoal">
            {isArabic ? (
              <>
                الأسئلة <span className="text-action-red">الشائعة والمساعدة</span>
              </>
            ) : (
              <>
                Frequently Asked <span className="text-action-red">Questions</span>
              </>
            )}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-muted-text">
            {isArabic
              ? 'كل ما تحتاج لمعرفته حول شراء أجهزة الكمبيوتر، مواعيد التوصيل، تغطية الضمان، وخيارات الدفع في قطر.'
              : 'Answers about buying computers, delivery timelines, warranty coverage, and payment options.'}
          </p>

          {/* Search Box */}
          <div className="mt-6 relative max-w-xl mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isArabic
                  ? 'ابحث في مواضيع المساعدة (مثل الضمان، التوصيل، الدفع)...'
                  : 'Search help topics (e.g., warranty, delivery, payments)...'
              }
              className="w-full pl-11 pr-4 rtl:pl-4 rtl:pr-11 py-3.5 rounded-2xl border border-border bg-white text-sm shadow-sm focus:border-action-red focus:ring-2 focus:ring-action-red/20 outline-none text-charcoal"
            />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-5 h-5 text-muted-text absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 pointer-events-none"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {CATEGORIES_MAP.map((catObj) => {
            const isSelected = selectedCategory === catObj.en
            const label = isArabic
              ? catObj.en === 'All'
                ? `جميع الأسئلة (${FAQ_DATA.length})`
                : catObj.ar
              : catObj.en === 'All'
              ? `All Questions (${FAQ_DATA.length})`
              : catObj.en

            return (
              <button
                key={catObj.en}
                type="button"
                onClick={() => setSelectedCategory(catObj.en)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-action-red text-white shadow-sm'
                    : 'bg-white border border-border text-muted-text hover:bg-soft-grey'
                }`}
              >
                {label}
              </button>
            )
          })}
        </div>

        {/* Accordion Questions List */}
        <div className="space-y-3.5 mb-12">
          {filteredFaqs.length === 0 ? (
            <div className="bg-white rounded-2xl border border-border p-10 text-center">
              <p className="text-sm font-semibold text-muted-text">
                {isArabic
                  ? `لم يتم العثور على أي إجابات تطابق "${searchQuery}".`
                  : `No answers found matching "${searchQuery}".`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All')
                  setSearchQuery('')
                }}
                className="mt-3 text-xs text-action-red font-bold hover:underline"
              >
                {isArabic ? 'إعادة ضبط البحث وعرض الكل' : 'Clear search and view all'}
              </button>
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndexes.includes(idx)
              const qText = isArabic ? (faq.questionAr || faq.question) : faq.question
              const aText = isArabic ? (faq.answerAr || faq.answer) : faq.answer

              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-border overflow-hidden transition-all shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-4.5 text-left rtl:text-right flex items-center justify-between gap-4 cursor-pointer hover:bg-soft-grey"
                  >
                    <span className="text-sm sm:text-base font-bold text-charcoal">
                      {qText}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? 'bg-soft-grey text-action-red rotate-180'
                          : 'bg-soft-grey text-muted-text'
                      }`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3.5 h-3.5">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-muted-text leading-relaxed border-t border-border text-left rtl:text-right">
                      {aText}
                    </div>
                  )}
                </div>
              )
            })
          )}
        </div>

        {/* Still Need Help Box */}
        <div className="bg-charcoal rounded-2xl p-6 sm:p-8 text-white shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left rtl:text-right">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-action-red text-white">
              {isArabic ? 'دعم فني متاح 24/7' : '24/7 Support Available'}
            </span>
            <h3 className="text-xl sm:text-2xl font-black mt-2">
              {isArabic
                ? 'هل ما زالت لديك استفسارات أو تحتاج لعرض أسعار مخصص؟'
                : 'Still have questions or need a custom quotation?'}
            </h3>
            <p className="text-xs sm:text-sm text-[#cbd5e1] mt-1 max-w-lg">
              {isArabic
                ? 'فريقنا في الدوحة جاهز لمساعدتك في مواصفات المنتجات وطلبات الشركات.'
                : 'Our Doha team can help with product specifications and business quotes.'}
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
            <a
              href="tel:+97441453868"
              className="min-h-11 px-5 py-3 bg-action-red hover:bg-charcoal  text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm flex items-center gap-2"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>
                {isArabic ? 'اتصل بنا: ' : 'Call '}
                <bdi dir="ltr">+974 4145 3868</bdi>
              </span>
            </a>
            <Link
              href="/contact"
              className="min-h-11 px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold rounded-xl transition-colors flex items-center gap-2"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4" aria-hidden="true">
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
