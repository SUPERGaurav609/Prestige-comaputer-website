(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/common/BrandLoader.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FullscreenLoader",
    ()=>FullscreenLoader,
    "default",
    ()=>BrandLoader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
'use client';
;
function BrandLoader(param) {
    let { title = 'L o a d i n g . . .', className = '', size = 340 } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "status",
        "aria-live": "polite",
        "aria-busy": "true",
        className: "flex flex-col items-center justify-center gap-5 ".concat(className),
        style: {
            width: "".concat(size, "px"),
            maxWidth: '90vw'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                src: "/logo.png",
                alt: "Prestige Computers",
                width: 195,
                height: 87,
                className: "h-auto w-[195px] max-w-full object-contain"
            }, void 0, false, {
                fileName: "[project]/src/components/common/BrandLoader.jsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                "aria-hidden": "true",
                className: "h-8 w-8 animate-spin rounded-full border-[3px] border-border border-t-action-red"
            }, void 0, false, {
                fileName: "[project]/src/components/common/BrandLoader.jsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-sm font-semibold tracking-[0.2em] text-muted-text",
                children: title
            }, void 0, false, {
                fileName: "[project]/src/components/common/BrandLoader.jsx",
                lineNumber: 27,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/BrandLoader.jsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = BrandLoader;
function FullscreenLoader(param) {
    let { isOpen = true, isFading = false, title = 'L o a d i n g . . .' } = param;
    if (!isOpen) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-[9999] flex items-center justify-center bg-white p-4 transition-opacity duration-200 ease-out ".concat(isFading ? 'pointer-events-none opacity-0' : 'pointer-events-auto opacity-100'),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BrandLoader, {
            title: title
        }, void 0, false, {
            fileName: "[project]/src/components/common/BrandLoader.jsx",
            lineNumber: 47,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/common/BrandLoader.jsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_c1 = FullscreenLoader;
var _c, _c1;
__turbopack_context__.k.register(_c, "BrandLoader");
__turbopack_context__.k.register(_c1, "FullscreenLoader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_components_common_BrandLoader_jsx_75211f9e._.js.map