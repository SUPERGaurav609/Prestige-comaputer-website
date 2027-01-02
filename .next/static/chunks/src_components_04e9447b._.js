(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/flyers/FlyerZoomModal.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FlyerZoomModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const MIN_SCALE = 1;
const MAX_SCALE = 4;
const ZOOM_STEP = 0.5;
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}
function getTouchDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
}
function FlyerZoomModal(param) {
    let { isOpen, imageUrl, title, isArabic, onClose } = param;
    _s();
    const [scale, setScale] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [offset, setOffset] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        x: 0,
        y: 0
    });
    const [isDragging, setIsDragging] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const dragStartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0,
        offsetX: 0,
        offsetY: 0,
        moved: false
    });
    const pinchStartRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        distance: 0,
        scale: 1
    });
    const lastTapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const resetZoom = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FlyerZoomModal.useCallback[resetZoom]": ()=>{
            setScale(1);
            setOffset({
                x: 0,
                y: 0
            });
        }
    }["FlyerZoomModal.useCallback[resetZoom]"], []);
    const updateScale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "FlyerZoomModal.useCallback[updateScale]": (nextScale)=>{
            const clamped = clamp(Number(nextScale.toFixed(2)), MIN_SCALE, MAX_SCALE);
            setScale(clamped);
            if (clamped === 1) {
                setOffset({
                    x: 0,
                    y: 0
                });
            }
        }
    }["FlyerZoomModal.useCallback[updateScale]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "FlyerZoomModal.useEffect": ()=>{
            if (!isOpen) {
                resetZoom();
                return;
            }
            const previousOverflow = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
            const handleKeyDown = {
                "FlyerZoomModal.useEffect.handleKeyDown": (event)=>{
                    if (event.key === 'Escape') onClose();
                    else if (event.key === '+' || event.key === '=') updateScale(scale + ZOOM_STEP);
                    else if (event.key === '-') updateScale(scale - ZOOM_STEP);
                    else if (event.key === '0') resetZoom();
                }
            }["FlyerZoomModal.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "FlyerZoomModal.useEffect": ()=>{
                    document.body.style.overflow = previousOverflow;
                    window.removeEventListener('keydown', handleKeyDown);
                }
            })["FlyerZoomModal.useEffect"];
        }
    }["FlyerZoomModal.useEffect"], [
        isOpen,
        onClose,
        resetZoom,
        scale,
        updateScale
    ]);
    if (!isOpen) return null;
    const handleWheel = (event)=>{
        event.preventDefault();
        const delta = event.deltaY < 0 ? 0.25 : -0.25;
        updateScale(scale + delta);
    };
    const handlePointerDown = (event)=>{
        if (event.pointerType === 'touch') return;
        if (scale <= 1) return;
        event.preventDefault();
        setIsDragging(true);
        dragStartRef.current = {
            x: event.clientX,
            y: event.clientY,
            offsetX: offset.x,
            offsetY: offset.y,
            moved: false
        };
    };
    const handlePointerMove = (event)=>{
        if (!isDragging || event.pointerType === 'touch') return;
        const dx = event.clientX - dragStartRef.current.x;
        const dy = event.clientY - dragStartRef.current.y;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
            dragStartRef.current.moved = true;
        }
        setOffset({
            x: dragStartRef.current.offsetX + dx,
            y: dragStartRef.current.offsetY + dy
        });
    };
    const handlePointerUp = ()=>{
        setIsDragging(false);
    };
    const handleTouchStart = (event)=>{
        if (event.touches.length === 2) {
            pinchStartRef.current = {
                distance: getTouchDistance(event.touches),
                scale
            };
            return;
        }
        if (event.touches.length === 1) {
            const now = Date.now();
            if (now - lastTapRef.current < 280) {
                updateScale(scale > 1 ? 1 : 2.5);
                lastTapRef.current = 0;
                return;
            }
            lastTapRef.current = now;
            if (scale > 1) {
                dragStartRef.current = {
                    x: event.touches[0].clientX,
                    y: event.touches[0].clientY,
                    offsetX: offset.x,
                    offsetY: offset.y,
                    moved: false
                };
            }
        }
    };
    const handleTouchMove = (event)=>{
        if (event.touches.length === 2 && pinchStartRef.current.distance > 0) {
            const currentDistance = getTouchDistance(event.touches);
            const ratio = currentDistance / pinchStartRef.current.distance;
            updateScale(pinchStartRef.current.scale * ratio);
            return;
        }
        if (event.touches.length === 1 && scale > 1) {
            const dx = event.touches[0].clientX - dragStartRef.current.x;
            const dy = event.touches[0].clientY - dragStartRef.current.y;
            setOffset({
                x: dragStartRef.current.offsetX + dx,
                y: dragStartRef.current.offsetY + dy
            });
        }
    };
    const handleDoubleClick = ()=>{
        updateScale(scale > 1 ? 1 : 2.5);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": title || (isArabic ? 'معاينة النشرة' : 'Flyer preview'),
        className: "fixed inset-0 z-50 flex flex-col bg-black/92 text-white backdrop-blur-sm select-none",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-3 border-b border-white/10 bg-black/60 px-3 py-2.5 sm:px-5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "truncate text-sm font-semibold text-white/95 sm:text-base",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                        lineNumber: 167,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-1.5 sm:gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>updateScale(scale - ZOOM_STEP),
                                disabled: scale <= MIN_SCALE,
                                "aria-label": isArabic ? 'تصغير' : 'Zoom out',
                                className: "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-lg font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer",
                                children: "−"
                            }, void 0, false, {
                                fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                                lineNumber: 170,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: resetZoom,
                                "aria-label": isArabic ? 'إعادة ضبط التكبير' : 'Reset zoom',
                                className: "inline-flex h-10 min-w-16 items-center justify-center rounded-lg border border-white/20 bg-white/10 px-2.5 text-xs font-semibold text-white transition hover:bg-white/20 sm:text-sm cursor-pointer",
                                children: [
                                    Math.round(scale * 100),
                                    "%"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                                lineNumber: 180,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>updateScale(scale + ZOOM_STEP),
                                disabled: scale >= MAX_SCALE,
                                "aria-label": isArabic ? 'تكبير' : 'Zoom in',
                                className: "inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-lg font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer",
                                children: "+"
                            }, void 0, false, {
                                fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                                lineNumber: 189,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onClose,
                                "aria-label": isArabic ? 'إغلاق' : 'Close',
                                className: "ms-1 inline-flex h-10 items-center gap-1.5 rounded-lg bg-action-red px-3.5 text-sm font-semibold text-white transition hover:brightness-110 cursor-pointer",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        className: "text-base leading-none",
                                        children: "✕"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                                        lineNumber: 205,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden sm:inline",
                                        children: isArabic ? 'إغلاق' : 'Close'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                                        lineNumber: 206,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                                lineNumber: 199,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                        lineNumber: 169,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                lineNumber: 166,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                onWheel: handleWheel,
                onPointerDown: handlePointerDown,
                onPointerMove: handlePointerMove,
                onPointerUp: handlePointerUp,
                onPointerCancel: handlePointerUp,
                onTouchStart: handleTouchStart,
                onTouchMove: handleTouchMove,
                onDoubleClick: handleDoubleClick,
                onClick: (event)=>{
                    if (event.target === event.currentTarget && !dragStartRef.current.moved) {
                        onClose();
                    }
                },
                style: {
                    touchAction: 'none'
                },
                className: "relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-6 ".concat(scale > 1 ? isDragging ? 'cursor-grabbing' : 'cursor-grab' : 'cursor-zoom-in'),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                    src: imageUrl,
                    alt: title,
                    draggable: false,
                    onClick: (event)=>event.stopPropagation(),
                    style: {
                        transform: "translate3d(".concat(offset.x, "px, ").concat(offset.y, "px, 0) scale(").concat(scale, ")"),
                        transition: isDragging ? 'none' : 'transform 160ms ease-out'
                    },
                    className: "max-h-full max-w-full rounded-lg object-contain shadow-2xl will-change-transform"
                }, void 0, false, {
                    fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                    lineNumber: 231,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                lineNumber: 212,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border-t border-white/10 bg-black/60 px-4 py-2 text-center text-xs text-white/75",
                children: isArabic ? 'انقر مرتين أو استخدم أزرار + / − للتكبير، واسحب للتنقل' : 'Double-tap/click, pinch, or use + / − to zoom • Drag to pan • Press Esc or Close to exit'
            }, void 0, false, {
                fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
                lineNumber: 245,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/flyers/FlyerZoomModal.jsx",
        lineNumber: 159,
        columnNumber: 5
    }, this);
}
_s(FlyerZoomModal, "oRWAzF/Q0tpWcnsPnb4BgHNtnWs=");
_c = FlyerZoomModal;
var _c;
__turbopack_context__.k.register(_c, "FlyerZoomModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$flyers$2f$FlyerZoomModal$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/flyers/FlyerZoomModal.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature();
'use client';
;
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
function usePdfPageRenderer(pdfDoc) {
    _s();
    const cacheRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const inFlightRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "usePdfPageRenderer.useEffect": ()=>{
            cacheRef.current.clear();
            inFlightRef.current.clear();
        }
    }["usePdfPageRenderer.useEffect"], [
        pdfDoc
    ]);
    const renderPageToDataUrl = function(pageNumber) {
        let targetWidth = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 760;
        if (!pdfDoc || !pageNumber || pageNumber < 1 || pageNumber > pdfDoc.numPages) {
            return Promise.resolve(null);
        }
        const cacheKey = "".concat(pageNumber, ":").concat(targetWidth);
        const cached = cacheRef.current.get(cacheKey);
        if (cached) return Promise.resolve(cached);
        const existingPromise = inFlightRef.current.get(cacheKey);
        if (existingPromise) return existingPromise;
        const promise = (async ()=>{
            try {
                const page = await pdfDoc.getPage(pageNumber);
                const unscaledViewport = page.getViewport({
                    scale: 1
                });
                const scale = targetWidth / unscaledViewport.width;
                const viewport = page.getViewport({
                    scale
                });
                const outputScale = ("TURBOPACK compile-time truthy", 1) ? Math.min(window.devicePixelRatio || 1, 1.75) : "TURBOPACK unreachable";
                const offscreen = document.createElement('canvas');
                offscreen.width = Math.floor(viewport.width * outputScale);
                offscreen.height = Math.floor(viewport.height * outputScale);
                const ctx = offscreen.getContext('2d');
                if (!ctx) return null;
                ctx.setTransform(outputScale, 0, 0, outputScale, 0, 0);
                await page.render({
                    canvasContext: ctx,
                    viewport
                }).promise;
                const dataUrl = offscreen.toDataURL('image/webp', 0.9);
                cacheRef.current.set(cacheKey, dataUrl);
                return dataUrl;
            } catch (e) {
                return null;
            } finally{
                inFlightRef.current.delete(cacheKey);
            }
        })();
        inFlightRef.current.set(cacheKey, promise);
        return promise;
    };
    const getCachedPage = function(pageNumber) {
        let targetWidth = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 760;
        return cacheRef.current.get("".concat(pageNumber, ":").concat(targetWidth)) || null;
    };
    return {
        renderPageToDataUrl,
        getCachedPage
    };
}
_s(usePdfPageRenderer, "7gkwynyKOeoyqXA1gCWOPCF0mR8=");
function PdfPageView(param) {
    let { pdfDoc, pageNumber, renderPageToDataUrl, getCachedPage, onZoomPage, isArabic } = param;
    _s1();
    const [src, setSrc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "PdfPageView.useState": ()=>getCachedPage(pageNumber)
    }["PdfPageView.useState"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PdfPageView.useEffect": ()=>{
            let active = true;
            const cached = getCachedPage(pageNumber);
            if (cached) {
                setSrc(cached);
                return ({
                    "PdfPageView.useEffect": ()=>{
                        active = false;
                    }
                })["PdfPageView.useEffect"];
            }
            if (!pdfDoc || !pageNumber || pageNumber > pdfDoc.numPages) {
                setSrc(null);
                return ({
                    "PdfPageView.useEffect": ()=>{
                        active = false;
                    }
                })["PdfPageView.useEffect"];
            }
            renderPageToDataUrl(pageNumber).then({
                "PdfPageView.useEffect": (dataUrl)=>{
                    if (active && dataUrl) setSrc(dataUrl);
                }
            }["PdfPageView.useEffect"]);
            return ({
                "PdfPageView.useEffect": ()=>{
                    active = false;
                }
            })["PdfPageView.useEffect"];
        }
    }["PdfPageView.useEffect"], [
        pdfDoc,
        pageNumber,
        renderPageToDataUrl,
        getCachedPage
    ]);
    if (!pdfDoc || !pageNumber || pageNumber > pdfDoc.numPages) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full aspect-[3/4] bg-[#F8F9FB] flex items-center justify-center text-xs text-muted-text select-none",
            children: "—"
        }, void 0, false, {
            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
            lineNumber: 118,
            columnNumber: 7
        }, this);
    }
    if (!src) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "w-full aspect-[3/4] max-h-[82vh] bg-[#F8F9FB] p-4 sm:p-6 flex flex-col gap-3 animate-pulse",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "w-full flex-1 rounded-xl bg-slate-200/75"
                }, void 0, false, {
                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                    lineNumber: 127,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-3 w-1/3 mx-auto rounded bg-slate-200/70"
                }, void 0, false, {
                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                    lineNumber: 128,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
            lineNumber: 126,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: ()=>onZoomPage === null || onZoomPage === void 0 ? void 0 : onZoomPage(pageNumber, src),
        "aria-label": isArabic ? "تكبير صفحة ".concat(pageNumber) : "Zoom catalog page ".concat(pageNumber),
        className: "group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-white text-start",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: src,
                alt: "Catalog page ".concat(pageNumber),
                decoding: "sync",
                className: "block w-full h-auto max-h-[82vh] object-contain mx-auto bg-white select-none transition duration-200 group-hover:scale-[1.01]",
                draggable: false
            }, void 0, false, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 140,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "pointer-events-none absolute bottom-2 right-2 rounded-full bg-charcoal/80 px-2.5 py-1 text-[11px] font-semibold text-white opacity-0 shadow-sm transition group-hover:opacity-100",
                children: isArabic ? 'تكبير' : 'Click to zoom'
            }, void 0, false, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 147,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
        lineNumber: 134,
        columnNumber: 5
    }, this);
}
_s1(PdfPageView, "4R4MWm8/SQyzFCNVW4v8ZUNWy8U=");
_c = PdfPageView;
function PdfNotebookSection(param) {
    let { section, doc, isArabic } = param;
    _s2();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [shouldLoad, setShouldLoad] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(section.slug === 'gaming');
    const [pdfDoc, setPdfDoc] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [numPages, setNumPages] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [spreadIndex, setSpreadIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [loadingPdf, setLoadingPdf] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [pdfError, setPdfError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [flipState, setFlipState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [zoomState, setZoomState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        isOpen: false,
        imageUrl: '',
        pageNumber: null
    });
    const flipTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const { renderPageToDataUrl, getCachedPage } = usePdfPageRenderer(pdfDoc);
    const handleOpenZoomPage = (pageNumber, fallbackSrc)=>{
        setZoomState({
            isOpen: true,
            imageUrl: getCachedPage(pageNumber, 1440) || fallbackSrc,
            pageNumber
        });
        renderPageToDataUrl(pageNumber, 1440).then((hiResUrl)=>{
            if (hiResUrl) {
                setZoomState((prev)=>prev.isOpen && prev.pageNumber === pageNumber ? {
                        ...prev,
                        imageUrl: hiResUrl
                    } : prev);
            }
        });
    };
    const pdfUrl = (doc === null || doc === void 0 ? void 0 : doc.pdfUrl) ? doc.pdfUrl.startsWith('http') ? doc.pdfUrl : "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$categoryApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BACKEND_URL"]).concat(doc.pdfUrl) : '';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PdfNotebookSection.useEffect": ()=>{
            if (shouldLoad || !sectionRef.current) return;
            const el = sectionRef.current;
            const observer = new IntersectionObserver({
                "PdfNotebookSection.useEffect": (entries)=>{
                    if (entries.some({
                        "PdfNotebookSection.useEffect": (entry)=>entry.isIntersecting
                    }["PdfNotebookSection.useEffect"])) {
                        setShouldLoad(true);
                        observer.disconnect();
                    }
                }
            }["PdfNotebookSection.useEffect"], {
                rootMargin: '400px 0px'
            });
            observer.observe(el);
            return ({
                "PdfNotebookSection.useEffect": ()=>observer.disconnect()
            })["PdfNotebookSection.useEffect"];
        }
    }["PdfNotebookSection.useEffect"], [
        shouldLoad
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PdfNotebookSection.useEffect": ()=>{
            if (!pdfUrl || !shouldLoad) return;
            let active = true;
            let loadingTask = null;
            setLoadingPdf(true);
            setPdfError('');
            const timeoutId = setTimeout({
                "PdfNotebookSection.useEffect.timeoutId": ()=>{
                    if (active) {
                        var _loadingTask_destroy;
                        setPdfError('PDF took too long to load');
                        setLoadingPdf(false);
                        loadingTask === null || loadingTask === void 0 ? void 0 : (_loadingTask_destroy = loadingTask.destroy) === null || _loadingTask_destroy === void 0 ? void 0 : _loadingTask_destroy.call(loadingTask).catch({
                            "PdfNotebookSection.useEffect.timeoutId": ()=>{}
                        }["PdfNotebookSection.useEffect.timeoutId"]);
                    }
                }
            }["PdfNotebookSection.useEffect.timeoutId"], 15000);
            __turbopack_context__.A("[project]/node_modules/pdfjs-dist/legacy/build/pdf.mjs [app-client] (ecmascript, async loader)").then({
                "PdfNotebookSection.useEffect": async (pdfjsLib)=>{
                    if (!active) return;
                    pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
                    loadingTask = pdfjsLib.getDocument({
                        url: pdfUrl,
                        rangeChunkSize: 1048576,
                        disableAutoFetch: false,
                        disableStream: false
                    });
                    const loaded = await loadingTask.promise;
                    if (!active) return;
                    clearTimeout(timeoutId);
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
                    clearTimeout(timeoutId);
                    if (active) setLoadingPdf(false);
                }
            }["PdfNotebookSection.useEffect"]);
            return ({
                "PdfNotebookSection.useEffect": ()=>{
                    var _loadingTask_destroy;
                    active = false;
                    clearTimeout(timeoutId);
                    loadingTask === null || loadingTask === void 0 ? void 0 : (_loadingTask_destroy = loadingTask.destroy) === null || _loadingTask_destroy === void 0 ? void 0 : _loadingTask_destroy.call(loadingTask).catch({
                        "PdfNotebookSection.useEffect": ()=>{}
                    }["PdfNotebookSection.useEffect"]);
                }
            })["PdfNotebookSection.useEffect"];
        }
    }["PdfNotebookSection.useEffect"], [
        pdfUrl,
        shouldLoad
    ]);
    const totalSpreads = Math.max(1, Math.ceil(numPages / 2));
    const leftPage = spreadIndex * 2 + 1;
    const rightPage = spreadIndex * 2 + 2;
    // Pre-render adjacent spreads in the background so first flip never blinks
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PdfNotebookSection.useEffect": ()=>{
            if (!pdfDoc || numPages <= 0) return;
            const nextSpread = spreadIndex + 1 < totalSpreads ? spreadIndex + 1 : 0;
            const prevSpread = spreadIndex - 1 >= 0 ? spreadIndex - 1 : totalSpreads - 1;
            const pagesToWarm = [
                leftPage,
                rightPage,
                nextSpread * 2 + 1,
                nextSpread * 2 + 2,
                prevSpread * 2 + 1,
                prevSpread * 2 + 2
            ].filter({
                "PdfNotebookSection.useEffect.pagesToWarm": (p)=>p >= 1 && p <= numPages
            }["PdfNotebookSection.useEffect.pagesToWarm"]);
            pagesToWarm.forEach({
                "PdfNotebookSection.useEffect": (p)=>{
                    renderPageToDataUrl(p);
                }
            }["PdfNotebookSection.useEffect"]);
        }
    }["PdfNotebookSection.useEffect"], [
        pdfDoc,
        numPages,
        spreadIndex,
        totalSpreads,
        leftPage,
        rightPage,
        renderPageToDataUrl
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PdfNotebookSection.useEffect": ()=>{
            return ({
                "PdfNotebookSection.useEffect": ()=>{
                    if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
                }
            })["PdfNotebookSection.useEffect"];
        }
    }["PdfNotebookSection.useEffect"], []);
    const goSpread = (nextIdx, dir)=>{
        if (nextIdx === spreadIndex) return;
        const fromSpread = spreadIndex;
        if (flipTimerRef.current) clearTimeout(flipTimerRef.current);
        setSpreadIndex(nextIdx);
        setFlipState({
            dir,
            fromSpread,
            toSpread: nextIdx,
            tick: Date.now()
        });
        flipTimerRef.current = setTimeout(()=>{
            setFlipState(null);
            flipTimerRef.current = null;
        }, 650);
    };
    const handlePrev = ()=>{
        const next = spreadIndex <= 0 ? totalSpreads - 1 : spreadIndex - 1;
        goSpread(next, 'prev');
    };
    const handleNext = ()=>{
        const next = spreadIndex >= totalSpreads - 1 ? 0 : spreadIndex + 1;
        goSpread(next, 'next');
    };
    const displayLeftPage = flipState ? flipState.dir === 'next' ? flipState.fromSpread * 2 + 1 : flipState.toSpread * 2 + 1 : leftPage;
    const displayRightPage = flipState ? flipState.dir === 'next' ? flipState.toSpread * 2 + 2 : flipState.fromSpread * 2 + 2 : rightPage;
    const leafFrontPage = flipState ? flipState.dir === 'next' ? flipState.fromSpread * 2 + 2 : flipState.fromSpread * 2 + 1 : null;
    const leafBackPage = flipState ? flipState.dir === 'next' ? flipState.toSpread * 2 + 1 : flipState.toSpread * 2 + 2 : null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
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
                                lineNumber: 325,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xl sm:text-2xl font-extrabold text-charcoal tracking-tight",
                                        children: isArabic ? section.titleAr : section.title
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                        lineNumber: 327,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs sm:text-sm text-muted-text",
                                        children: isArabic ? section.subtitleAr : section.subtitle
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                        lineNumber: 330,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 326,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 324,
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
                                lineNumber: 338,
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
                                    lineNumber: 352,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 345,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 336,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 323,
                columnNumber: 7
            }, this),
            !pdfUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-2xl bg-[#F8F9FB] p-8 text-center text-sm text-muted-text",
                children: isArabic ? 'لم يتم رفع ملف العروض لهذا القسم بعد.' : 'No Offer PDF has been uploaded for this category yet.'
            }, void 0, false, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 360,
                columnNumber: 9
            }, this) : loadingPdf ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-2xl bg-[#F8F9FB] p-4 sm:p-6 animate-pulse",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "aspect-[3/4] rounded-xl bg-slate-200/75"
                        }, void 0, false, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 368,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden md:block aspect-[3/4] rounded-xl bg-slate-200/75"
                        }, void 0, false, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 369,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                    lineNumber: 367,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 366,
                columnNumber: 9
            }, this) : pdfError ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "rounded-2xl bg-white p-4 shadow-md",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("iframe", {
                    src: pdfUrl,
                    title: section.title,
                    className: "w-full h-[540px] rounded-xl border-0"
                }, void 0, false, {
                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                    lineNumber: 374,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 373,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full",
                style: {
                    perspective: '2200px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                        children: "\n            @keyframes pcsBookFlipNext {\n              0% { transform: rotateY(0deg); }\n              100% { transform: rotateY(-180deg); }\n            }\n            @keyframes pcsBookFlipPrev {\n              0% { transform: rotateY(0deg); }\n              100% { transform: rotateY(180deg); }\n            }\n            @keyframes pcsBookShadowSweep {\n              0% { opacity: 0.06; }\n              50% { opacity: 0.28; }\n              100% { opacity: 0.06; }\n            }\n            .pcs-book-leaf {\n              transform-style: preserve-3d;\n              will-change: transform;\n            }\n            .pcs-book-leaf-next {\n              transform-origin: left center;\n              animation: pcsBookFlipNext 650ms cubic-bezier(0.25, 0.85, 0.35, 1) forwards;\n            }\n            .pcs-book-leaf-prev {\n              transform-origin: right center;\n              animation: pcsBookFlipPrev 650ms cubic-bezier(0.25, 0.85, 0.35, 1) forwards;\n            }\n            .pcs-book-face {\n              backface-visibility: hidden;\n              -webkit-backface-visibility: hidden;\n            }\n            .pcs-book-face-back-next {\n              transform: rotateY(180deg);\n            }\n            .pcs-book-face-back-prev {\n              transform: rotateY(-180deg);\n            }\n            .pcs-book-shadow-sweep {\n              animation: pcsBookShadowSweep 650ms ease-in-out forwards;\n            }\n          "
                    }, void 0, false, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 382,
                        columnNumber: 11
                    }, this),
                    totalSpreads > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handlePrev,
                        "aria-label": "Previous pages",
                        className: "absolute left-1 sm:left-2.5 top-1/2 -translate-y-1/2 z-30 min-w-11 min-h-11 bg-transparent border-0 shadow-none text-charcoal/85 hover:text-action-red hover:-translate-x-0.5 active:scale-95 transition-all cursor-pointer inline-flex items-center justify-center drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.8",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: "w-7 h-7 sm:w-8 sm:h-8",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "m15 18-6-6 6-6"
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 431,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 430,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 424,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative w-full rounded-xl overflow-visible bg-white shadow-2xl grid grid-cols-1 md:grid-cols-2",
                        style: {
                            transformStyle: 'preserve-3d'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative bg-white p-1.5 sm:p-3 rounded-l-xl overflow-hidden",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PdfPageView, {
                                    pdfDoc: pdfDoc,
                                    pageNumber: displayLeftPage,
                                    renderPageToDataUrl: renderPageToDataUrl,
                                    getCachedPage: getCachedPage,
                                    onZoomPage: handleOpenZoomPage,
                                    isArabic: isArabic
                                }, void 0, false, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 443,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 442,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden md:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 z-10",
                                style: {
                                    background: 'linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,0.12) 45%, rgba(0,0,0,0.22) 50%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0) 100%)'
                                },
                                "aria-hidden": "true"
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 454,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative bg-white p-1.5 sm:p-3 rounded-r-xl overflow-hidden",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PdfPageView, {
                                    pdfDoc: pdfDoc,
                                    pageNumber: displayRightPage,
                                    renderPageToDataUrl: renderPageToDataUrl,
                                    getCachedPage: getCachedPage,
                                    onZoomPage: handleOpenZoomPage,
                                    isArabic: isArabic
                                }, void 0, false, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 465,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 464,
                                columnNumber: 13
                            }, this),
                            flipState && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "hidden md:block pointer-events-none absolute top-0 bottom-0 w-1/2 z-20 pcs-book-leaf ".concat(flipState.dir === 'next' ? 'left-1/2 pcs-book-leaf-next' : 'left-0 pcs-book-leaf-prev'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pcs-book-face absolute inset-0 bg-white p-1.5 sm:p-3 shadow-lg overflow-hidden",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PdfPageView, {
                                                pdfDoc: pdfDoc,
                                                pageNumber: leafFrontPage,
                                                renderPageToDataUrl: renderPageToDataUrl,
                                                getCachedPage: getCachedPage
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                                lineNumber: 485,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pcs-book-shadow-sweep pointer-events-none absolute inset-0",
                                                style: {
                                                    background: flipState.dir === 'next' ? 'linear-gradient(to right, rgba(0,0,0,0.18), rgba(0,0,0,0))' : 'linear-gradient(to left, rgba(0,0,0,0.18), rgba(0,0,0,0))'
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                                lineNumber: 491,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                        lineNumber: 484,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pcs-book-face absolute inset-0 bg-white p-1.5 sm:p-3 shadow-lg overflow-hidden ".concat(flipState.dir === 'next' ? 'pcs-book-face-back-next' : 'pcs-book-face-back-prev'),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PdfPageView, {
                                                pdfDoc: pdfDoc,
                                                pageNumber: leafBackPage,
                                                renderPageToDataUrl: renderPageToDataUrl,
                                                getCachedPage: getCachedPage
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                                lineNumber: 508,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "pcs-book-shadow-sweep pointer-events-none absolute inset-0",
                                                style: {
                                                    background: flipState.dir === 'next' ? 'linear-gradient(to left, rgba(0,0,0,0.18), rgba(0,0,0,0))' : 'linear-gradient(to right, rgba(0,0,0,0.18), rgba(0,0,0,0))'
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                                lineNumber: 514,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                        lineNumber: 503,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, "leaf-".concat(flipState.tick), true, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 477,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 437,
                        columnNumber: 11
                    }, this),
                    totalSpreads > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: handleNext,
                        "aria-label": "Next pages",
                        className: "absolute right-1 sm:right-2.5 top-1/2 -translate-y-1/2 z-30 min-w-11 min-h-11 bg-transparent border-0 shadow-none text-charcoal/85 hover:text-action-red hover:translate-x-0.5 active:scale-95 transition-all cursor-pointer inline-flex items-center justify-center drop-shadow-[0_1px_3px_rgba(255,255,255,0.95)]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.8",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            className: "w-7 h-7 sm:w-8 sm:h-8",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "m9 18 6-6-6-6"
                            }, void 0, false, {
                                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                lineNumber: 537,
                                columnNumber: 17
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 536,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                        lineNumber: 530,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 381,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$flyers$2f$FlyerZoomModal$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                isOpen: zoomState.isOpen,
                imageUrl: zoomState.imageUrl,
                title: "".concat(isArabic ? section.titleAr : section.title).concat(zoomState.pageNumber ? " — ".concat(isArabic ? 'صفحة' : 'Page', " ").concat(zoomState.pageNumber) : ''),
                isArabic: isArabic,
                onClose: ()=>setZoomState({
                        isOpen: false,
                        imageUrl: '',
                        pageNumber: null
                    })
            }, void 0, false, {
                fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                lineNumber: 543,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
        lineNumber: 321,
        columnNumber: 5
    }, this);
}
_s2(PdfNotebookSection, "0ZagcLlwVPM6iTKx0UWL/sRK9+4=", false, function() {
    return [
        usePdfPageRenderer
    ];
});
_c1 = PdfNotebookSection;
function OffersFlipbookView() {
    _s3();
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
            className: "max-w-[1450px] mx-auto px-4 lg:px-6",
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
                                        lineNumber: 587,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 583,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-2xl sm:text-3xl font-extrabold text-charcoal tracking-tight",
                                    children: isArabic ? 'كتالوجات العروض الأسبوعية' : 'Category Offer Catalogs'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 589,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 582,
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
                                    lineNumber: 596,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 594,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                    lineNumber: 581,
                    columnNumber: 9
                }, this),
                loading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-8 py-6 animate-pulse",
                    children: [
                        ...Array(2)
                    ].map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-2xl bg-white p-6 space-y-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-6 w-48 rounded bg-slate-200/80"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 612,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "h-72 rounded-xl bg-slate-200/70"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                            lineNumber: 614,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "hidden md:block h-72 rounded-xl bg-slate-200/70"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                            lineNumber: 615,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                                    lineNumber: 613,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, i, true, {
                            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                            lineNumber: 611,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                    lineNumber: 609,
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
                            lineNumber: 625,
                            columnNumber: 17
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
                    lineNumber: 621,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
            lineNumber: 579,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/offers/OffersFlipbookView.jsx",
        lineNumber: 578,
        columnNumber: 5
    }, this);
}
_s3(OffersFlipbookView, "XnnJgitxv7FHsCxRf1w91YynJKo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c2 = OffersFlipbookView;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "PdfPageView");
__turbopack_context__.k.register(_c1, "PdfNotebookSection");
__turbopack_context__.k.register(_c2, "OffersFlipbookView");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_04e9447b._.js.map