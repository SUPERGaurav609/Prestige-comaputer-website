module.exports = [
"[project]/src/services/policyApi.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_URL",
    ()=>API_URL,
    "getAllPolicies",
    ()=>getAllPolicies,
    "getPolicyBySlug",
    ()=>getPolicyBySlug
]);
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
async function getAllPolicies() {
    try {
        const res = await fetch(`${API_URL}/policies`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            cache: 'no-store'
        });
        const json = await res.json().catch(()=>({}));
        if (!res.ok) return [];
        return json.data || [];
    } catch (err) {
        console.warn('Failed to fetch policies:', err.message);
        return [];
    }
}
async function getPolicyBySlug(slug) {
    try {
        const cleanSlug = encodeURIComponent(String(slug).toLowerCase().trim());
        const res = await fetch(`${API_URL}/policies/${cleanSlug}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
            cache: 'no-store'
        });
        const json = await res.json().catch(()=>({}));
        if (!res.ok) return null;
        return json.data || null;
    } catch (err) {
        console.warn(`Failed to fetch policy '${slug}':`, err.message);
        return null;
    }
}
}),
"[project]/src/data/companyInfo.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Official Company Profile and Business Information
 * Source: COMPANY PROFILE AND BUSINESS INFORMATION.odt
 */ __turbopack_context__.s([
    "companyInfo",
    ()=>companyInfo,
    "default",
    ()=>__TURBOPACK__default__export__
]);
const companyInfo = {
    businessName: 'Prestige Computers',
    publicName: 'Prestige Computer Services',
    alternateNames: [
        'PCS Doha',
        'Prestige Computers Qatar'
    ],
    established: 2020,
    isoCertified: true,
    inventoryCount: '1,200+ Ready Computers',
    businessType: 'ISO-Certified computer retailer, IT equipment supplier and technology solutions provider',
    location: {
        mall: 'Al Mirqab Mall',
        building: 'Office 201, 2nd Floor, Tower 1',
        street: 'Al Mirqab Al Jadeed St',
        city: 'Doha',
        country: 'Qatar',
        fullAddress: 'Office 201, 2nd Floor, Tower 1, Al Mirqab Mall, Al Mirqab Al Jadeed St, Doha',
        shortAddress: 'Al Mirqab Mall, Al Mirqab Al Jadeed St, Doha',
        postalCode: 'Doha, Qatar',
        googlePlaceId: 'ChIJE2au-QvRRT4R5xkwxaUf4bo',
        googleMapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJE2au-QvRRT4R5xkwxaUf4bo',
        googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1803.9609035605022!2d51.50085914975318!3d25.27321568349621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e45dab88cebe681%3A0x6388b17ebe5c0c3b!2sAl%20Mirqab%20Mall!5e0!3m2!1sen!2sin!4v1798446265483!5m2!1sen!2sin',
        latitude: 25.281,
        longitude: 51.503
    },
    phones: {
        whatsapp: '+974 6691 9155',
        whatsappRaw: '97466919155',
        whatsappUrl: 'https://wa.me/97466919155',
        primary: '+974 4145 3868',
        callUrl: 'tel:+97441453868',
        additionalPhone: '+974 6691 9155'
    },
    emails: {
        general: 'info@pcsdoha.net',
        support: 'info@pcsdoha.net',
        b2b: 'b2bsales@pcsdoha.net',
        sales: 'info@pcsdoha.net',
        qc: 'qc@pcsdoha.net'
    },
    warrantyService: {
        department: 'PCS Quality Control & Service Centre',
        email: 'qc@pcsdoha.net',
        phone: '+974 4145 3868',
        whatsapp: '+974 6691 9155',
        hours: 'Sunday – Thursday: 10:00 AM – 5:00 PM',
        location: 'Tower I, 2nd Floor, Office 201, Al-Mirqab Mall, Doha, Qatar',
        repairTurnaround: '21 – 42 business days',
        posRefundProcessingFee: '2%'
    },
    website: {
        domain: 'pcsdoha.net',
        url: 'https://pcsdoha.net'
    },
    workingHours: {
        weekday: 'Sat–Thu: 10:00 am – 10:00 pm',
        friday: 'Fri: 2:30 pm – 10:30 pm',
        compact: 'Sat–Thu 10:00 am – 10:00 pm | Fri 2:30 pm – 10:30 pm',
        schedule: [
            {
                days: 'Sat–Thu',
                hours: '10:00 am – 10:00 pm'
            },
            {
                days: 'Fri',
                hours: '2:30 pm – 10:30 pm'
            }
        ]
    },
    socialLinks: {
        whatsapp: 'https://wa.me/97466919155',
        instagram: 'https://www.instagram.com/prestigecomputers.qa/',
        facebook: 'https://www.facebook.com/pcsdoha/',
        tiktok: 'https://www.tiktok.com/@prestigecomputers.qa',
        googleMaps: 'https://www.google.com/maps/place/?q=place_id:ChIJE2au-QvRRT4R5xkwxaUf4bo'
    },
    about: {
        title: 'About Prestige Computers',
        paragraph1: 'Prestige Computer Services (PCS / Prestige Computers) is an ISO-certified company, locally incorporated in Qatar since 2020, and a leading reseller of brand-new and pre-owned IT products. Located at Al-Mirqab Mall in Doha, we work with top global brands including Dell, HP, Lenovo, MSI, Acer, ASUS, and Apple.',
        paragraph2: 'With a ready inventory of 1,200+ computers, PCS is your ultimate value shopping destination for laptops, desktops, workstations, all-in-one systems, and peripherals—all 100% backed by the Prestige Guarantee.',
        paragraph3: 'Beyond retail, Prestige Computers supports organizational IT requirements through bulk supply and quotes. Official warranty claims and customer support are backed by our dedicated QC service centre at Al-Mirqab Mall.'
    }
};
const __TURBOPACK__default__export__ = companyInfo;
}),
"[project]/src/components/faq/FaqView.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FaqView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$policyApi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/policyApi.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$companyInfo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/companyInfo.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
const FAQ_DATA = [
    // 1. Ordering & Delivery
    {
        category: 'Ordering & Delivery',
        categoryAr: 'الطلب والتوصيل',
        question: 'How long does delivery take for laptops and custom PCs?',
        questionAr: 'كم من الوقت يستغرق توصيل الحواسيب المحمولة وأجهزة الكمبيوتر المخصصة؟',
        answer: 'Standard delivery across Doha and Qatar takes 24 to 48 hours, with same-day pickup available directly at our Al-Mirqab Mall showroom. Custom PC builds require an additional 24-48 hours for rigorous hardware stress testing and QA before dispatch.',
        answerAr: 'يستغرق التوصيل العادي في جميع أنحاء الدوحة وقطر من 24 إلى 48 ساعة، مع إمكانية الاستلام في نفس اليوم مباشرة من معرضنا في المرقاب مول. تتطلب أجهزة الكمبيوتر المخصصة 24-48 ساعة إضافية لاختبارات الإجهاد وضمان الجودة قبل الإرسال.'
    },
    {
        category: 'Ordering & Delivery',
        categoryAr: 'الطلب والتوصيل',
        question: 'Can I track my shipment in real-time?',
        questionAr: 'هل يمكنني تتبع شحنتي في الوقت الفعلي؟',
        answer: 'Yes! As soon as your order is dispatched, you receive a real-time tracking number via SMS and WhatsApp. You can also visit our Track Order page (/track-order) and enter your Order ID to see exact live milestones from packing to doorstep delivery.',
        answerAr: 'نعم! بمجرد إرسال طلبك، تتلقى رقم تتبع مباشر عبر الرسائل النصية القصيرة وواتساب. يمكنك أيضاً زيارة صفحة تتبع الطلب وإدخال رقم طلبك لمعرفة المراحل الدقيقة وصولاً إلى باب منزلك.'
    },
    {
        category: 'Ordering & Delivery',
        categoryAr: 'الطلب والتوصيل',
        question: 'Do you offer Cash on Delivery (COD)?',
        questionAr: 'هل توفرون خدمة الدفع عند الاستلام؟',
        answer: 'Available payment methods and eligibility are shown for each order during checkout.',
        answerAr: 'تظهر طرق الدفع المتاحة وشروطها لكل طلب أثناء إتمام الشراء.'
    },
    // 2. Custom PC Assembly & Build
    {
        category: 'Custom PC Assembly',
        categoryAr: 'تجميع الحواسيب المخصصة',
        question: 'Can I customize hardware specifications for my PC?',
        questionAr: 'هل يمكنني تخصيص مواصفات العتاد لجهاز الكمبيوتر الخاص بي؟',
        answer: 'Yes! Prestige Computers is famous for custom PC rigs. You can choose your processor (Intel Core or AMD Ryzen), graphics card (NVIDIA RTX 4060 through RTX 4090), DDR5 RAM, NVMe Gen4 storage, liquid AIO coolers, and ARGB cabinets. Our certified engineers assemble and wire-manage your build with surgical precision.',
        answerAr: 'نعم! تشتهر بريستيج كمبيوترز بأجهزة الكمبيوتر المخصصة. يمكنك اختيار المعالج وبطاقة الرسومات وذاكرة RAM ومساحة التخزين والتبريد السائل. يقوم مهندسونا المعتمدون بتجميع الجهاز وإدارة الأسلاك بدقة متناهية.'
    },
    {
        category: 'Custom PC Assembly',
        categoryAr: 'تجميع الحواسيب المخصصة',
        question: 'Do custom PC builds include thermal stress testing?',
        questionAr: 'هل تتضمن أجهزة الكمبيوتر المخصصة اختبارات الإجهاد الحراري؟',
        answer: 'Every single custom rig built at our Doha tech lab undergoes a compulsory 48-hour benchmark burn-in test (Cinebench, 3DMark TimeSpy, FurMark) to guarantee zero thermal throttling, optimal fan curves, and 100% hardware stability before leaving our premises.',
        answerAr: 'يخضع كل جهاز مخصص يتم بناؤه في مختبرنا الفني بالدوحة لاختبار تشغيل معياري إلزامي لمدة 48 ساعة لضمان استقرار العتاد والأداء بنسبة 100% قبل التسليم.'
    },
    // 3. Payment, EMI & Invoicing
    {
        category: 'Payments & EMI',
        categoryAr: 'الدفع والأقساط',
        question: 'What payment methods do you accept?',
        questionAr: 'ما هي طرق الدفع التي تقبلونها؟',
        answer: 'We accept all major payment methods: Credit and Debit Cards (Visa, MasterCard), QPay, Apple Pay, Net Banking, EMI installment plans, and corporate bank wire transfers.',
        answerAr: 'نقبل جميع وسائل الدفع الرئيسية: بطاقات الائتمان والخصم (Visa وMasterCard)، وQPay، وApple Pay، والتحويلات المصرفية المباشرة، وخيارات التقسيط الميسرة.'
    },
    {
        category: 'Payments & EMI',
        categoryAr: 'الدفع والأقساط',
        question: 'Is Installment EMI available on laptops and gaming PCs?',
        questionAr: 'هل يتوفر تقسيط بدون فوائد على الحواسيب المحمولة وأجهزة الألعاب؟',
        answer: 'Yes! We offer 3, 6, 9, and 12-month installment options in partnership with leading local banks in Qatar. You can select your preferred bank and installment tenure directly on the Checkout page.',
        answerAr: 'نعم! نقدم خيارات تقسيط لمدة 3 و6 و9 و12 شهراً بالتعاون مع البنوك الرائدة في دولة قطر. يمكنك اختيار البنك المفضل وخطة التقسيط مباشرة عند الدفع.'
    },
    {
        category: 'Payments & EMI',
        categoryAr: 'الدفع والأقساط',
        question: 'Can I claim corporate tax invoicing on business purchases?',
        questionAr: 'هل يمكنني الحصول على فواتير ضريبية للمشتريات التجارية والشركات؟',
        answer: 'Yes! At checkout, simply select "Business / Institution" and provide your registered company name and CR / Tax Registration number. We will issue an official B2B Tax Invoice with itemized breakdown.',
        answerAr: 'نعم! عند الدفع، ما عليك سوى اختيار "شركة / مؤسسة" وتزويدنا باسم شركتك ورقم السجل التجاري وسنصدر فاتورة ضريبية رسمية للشركات B2B.'
    },
    // 4. Returns, Refunds & Warranty
    {
        category: 'Returns & Warranty',
        categoryAr: 'الإرجاع والضمان',
        question: 'What is your return and replacement policy?',
        questionAr: 'ما هي سياسة الإرجاع والاستبدال لديكم؟',
        answer: 'We offer a 7-day hassle-free return or replacement policy for any manufacturing defect, transit damage, or specification mismatch. Our technical team will inspect the issue and initiate an instant replacement or full refund.',
        answerAr: 'نقدم سياسة استبدال أو إرجاع ميسرة لمدة 7 أيام لأي عيب تصنيع أو تلف أثناء النقل أو عدم تطابق في المواصفات، مع استبدال فوري أو استرداد كامل للمبلغ وفقاً للوائح حماية المستهلك بدولة قطر.'
    },
    {
        category: 'Returns & Warranty',
        categoryAr: 'الإرجاع والضمان',
        question: 'What warranty is included with my purchase?',
        questionAr: 'ما هو الضمان المشمول مع مشترياتي؟',
        answer: 'All laptops and pre-built PCs come with 1 to 3 Years official brand warranty (Dell, HP, Lenovo, ASUS, Apple) plus complimentary 1-Year Prestige Computers Care assistance. In addition, you get lifetime technical support and labor-free cleaning diagnostics at our service hubs.',
        answerAr: 'تأتي جميع أجهزة الكمبيوتر واللابتوبات مع ضمان رسمي من العلامة التجارية من سنة إلى 3 سنوات (Dell وHP وLenovo وASUS وApple) بالإضافة إلى دعم بريستيج كمبيوترز كير المجاني ودعم فني مستمر في مراكز خدمتنا.'
    }
];
const CATEGORIES_MAP = [
    {
        en: 'All',
        ar: 'جميع الأسئلة'
    },
    {
        en: 'Ordering & Delivery',
        ar: 'الطلب والتوصيل'
    },
    {
        en: 'Custom PC Assembly',
        ar: 'تجميع الحواسيب المخصصة'
    },
    {
        en: 'Payments & EMI',
        ar: 'الدفع والأقساط'
    },
    {
        en: 'Returns & Warranty',
        ar: 'الإرجاع والضمان'
    }
];
function FaqView() {
    const { isArabic, isRtl } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [dynamicFaqs, setDynamicFaqs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('All');
    const [openIndexes, setOpenIndexes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([
        0,
        1
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        let isMounted = true;
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$policyApi$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getPolicyBySlug"])('faq').then((data)=>{
            if (isMounted && data?.faqs?.length) {
                setDynamicFaqs(data.faqs);
            }
        }).catch(()=>{});
        return ()=>{
            isMounted = false;
        };
    }, []);
    const activeFaqs = (dynamicFaqs.length > 0 ? dynamicFaqs : FAQ_DATA).filter((faq)=>!/rental|renting|lease|leasing|تأجير|استئجار|الإيجار/i.test([
            faq.category,
            faq.categoryAr,
            faq.question,
            faq.questionAr,
            faq.answer,
            faq.answerAr
        ].filter(Boolean).join(' ')));
    const toggleAccordion = (idx)=>{
        setOpenIndexes((prev)=>prev.includes(idx) ? prev.filter((i)=>i !== idx) : [
                ...prev,
                idx
            ]);
    };
    const filteredFaqs = activeFaqs.filter((faq)=>selectedCategory === 'All' || faq.category === selectedCategory);
    const getCategoryCount = (catEn)=>catEn === 'All' ? activeFaqs.length : activeFaqs.filter((faq)=>faq.category === catEn).length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full bg-[#F8FAFC] min-h-screen pb-16 sm:pb-24 text-charcoal overflow-x-clip",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                "aria-label": "Help Center and FAQ Banner",
                className: "relative w-full overflow-hidden bg-charcoal text-white min-h-[260px] sm:min-h-[300px] lg:min-h-[330px] flex items-stretch border-b border-white/10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `absolute top-0 ${isRtl ? 'left-0' : 'right-0'} w-full sm:w-[62%] lg:w-[58%] h-full`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: "/banner/product.png",
                                alt: "Prestige Computers Technical Support & Hardware",
                                className: "w-full h-full object-cover object-center"
                            }, void 0, false, {
                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                lineNumber: 189,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `absolute inset-0 bg-gradient-to-t ${isRtl ? 'sm:bg-gradient-to-l' : 'sm:bg-gradient-to-r'} from-charcoal via-charcoal/70 sm:via-charcoal/20 to-transparent`
                            }, void 0, false, {
                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                lineNumber: 194,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/faq/FaqView.jsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative z-10 w-full flex items-stretch",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `w-full ${isRtl ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-charcoal via-charcoal/95 sm:via-charcoal/88 to-charcoal/40 sm:to-transparent`,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "max-w-[1450px] mx-auto px-4 lg:px-6 h-full flex flex-col justify-center py-8 sm:py-10 lg:py-12",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "max-w-[580px]",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 mb-2.5 sm:mb-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-5 sm:w-6 h-[2px] bg-action-red"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                    lineNumber: 212,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[11px] sm:text-[12px] font-bold text-[#e5e7eb] uppercase tracking-[0.14em]",
                                                    children: isArabic ? 'قاعدة المعرفة والإجابات الفورية' : 'Help Center & Knowledge Base'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                    lineNumber: 213,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/faq/FaqView.jsx",
                                            lineNumber: 211,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "text-[32px] sm:text-[42px] lg:text-[50px] font-bold italic tracking-[-0.03em] leading-[1.08] text-white",
                                            children: isArabic ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    "الأسئلة ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-action-red",
                                                        children: "الشائعة"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 222,
                                                        columnNumber: 31
                                                    }, this)
                                                ]
                                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    "Frequently Asked ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-action-red",
                                                        children: "Questions"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 226,
                                                        columnNumber: 40
                                                    }, this)
                                                ]
                                            }, void 0, true)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/faq/FaqView.jsx",
                                            lineNumber: 219,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                    lineNumber: 209,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                lineNumber: 208,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/faq/FaqView.jsx",
                            lineNumber: 203,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/faq/FaqView.jsx",
                        lineNumber: 202,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/faq/FaqView.jsx",
                lineNumber: 181,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-[1450px] mx-auto px-4 lg:px-6 pt-8 sm:pt-10",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex lg:hidden items-center gap-2 overflow-x-auto pb-4 mb-5 no-scrollbar",
                        children: CATEGORIES_MAP.map((catObj)=>{
                            const isSelected = selectedCategory === catObj.en;
                            const count = getCategoryCount(catObj.en);
                            const label = isArabic ? catObj.ar : catObj.en;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setSelectedCategory(catObj.en),
                                className: `px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${isSelected ? 'bg-action-red border-action-red text-white shadow-sm' : 'bg-white border-slate-200/90 text-charcoal hover:border-slate-300'}`,
                                children: [
                                    label,
                                    " (",
                                    count,
                                    ")"
                                ]
                            }, catObj.en, true, {
                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                lineNumber: 246,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/faq/FaqView.jsx",
                        lineNumber: 239,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                                className: "hidden lg:flex lg:col-span-4 lg:sticky lg:top-24 flex-col gap-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-[20px] border border-slate-200/90 p-5 shadow-[0_8px_24px_-8px_rgba(16,19,24,0.06)]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pb-3 mb-3 border-b border-slate-100",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[11px] font-bold uppercase tracking-[0.14em] text-action-red",
                                                        children: isArabic ? 'التصنيفات' : 'Topics'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 267,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                        className: "mt-0.5 text-[18px] font-extrabold text-charcoal tracking-tight",
                                                        children: isArabic ? 'تصفح حسب الفئة' : 'Browse by Category'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 270,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 266,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-1.5",
                                                children: CATEGORIES_MAP.map((catObj)=>{
                                                    const isSelected = selectedCategory === catObj.en;
                                                    const count = getCategoryCount(catObj.en);
                                                    const label = isArabic ? catObj.ar : catObj.en;
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>setSelectedCategory(catObj.en),
                                                        className: `w-full px-3.5 py-2.5 rounded-xl text-[13px] font-bold flex items-center justify-between transition-all cursor-pointer ${isSelected ? 'bg-action-red text-white shadow-[0_6px_14px_-4px_rgba(197,22,48,0.4)]' : 'bg-[#F8FAFC] hover:bg-slate-100 text-charcoal border border-slate-200/70'}`,
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: label
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                lineNumber: 292,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `px-2 py-0.5 rounded-full text-[11px] font-bold ${isSelected ? 'bg-white/20 text-white' : 'bg-white text-slate-600 border border-slate-200/80'}`,
                                                                children: count
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                lineNumber: 293,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, catObj.en, true, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 282,
                                                        columnNumber: 21
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 275,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                        lineNumber: 265,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-[20px] border border-slate-200/90 p-5 shadow-[0_8px_24px_-8px_rgba(16,19,24,0.06)] space-y-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "w-10 h-10 rounded-2xl bg-[#FEF2F2] text-action-red inline-flex items-center justify-center shrink-0",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            viewBox: "0 0 24 24",
                                                            fill: "none",
                                                            stroke: "currentColor",
                                                            strokeWidth: "2.1",
                                                            className: "w-5 h-5",
                                                            "aria-hidden": "true",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: "M4 13a8 8 0 0 1 16 0"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                    lineNumber: 311,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                                    x: "3",
                                                                    y: "13",
                                                                    width: "3.2",
                                                                    height: "5.5",
                                                                    rx: "1.4"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                    lineNumber: 312,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                                    x: "17.8",
                                                                    y: "13",
                                                                    width: "3.2",
                                                                    height: "5.5",
                                                                    rx: "1.4"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                    lineNumber: 313,
                                                                    columnNumber: 21
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: "M19.4 18.5A3 3 0 0 1 16.5 21H13"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                    lineNumber: 314,
                                                                    columnNumber: 21
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/faq/FaqView.jsx",
                                                            lineNumber: 310,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 309,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-[11px] font-bold uppercase tracking-wider text-action-red",
                                                                children: isArabic ? 'فريق الدوحة' : 'Doha Hardware Desk'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                lineNumber: 318,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-[15px] font-extrabold text-charcoal",
                                                                children: isArabic ? 'تحتاج لمساعدة مباشرة؟' : 'Need direct assistance?'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                lineNumber: 321,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 317,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 308,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[12.5px] text-slate-600 leading-relaxed",
                                                children: isArabic ? 'تواصل مع مركز المرقاب مول لأي استفسارات تقنية أو طلبات الشركات.' : 'Reach our Al-Mirqab Mall team for product advice, stock codes, or corporate quotes.'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 326,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 gap-2 pt-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$companyInfo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].phones.callUrl,
                                                        className: "min-h-10 px-3 rounded-full bg-charcoal hover:bg-black text-white text-xs font-bold inline-flex items-center justify-center transition-colors",
                                                        children: isArabic ? 'اتصال مباشر' : 'Call Support'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 332,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$companyInfo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].phones.whatsappUrl,
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        className: "min-h-10 px-3 rounded-full bg-[#F8FAFC] hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400 text-charcoal hover:text-emerald-800 text-xs font-bold inline-flex items-center justify-center transition-colors",
                                                        children: isArabic ? 'واتساب' : 'WhatsApp'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 338,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 331,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                        lineNumber: 307,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                lineNumber: 264,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-8 space-y-3.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between gap-3 px-1 pb-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-xs sm:text-[13px] font-bold text-slate-500",
                                                children: isArabic ? `عرض ${filteredFaqs.length} سؤال` : `Showing ${filteredFaqs.length} ${filteredFaqs.length === 1 ? 'question' : 'questions'}`
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 353,
                                                columnNumber: 15
                                            }, this),
                                            filteredFaqs.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setOpenIndexes((prev)=>prev.length === filteredFaqs.length ? [] : filteredFaqs.map((_, i)=>i)),
                                                className: "text-xs font-bold text-action-red hover:underline cursor-pointer",
                                                children: openIndexes.length === filteredFaqs.length ? isArabic ? 'إغلاق الكل' : 'Collapse All' : isArabic ? 'فتح الكل' : 'Expand All'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 359,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                        lineNumber: 352,
                                        columnNumber: 13
                                    }, this),
                                    filteredFaqs.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "bg-white rounded-[20px] border border-slate-200/90 p-10 text-center shadow-xs",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm font-semibold text-slate-600",
                                                children: isArabic ? 'لم يتم العثور على أسئلة في هذا التصنيف.' : 'No questions found in this category.'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 377,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setSelectedCategory('All'),
                                                className: "mt-4 px-5 py-2 rounded-full bg-action-red text-white text-xs font-bold hover:bg-[#a81228] transition-colors cursor-pointer",
                                                children: isArabic ? 'عرض جميع الأسئلة' : 'View all questions'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 382,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                        lineNumber: 376,
                                        columnNumber: 15
                                    }, this) : filteredFaqs.map((faq, idx)=>{
                                        const isOpen = openIndexes.includes(idx);
                                        const qText = isArabic ? faq.questionAr || faq.question : faq.question;
                                        const aText = isArabic ? faq.answerAr || faq.answer : faq.answer;
                                        const catText = isArabic ? faq.categoryAr || faq.category : faq.category;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: `bg-white rounded-[15px] border transition-all duration-200 overflow-hidden ${isOpen ? 'border-action-red/30 shadow-[0_12px_28px_-8px_rgba(16,19,24,0.10)]' : 'border-slate-200/90 shadow-[0_4px_14px_-4px_rgba(16,19,24,0.05)] hover:border-slate-300'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>toggleAccordion(idx),
                                                    "aria-expanded": isOpen,
                                                    className: "w-full px-5 sm:px-6 py-4 sm:py-5 text-left rtl:text-right flex items-start justify-between gap-4 cursor-pointer hover:bg-[#F8FAFC]/70 transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "space-y-1.5 min-w-0",
                                                            children: [
                                                                catText && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F8FAFC] border border-slate-200/80 text-[10.5px] font-bold uppercase tracking-wider text-action-red",
                                                                    children: catText
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                    lineNumber: 414,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                                    className: "text-[14.5px] sm:text-[16px] font-extrabold text-charcoal leading-snug",
                                                                    children: qText
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                    lineNumber: 418,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/faq/FaqView.jsx",
                                                            lineNumber: 412,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: `mt-1 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all duration-200 ${isOpen ? 'bg-action-red border-action-red text-white rotate-180 shadow-xs' : 'bg-[#F8FAFC] border-slate-200 text-slate-600'}`,
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                viewBox: "0 0 24 24",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                strokeWidth: "2.4",
                                                                className: "w-4 h-4",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                                                                    points: "6 9 12 15 18 9"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                    lineNumber: 430,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                                lineNumber: 429,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/faq/FaqView.jsx",
                                                            lineNumber: 422,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                    lineNumber: 406,
                                                    columnNumber: 21
                                                }, this),
                                                isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "px-5 sm:px-6 pb-5 pt-3 text-[13px] sm:text-[14px] text-slate-600 leading-relaxed border-t border-slate-100 text-left rtl:text-right bg-white",
                                                    children: aText
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                    lineNumber: 436,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, idx, true, {
                                            fileName: "[project]/src/components/faq/FaqView.jsx",
                                            lineNumber: 398,
                                            columnNumber: 19
                                        }, this);
                                    })
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                lineNumber: 351,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/faq/FaqView.jsx",
                        lineNumber: 262,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-10 sm:mt-12 relative overflow-hidden bg-charcoal rounded-[20px] border border-white/10 p-6 sm:p-8 lg:p-10 text-white shadow-[0_14px_36px_-10px_rgba(16,19,24,0.3)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute -right-12 -bottom-16 w-72 h-72 rounded-full bg-action-red/20 blur-3xl pointer-events-none"
                            }, void 0, false, {
                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                lineNumber: 449,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative z-10 text-left rtl:text-right max-w-xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-action-red text-white",
                                        children: isArabic ? 'دعم معرض الدوحة' : 'Al-Mirqab Showroom Support'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                        lineNumber: 451,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-xl sm:text-2xl lg:text-[26px] font-extrabold mt-3 tracking-tight",
                                        children: isArabic ? 'هل ما زالت لديك استفسارات أو تحتاج لعرض أسعار مخصص؟' : 'Still have questions or need a custom quotation?'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                        lineNumber: 454,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed",
                                        children: isArabic ? 'فريقنا في الدوحة جاهز لمساعدتك في مواصفات المنتجات وطلبات الشركات.' : 'Our Doha team can help with product specifications, bulk corporate orders, and warranty questions.'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                        lineNumber: 459,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                lineNumber: 450,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative z-10 flex flex-wrap sm:flex-nowrap gap-3 shrink-0 w-full md:w-auto",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$companyInfo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].phones.callUrl,
                                        className: "flex-1 md:flex-initial min-h-11 px-5 py-3 bg-action-red hover:bg-[#a81228] text-white text-xs sm:text-sm font-bold rounded-full shadow-sm hover:shadow-md transition-all inline-flex items-center justify-center gap-2 whitespace-nowrap",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "2.2",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                className: "w-4 h-4 shrink-0",
                                                "aria-hidden": "true",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/faq/FaqView.jsx",
                                                    lineNumber: 472,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 471,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    isArabic ? 'اتصل بنا: ' : 'Call ',
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                        dir: "ltr",
                                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$companyInfo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].phones.primary
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 476,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 474,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                        lineNumber: 467,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/contact",
                                        className: "flex-1 md:flex-initial min-h-11 px-5 py-3 bg-white text-charcoal hover:bg-soft-grey text-xs sm:text-sm font-bold rounded-full transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "2.2",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                className: "w-4 h-4 shrink-0",
                                                "aria-hidden": "true",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                        width: "20",
                                                        height: "16",
                                                        x: "2",
                                                        y: "4",
                                                        rx: "2"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 484,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                                        lineNumber: 485,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 483,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: isArabic ? 'تواصل معنا' : 'Contact Us'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                                lineNumber: 487,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/faq/FaqView.jsx",
                                        lineNumber: 479,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/faq/FaqView.jsx",
                                lineNumber: 466,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/faq/FaqView.jsx",
                        lineNumber: 448,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/faq/FaqView.jsx",
                lineNumber: 237,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/faq/FaqView.jsx",
        lineNumber: 179,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=src_1001f051._.js.map