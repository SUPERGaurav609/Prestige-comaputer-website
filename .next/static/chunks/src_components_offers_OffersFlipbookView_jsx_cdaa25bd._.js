(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/offers/OffersFlipbookView.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>OffersFlipbookView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$categoryApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/categoryApi.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const OFFER_SECTIONS = [
    {
        slug: 'gaming',
        title: 'Gaming Offers',
        titleAr: 'عروض قسم الألعاب',
        subtitle: 'Custom gaming rigs, RTX systems, and high-refresh peripherals.',
        subtitleAr: 'تجميعات الألعاب وأجهزة RTX وملحقات الأداء العالي.'
    },
    {
        slug: 'pre-owned',
        title: 'Pre-Owned Offers',
        titleAr: 'عروض الأجهزة المستعملة',
        subtitle: 'Certified tested pre-owned laptops and desktops with warranty.',
        subtitleAr: 'أجهزة لابتوب ومكتبية مستعملة ومفحوصة بالكامل مع ضمان.'
    },
    {
        slug: 'business',
        title: 'Business Offers',
        titleAr: 'عروض أجهزة الأعمال',
        subtitle: 'Enterprise laptops, workstations, and corporate IT hardware.',
        subtitleAr: 'أجهزة لابتوب للشركات ومحطات عمل وتجهيزات مكتبية.'
    }
];
function PdfPageCanvas(param) {
    let { pdfDoc, pageNumber } = param;
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PdfPageCanvas.useEffect": ()=>{
            let cancelled = false;
            let renderTask = null;
            async function renderPage() {
                const canvas = canvasRef.current;
                if (!canvas || !pdfDoc || !pageNumber || pageNumber > pdfDoc.numPages) {
                    if (canvas) {
                        const ctx = canvas.getContext('2d');
                        ctx === null || ctx === void 0 ? void 0 : ctx.clearRect(0, 0, canvas.width, canvas.height);
                    }
                    return;
                }
                try {
                    const page = await pdfDoc.getPage(pageNumber);
                    if (cancelled) return;
                    const unscaledViewport = page.getViewport({
                        scale: 1
                    });
                    const targetWidth = 540;
                    const scale = targetWidth / unscaledViewport.width;
                    const viewport = page.getViewport({
                        scale
                    });
                    const outputScale = ("TURBOPACK compile-time truthy", 1) ? Math.min(window.devicePixelRatio || 1, 2) : "TURBOPACK unreachable";
                    canvas.width = Math.floor(viewport.width * outputScale);
                    canvas.height = Math.floor(viewport.height * outputScale);
                    canvas.style.width = '100%';
                    canvas.style.height = 'auto';
                    const ctx = canvas.getContext('2d');
                    if (!ctx) return;
                    ctx.setTransform(outputScale, 0, 0, outputScale, 0, 0);
                    renderTask = page.render({
                        canvasContext: ctx,
                        viewport
                    });
                    await renderTask.promise;
                } catch (e) {
                // Ignore cancelled render
                }
            }
            renderPage();
            return ({
                "PdfPageCanvas.useEffect": ()=>{
                    cancelled = true;
                    if (renderTask === null || renderTask === void 0 ? void 0 : renderTask.cancel) {
                        try {
                            renderTask.cancel();
                        } catch (e) {
                        // ignore
                        }
                    }
                }
            })["PdfPageCanvas.useEffect"];
        }
    }["PdfPageCanvas.useEffect"], [
        pdfDoc,
        pageNumber
    ]);
    if (!pdfDoc || !pageNumber || pageNumber > pdfDoc.numPages) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full aspect-[3/4] bg-[#F8F9FB] flex items-center justify-center text-xs text-muted-text select-none",
            children: "—"
        }, void 0, false, {
            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
            lineNumber: 89,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: canvasRef,
        className: "block w-full h-auto bg-white"
    }, void 0, false, {
        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
        lineNumber: 95,
        columnNumber: 10
    }, this);
}
_s(PdfPageCanvas, "UJgi7ynoup7eqypjnwyX/s32POg=");
_c = PdfPageCanvas;
function PdfNotebookSection(param) {
    let { section, doc, isArabic } = param;
    _s1();
    const [pdfDoc, setPdfDoc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [numPages, setNumPages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [spreadIndex, setSpreadIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [loadingPdf, setLoadingPdf] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [pdfError, setPdfError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [flipDirection, setFlipDirection] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const pdfUrl = (doc === null || doc === void 0 ? void 0 : doc.pdfUrl) ? doc.pdfUrl.startsWith('http') ? doc.pdfUrl : "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$categoryApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BACKEND_URL"]).concat(doc.pdfUrl) : '';
    const proxyUrl = (doc === null || doc === void 0 ? void 0 : doc.pdfUrl) && doc.pdfUrl.startsWith('/uploads/offers/') ? "/api/offer-pdf?path=".concat(encodeURIComponent(doc.pdfUrl)) : pdfUrl;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PdfNotebookSection.useEffect": ()=>{
            if (!proxyUrl) return;
            let active = true;
            setLoadingPdf(true);
            setPdfError('');
            Promise.all([
                __turbopack_context__.A("[project]/node_modules/pdfjs-dist/legacy/build/pdf.mjs [app-client] (ecmascript, async loader)"),
                fetch(proxyUrl, {
                    cache: 'no-store'
                }).then({
                    "PdfNotebookSection.useEffect": (r)=>{
                        if (!r.ok) throw new Error("HTTP ".concat(r.status));
                        return r.arrayBuffer();
                    }
                }["PdfNotebookSection.useEffect"])
            ]).then({
                "PdfNotebookSection.useEffect": async (param)=>{
                    let [pdfjsLib, buffer] = param;
                    pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
                    const loadingTask = pdfjsLib.getDocument({
                        data: new Uint8Array(buffer)
                    });
                    const loaded = await loadingTask.promise;
                    if (!active) return;
                    setPdfDoc(loaded);
                    setNumPages(loaded.numPages || 0);
                    setSpreadIndex(0);
                }
            }["PdfNotebookSection.useEffect"]).catch({
                "PdfNotebookSection.useEffect": (err)=>{
                    if (active) setPdfError((err === null || err === void 0 ? void 0 : err.message) || 'Unable to render PDF pages');
                }
            }["PdfNotebookSection.useEffect"]).finally({
                "PdfNotebookSection.useEffect": ()=>{
                    if (active) setLoadingPdf(false);
                }
            }["PdfNotebookSection.useEffect"]);
            return ({
                "PdfNotebookSection.useEffect": ()=>{
                    active = false;
                }
            })["PdfNotebookSection.useEffect"];
        }
    }["PdfNotebookSection.useEffect"], [
        proxyUrl
    ]);
    const totalSpreads = Math.max(1, Math.ceil(numPages / 2));
    const leftPage = spreadIndex * 2 + 1;
    const rightPage = spreadIndex * 2 + 2;
    const goSpread = (nextIdx, dir)=>{
        setFlipDirection(dir);
        setSpreadIndex(nextIdx);
    };
    const handlePrev = ()=>{
        const next = spreadIndex <= 0 ? totalSpreads - 1 : spreadIndex - 1;
        goSpread(next, 'prev');
    };
    const handleNext = ()=>{
        const next = spreadIndex >= totalSpreads - 1 ? 0 : spreadIndex + 1;
        goSpread(next, 'next');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: "offer-".concat(section.slug),
        className: "py-8 sm:py-10",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-wrap items-center justify-between gap-3 mb-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-1.5 h-7 rounded-full bg-action-red shrink-0",
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 174,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xl sm:text-2xl font-extrabold text-charcoal tracking-tight",
                                        children: isArabic ? section.titleAr : section.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                        lineNumber: 176,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm text-muted-text",
                                        children: isArabic ? section.subtitleAr : section.subtitle
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                        lineNumber: 179,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 175,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 173,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-3",
                        children: [
                            numPages > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "px-3 py-1 rounded-full bg-[#F5F5F7] text-xs font-bold text-charcoal",
                                children: isArabic ? "صفحة ".concat(leftPage).concat(rightPage <= numPages ? "–".concat(rightPage) : '', " من ").concat(numPages) : "Pages ".concat(leftPage).concat(rightPage <= numPages ? "–".concat(rightPage) : '', " of ").concat(numPages)
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 187,
                                columnNumber: 13
                            }, this),
                            pdfUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: pdfUrl,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                style: {
                                    backgroundColor: '#101318',
                                    color: '#FFFFFF'
                                },
                                className: "min-h-10 px-4 py-2 rounded-full text-xs font-bold hover:opacity-90 transition-opacity inline-flex items-center gap-1.5",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: isArabic ? 'فتح PDF كامل' : 'Open Full PDF'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 201,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 194,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 185,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 172,
                columnNumber: 7
            }, this),
            !pdfUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-2xl bg-[#F8F9FB] p-8 text-center text-sm text-muted-text",
                children: isArabic ? 'لم يتم رفع ملف العروض لهذا القسم بعد.' : 'No Offer PDF has been uploaded for this category yet.'
            }, void 0, false, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 209,
                columnNumber: 9
            }, this) : loadingPdf ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-2xl bg-[#F8F9FB] p-16 flex flex-col items-center justify-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-8 h-8 rounded-full border-3 border-[#E2E8F0] border-t-action-red animate-spin"
                    }, void 0, false, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 216,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-xs font-semibold text-muted-text",
                        children: isArabic ? 'جاري تحميل صفحات الكتالوج...' : 'Loading catalog pages...'
                    }, void 0, false, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 217,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 215,
                columnNumber: 9
            }, this) : pdfError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-2xl bg-white p-4 shadow-md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                    src: proxyUrl,
                    title: section.title,
                    className: "w-full h-[640px] rounded-xl border-0"
                }, void 0, false, {
                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                    lineNumber: 223,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 222,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mx-auto max-w-[1140px]",
                style: {
                    perspective: '1800px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                        children: "\n            @keyframes pcsFlipNext {\n              0% { transform: rotateY(42deg) translateX(28px); opacity: 0.55; }\n              100% { transform: rotateY(0deg) translateX(0); opacity: 1; }\n            }\n            @keyframes pcsFlipPrev {\n              0% { transform: rotateY(-42deg) translateX(-28px); opacity: 0.55; }\n              100% { transform: rotateY(0deg) translateX(0); opacity: 1; }\n            }\n            .pcs-flip-next {\n              transform-origin: left center;\n              animation: pcsFlipNext 460ms cubic-bezier(0.22, 1, 0.36, 1);\n            }\n            .pcs-flip-prev {\n              transform-origin: right center;\n              animation: pcsFlipPrev 460ms cubic-bezier(0.22, 1, 0.36, 1);\n            }\n          "
                    }, void 0, false, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 231,
                        columnNumber: 11
                    }, this),
                    totalSpreads > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handlePrev,
                        "aria-label": "Previous pages",
                        style: {
                            backgroundColor: '#101318',
                            color: '#FFFFFF'
                        },
                        className: "absolute left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.4",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: "w-5 h-5",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "m15 18-6-6 6-6"
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 259,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 258,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 251,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative rounded-xl overflow-hidden bg-white shadow-2xl grid grid-cols-1 md:grid-cols-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative bg-white p-2 sm:p-4 ".concat(flipDirection === 'prev' ? 'pcs-flip-prev' : ''),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PdfPageCanvas, {
                                    pdfDoc: pdfDoc,
                                    pageNumber: leftPage
                                }, void 0, false, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 271,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 270,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-6 z-10",
                                style: {
                                    background: 'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.14) 48%, rgba(0,0,0,0.22) 50%, rgba(0,0,0,0.14) 52%, rgba(0,0,0,0) 100%)'
                                },
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 275,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative bg-white p-2 sm:p-4 ".concat(flipDirection === 'next' ? 'pcs-flip-next' : ''),
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PdfPageCanvas, {
                                    pdfDoc: pdfDoc,
                                    pageNumber: rightPage
                                }, void 0, false, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 286,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 285,
                                columnNumber: 13
                            }, this)
                        ]
                    }, "".concat(spreadIndex, "-").concat(flipDirection || 'init'), true, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 265,
                        columnNumber: 11
                    }, this),
                    totalSpreads > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleNext,
                        "aria-label": "Next pages",
                        style: {
                            backgroundColor: '#101318',
                            color: '#FFFFFF'
                        },
                        className: "absolute right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.4",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: "w-5 h-5",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "m9 18 6-6-6-6"
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 300,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 299,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 292,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 230,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
        lineNumber: 170,
        columnNumber: 5
    }, this);
}
_s1(PdfNotebookSection, "pwmvBoNCz+WGSgZ34m70HjwkC1o=");
_c1 = PdfNotebookSection;
function OffersFlipbookView() {
    _s2();
    const { isArabic } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [offerPdfs, setOfferPdfs] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "OffersFlipbookView.useEffect": ()=>{
            let active = true;
            fetch("".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$categoryApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_URL"], "/offers/pdfs"), {
                cache: 'no-store'
            }).then({
                "OffersFlipbookView.useEffect": (res)=>res.json()
            }["OffersFlipbookView.useEffect"]).then({
                "OffersFlipbookView.useEffect": (json)=>{
                    if (active && (json === null || json === void 0 ? void 0 : json.success) && Array.isArray(json.data)) {
                        setOfferPdfs(json.data);
                    }
                }
            }["OffersFlipbookView.useEffect"]).catch({
                "OffersFlipbookView.useEffect": ()=>{}
            }["OffersFlipbookView.useEffect"]).finally({
                "OffersFlipbookView.useEffect": ()=>{
                    if (active) setLoading(false);
                }
            }["OffersFlipbookView.useEffect"]);
            return ({
                "OffersFlipbookView.useEffect": ()=>{
                    active = false;
                }
            })["OffersFlipbookView.useEffect"];
        }
    }["OffersFlipbookView.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[#EEF3F8] py-8 sm:py-10",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-[1380px] mx-auto px-4 lg:px-6",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "text-xs font-bold text-action-red hover:underline inline-flex items-center gap-1 mb-2",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: [
                                            "← ",
                                            isArabic ? 'العودة للرئيسية' : 'Back to Home'
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                        lineNumber: 343,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 339,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight",
                                    children: isArabic ? 'كتالوجات العروض الأسبوعية' : 'Category Offer Catalogs'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 345,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 338,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center gap-2",
                            children: OFFER_SECTIONS.map((sec)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "#offer-".concat(sec.slug),
                                    className: "px-4 py-2 rounded-full bg-white hover:bg-charcoal hover:text-white text-charcoal text-xs font-bold shadow-xs transition-colors",
                                    children: isArabic ? sec.titleAr : sec.title
                                }, sec.slug, false, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 352,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 350,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                    lineNumber: 337,
                    columnNumber: 9
                }, this),
                loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "py-20 flex items-center justify-center",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-8 h-8 rounded-full border-3 border-white border-t-action-red animate-spin"
                    }, void 0, false, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 366,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                    lineNumber: 365,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "divide-y divide-[#D8E1EB]",
                    children: OFFER_SECTIONS.map((section)=>{
                        const doc = offerPdfs.find((p)=>p.categorySlug === section.slug);
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PdfNotebookSection, {
                            section: section,
                            doc: doc,
                            isArabic: isArabic
                        }, section.slug, false, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 373,
                            columnNumber: 17
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                    lineNumber: 369,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
            lineNumber: 335,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
        lineNumber: 334,
        columnNumber: 5
    }, this);
}
_s2(OffersFlipbookView, "XnnJgitxv7FHsCxRf1w91YynJKo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c2 = OffersFlipbookView;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "PdfPageCanvas");
__turbopack_context__.k.register(_c1, "PdfNotebookSection");
__turbopack_context__.k.register(_c2, "OffersFlipbookView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_offers_OffersFlipbookView_jsx_cdaa25bd._.js.map