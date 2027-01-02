module.exports = [
"[project]/src/data/pcsPolicies.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Authoritative Policies and Terms
 * Source: New PCS Policies Document Updated.pdf
 * Bilingual: English and Arabic (العربية)
 */ __turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "pcsPolicies",
    ()=>pcsPolicies
]);
const pcsPolicies = {
    aboutUs: {
        en: {
            title: 'About Us',
            subtitle: 'Prestige Computer Services (PCS Doha)',
            content: 'Prestige Computer Services is an ISO Certified, locally incorporated IT hardware supplier and procurement partner established in 2020 in Qatar. We specialize in supplying business-grade laptops, desktops, workstations, servers, printers, monitors, accessories, and enterprise IT equipment to corporate, government, education, and event clients across Qatar. As authorized partners and trusted suppliers for leading brands including Dell, HP, Lenovo, Acer, Asus, and Apple, PCS ensures authentic products, proper warranty support, and reliable service channels. With over 1,500 premium devices in local stock and a strong distribution network, we are well positioned to support both individual requirements and bulk orders with prompt delivery. Trust, integrity, and reliability in every transaction is our promise to you.',
            highlights: [
                {
                    label: 'ISO-Certified',
                    desc: 'Officially certified technology reseller in Qatar'
                },
                {
                    label: 'Incorporated 2020',
                    desc: 'Showroom & service centre at Al-Mirqab Mall, Doha'
                },
                {
                    label: '1,500+ Computers',
                    desc: 'Premium devices available in local stock'
                },
                {
                    label: 'Global Brands',
                    desc: 'Dell, HP, Lenovo, MSI, Acer, ASUS, and Apple'
                }
            ]
        },
        ar: {
            title: 'نبذة عنا',
            subtitle: 'شركة خدمات بريستيج للكمبيوتر (PCS الدوحة)',
            content: 'شركة بريستيج لخدمات الكمبيوتر (PCS) شركة حاصلة على شهادة الأيزو، تأسست محلياً في قطر عام 2020، وهي من أبرز موزعي منتجات تكنولوجيا المعلومات الجديدة والمستعملة. نتعاون مع أفضل العلامات التجارية العالمية، بما في ذلك ديل DELL، وإتش بي HP، ولينوفو LENOVO، وإم إس آي MSI، وأيسر ACER، وأسوس ASUS، وآبل APPLE. مع مخزون جاهز يضم أكثر من 1200 جهاز كمبيوتر، تُعد PCS وجهتك الأمثل لشراء أجهزة الكمبيوتر المحمولة والمكتبية، وأنظمة الكمبيوتر المتكاملة، والملحقات - وكلها مدعومة بضمان بريستيج الكامل.',
            highlights: [
                {
                    label: 'معتمدة بشهادة ISO',
                    desc: 'موزع تكنولوجيا معتمد رسميًا في دولة قطر'
                },
                {
                    label: 'تأسست عام 2020',
                    desc: 'صالة عرض ومركز خدمة معتمد في مول المرقاب، الدوحة'
                },
                {
                    label: '+1,500 جهاز كمبيوتر',
                    desc: 'أجهزة متميزة متوفرة في المخزون المحلي'
                },
                {
                    label: 'علامات عالمية كبرى',
                    desc: 'Dell، HP، Lenovo، MSI، Acer، ASUS، و Apple'
                }
            ]
        }
    },
    brandNew: {
        en: {
            title: 'Prestige Guarantee – Brand-New Devices',
            badge: 'Brand-New Coverage',
            warranty: {
                title: 'Manufacturer Warranty',
                text: 'Brand-new devices carry the manufacturer’s official warranty, typically 12 months as stated on the invoice. PCS assists with claims through authorized service centres. Delivery and collection to/from the PCS Service Centre, Al Mirqab Mall, are the customer’s responsibility.'
            },
            returns: {
                title: 'Returns & Exchanges (7 Days Sealed)',
                text: 'Sealed, unused products may be returned or exchanged within 7 days, with the original receipt and unopened packaging. Opened or powered-on items are non-returnable, but remain fully covered under warranty (Excludes physical damage).'
            },
            refunds: {
                title: 'Refund Processing',
                text: 'Eligible refunds are processed via bank transfer within 2 working days of HQ approval (Sun–Thu). POS/credit card payments incur a 2% fee. For warranty, service, or return inquiries, email qc@pcsdoha.net.'
            }
        },
        ar: {
            title: 'ضمان بريستيج – الأجهزة الجديدة كليًا',
            badge: 'ضمان الأجهزة الجديدة',
            warranty: {
                title: 'الضمان الرسمي',
                text: 'تخضع الأجهزة الجديدة لضمان الشركة المصنّعة الرسمي، وعادةً ما يكون 12 شهرًا كما هو مذكور في الفاتورة. تساعد PCS في تقديم المطالبات من خلال مراكز الخدمة المعتمدة. يتحمّل العميل مسؤولية التوصيل والاستلام من وإلى مركز خدمة PCS، مول المرقاب.'
            },
            returns: {
                title: 'الإرجاع والاستبدال (7 أيام للمنتجات المختومة)',
                text: 'يمكن إرجاع أو استبدال المنتجات المغلفة وغير المستخدمة خلال 7 أيام، مع إبراز الإيصال الأصلي والتغليف غير المفتوح. المنتجات المفتوحة أو التي تم تشغيلها غير قابلة للاسترجاع، ولكنها تظل مشمولة بالكامل بالضمان (باستثناء التلف المادي).'
            },
            refunds: {
                title: 'استرداد الأموال',
                text: 'تتم معالجة المبالغ المستردة المستحقة عن طريق التحويل المصرفي خلال يومي عمل من موافقة المقر الرئيسي (من الأحد إلى الخميس). تخضع مدفوعات نقاط البيع/بطاقات الائتمان لرسوم بنسبة 2%. للاستفسار عن الضمان أو الخدمة أو الاسترجاع، يرجى التواصل عبر البريد الإلكتروني qc@pcsdoha.net.'
            }
        }
    },
    preOwned: {
        en: {
            title: 'Prestige Guarantee – Pre-Owned Devices',
            badge: 'Certified Pre-Owned',
            warranty: {
                title: '6–12 Month Limited Warranty & 2-Hour Battery Guarantee',
                text: 'Pre-owned devices include a limited time warranty from 6 months to 12 months (the exact duration mentioned on the invoice). For Laptops, a minimum of 2 Hours of battery backup is covered under the warranty. Customers are responsible for delivery and collection to and from the PCS Service Centre, Al Mirqab Mall. Coverage excludes physical damage, battery degradation, and power surge issues.'
            },
            returns: {
                title: 'Returns within 3 Days & Exchanges within 15 Days',
                text: 'Returns are accepted within 3 days and exchanges within 15 days, provided the device is returned in its original condition with all accessories and the original invoice. For quick support: qc@pcsdoha.net.'
            },
            nonQualifying: {
                title: 'Non-Qualifying Returns',
                text: 'Change of mind, upgrades, or compatibility issues are not product defects and are non-returnable, including issues with customer-supplied SSD, RAM, accessories, or software.'
            },
            refunds: {
                title: 'Refund Terms (Within 3 Days)',
                text: 'A full refund is permitted within 3 days of purchase only with the original purchase receipt. Requests must be sent by email to qc@pcsdoha.net. Credit card/POS payments incur a 2% fee.'
            }
        },
        ar: {
            title: 'ضمان بريستيج – الأجهزة المستعملة',
            badge: 'الأجهزة المستعملة المعتمدة',
            warranty: {
                title: 'ضمان محدود 6–12 شهرًا وضمان ساعتين للبطارية',
                text: 'تشمل الأجهزة المستعملة ضمانًا محدود المدة يتراوح بين 6 و12 شهرًا (المدة المحددة في الفاتورة). بالنسبة لأجهزة الكمبيوتر المحمولة، يغطي الضمان ساعتين كحد أدنى من عمر البطارية. يتحمل العميل مسؤولية التوصيل والاستلام من وإلى مركز خدمة PCS في مجمع المرقاب التجاري. لا يشمل الضمان التلف المادي، أو تدهور حالة البطارية، أو مشاكل ارتفاع التيار الكهربائي المفاجئ.'
            },
            returns: {
                title: 'الإرجاع خلال 3 أيام والاستبدال خلال 15 يومًا',
                text: 'يُقبل الاسترجاع خلال 3 أيام، والاستبدال خلال 15 يومًا، بشرط أن يكون الجهاز في حالته الأصلية مع جميع الملحقات والفاتورة الأصلية. للدعم السريع: qc@pcsdoha.net.'
            },
            nonQualifying: {
                title: 'الحالات غير المؤهلة للإرجاع',
                text: 'لا يُعد تغيير الرأي، أو الترقية، أو مشاكل التوافق عيوبًا في المنتج، وبالتالي فهي غير قابلة للإرجاع، بما في ذلك المشاكل المتعلقة بأقراص SSD أو ذاكرة RAM أو الملحقات أو البرامج التي يوفرها العميل.'
            },
            refunds: {
                title: 'شروط استرداد الأموال (خلال 3 أيام)',
                text: 'يُسمح باسترداد المبلغ بالكامل خلال 3 أيام من تاريخ الشراء فقط مع إيصال الشراء الأصلي. يجب إرسال الطلبات عبر البريد الإلكتروني إلى qc@pcsdoha.net. تُفرض رسوم بنسبة 2% على مدفوعات بطاقات الائتمان/نقاط البيع.'
            }
        }
    },
    additionalTerms: {
        en: {
            title: 'Additional Terms – All Devices',
            items: [
                {
                    label: 'Accessories Excluded',
                    text: 'Accessories (chargers, cables, bags, etc.) are non-returnable and excluded from warranty, unless stated otherwise on the invoice.'
                },
                {
                    label: 'Original Condition & Barcode Required',
                    text: 'No return/exchange for damaged, modified, incomplete items, missing accessories/documents/invoice, or altered/removed PCS barcode/serial identification.'
                },
                {
                    label: 'Damage Voids Warranty',
                    text: 'Warranty is void for post-purchase damage or unauthorized repair/modification.'
                },
                {
                    label: 'Screen & Display Exclusion',
                    text: 'Screen damage, flickering, or other display issues are excluded from warranty, including mishandling-related issues without visible physical damage.'
                },
                {
                    label: 'Data Loss Disclaimer',
                    text: 'PCS is not responsible for data loss under any circumstances. Customers are strongly advised to back up all personal data.'
                },
                {
                    label: 'Software & OS Exclusion',
                    text: 'NOTE: No warranty coverage for software, operating system (OS) issues, virus/malware infections, software crashes, or errors caused by third-party applications.'
                },
                {
                    label: 'Service Hours',
                    text: 'SERVICE HOURS: Warranty claims and replacements are handled Sunday–Thursday, 10:00 AM–5:00 PM only.'
                },
                {
                    label: 'Repair Timeline',
                    text: 'Warranty repairs may take 21–42 business days, subject to parts availability and service procedures.'
                },
                {
                    label: 'Out-of-Warranty Repairs',
                    text: 'Out-of-warranty repairs may incur additional charges for parts and certified technician labor.'
                }
            ],
            departmentContact: {
                label: 'Quality Control & Claims Department',
                email: 'qc@pcsdoha.net',
                phone: '+974 4145 3868',
                whatsapp: '+974 6691 9155',
                hours: 'Sunday – Thursday: 10:00 AM – 5:00 PM',
                location: 'PCS Service Centre, Tower I, 2nd Floor, Office 201, Al-Mirqab Mall, Doha, Qatar'
            }
        },
        ar: {
            title: 'شروط إضافية – جميع الأجهزة',
            items: [
                {
                    label: 'الملحقات مستثناة من الضمان',
                    text: 'الملحقات مثل الشواحن والكابلات والحقائب وغيرها غير قابلة للإرجاع ولا يشملها الضمان، ما لم يُذكر خلاف ذلك في الفاتورة.'
                },
                {
                    label: 'سلامة الحالة والباركود شرط أساسي',
                    text: 'لا يُسمح بالإرجاع أو الاستبدال في حال كانت المنتجات تالفة، أو معدلة، أو غير مكتملة، أو في حال فقدان أي من الملحقات أو المستندات أو الفاتورة، أو إذا تم تغيير أو إزالة الباركود أو الرقم التسلسلي الخاص بـ PCS.'
                },
                {
                    label: 'الأضرار بعد الشراء تُبطل الضمان',
                    text: 'يُلغى الضمان في حال حدوث أي ضرر بعد الشراء أو إجراء أي إصلاح أو تعديل غير مصرح به.'
                },
                {
                    label: 'استثناء تلف الشاشة والعرض',
                    text: 'الشاشة / العرض: لا يشمل الضمان تلف الشاشة أو الوميض أو أي مشاكل أخرى متعلقة بالشاشة أو العرض، بما في ذلك المشاكل الناتجة عن سوء الاستخدام أو التعامل، حتى في حال عدم وجود تلف مادي ظاهر.'
                },
                {
                    label: 'إخلاء مسؤولية فقدان البيانات',
                    text: 'فقدان البيانات: لا تتحمل PCS أي مسؤولية عن فقدان البيانات تحت أي ظرف من الظروف. نوصي العملاء بعمل نسخ احتياطي لبياناتهم بشكل دوري.'
                },
                {
                    label: 'استثناء البرامج وأنظمة التشغيل',
                    text: 'ملاحظة: لا يشمل الضمان البرامج، أو مشاكل نظام التشغيل (OS)، أو الإصابة بالفيروسات / البرامج الضارة، أو تعطل البرامج، أو الأخطاء الناتجة عن تطبيقات الطرف الثالث.'
                },
                {
                    label: 'ساعات العمل لمركز الخدمة',
                    text: 'ساعات الخدمة: يتم التعامل مع مطالبات الضمان وعمليات الاستبدال من الأحد إلى الخميس، من الساعة 10:00 صباحًا حتى 5:00 مساءً فقط.'
                },
                {
                    label: 'الجدول الزمني للإصلاحات',
                    text: 'قد تستغرق إصلاحات الضمان من 21 إلى 42 يوم عمل، وذلك حسب توفر قطع الغيار وإجراءات مركز الخدمة.'
                },
                {
                    label: 'الإصلاحات خارج الضمان',
                    text: 'قد تخضع الإصلاحات التي لا يشملها الضمان إلى رسوم إضافية لقطع الغيار وجهود الفنيين.'
                }
            ],
            departmentContact: {
                label: 'قسم مراقبة الجودة ومطالبات الضمان',
                email: 'qc@pcsdoha.net',
                phone: '+974 4145 3868',
                whatsapp: '+974 6691 9155',
                hours: 'من الأحد إلى الخميس: 10:00 صباحًا – 5:00 مساءً',
                location: 'مركز خدمة PCS، البرج 1، الطابق الثاني، مكتب 201، مول المرقاب، الدوحة، قطر'
            }
        }
    }
};
const __TURBOPACK__default__export__ = pcsPolicies;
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
"[project]/src/components/about/AboutView.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AboutView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pcsPolicies$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/pcsPolicies.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$companyInfo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/companyInfo.js [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
function AboutView() {
    const { isArabic, language, setLanguage } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [openBrandNew, setOpenBrandNew] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('warranty');
    const [openPreOwned, setOpenPreOwned] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('warranty');
    const brandNewContent = isArabic ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pcsPolicies$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pcsPolicies"].brandNew.ar : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pcsPolicies$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pcsPolicies"].brandNew.en;
    const preOwnedContent = isArabic ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pcsPolicies$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pcsPolicies"].preOwned.ar : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pcsPolicies$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pcsPolicies"].preOwned.en;
    const navPills = [
        {
            id: 'about-pcs',
            en: 'About PCS',
            ar: 'عن برستيج'
        },
        {
            id: 'policy-centre',
            en: 'Policy Centre',
            ar: 'مركز السياسات'
        },
        {
            id: 'full-policy-details',
            en: 'Full Policy Details',
            ar: 'تفاصيل السياسات'
        },
        {
            id: 'terms-conditions',
            en: 'Terms & Conditions',
            ar: 'الشروط والأحكام'
        },
        {
            id: 'business-sales',
            en: 'Business Sales',
            ar: 'مبيعات الشركات'
        },
        {
            id: 'support-service',
            en: 'Support & Service',
            ar: 'الدعم والخدمة'
        }
    ];
    const whoWeAreCards = [
        {
            title: isArabic ? 'منتجات أصلية' : 'Authentic Products',
            desc: isArabic ? 'توريد عبر العلامات التجارية وقنوات التوزيع الموثوقة.' : 'Supplied through trusted brand and distribution channels.',
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "w-5 h-5",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 34,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m9 12 2 2 4-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 35,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about/AboutView.jsx",
                lineNumber: 33,
                columnNumber: 9
            }, this)
        },
        {
            title: isArabic ? 'ضمان رسمي' : 'Official Warranty',
            desc: isArabic ? 'ضمان الشركة المصنعة وقنوات خدمة موثوقة.' : 'Proper manufacturer warranty and reliable service channels.',
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "w-5 h-5",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "9"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 46,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m9 12 2 2 4-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 47,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about/AboutView.jsx",
                lineNumber: 45,
                columnNumber: 9
            }, this)
        },
        {
            title: isArabic ? 'توريد الجملة والشركات' : 'Bulk & Enterprise Supply',
            desc: isArabic ? 'دعم طلبات الشركات والجهات الحكومية والتعليم والفعاليات.' : 'Supporting corporate, government, education, and event orders.',
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "w-5 h-5",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m3.3 7 8.7 5 8.7-5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 59,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 22V12"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 60,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about/AboutView.jsx",
                lineNumber: 57,
                columnNumber: 9
            }, this)
        },
        {
            title: isArabic ? 'خدمة موثوقة' : 'Reliable Service',
            desc: isArabic ? 'دعم محلي مخصص ومراقبة جودة في قطر.' : 'Dedicated local support and quality control in Qatar.',
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "w-5 h-5",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M4 13a8 8 0 0 1 16 0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 71,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "3",
                        y: "13",
                        width: "3.2",
                        height: "5.5",
                        rx: "1.4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 72,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "17.8",
                        y: "13",
                        width: "3.2",
                        height: "5.5",
                        rx: "1.4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 73,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about/AboutView.jsx",
                lineNumber: 70,
                columnNumber: 9
            }, this)
        }
    ];
    const policyCentreLinks = [
        {
            title: isArabic ? 'الأجهزة الجديدة' : 'Brand-New Devices',
            desc: isArabic ? 'ضمان المصنع، الإرجاع، الاستبدال، والاسترداد' : 'Manufacturer warranty, returns, exchanges, and refunds',
            target: '#full-policy-details',
            onClick: ()=>setOpenBrandNew('warranty'),
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "w-4 h-4",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m3.3 7 8.7 5 8.7-5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 88,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 22V12"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 89,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about/AboutView.jsx",
                lineNumber: 86,
                columnNumber: 9
            }, this)
        },
        {
            title: isArabic ? 'الأجهزة المستعملة المضمونة' : 'Pre-Owned Devices',
            desc: isArabic ? 'ضمان محدود، الإرجاع، الاستبدال، والاسترداد' : 'Limited warranty, returns, exchanges, and refunds',
            target: '#full-policy-details',
            onClick: ()=>setOpenPreOwned('warranty'),
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "w-4 h-4",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 9l2.4-4.8A2 2 0 0 1 7.2 3h9.6a2 2 0 0 1 1.8 1.2L21 9"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 100,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 101,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about/AboutView.jsx",
                lineNumber: 99,
                columnNumber: 9
            }, this)
        },
        {
            title: isArabic ? 'سياسة الضمان' : 'Warranty Policy',
            desc: isArabic ? 'تغطية المنتجات الجديدة والمستعملة' : 'Coverage for brand-new and pre-owned products',
            target: '#full-policy-details',
            onClick: ()=>{
                setOpenBrandNew('warranty');
                setOpenPreOwned('warranty');
            },
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "w-4 h-4",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 115,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m9 12 2 2 4-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 116,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about/AboutView.jsx",
                lineNumber: 114,
                columnNumber: 9
            }, this)
        },
        {
            title: isArabic ? 'الإرجاع والاستبدال' : 'Returns & Exchanges',
            desc: isArabic ? 'الأهلية، الحالة، والمدد الزمنية' : 'Eligibility, condition, and time limits',
            target: '#full-policy-details',
            onClick: ()=>{
                setOpenBrandNew('returns');
                setOpenPreOwned('returns');
            },
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "w-4 h-4",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 12a9 9 0 0 1 15-6.7L21 8"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 130,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M21 3v5h-5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 131,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M21 12a9 9 0 0 1-15 6.7L3 16"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 132,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M8 16H3v5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 133,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about/AboutView.jsx",
                lineNumber: 129,
                columnNumber: 9
            }, this)
        },
        {
            title: isArabic ? 'استرداد الأموال' : 'Refunds',
            desc: isArabic ? 'الموافقة، طريقة الدفع، والرسوم المطبقة' : 'Approval, payment method, and applicable fees',
            target: '#full-policy-details',
            onClick: ()=>{
                setOpenBrandNew('refunds');
                setOpenPreOwned('refunds');
            },
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "w-4 h-4",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        width: "20",
                        height: "16",
                        x: "2",
                        y: "4",
                        rx: "2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 147,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 148,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about/AboutView.jsx",
                lineNumber: 146,
                columnNumber: 9
            }, this)
        },
        {
            title: isArabic ? 'التوصيل والاستلام' : 'Delivery & Pickup',
            desc: isArabic ? 'تفاصيل التوصيل والاستلام ومركز الخدمة' : 'Delivery, collection, and service-centre details',
            target: '#full-policy-details',
            onClick: ()=>setOpenBrandNew('warranty'),
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "w-4 h-4",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 159,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M15 18H9"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 160,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 161,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "17",
                        cy: "18",
                        r: "2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 162,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "7",
                        cy: "18",
                        r: "2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 163,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about/AboutView.jsx",
                lineNumber: 158,
                columnNumber: 9
            }, this)
        },
        {
            title: isArabic ? 'الدعم والخدمة' : 'Support & Service',
            desc: isArabic ? 'مساعدة الضمان والخدمة والإرجاع والاسترداد' : 'Warranty, service, return, and refund assistance',
            target: '#support-service',
            onClick: undefined,
            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "w-4 h-4",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M4 13a8 8 0 0 1 16 0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 174,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "3",
                        y: "13",
                        width: "3.2",
                        height: "5.5",
                        rx: "1.4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 175,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "17.8",
                        y: "13",
                        width: "3.2",
                        height: "5.5",
                        rx: "1.4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/about/AboutView.jsx",
                        lineNumber: 176,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/about/AboutView.jsx",
                lineNumber: 173,
                columnNumber: 9
            }, this)
        }
    ];
    const termsPoints = isArabic ? [
        'الملحقات مثل الشواحن والكابلات والحقائب غير قابلة للإرجاع ولا يشملها الضمان.',
        'لا يُقبل إرجاع المنتجات التالفة أو غير المكتملة أو التي تفتقد الملحقات أو المستندات.',
        'يسقط الضمان أو الاسترداد في حال تلف الجهاز بعد البيع أو إصلاحه في جهة أخرى أو إزالة/العبث بملصق باركود PCS.',
        'يتم إصلاح المنتجات المعيبة المشمولة بالضمان خلال 21–42 يوم عمل.',
        'قد تُطبق رسوم على الإصلاحات خارج الضمان.'
    ] : [
        'Accessories such as chargers, cables, bags, etc., are non-returnable and do not carry warranty.',
        'Returns are not accepted for damaged or incomplete goods, or missing accessories/documentation.',
        'Warranty/refund is void if the device is damaged after sale, repaired elsewhere, or if the PCS barcode is removed/tampered.',
        'Under Warranty defective products are repaired within 21–42 business days.',
        'Out-of-warranty repairs may incur a fee.'
    ];
    const renderAccordionSection = (content, activeKey, setActiveKey, prefix)=>{
        const rows = [
            {
                key: 'warranty',
                title: isArabic ? 'سياسة الضمان' : 'Warranty Policy',
                subtitle: isArabic ? 'التغطية ومسؤوليات الخدمة' : 'Coverage and service responsibilities',
                body: content.warranty.text
            },
            {
                key: 'returns',
                title: isArabic ? 'الإرجاع والاستبدال' : 'Returns & Exchanges',
                subtitle: isArabic ? 'الأهلية، الحالة، والمدد الزمنية' : 'Eligibility, condition, and time limits',
                body: content.returns.text
            },
            {
                key: 'refunds',
                title: isArabic ? 'استرداد الأموال' : 'Refunds',
                subtitle: isArabic ? 'الموافقة، طريقة الدفع، والرسوم المطبقة' : 'Approval, payment method, and applicable fees',
                body: content.refunds.text
            }
        ];
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs space-y-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-start gap-3.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "1.9",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                className: "w-5 h-5",
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                        lineNumber: 225,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "m3.3 7 8.7 5 8.7-5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                        lineNumber: 226,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M12 22V12"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                        lineNumber: 227,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/about/AboutView.jsx",
                                lineNumber: 224,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 223,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-lg font-extrabold text-charcoal",
                                    children: prefix === 'brandNew' ? isArabic ? 'الأجهزة الجديدة' : 'Brand-New Devices' : isArabic ? 'الأجهزة المستعملة المضمونة' : 'Pre-Owned Devices'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 231,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-muted-text mt-0.5",
                                    children: prefix === 'brandNew' ? isArabic ? 'ضمان المصنع، الإرجاع، الاستبدال، والاسترداد' : 'Manufacturer warranty, returns, exchanges, and refunds' : isArabic ? 'ضمان محدود، الإرجاع، الاستبدال، والاسترداد' : 'Limited warranty, returns, exchanges, and refunds'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 236,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 230,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 222,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-3",
                    children: rows.map((row)=>{
                        const isOpen = activeKey === row.key;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-xl border border-slate-200/90 bg-white overflow-hidden transition-colors",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>setActiveKey(isOpen ? '' : row.key),
                                    "aria-expanded": isOpen,
                                    className: "w-full px-4 py-3.5 flex items-center justify-between gap-3 text-start hover:bg-slate-50/70 transition-colors cursor-pointer",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-9 h-9 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        strokeWidth: "1.9",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        className: "w-4 h-4",
                                                        "aria-hidden": "true",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 261,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "m9 12 2 2 4-4"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 262,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                                        lineNumber: 260,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 259,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "min-w-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-bold text-charcoal",
                                                            children: row.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 266,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs text-muted-text truncate",
                                                            children: row.subtitle
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 267,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 265,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 258,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            viewBox: "0 0 20 20",
                                            fill: "currentColor",
                                            className: `w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`,
                                            "aria-hidden": "true",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                fillRule: "evenodd",
                                                d: "M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z",
                                                clipRule: "evenodd"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                lineNumber: 276,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 270,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 252,
                                    columnNumber: 17
                                }, this),
                                isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "px-4 pb-4 pt-3 border-t border-slate-100 text-[13.5px] leading-relaxed text-slate-700",
                                    children: row.body
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 280,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, row.key, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 248,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 244,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/about/AboutView.jsx",
            lineNumber: 221,
            columnNumber: 7
        }, this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full bg-[#F8FAFC] min-h-screen py-6 sm:py-8 text-charcoal",
        dir: isArabic ? 'rtl' : 'ltr',
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-[1450px] mx-auto px-4 lg:px-6 space-y-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "relative overflow-hidden rounded-2xl bg-[#101318] text-white shadow-lg",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: "/banner/about.png",
                            alt: "Prestige Computers Showroom",
                            className: "absolute inset-0 h-full w-full object-cover object-center opacity-35"
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 297,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "absolute inset-0",
                            style: {
                                background: isArabic ? 'linear-gradient(to left, rgba(16,19,24,0.96) 40%, rgba(16,19,24,0.65) 100%)' : 'linear-gradient(to right, rgba(16,19,24,0.96) 40%, rgba(16,19,24,0.65) 100%)'
                            },
                            "aria-hidden": "true"
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 302,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative z-10 px-6 py-8 sm:px-10 sm:py-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap items-center justify-between gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[11px] font-bold uppercase tracking-[0.2em] text-action-red",
                                            children: isArabic ? 'من نحن والسياسات' : 'ABOUT & POLICIES'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 314,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "inline-flex items-center rounded-xl border border-white/15 bg-black/50 p-1 backdrop-blur-xs",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setLanguage('en'),
                                                    className: `px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${language === 'en' ? 'bg-action-red text-white' : 'text-white/80 hover:text-white'}`,
                                                    children: "English"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 320,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setLanguage('ar'),
                                                    className: `px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${language === 'ar' ? 'bg-action-red text-white' : 'text-white/80 hover:text-white'}`,
                                                    children: "العربية"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 329,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 319,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 313,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "mt-4 text-3xl sm:text-[44px] font-black leading-[1.1] tracking-tight",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block",
                                            children: isArabic ? 'عن برستيج كمبيوترز' : 'About Prestige Computers'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 342,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "block text-action-red",
                                            children: isArabic ? 'وسياساتنا المعتمدة' : '& Our Policies'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 343,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 341,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-4 max-w-xl text-sm sm:text-[15px] leading-relaxed text-white/80",
                                    children: isArabic ? 'كل ما تحتاج معرفته عن هويتنا، وطريقة عملنا، والسياسات التي تدعم مشترياتك.' : 'Everything you need to know about who we are, how we work, and the policies that support your purchase.'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 346,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-7 flex items-center gap-3.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-12 h-12 rounded-full bg-white/10 border border-white/25 p-1.5 flex items-center justify-center shrink-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: "/logo.png",
                                                alt: "PCS Seal",
                                                className: "w-full h-full object-contain"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                lineNumber: 354,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 353,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm sm:text-base font-extrabold text-white",
                                                    children: isArabic ? 'وجهتك المثلى للتسوق القيم' : 'The Ultimate Value Shopping Destination'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 357,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-white/70",
                                                    children: isArabic ? 'الأصالة، الثقة، والقيمة الاستثنائية.' : 'Authenticity, trust, and exceptional value.'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 360,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 356,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 352,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 312,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 296,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    "aria-label": isArabic ? 'أقسام الصفحة' : 'Page sections',
                    className: "rounded-2xl bg-white border border-slate-200/80 px-4 py-3 shadow-2xs flex flex-wrap items-center justify-center gap-2 sm:gap-2.5",
                    children: navPills.map((pill)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: `#${pill.id}`,
                            className: "px-4 py-2 rounded-full border border-slate-200/90 bg-white hover:border-action-red hover:text-action-red text-xs font-bold text-charcoal transition-colors",
                            children: isArabic ? pill.ar : pill.en
                        }, pill.id, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 374,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 369,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    id: "about-pcs",
                    className: "rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-2xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-6 space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[11px] font-bold uppercase tracking-[0.18em] text-action-red",
                                    children: isArabic ? 'من نحن' : 'WHO WE ARE'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 390,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-2xl sm:text-3xl font-black text-charcoal tracking-tight",
                                    children: isArabic ? 'موثوقون منذ عام 2020 في قطر' : 'Trusted Since 2020 in Qatar'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 393,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm sm:text-[15px] leading-relaxed text-slate-600",
                                    children: isArabic ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pcsPolicies$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pcsPolicies"].aboutUs.ar.content : __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$pcsPolicies$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pcsPolicies"].aboutUs.en.content
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 396,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 389,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5",
                            children: whoWeAreCards.map((card)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 sm:p-5 space-y-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center",
                                            children: card.icon
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 407,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            className: "text-sm sm:text-[15px] font-extrabold text-charcoal",
                                            children: card.title
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 410,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs leading-relaxed text-slate-600",
                                            children: card.desc
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 411,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, card.title, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 403,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 401,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 385,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                            id: "policy-centre",
                            className: "lg:col-span-6 rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-2xs space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[11px] font-bold uppercase tracking-[0.18em] text-action-red",
                                            children: isArabic ? 'مركز السياسات' : 'POLICY CENTRE'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 425,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "mt-1 text-xl sm:text-2xl font-black text-charcoal",
                                            children: isArabic ? 'مركز السياسات' : 'Policy Centre'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 428,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-1 text-xs sm:text-[13px] text-slate-600",
                                            children: isArabic ? 'وصول واضح لمعلومات الضمان والإرجاع والاسترداد والتوصيل والخدمة.' : 'Clear access to warranty, return, refund, delivery, and service information.'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 431,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 424,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "divide-y divide-slate-100",
                                    children: policyCentreLinks.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: item.target,
                                            onClick: item.onClick,
                                            className: "py-3.5 flex items-center justify-between gap-3 group hover:bg-slate-50/70 px-2 -mx-2 rounded-xl transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-3 min-w-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "w-9 h-9 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0",
                                                            children: item.icon
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 447,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "min-w-0",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-sm font-bold text-charcoal group-hover:text-action-red transition-colors",
                                                                    children: item.title
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                                    lineNumber: 451,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-xs text-muted-text truncate",
                                                                    children: item.desc
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                                    lineNumber: 454,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 450,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 446,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    viewBox: "0 0 20 20",
                                                    fill: "currentColor",
                                                    className: `w-4 h-4 text-slate-400 shrink-0 ${isArabic ? 'rotate-180' : ''}`,
                                                    "aria-hidden": "true",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        fillRule: "evenodd",
                                                        d: "M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z",
                                                        clipRule: "evenodd"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                                        lineNumber: 458,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 457,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, item.title, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 440,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 438,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 420,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-6 space-y-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    id: "terms-conditions",
                                    className: "rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-2xs space-y-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        strokeWidth: "2",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        className: "w-5 h-5",
                                                        "aria-hidden": "true",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 474,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                                x1: "12",
                                                                y1: "9",
                                                                x2: "12",
                                                                y2: "13"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 475,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                                                x1: "12",
                                                                y1: "17",
                                                                x2: "12.01",
                                                                y2: "17"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 476,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                                        lineNumber: 473,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 472,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-[11px] font-bold uppercase tracking-[0.18em] text-action-red",
                                                            children: isArabic ? 'الشروط والأحكام' : 'TERMS & CONDITIONS'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 480,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            className: "text-xl font-black text-charcoal",
                                                            children: isArabic ? 'الشروط والأحكام' : 'Terms & Conditions'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 483,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 479,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 471,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "space-y-2.5 text-[13px] leading-relaxed text-slate-700",
                                            children: termsPoints.map((point)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    className: "flex items-start gap-2.5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "mt-1.5 h-1.5 w-1.5 rounded-full bg-action-red shrink-0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 492,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: point
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 493,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, point, true, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 491,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 489,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "pt-3 border-t border-slate-100 text-xs text-slate-600 space-y-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: isArabic ? 'يسعدنا اختيارك لنا ونتطلع لخدمتك في المزيد من المشتريات!!' : 'We are honored to gain you as a customer and hope to serve you with many more purchases!!'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 499,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    children: isArabic ? 'الثقة والنزاهة والموثوقية في كل معاملة هي وعدنا لك.' : 'Trust, integrity, and reliability in every transaction are our promise to you.'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 504,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 498,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 467,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                                    id: "business-sales",
                                    className: "relative overflow-hidden rounded-2xl bg-[#101318] text-white p-6 sm:p-7 shadow-md",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: "/banner/storefront.png",
                                            alt: "Business & Procurement Services",
                                            className: "absolute inset-0 h-full w-full object-cover opacity-20"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 517,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative z-10 space-y-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-10 h-10 rounded-full bg-white/10 text-action-red flex items-center justify-center",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        strokeWidth: "2",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        className: "w-5 h-5",
                                                        "aria-hidden": "true",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                                x: "2",
                                                                y: "7",
                                                                width: "20",
                                                                height: "14",
                                                                rx: "2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 525,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 526,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                                        lineNumber: 524,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 523,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                            className: "text-xl sm:text-2xl font-black text-white",
                                                            children: isArabic ? 'خدمات الأعمال والمشتريات' : 'Business & Procurement Services'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 531,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "mt-1.5 text-xs sm:text-[13.5px] leading-relaxed text-white/80",
                                                            children: isArabic ? 'دعم التوريد والمشتريات للشركات والجهات الحكومية والتعليمية والفعاليات في جميع أنحاء قطر.' : 'Supply and procurement support for corporate, government, education, and event clients across Qatar.'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 534,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 530,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-semibold text-white/90",
                                                    children: [
                                                        isArabic ? 'توريد الكميات والطلبات الكبيرة' : 'Bulk supply & volume orders',
                                                        isArabic ? 'توريد معدات تكنولوجيا المعلومات' : 'IT equipment procurement',
                                                        isArabic ? 'دعم المشاريع والتجهيز' : 'Project & rollout support',
                                                        isArabic ? 'شبكة توزيع قوية' : 'Strong distribution network'
                                                    ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-2",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "h-1.5 w-1.5 rounded-full bg-action-red shrink-0"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                                    lineNumber: 549,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    children: item
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                                    lineNumber: 550,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, item, true, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 548,
                                                            columnNumber: 21
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 541,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "pt-1",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/contact",
                                                        className: "inline-flex min-h-11 items-center gap-2 rounded-xl bg-action-red hover:bg-[#a81228] px-5 text-xs sm:text-sm font-bold text-white transition-colors",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: isArabic ? 'تواصل مع مبيعات الشركات' : 'Talk to Business Sales'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 560,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "aria-hidden": "true",
                                                                children: isArabic ? '←' : '→'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 561,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                                        lineNumber: 556,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 555,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 522,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 513,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 466,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 418,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    id: "full-policy-details",
                    className: "rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-[11px] font-bold uppercase tracking-[0.18em] text-action-red",
                                    children: isArabic ? 'تفاصيل السياسات الكاملة' : 'FULL POLICY DETAILS'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 575,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "mt-1 text-2xl sm:text-3xl font-black text-charcoal",
                                    children: isArabic ? 'تفاصيل السياسات الكاملة' : 'Full Policy Details'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 578,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs sm:text-sm text-slate-600",
                                    children: isArabic ? 'شكراً جزيلاً لتسوقكم معنا.' : 'Thank you so much for shopping with us.'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 581,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 574,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 lg:grid-cols-2 gap-6 items-start",
                            children: [
                                renderAccordionSection(brandNewContent, openBrandNew, setOpenBrandNew, 'brandNew'),
                                renderAccordionSection(preOwnedContent, openPreOwned, setOpenPreOwned, 'preOwned')
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 586,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 570,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    id: "support-service",
                    className: "rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 shadow-2xs space-y-5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-xl sm:text-2xl font-black text-charcoal",
                                    children: isArabic ? 'هل تحتاج مساعدة؟' : 'Need Help?'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 598,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mt-1 text-xs sm:text-sm text-slate-600",
                                    children: isArabic ? 'فريقنا هنا لمساعدتك في أي استفسارات حول المنتجات والسياسات والضمان والخدمة.' : 'Our team is here to help with questions about products, policies, warranty, or service.'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 601,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 597,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$companyInfo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].phones.whatsappUrl,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "rounded-2xl border border-slate-200/90 bg-white hover:border-emerald-300 p-4 flex items-center justify-between gap-3 transition-colors group",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-10 h-10 rounded-full bg-emerald-50 text-[#15803D] flex items-center justify-center shrink-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "currentColor",
                                                        className: "w-5 h-5",
                                                        "aria-hidden": "true",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 618,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                                        lineNumber: 617,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 616,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "min-w-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-bold text-charcoal",
                                                            children: isArabic ? 'دعم واتساب' : 'WhatsApp Support'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 622,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs font-semibold text-[#15803D]",
                                                            children: isArabic ? 'تحدث مع فريقنا' : 'Chat with our team'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 623,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 621,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 615,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            className: "text-slate-400 group-hover:text-charcoal",
                                            children: isArabic ? '←' : '→'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 626,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 609,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "tel:+97466919155",
                                    className: "rounded-2xl border border-slate-200/90 bg-white hover:border-action-red/40 p-4 flex items-center justify-between gap-3 transition-colors group",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        strokeWidth: "2",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        className: "w-5 h-5",
                                                        "aria-hidden": "true",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 636,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                                        lineNumber: 635,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 634,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "min-w-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-bold text-charcoal",
                                                            children: isArabic ? 'الدعم الهاتفي' : 'Call Support'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 640,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs font-semibold text-action-red",
                                                            dir: "ltr",
                                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$companyInfo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].phones.whatsapp
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 641,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 639,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 633,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            className: "text-slate-400 group-hover:text-charcoal",
                                            children: isArabic ? '←' : '→'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 644,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 629,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: `mailto:${__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$companyInfo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].emails.qc}`,
                                    className: "rounded-2xl border border-slate-200/90 bg-white hover:border-action-red/40 p-4 flex items-center justify-between gap-3 transition-colors group",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        strokeWidth: "2",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        className: "w-5 h-5",
                                                        "aria-hidden": "true",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                                width: "20",
                                                                height: "16",
                                                                x: "2",
                                                                y: "4",
                                                                rx: "2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 654,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 655,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                                        lineNumber: 653,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 652,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "min-w-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-bold text-charcoal",
                                                            children: isArabic ? 'الدعم عبر البريد' : 'Email Support'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 659,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs font-semibold text-action-red truncate",
                                                            dir: "ltr",
                                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$companyInfo$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].emails.qc
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 660,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 658,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 651,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            className: "text-slate-400 group-hover:text-charcoal",
                                            children: isArabic ? '←' : '→'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 663,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 647,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/store-locator",
                                    className: "rounded-2xl border border-slate-200/90 bg-white hover:border-action-red/40 p-4 flex items-center justify-between gap-3 transition-colors group",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-10 h-10 rounded-full bg-rose-50 text-action-red flex items-center justify-center shrink-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        strokeWidth: "2",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        className: "w-5 h-5",
                                                        "aria-hidden": "true",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 673,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                cx: "12",
                                                                cy: "10",
                                                                r: "3"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/about/AboutView.jsx",
                                                                lineNumber: 674,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/about/AboutView.jsx",
                                                        lineNumber: 672,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 671,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "min-w-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-sm font-bold text-charcoal",
                                                            children: isArabic ? 'زيارة معرضنا' : 'Visit Our Store'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 678,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs font-semibold text-action-red truncate",
                                                            children: isArabic ? 'مول المرقاب، الدوحة' : 'Al Mirqab Mall, Doha'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                                            lineNumber: 679,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                                    lineNumber: 677,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 670,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            className: "text-slate-400 group-hover:text-charcoal",
                                            children: isArabic ? '←' : '→'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/about/AboutView.jsx",
                                            lineNumber: 684,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/about/AboutView.jsx",
                                    lineNumber: 666,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/about/AboutView.jsx",
                            lineNumber: 608,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/about/AboutView.jsx",
                    lineNumber: 593,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/about/AboutView.jsx",
            lineNumber: 294,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/about/AboutView.jsx",
        lineNumber: 293,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=src_de884f22._.js.map