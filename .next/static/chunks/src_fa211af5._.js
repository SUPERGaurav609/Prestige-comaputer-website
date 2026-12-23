(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/product-details/ProductBreadcrumbs.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductBreadcrumbs
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function ProductBreadcrumbs(param) {
    let { category = '', categorySlug = '', brand = '', productName = '' } = param;
    _s();
    const { isArabic } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const catLower = (category || '').toLowerCase().trim();
    const categoryAr = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORY_TRANSLATIONS"] && __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CATEGORY_TRANSLATIONS"][catLower] || category;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        "aria-label": "Breadcrumb",
        className: "py-2.5 text-[12.5px] text-muted-text",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
            className: "flex items-center flex-wrap gap-1.5 sm:gap-2",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    className: "flex items-center gap-1.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "hover:text-action-red transition-colors flex items-center gap-1",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 20 20",
                                    fill: "currentColor",
                                    className: "w-3.5 h-3.5 text-muted-text",
                                    "aria-hidden": "true",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        fillRule: "evenodd",
                                        d: "M9.293 2.293a1 1 0 0 1 1.414 0l7 7A1 1 0 0 1 17 11h-1v6a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-6H3a1 1 0 0 1-.707-1.707l7-7Z",
                                        clipRule: "evenodd"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                                        lineNumber: 31,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                                    lineNumber: 25,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: isArabic ? 'الرئيسية' : 'Home'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                                    lineNumber: 37,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                            lineNumber: 21,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-muted-text rtl:rotate-180 inline-block",
                            children: ">"
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                            lineNumber: 39,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this),
                category && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    className: "flex items-center gap-1.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/products?category=".concat(encodeURIComponent(categorySlug || category.toLowerCase())),
                            className: "hover:text-action-red transition-colors",
                            children: isArabic ? categoryAr : category
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                            lineNumber: 44,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-muted-text rtl:rotate-180 inline-block",
                            children: ">"
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                            lineNumber: 50,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                    lineNumber: 43,
                    columnNumber: 9
                }, this),
                brand && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    className: "flex items-center gap-1.5",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/products?brand=".concat(encodeURIComponent(brand)),
                            className: "hover:text-action-red transition-colors",
                            children: brand
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                            lineNumber: 56,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-muted-text rtl:rotate-180 inline-block",
                            children: ">"
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                            lineNumber: 62,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                    lineNumber: 55,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                    className: "font-semibold text-charcoal truncate max-w-[240px] sm:max-w-none",
                    "aria-current": "page",
                    children: productName
                }, void 0, false, {
                    fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
                    lineNumber: 66,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
            lineNumber: 19,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/product-details/ProductBreadcrumbs.jsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_s(ProductBreadcrumbs, "QewEaOQhQK7ygwiy5a8mxH/g0mk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = ProductBreadcrumbs;
var _c;
__turbopack_context__.k.register(_c, "ProductBreadcrumbs");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/product-details/ProductGallery.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductGallery
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/productApi.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function ProductGallery(param) {
    let { product } = param;
    var _product_images;
    _s();
    const { isArabic } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [activeImageIndex, setActiveImageIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isZoomed, setIsZoomed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const rawList = (product === null || product === void 0 ? void 0 : (_product_images = product.images) === null || _product_images === void 0 ? void 0 : _product_images.length) ? product.images : (product === null || product === void 0 ? void 0 : product.image) ? [
        product.image
    ] : [];
    const uploadedUrls = rawList.map((img)=>typeof img === 'string' ? img : (img === null || img === void 0 ? void 0 : img.url) || '').filter(Boolean).map(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductImageUrl"]);
    const viewsList = uploadedUrls;
    const totalViewsCount = viewsList.length;
    const handlePrev = ()=>{
        setActiveImageIndex((prev)=>prev === 0 ? totalViewsCount - 1 : prev - 1);
    };
    const handleNext = ()=>{
        setActiveImageIndex((prev)=>prev === totalViewsCount - 1 ? 0 : prev + 1);
    };
    const productName = (product === null || product === void 0 ? void 0 : product.name) || (product === null || product === void 0 ? void 0 : product.title) || 'Product';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#F8F9FB] rounded-2xl p-4 sm:p-6 relative flex flex-col items-center justify-center min-h-[340px] sm:min-h-[440px] select-none group",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setIsZoomed((z)=>!z),
                        title: isArabic ? 'تكبير الصورة' : 'Expand view',
                        className: "absolute top-3.5 right-3.5 rtl:right-auto rtl:left-3.5 z-10 min-h-11 min-w-11 rounded-full border border-border text-muted-text hover:text-charcoal hover:border-charcoal/30 bg-white/95 shadow-2xs flex items-center justify-center transition-colors cursor-pointer",
                        "aria-label": isArabic ? 'تكبير الصورة' : 'Expand view',
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 20 20",
                            fill: "currentColor",
                            className: "w-4 h-4",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                fillRule: "evenodd",
                                d: "M3 4.25A1.25 1.25 0 0 1 4.25 3h3.5a.75.75 0 0 1 0 1.5H4.5v3.25a.75.75 0 0 1-1.5 0v-3.5Zm12.75-.75a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0V4.5h-3.25a.75.75 0 0 1 0-1.5h3.5ZM4.5 15.5H7.75a.75.75 0 0 1 0 1.5h-3.5A1.25 1.25 0 0 1 3 15.75v-3.5a.75.75 0 0 1 1.5 0v3.25Zm11 0v-3.25a.75.75 0 0 1 1.5 0v3.5A1.25 1.25 0 0 1 15.75 17h-3.5a.75.75 0 0 1 0-1.5h3.25Z",
                                clipRule: "evenodd"
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                                lineNumber: 49,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                            lineNumber: 48,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    totalViewsCount > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handlePrev,
                        "aria-label": isArabic ? 'الصورة السابقة' : 'Previous view',
                        className: "absolute left-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-full bg-white/95 border border-border/80 shadow-xs hover:border-charcoal hover:text-charcoal text-muted-text flex items-center justify-center transition-all cursor-pointer z-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 20 20",
                            fill: "currentColor",
                            className: "w-5 h-5",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                fillRule: "evenodd",
                                d: "M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z",
                                clipRule: "evenodd"
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                                lineNumber: 66,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                            lineNumber: 65,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                        lineNumber: 59,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-full max-w-[440px] mx-auto flex items-center justify-center relative min-h-[280px] sm:min-h-[340px] px-8",
                        children: viewsList[activeImageIndex] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: viewsList[activeImageIndex],
                                    alt: "".concat(productName, " view ").concat(activeImageIndex + 1),
                                    className: "w-full max-h-[340px] object-contain transition-transform duration-300 ".concat(isZoomed ? 'scale-125' : ''),
                                    onError: (e)=>{
                                        var _e_currentTarget_parentElement;
                                        e.currentTarget.style.display = 'none';
                                        const fallback = (_e_currentTarget_parentElement = e.currentTarget.parentElement) === null || _e_currentTarget_parentElement === void 0 ? void 0 : _e_currentTarget_parentElement.querySelector('.gallery-photo-fallback');
                                        if (fallback) fallback.style.display = 'flex';
                                    }
                                }, void 0, false, {
                                    fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                                    lineNumber: 75,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "gallery-photo-fallback hidden absolute inset-0 items-center justify-center text-sm text-muted-text",
                                    children: isArabic ? 'الصورة غير متاحة' : 'This product photo is unavailable'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                                    lineNumber: 85,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "px-6 text-center text-sm text-muted-text",
                            children: isArabic ? "لا تتوفر صور لهذا المنتج: ".concat(productName) : "No product photos are available for ".concat(productName, ".")
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                            lineNumber: 90,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this),
                    totalViewsCount > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleNext,
                        "aria-label": isArabic ? 'الصورة التالية' : 'Next view',
                        className: "absolute right-3 top-1/2 -translate-y-1/2 min-h-11 min-w-11 rounded-full bg-white/95 border border-border/80 shadow-xs hover:border-charcoal hover:text-charcoal text-muted-text flex items-center justify-center transition-all cursor-pointer z-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 20 20",
                            fill: "currentColor",
                            className: "w-5 h-5",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                fillRule: "evenodd",
                                d: "M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z",
                                clipRule: "evenodd"
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                                lineNumber: 105,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                            lineNumber: 104,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                        lineNumber: 98,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            totalViewsCount > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-center sm:justify-start gap-2.5 overflow-x-auto pb-1",
                children: viewsList.map((url, idx)=>{
                    const isActive = activeImageIndex === idx;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setActiveImageIndex(idx),
                        "aria-label": "".concat(productName, " thumbnail ").concat(idx + 1),
                        className: "w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-xl border p-1.5 bg-[#F8F9FB] overflow-hidden transition-all cursor-pointer ".concat(isActive ? 'border-charcoal ring-2 ring-charcoal/15 bg-white shadow-xs' : 'border-border hover:border-muted-text'),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: url,
                            alt: "".concat(productName, " view ").concat(idx + 1),
                            className: "w-full h-full object-contain",
                            onError: (e)=>{
                                e.currentTarget.style.display = 'none';
                            }
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                            lineNumber: 128,
                            columnNumber: 17
                        }, this)
                    }, idx, false, {
                        fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                        lineNumber: 117,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/product-details/ProductGallery.jsx",
                lineNumber: 113,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/product-details/ProductGallery.jsx",
        lineNumber: 37,
        columnNumber: 5
    }, this);
}
_s(ProductGallery, "68UUNbtfi+Wk1zzNwtldimlS4Wg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = ProductGallery;
var _c;
__turbopack_context__.k.register(_c, "ProductGallery");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/utils/whatsapp.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Helper to generate official Prestige Computers Qatar WhatsApp inquiry link
 * Hotline: +974 6691 9155
 */ __turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "getWhatsAppInquiryUrl",
    ()=>getWhatsAppInquiryUrl
]);
function getWhatsAppInquiryUrl(product) {
    const phone = '97466919155';
    const name = (product === null || product === void 0 ? void 0 : product.name) || (product === null || product === void 0 ? void 0 : product.title) || 'Computer System';
    const stockCode = (product === null || product === void 0 ? void 0 : product.stockCode) || (product === null || product === void 0 ? void 0 : product.sku) || (product === null || product === void 0 ? void 0 : product.reference);
    const sku = stockCode ? " (Ref: ".concat(stockCode, ")") : '';
    const price = (product === null || product === void 0 ? void 0 : product.price) ? " at QAR ".concat(Number(product.price).toLocaleString()) : '';
    const link = (product === null || product === void 0 ? void 0 : product.productLink) ? " Product link: ".concat(product.productLink, ".") : '';
    const message = "Hello Prestige Computers Doha, I am inquiring about ".concat(name).concat(sku).concat(price, ".").concat(link, " Is this item available in stock at Al-Mirqab Mall showroom?");
    return "https://wa.me/".concat(phone, "?text=").concat(encodeURIComponent(message));
}
const __TURBOPACK__default__export__ = getWhatsAppInquiryUrl;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/product-details/ProductConfigurator.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ProductSpecificationTable",
    ()=>ProductSpecificationTable,
    "default",
    ()=>ProductConfigurator
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$formatCurrency$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/formatCurrency.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/productApi.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$whatsapp$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/whatsapp.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
const normalizeSpecKey = (value)=>String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
function ProductSpecificationTable(param) {
    let { product = {} } = param;
    _s();
    const { isArabic } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const saleReady = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isProductReadyForSale"])(product);
    const specs = product.specs || {};
    const customSpecs = Array.isArray(product.customSpecs) ? product.customSpecs : [];
    const category = "".concat(product.categorySlug || '', " ").concat(product.category || '').toLowerCase();
    const isLaptop = category.includes('laptop');
    const isMonitor = category.includes('monitor');
    const isAccessory = [
        'accessor',
        'keyboard',
        'mouse',
        'mice',
        'charger',
        'bag',
        'cable'
    ].some((key)=>category.includes(key));
    const isDesktop = [
        'desktop',
        'computer',
        'gaming',
        'workstation',
        'pc'
    ].some((key)=>category.includes(key));
    const missingValue = isArabic ? 'يرجى التواصل مع المتجر للتأكيد' : 'Contact the store to confirm';
    const customValue = function() {
        for(var _len = arguments.length, keys = new Array(_len), _key = 0; _key < _len; _key++){
            keys[_key] = arguments[_key];
        }
        var _customSpecs_find;
        const wanted = keys.map(normalizeSpecKey);
        return ((_customSpecs_find = customSpecs.find((entry)=>wanted.includes(normalizeSpecKey(entry.key)))) === null || _customSpecs_find === void 0 ? void 0 : _customSpecs_find.value) || '';
    };
    const joinValues = function() {
        for(var _len = arguments.length, values = new Array(_len), _key = 0; _key < _len; _key++){
            values[_key] = arguments[_key];
        }
        return [
            ...new Set(values.filter(Boolean))
        ].join(' · ');
    };
    const computerRows = [
        [
            'CPU model',
            'طراز المعالج',
            specs.cpu || specs.processor || customValue('CPU', 'Processor', 'CPU model')
        ],
        [
            'GPU & VRAM',
            'بطاقة الرسومات وذاكرتها',
            specs.graphics || customValue('GPU', 'Graphics', 'GPU & VRAM')
        ],
        [
            'RAM type & speed',
            'نوع وسرعة الذاكرة',
            joinValues(specs.ram, specs.ramType, specs.ramSpeed) || customValue('RAM', 'Memory', 'RAM type & speed')
        ],
        [
            'Storage type & capacity',
            'نوع وسعة التخزين',
            joinValues(specs.storage, specs.storageType, specs.storageCapacity) || customValue('Storage', 'Storage type & capacity')
        ],
        [
            'Ports',
            'المنافذ',
            specs.ports || customValue('Ports')
        ],
        [
            'Connectivity',
            'الاتصال',
            specs.connectivity || customValue('Connectivity')
        ],
        [
            'OS edition',
            'إصدار نظام التشغيل',
            specs.os || customValue('OS', 'Operating system', 'OS edition')
        ]
    ];
    const laptopRows = [
        ...computerRows,
        [
            'Screen size',
            'حجم الشاشة',
            specs.screenSize || customValue('Screen size') || specs.display
        ],
        [
            'Resolution',
            'الدقة',
            specs.resolution || customValue('Resolution')
        ],
        [
            'Refresh rate',
            'معدل التحديث',
            specs.refreshRate || customValue('Refresh rate')
        ],
        [
            'Keyboard',
            'لوحة المفاتيح',
            specs.keyboard || customValue('Keyboard')
        ],
        [
            'Battery',
            'البطارية',
            specs.battery || customValue('Battery')
        ],
        [
            'Weight',
            'الوزن',
            specs.weight || customValue('Weight')
        ]
    ];
    const monitorRows = [
        [
            'Panel type',
            'نوع اللوحة',
            specs.panelType || customValue('Panel', 'Panel type')
        ],
        [
            'Screen size',
            'حجم الشاشة',
            specs.screenSize || customValue('Screen size') || specs.display
        ],
        [
            'Resolution',
            'الدقة',
            specs.resolution || customValue('Resolution')
        ],
        [
            'Refresh rate',
            'معدل التحديث',
            specs.refreshRate || customValue('Refresh rate')
        ],
        [
            'Inputs',
            'المداخل',
            specs.inputs || customValue('Inputs')
        ]
    ];
    const accessoryRows = [
        [
            'Connectors',
            'الموصلات',
            specs.connectors || customValue('Connectors', 'Connector')
        ],
        [
            'Compatibility',
            'التوافق',
            specs.compatibility || customValue('Compatibility')
        ],
        [
            'Dimensions',
            'الأبعاد',
            specs.dimensions || customValue('Dimensions')
        ],
        [
            'Included items',
            'المحتويات المرفقة',
            specs.includedItems || customValue('Included items', 'Box contents')
        ]
    ];
    const desktopRows = [
        ...computerRows,
        [
            'Motherboard',
            'اللوحة الأم',
            specs.motherboard || customValue('Motherboard')
        ],
        [
            'Power supply',
            'مزود الطاقة',
            specs.psu || customValue('PSU', 'Power supply')
        ],
        [
            'Case',
            'الصندوق',
            specs.case || customValue('Case')
        ],
        [
            'Cooling',
            'التبريد',
            specs.cooling || customValue('Cooling')
        ]
    ];
    const rows = isAccessory ? accessoryRows : isMonitor ? monitorRows : isLaptop ? laptopRows : isDesktop ? desktopRows : computerRows;
    const knownCustomKeys = new Set([
        'cpu',
        'processor',
        'cpumodel',
        'gpu',
        'graphics',
        'gpuvram',
        'ram',
        'memory',
        'ramtypespeed',
        'storage',
        'storagetypecapacity',
        'storagetype',
        'storagecapacity',
        'ports',
        'connectivity',
        'os',
        'operatingsystem',
        'osedition',
        'screensize',
        'resolution',
        'refreshrate',
        'keyboard',
        'battery',
        'weight',
        'panel',
        'paneltype',
        'inputs',
        'connector',
        'connectors',
        'compatibility',
        'dimensions',
        'includeditems',
        'boxcontents',
        'motherboard',
        'psu',
        'powersupply',
        'case',
        'cooling'
    ]);
    rows.forEach((param)=>{
        let [label] = param;
        return knownCustomKeys.add(normalizeSpecKey(label));
    });
    const additionalRows = customSpecs.filter((entry)=>entry.key && entry.value && !knownCustomKeys.has(normalizeSpecKey(entry.key)));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        dir: isArabic ? 'rtl' : 'ltr',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-2.5 mb-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-1.5 h-6 rounded-full bg-action-red shrink-0",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-xl sm:text-2xl font-bold text-charcoal tracking-tight",
                        children: isArabic ? 'المواصفات الكاملة' : 'Full Specifications'
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "overflow-hidden rounded-xl border border-border",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "product-specs w-full border-collapse text-sm",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                        children: [
                            rows.map((param, idx)=>{
                                let [label, labelAr, value] = param;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "border-b border-border last:border-b-0 ".concat(idx % 2 === 0 ? 'bg-[#F8F9FB]' : 'bg-white'),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            scope: "row",
                                            className: "w-[38%] px-4 py-3.5 text-start align-top font-semibold text-muted-text",
                                            children: isArabic ? labelAr : label
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                            lineNumber: 95,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5 text-charcoal font-medium break-words",
                                            dir: "auto",
                                            children: saleReady ? value || missingValue : missingValue
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                            lineNumber: 98,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, label, true, {
                                    fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                    lineNumber: 94,
                                    columnNumber: 15
                                }, this);
                            }),
                            additionalRows.map((entry, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "border-b border-border last:border-b-0 ".concat((rows.length + idx) % 2 === 0 ? 'bg-[#F8F9FB]' : 'bg-white'),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                            scope: "row",
                                            className: "w-[38%] px-4 py-3.5 text-start align-top font-semibold text-muted-text",
                                            children: entry.key
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                            lineNumber: 105,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "px-4 py-3.5 text-charcoal font-medium break-words",
                                            dir: "auto",
                                            children: saleReady ? entry.value : missingValue
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                            lineNumber: 106,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, entry.key, true, {
                                    fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                    lineNumber: 104,
                                    columnNumber: 15
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 92,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                    lineNumber: 91,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                lineNumber: 90,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
        lineNumber: 83,
        columnNumber: 5
    }, this);
}
_s(ProductSpecificationTable, "QewEaOQhQK7ygwiy5a8mxH/g0mk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = ProductSpecificationTable;
function ProductConfigurator(param) {
    let { product = {} } = param;
    var _product_description;
    _s1();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { isArabic } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const { addToCart, buyNow, wishlistIds, toggleWishlist } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const [quantity, setQuantity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [added, setAdded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [copiedLink, setCopiedLink] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showPrePurchase, setShowPrePurchase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [productLink, setProductLink] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductConfigurator.useEffect": ()=>{
            setProductLink("".concat(window.location.origin, "/products/").concat(encodeURIComponent(product.slug || product.id || '')));
        }
    }["ProductConfigurator.useEffect"], [
        product.slug,
        product.id
    ]);
    var _product_price;
    const price = Number((_product_price = product.price) !== null && _product_price !== void 0 ? _product_price : 0);
    var _product_stock;
    const stock = Number((_product_stock = product.stock) !== null && _product_stock !== void 0 ? _product_stock : 0);
    const maxQty = Math.min(5, Math.max(1, stock));
    const inStock = stock > 0 && product.inStock !== false && price > 0;
    const canPurchase = inStock && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isProductReadyForSale"])(product);
    const stockCode = product.stockCode || product.sku || product.reference || '';
    const specs = product.specs || {};
    const productId = product.slug || product._id || product.id || stockCode;
    const isWishlisted = wishlistIds === null || wishlistIds === void 0 ? void 0 : wishlistIds.includes(productId);
    const exactItem = {
        id: productId,
        name: product.name || product.title,
        price,
        image: product.image,
        stock,
        stockCode: product.stockCode || product.sku || '',
        sku: product.sku || product.stockCode || '',
        specs,
        condition: product.condition,
        quantity
    };
    const handleAdd = ()=>{
        if (!canPurchase) return;
        if (addToCart(exactItem) !== false) {
            setAdded(true);
            setTimeout(()=>setAdded(false), 1800);
        }
    };
    const handleBuyNow = ()=>{
        if (!canPurchase) return;
        if (buyNow(exactItem)) router.push('/checkout');
    };
    const handleShare = async ()=>{
        var _navigator, _navigator1;
        const shareUrl = productLink || (("TURBOPACK compile-time truthy", 1) ? window.location.href : "TURBOPACK unreachable");
        if ((_navigator = navigator) === null || _navigator === void 0 ? void 0 : _navigator.share) {
            try {
                await navigator.share({
                    title: product.name || product.title,
                    url: shareUrl
                });
                return;
            } catch (e) {
            // Fall through to clipboard
            }
        }
        if (((_navigator1 = navigator) === null || _navigator1 === void 0 ? void 0 : _navigator1.clipboard) && shareUrl) {
            await navigator.clipboard.writeText(shareUrl);
            setCopiedLink(true);
            setTimeout(()=>setCopiedLink(false), 1800);
        }
    };
    const notProvided = isArabic ? 'يُرجى التأكيد مع المتجر قبل الطلب' : 'Confirm with the store before ordering';
    const conditionLabel = product.condition === 'Brand-New' ? isArabic ? 'جديد' : 'Brand-New' : product.condition === 'Pre-Owned' ? isArabic ? 'مستعمل مضمون' : 'Pre-Owned' : notProvided;
    const prePurchaseRows = [
        [
            isArabic ? 'رمز المخزون' : 'Stock code',
            stockCode || notProvided
        ],
        [
            isArabic ? 'الحالة والدرجة' : 'Condition / grade',
            [
                conditionLabel,
                product.preOwnedGrade
            ].filter(Boolean).join(' · ') || notProvided
        ],
        [
            isArabic ? 'حالة الفحص' : 'Tested condition',
            product.testedCondition || notProvided
        ],
        [
            isArabic ? 'العيوب المعروفة' : 'Known defects',
            product.knownDefects || notProvided
        ],
        [
            isArabic ? 'محتويات الصندوق' : 'Box contents',
            product.boxContents || notProvided
        ],
        [
            isArabic ? 'مزود الضمان ومدته' : 'Warranty provider / duration',
            product.warrantyProvider && product.warranty ? "".concat(product.warrantyProvider, " · ").concat(product.warranty) : notProvided
        ],
        [
            isArabic ? 'الإرجاع والاستبدال' : 'Returns / exchanges',
            product.returnsTerms || notProvided
        ],
        [
            isArabic ? 'التوصيل والفحص' : 'Delivery / inspection',
            product.deliveryTerms || (isArabic ? 'تظهر رسوم ومدة التوصيل حسب المنطقة عند إتمام الطلب.' : 'Area-specific delivery fee and window are shown at checkout.')
        ]
    ];
    const productDescription = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isProductReadyForSale"])(product) && ((_product_description = product.description) === null || _product_description === void 0 ? void 0 : _product_description.trim()) ? product.description.trim() : isArabic ? 'لم يتوفر وصف موثق لهذا المنتج. يرجى التواصل مع المتجر لتأكيد مدى ملاءمته ومعلوماته قبل الطلب.' : 'A verified description is not available for this item. Contact the store to confirm its suitability and product details before ordering.';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-5",
        dir: isArabic ? 'rtl' : 'ltr',
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    product.brand && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-2.5",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "/products?brand=".concat(encodeURIComponent(product.brand)),
                            className: "inline-flex items-center px-3 py-1 rounded-md bg-[#FBBF24] hover:bg-[#F59E0B] text-charcoal text-xs font-bold tracking-wide transition-colors",
                            children: isArabic ? "متجر ".concat(product.brand) : "Visit ".concat(product.brand, " Store")
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                            lineNumber: 214,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 213,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-2xl sm:text-[28px] font-bold text-charcoal leading-[1.28] tracking-tight",
                        children: product.name || product.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 222,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-2.5 text-[14.5px] leading-relaxed text-muted-text",
                        children: productDescription
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 225,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                lineNumber: 211,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center gap-3 text-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1.5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-muted-text",
                                children: isArabic ? 'التوفر:' : 'Available:'
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 233,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "font-bold ".concat(inStock ? 'text-success-green' : 'text-action-red'),
                                children: inStock ? isArabic ? "متوفر (".concat(stock, ")") : "In stock (".concat(stock, ")") : isArabic ? 'غير متوفر' : 'Out of stock'
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 234,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 232,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setShowPrePurchase((prev)=>!prev),
                        className: "min-h-8 px-3.5 py-1 rounded-md bg-[#F43F5E] hover:bg-[#E11D48] text-white text-[11px] font-extrabold uppercase tracking-wider transition-colors cursor-pointer",
                        children: isArabic ? 'حالة المخزون والضمان' : 'STOCK AVAILABILITY'
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 241,
                        columnNumber: 9
                    }, this),
                    stockCode && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex items-center px-2.5 py-1 rounded-md bg-soft-grey border border-border text-xs font-semibold text-charcoal",
                        children: isArabic ? "الرمز: ".concat(stockCode) : "Ref: ".concat(stockCode)
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 250,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                lineNumber: 231,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-1",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-3xl sm:text-[34px] font-extrabold text-charcoal tracking-tight",
                    dir: "ltr",
                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$formatCurrency$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(price, isArabic)
                }, void 0, false, {
                    fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                    lineNumber: 258,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                lineNumber: 257,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-xl border border-[#E0E7FF] bg-[#F5F7FF] p-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>setShowPrePurchase((prev)=>!prev),
                        className: "w-full flex items-center justify-between gap-3 text-start cursor-pointer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center gap-2 text-sm font-bold text-charcoal",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: conditionLabel
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                                lineNumber: 272,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-muted-text",
                                                children: "·"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                                lineNumber: 273,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[#4338CA]",
                                                children: product.warrantyProvider && product.warranty ? "".concat(product.warrantyProvider, " (").concat(product.warranty, ")") : isArabic ? 'يرجى تأكيد الضمان مع المتجر' : 'Confirm warranty with store'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                                lineNumber: 274,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 271,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-muted-text",
                                        children: isArabic ? 'اضغط لعرض تفاصيل الفحص، محتويات الصندوق، وشروط الإرجاع والتوصيل.' : 'Click to view tested condition, box contents, return terms, and Doha showroom pickup details.'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 280,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 270,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 20 20",
                                fill: "currentColor",
                                className: "w-5 h-5 text-muted-text shrink-0 transition-transform ".concat(showPrePurchase ? 'rotate-180' : ''),
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    fillRule: "evenodd",
                                    d: "M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z",
                                    clipRule: "evenodd"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                    lineNumber: 292,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 286,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 265,
                        columnNumber: 9
                    }, this),
                    showPrePurchase && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                        className: "mt-3.5 pt-3.5 border-t border-[#E0E7FF] grid gap-2 text-xs sm:text-[13px]",
                        children: prePurchaseRows.map((param)=>{
                            let [label, value] = param;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 sm:grid-cols-[175px_1fr] gap-0.5 sm:gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                        className: "font-semibold text-muted-text",
                                        children: label
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 300,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                        className: "text-charcoal break-words",
                                        children: value
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 301,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, label, true, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 299,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 297,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                lineNumber: 264,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: "block text-xs font-semibold text-muted-text mb-2",
                        children: isArabic ? 'الكمية' : 'Quantity'
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 310,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex flex-wrap items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "inline-flex items-center rounded-full border border-border bg-white px-1.5 h-12",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setQuantity((q)=>Math.max(1, q - 1)),
                                        disabled: quantity <= 1,
                                        "aria-label": isArabic ? 'تقليل الكمية' : 'Decrease quantity',
                                        className: "w-9 h-9 rounded-full flex items-center justify-center text-charcoal hover:bg-soft-grey disabled:opacity-40 cursor-pointer transition-colors",
                                        children: "−"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 316,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "w-8 text-center text-sm font-bold text-charcoal select-none",
                                        children: quantity
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 325,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setQuantity((q)=>Math.min(maxQty, q + 1)),
                                        disabled: quantity >= maxQty,
                                        "aria-label": isArabic ? 'زيادة الكمية' : 'Increase quantity',
                                        className: "w-9 h-9 rounded-full flex items-center justify-center text-charcoal hover:bg-soft-grey disabled:opacity-40 cursor-pointer transition-colors",
                                        children: "+"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 328,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 315,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: handleAdd,
                                disabled: !canPurchase,
                                className: "flex-1 min-w-[140px] h-12 px-6 rounded-full bg-gradient-to-r from-[#FBBF24] to-[#F59E0B] hover:from-[#F59E0B] hover:to-[#D97706] text-charcoal text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm hover:shadow-md active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2.1",
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        className: "w-4 h-4",
                                        "aria-hidden": "true",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "9",
                                                cy: "20",
                                                r: "1.4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                                lineNumber: 347,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "17",
                                                cy: "20",
                                                r: "1.4"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                                lineNumber: 348,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M2.5 4h2.5l2.2 10.2a1.5 1.5 0 0 0 1.46 1.2h8.84a1.5 1.5 0 0 0 1.45-1.13L20.5 7.5H6.2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                                lineNumber: 349,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 346,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: added ? isArabic ? 'تمت الإضافة' : 'Added' : isArabic ? 'أضف إلى السلة' : 'Add to Cart'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 351,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 340,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: handleBuyNow,
                                disabled: !canPurchase,
                                className: "flex-1 min-w-[140px] h-12 px-6 rounded-full bg-gradient-to-r from-[#1E293B] to-[#0F172A] hover:from-action-red hover:to-[#9F1239] text-white text-sm font-bold inline-flex items-center justify-center shadow-sm hover:shadow-md active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
                                children: isArabic ? 'اشتري الآن' : 'Buy it now'
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 355,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 313,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                lineNumber: 309,
                columnNumber: 7
            }, this),
            inStock && !canPurchase && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                role: "status",
                className: "text-sm text-muted-text bg-soft-grey border border-border rounded-xl px-4 py-3",
                children: isArabic ? 'هذا المنتج غير متاح للطلب عبر الإنترنت حتى يتم التحقق من الصور والحالة والضمان وشروط الإرجاع. يمكنك الاستفسار عبر واتساب.' : 'This item cannot be ordered online until its photos, condition, warranty, and return terms are verified. You can enquire on WhatsApp.'
            }, void 0, false, {
                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                lineNumber: 367,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-2 border-t border-border/80 space-y-1.5 text-sm text-muted-text",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: product.deliveryTerms || (isArabic ? 'تتوفر خدمة الاستلام من معرض المرقاب مول أو التوصيل داخل الدوحة (تظهر الرسوم عند إتمام الطلب).' : 'Available for Al-Mirqab Mall showroom pickup or Doha delivery (area fee shown at checkout).')
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 376,
                        columnNumber: 9
                    }, this),
                    product.returnsTerms && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-muted-text",
                        children: product.returnsTerms
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 382,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                lineNumber: 375,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center gap-4 pt-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: ()=>toggleWishlist === null || toggleWishlist === void 0 ? void 0 : toggleWishlist(productId),
                        className: "min-h-11 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors cursor-pointer ".concat(isWishlisted ? 'text-action-red' : 'text-charcoal hover:text-action-red'),
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 24 24",
                                fill: isWishlisted ? 'currentColor' : 'none',
                                stroke: "currentColor",
                                strokeWidth: "2",
                                className: "w-4 h-4",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M12 20.4s-7.5-4.8-9.3-9.3C1.4 7.8 3.6 4.5 7.1 4.5c2 0 3.7 1.1 4.9 2.7 1.2-1.6 2.9-2.7 4.9-2.7 3.5 0 5.7 3.3 4.4 6.6-1.8 4.5-9.3 9.3-9.3 9.3Z"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                    lineNumber: 396,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 395,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: isWishlisted ? isArabic ? 'في المفضلة' : 'Wishlisted' : isArabic ? 'أضف للمفضلة' : 'Wishlist'
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 398,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 388,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleShare,
                        className: "min-h-11 inline-flex items-center gap-1.5 text-sm font-semibold text-charcoal hover:text-action-red transition-colors cursor-pointer",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                className: "w-4 h-4",
                                "aria-hidden": "true",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "18",
                                        cy: "5",
                                        r: "3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 407,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "6",
                                        cy: "12",
                                        r: "3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 408,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                        cx: "18",
                                        cy: "19",
                                        r: "3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 409,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "8.59",
                                        y1: "13.51",
                                        x2: "15.42",
                                        y2: "17.49"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 410,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                        x1: "15.41",
                                        y1: "6.51",
                                        x2: "8.59",
                                        y2: "10.49"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                        lineNumber: 411,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 406,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: copiedLink ? isArabic ? 'تم النسخ' : 'Link copied' : isArabic ? 'مشاركة' : 'Share'
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                                lineNumber: 413,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 401,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$whatsapp$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getWhatsAppInquiryUrl"])({
                            ...product,
                            stockCode,
                            productLink
                        }),
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "min-h-11 inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#166534] underline decoration-[#22C55E] underline-offset-4",
                        children: isArabic ? 'اسأل عبر واتساب عن هذا الكود' : 'Ask on WhatsApp about this stock code'
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                        lineNumber: 416,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
                lineNumber: 387,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/product-details/ProductConfigurator.jsx",
        lineNumber: 209,
        columnNumber: 5
    }, this);
}
_s1(ProductConfigurator, "b49Je4FCMMNWyeC41H9EoRMrHk8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c1 = ProductConfigurator;
var _c, _c1;
__turbopack_context__.k.register(_c, "ProductSpecificationTable");
__turbopack_context__.k.register(_c1, "ProductConfigurator");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/product-details/ProductRecommendations.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductRecommendations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/productApi.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$formatCurrency$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/formatCurrency.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function ProductRecommendations(param) {
    let { relatedProducts = [] } = param;
    _s();
    const { isArabic } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const { wishlistIds, toggleWishlist } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const [fallbackProducts, setFallbackProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductRecommendations.useEffect": ()=>{
            let isMounted = true;
            if (!relatedProducts || relatedProducts.length === 0) {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProducts"])({
                    limit: 4,
                    sort: 'popularity'
                }).then({
                    "ProductRecommendations.useEffect": (res)=>{
                        if (isMounted && (res === null || res === void 0 ? void 0 : res.products) && Array.isArray(res.products)) {
                            setFallbackProducts(res.products);
                        }
                    }
                }["ProductRecommendations.useEffect"]).catch({
                    "ProductRecommendations.useEffect": (err)=>{
                        console.warn('⚠️ Could not load related recommendations:', err.message);
                    }
                }["ProductRecommendations.useEffect"]);
            }
            return ({
                "ProductRecommendations.useEffect": ()=>{
                    isMounted = false;
                }
            })["ProductRecommendations.useEffect"];
        }
    }["ProductRecommendations.useEffect"], [
        relatedProducts
    ]);
    const sourceList = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProductRecommendations.useMemo[sourceList]": ()=>{
            if (relatedProducts && relatedProducts.length > 0) return relatedProducts;
            return fallbackProducts;
        }
    }["ProductRecommendations.useMemo[sourceList]"], [
        relatedProducts,
        fallbackProducts
    ]);
    const items = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ProductRecommendations.useMemo[items]": ()=>{
            return sourceList.filter(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isProductReadyForSale"]).map({
                "ProductRecommendations.useMemo[items]": (p)=>{
                    var _p_images, _p_images_, _p_images1;
                    const rawImg = p.image || (typeof ((_p_images = p.images) === null || _p_images === void 0 ? void 0 : _p_images[0]) === 'string' ? p.images[0] : (_p_images1 = p.images) === null || _p_images1 === void 0 ? void 0 : (_p_images_ = _p_images1[0]) === null || _p_images_ === void 0 ? void 0 : _p_images_.url) || '';
                    const imgUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductImageUrl"])(rawImg);
                    const targetId = p.slug || p._id || p.id;
                    const price = Number(p.price) || 0;
                    return {
                        id: targetId,
                        name: p.name || p.title || 'Product',
                        price,
                        imgUrl,
                        href: "/products/".concat(targetId)
                    };
                }
            }["ProductRecommendations.useMemo[items]"]);
        }
    }["ProductRecommendations.useMemo[items]"], [
        sourceList
    ]);
    if (items.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "mt-8",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between mb-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-[18px] sm:text-[20px] font-bold text-charcoal",
                        children: isArabic ? 'قد يعجبك أيضاً' : 'You Might Also Like'
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                        lineNumber: 63,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: "/products",
                        className: "min-h-11 text-[13px] font-semibold text-action-red hover:text-action-red flex items-center gap-1 transition-colors",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: isArabic ? 'عرض المزيد' : 'View More'
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                lineNumber: 70,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "rtl:rotate-180 inline-block",
                                children: "→"
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                lineNumber: 62,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative flex items-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
                    children: items.map((prod)=>{
                        const isWishlisted = wishlistIds.includes(prod.id);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-white rounded-2xl border border-border p-4 flex flex-col justify-between hover:border-action-red/30 hover:shadow-sm transition-all relative group",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    onClick: ()=>toggleWishlist(prod.id),
                                    "aria-label": isWishlisted ? 'Remove from wishlist' : 'Add to wishlist',
                                    className: "absolute right-3.5 top-3.5 w-7 h-7 rounded-full flex items-center justify-center text-muted-text hover:text-action-red transition-colors cursor-pointer z-10",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        viewBox: "0 0 24 24",
                                        fill: isWishlisted ? 'var(--action-red)' : 'none',
                                        stroke: isWishlisted ? 'var(--action-red)' : 'currentColor',
                                        strokeWidth: "2",
                                        className: "w-4 h-4",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            d: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                            lineNumber: 100,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                        lineNumber: 93,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                    lineNumber: 87,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: prod.href,
                                    className: "w-full flex items-center justify-center py-3 min-h-[110px]  transition-transform",
                                    children: prod.imgUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: prod.imgUrl,
                                        alt: prod.name,
                                        className: "w-full h-24 object-contain ",
                                        loading: "lazy"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                        lineNumber: 110,
                                        columnNumber: 21
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-full h-24 flex items-center justify-center text-gray-300",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            className: "w-8 h-8 stroke-current",
                                            fill: "none",
                                            viewBox: "0 0 24 24",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                    x: "3",
                                                    y: "4",
                                                    width: "18",
                                                    height: "12",
                                                    rx: "2",
                                                    strokeWidth: "1.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                                    lineNumber: 119,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M7 20h10M12 16v4",
                                                    strokeWidth: "1.5",
                                                    strokeLinecap: "round"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                                    lineNumber: 120,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                            lineNumber: 118,
                                            columnNumber: 23
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                        lineNumber: 117,
                                        columnNumber: 21
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                    lineNumber: 105,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "pt-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: prod.href,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-[13px] font-bold text-charcoal group-hover:text-action-red transition-colors line-clamp-1",
                                                children: prod.name
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                                lineNumber: 129,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                            lineNumber: 128,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mt-1.5 flex items-baseline gap-2",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[15.5px] font-extrabold text-action-red",
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$formatCurrency$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(prod.price, isArabic)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                                lineNumber: 136,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                            lineNumber: 135,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                                    lineNumber: 127,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, prod.id, true, {
                            fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                            lineNumber: 82,
                            columnNumber: 15
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                    lineNumber: 78,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
                lineNumber: 76,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/product-details/ProductRecommendations.jsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
_s(ProductRecommendations, "+j5xbH/cRYkSCiDE1JPdrXhtv/E=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = ProductRecommendations;
var _c;
__turbopack_context__.k.register(_c, "ProductRecommendations");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/product-details/ProductDetailsView.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductDetailsView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2d$details$2f$ProductBreadcrumbs$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/product-details/ProductBreadcrumbs.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2d$details$2f$ProductGallery$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/product-details/ProductGallery.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2d$details$2f$ProductConfigurator$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/product-details/ProductConfigurator.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2d$details$2f$ProductRecommendations$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/product-details/ProductRecommendations.jsx [app-client] (ecmascript)");
'use client';
;
;
;
;
;
function ProductDetailsView(param) {
    let { product } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "py-6 sm:py-8 min-h-screen bg-white text-charcoal",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "site-container",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2d$details$2f$ProductBreadcrumbs$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    category: product.category,
                    categorySlug: product.categorySlug,
                    brand: product.brand,
                    productName: product.name
                }, void 0, false, {
                    fileName: "[project]/src/components/product-details/ProductDetailsView.jsx",
                    lineNumber: 13,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start mt-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2d$details$2f$ProductGallery$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                product: product
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductDetailsView.jsx",
                                lineNumber: 22,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductDetailsView.jsx",
                            lineNumber: 21,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2d$details$2f$ProductConfigurator$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                product: product
                            }, void 0, false, {
                                fileName: "[project]/src/components/product-details/ProductDetailsView.jsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/product-details/ProductDetailsView.jsx",
                            lineNumber: 25,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/product-details/ProductDetailsView.jsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "mt-10 sm:mt-12 rounded-2xl bg-[#F8F9FB] p-5 sm:p-8 shadow-xs",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2d$details$2f$ProductConfigurator$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ProductSpecificationTable"], {
                        product: product
                    }, void 0, false, {
                        fileName: "[project]/src/components/product-details/ProductDetailsView.jsx",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/product-details/ProductDetailsView.jsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2d$details$2f$ProductRecommendations$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    relatedProducts: product.relatedProducts
                }, void 0, false, {
                    fileName: "[project]/src/components/product-details/ProductDetailsView.jsx",
                    lineNumber: 34,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/product-details/ProductDetailsView.jsx",
            lineNumber: 11,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/product-details/ProductDetailsView.jsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = ProductDetailsView;
var _c;
__turbopack_context__.k.register(_c, "ProductDetailsView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_fa211af5._.js.map