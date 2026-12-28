(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/constants/navigation.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DELIVERY_COUNTRIES",
    ()=>DELIVERY_COUNTRIES,
    "MAIN_NAV_LINKS",
    ()=>MAIN_NAV_LINKS
]);
const DELIVERY_COUNTRIES = [
    'Qatar',
    'United Arab Emirates',
    'Saudi Arabia',
    'Kuwait',
    'Oman',
    'Bahrain'
];
const MAIN_NAV_LINKS = [
    {
        id: 'home',
        label: 'Home',
        labelAr: 'الرئيسية',
        href: '/',
        hasDropdown: false
    },
    {
        id: 'gaming',
        label: 'Gaming',
        labelAr: 'أجهزة الألعاب',
        href: '/products?category=gaming',
        hasDropdown: false
    },
    {
        id: 'business',
        label: 'Business',
        labelAr: 'أجهزة الأعمال',
        href: '/products?category=business',
        hasDropdown: false
    },
    {
        id: 'pre-owned',
        label: 'Pre-Owned',
        labelAr: 'مستعمل مضمون',
        href: '/products?category=pre-owned',
        hasDropdown: false
    },
    {
        id: 'laptops',
        label: 'Laptops',
        labelAr: 'لابتوب',
        href: '/products?category=laptops',
        hasDropdown: false
    },
    {
        id: 'accessories',
        label: 'Accessories',
        labelAr: 'ملحقات',
        href: '/products?category=accessories',
        hasDropdown: false
    },
    {
        id: 'components',
        label: 'Components',
        labelAr: 'مكونات',
        href: '/products?category=components',
        hasDropdown: false
    },
    {
        id: 'blog',
        label: 'Blog',
        labelAr: 'المدونة',
        href: '/blog',
        hasDropdown: false
    },
    {
        id: 'contact',
        label: 'Contact Us',
        labelAr: 'اتصل بنا',
        href: '/contact',
        hasDropdown: false
    },
    {
        id: 'about',
        label: 'About Us',
        labelAr: 'من نحن',
        href: '/about',
        hasDropdown: false
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/firebaseClient.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FIREBASE_VAPID_KEY",
    ()=>FIREBASE_VAPID_KEY,
    "acquireBrowserFcmToken",
    ()=>acquireBrowserFcmToken,
    "firebaseConfig",
    ()=>firebaseConfig,
    "getFirebaseMessagingClient",
    ()=>getFirebaseMessagingClient,
    "hasFirebaseConfig",
    ()=>hasFirebaseConfig
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/app/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/app/dist/esm/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$messaging$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/messaging/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$messaging$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/messaging/dist/esm/index.esm.js [app-client] (ecmascript)");
'use client';
;
;
const firebaseConfig = {
    apiKey: ("TURBOPACK compile-time value", "AIzaSyCGlmY-ior7xqv_-4PiQcs1CoePb7IDM90") || '',
    authDomain: ("TURBOPACK compile-time value", "collegepanel-1027b.firebaseapp.com") || '',
    projectId: ("TURBOPACK compile-time value", "collegepanel-1027b") || '',
    storageBucket: ("TURBOPACK compile-time value", "collegepanel-1027b.firebasestorage.app") || '',
    messagingSenderId: ("TURBOPACK compile-time value", "335340683871") || '',
    appId: ("TURBOPACK compile-time value", "1:335340683871:web:2755bd2b336f7c355bd1ea") || '',
    measurementId: ("TURBOPACK compile-time value", "G-23CQPHPZ8Q") || ''
};
const FIREBASE_VAPID_KEY = ("TURBOPACK compile-time value", "BPERg2BAS_k4Bq2pvQc4CWQq0RJNn_OSPv-qXNSkiYnqi15qWctR8Ha8cBxki22nE7NQi5J2rL1LzDNHHT8Cf3M") || '';
function hasFirebaseConfig() {
    return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.messagingSenderId && FIREBASE_VAPID_KEY);
}
async function getFirebaseMessagingClient() {
    if ("object" === 'undefined' || !hasFirebaseConfig()) {
        return null;
    }
    const supported = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$messaging$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isSupported"])().catch(()=>false);
    if (!supported) {
        return null;
    }
    const app = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getApps"])().length > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getApp"])() : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initializeApp"])(firebaseConfig);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$messaging$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getMessaging"])(app);
}
async function acquireBrowserFcmToken() {
    let { askPermission = false, timeoutMs = 2500 } = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    if ("object" === 'undefined' || !('Notification' in window) || !('serviceWorker' in navigator) || !hasFirebaseConfig()) {
        return '';
    }
    const work = (async ()=>{
        try {
            if (Notification.permission === 'default' && askPermission) {
                await Notification.requestPermission();
            }
            if (Notification.permission !== 'granted') {
                return '';
            }
            const swRegistration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', {
                scope: '/'
            });
            const messaging = await getFirebaseMessagingClient();
            if (!messaging) return '';
            const token = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$messaging$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getToken"])(messaging, {
                vapidKey: FIREBASE_VAPID_KEY,
                serviceWorkerRegistration: swRegistration
            });
            return token || '';
        } catch (e) {
            return '';
        }
    })();
    return Promise.race([
        work,
        new Promise((resolve)=>setTimeout(()=>resolve(''), timeoutMs))
    ]);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/authApi.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_URL",
    ()=>API_URL,
    "addPaymentMethod",
    ()=>addPaymentMethod,
    "addUserAddress",
    ()=>addUserAddress,
    "changePassword",
    ()=>changePassword,
    "default",
    ()=>__TURBOPACK__default__export__,
    "deletePaymentMethod",
    ()=>deletePaymentMethod,
    "deleteUserAddress",
    ()=>deleteUserAddress,
    "forgotPasswordApi",
    ()=>forgotPasswordApi,
    "getMe",
    ()=>getMe,
    "getPaymentMethods",
    ()=>getPaymentMethods,
    "getToken",
    ()=>getToken,
    "getUserAddresses",
    ()=>getUserAddresses,
    "getWishlist",
    ()=>getWishlist,
    "loginUser",
    ()=>loginUser,
    "logoutUser",
    ()=>logoutUser,
    "registerUser",
    ()=>registerUser,
    "removeToken",
    ()=>removeToken,
    "resetPasswordApi",
    ()=>resetPasswordApi,
    "setToken",
    ()=>setToken,
    "syncWishlistToDb",
    ()=>syncWishlistToDb,
    "toggleWishlistItemApi",
    ()=>toggleWishlistItemApi,
    "updateNotificationPreferences",
    ()=>updateNotificationPreferences,
    "updateUserAddress",
    ()=>updateUserAddress,
    "updateUserProfile",
    ()=>updateUserProfile,
    "verifyResetCodeApi",
    ()=>verifyResetCodeApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebaseClient.js [app-client] (ecmascript)");
;
const API_URL = ("TURBOPACK compile-time value", "http://localhost:5000/api/v1") || 'http://localhost:5000/api/v1';
function getToken() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return localStorage.getItem('pcs_token') || localStorage.getItem('token');
}
function setToken(token) {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (token) {
        localStorage.setItem('pcs_token', token);
    } else {
        localStorage.removeItem('pcs_token');
        localStorage.removeItem('token');
    }
}
function removeToken() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    localStorage.removeItem('pcs_token');
    localStorage.removeItem('token');
}
async function registerUser(param) {
    let { name, email, password, phone, mobile, userType, avatar } = param;
    const fcmToken = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["acquireBrowserFcmToken"])({
        askPermission: true,
        timeoutMs: 2500
    }).catch(()=>'');
    const isFileUpload = typeof File !== 'undefined' && avatar instanceof File;
    let headers = {};
    let body;
    if (isFileUpload) {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('password', password);
        formData.append('phone', phone || mobile || '');
        formData.append('userType', userType || 'individual');
        formData.append('avatar', avatar);
        if (fcmToken) formData.append('fcmToken', fcmToken);
        body = formData;
    } else {
        headers = {
            'Content-Type': 'application/json'
        };
        body = JSON.stringify({
            name,
            email,
            password,
            phone: phone || mobile || '',
            userType: userType || 'individual',
            ...avatar ? {
                avatar
            } : {},
            ...fcmToken ? {
                fcmToken
            } : {}
        });
    }
    const res = await fetch("".concat(API_URL, "/auth/register"), {
        method: 'POST',
        headers,
        body
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        const errorMsg = json.message || json.error || 'Registration failed. Please check your details.';
        throw new Error(errorMsg);
    }
    const { user, token } = json.data || {};
    if (token) {
        setToken(token);
    }
    return {
        user,
        token
    };
}
async function loginUser(param) {
    let { identifier, email, password } = param;
    const fcmToken = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["acquireBrowserFcmToken"])({
        askPermission: true,
        timeoutMs: 2500
    }).catch(()=>'');
    const res = await fetch("".concat(API_URL, "/auth/login"), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            identifier: identifier || email,
            password,
            ...fcmToken ? {
                fcmToken
            } : {}
        })
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        const errorMsg = json.message || json.error || 'Login failed. Please check your credentials.';
        throw new Error(errorMsg);
    }
    const { user, token } = json.data || {};
    if (token) {
        setToken(token);
    }
    return {
        user,
        token
    };
}
async function getMe() {
    const token = getToken();
    if (!token) return null;
    const res = await fetch("".concat(API_URL, "/auth/me"), {
        method: 'GET',
        headers: {
            Authorization: "Bearer ".concat(token)
        }
    });
    if (!res.ok) {
        removeToken();
        return null;
    }
    const json = await res.json().catch(()=>({}));
    return json.data || null;
}
async function logoutUser() {
    removeToken();
    try {
        await fetch("".concat(API_URL, "/auth/logout"), {
            method: 'POST'
        });
    } catch (e) {
    // ignore
    }
}
async function getUserAddresses() {
    const token = getToken();
    if (!token) return [];
    const res = await fetch("".concat(API_URL, "/auth/addresses"), {
        method: 'GET',
        headers: {
            Authorization: "Bearer ".concat(token)
        },
        cache: 'no-store'
    });
    if (!res.ok) return [];
    const json = await res.json().catch(()=>({}));
    return json.data || [];
}
async function addUserAddress(addressData) {
    const token = getToken();
    if (!token) throw new Error('You must be signed in to add an address');
    const res = await fetch("".concat(API_URL, "/auth/addresses"), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: "Bearer ".concat(token)
        },
        body: JSON.stringify(addressData)
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to add address in database');
    }
    return json.data;
}
async function updateUserAddress(addressId, addressData) {
    const token = getToken();
    if (!token) throw new Error('You must be signed in to update an address');
    const res = await fetch("".concat(API_URL, "/auth/addresses/").concat(addressId), {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: "Bearer ".concat(token)
        },
        body: JSON.stringify(addressData)
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to update address in database');
    }
    return json.data;
}
async function deleteUserAddress(addressId) {
    const token = getToken();
    if (!token) throw new Error('You must be signed in to delete an address');
    const res = await fetch("".concat(API_URL, "/auth/addresses/").concat(addressId), {
        method: 'DELETE',
        headers: {
            Authorization: "Bearer ".concat(token)
        }
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to delete address from database');
    }
    return json.data;
}
async function updateUserProfile(profileData) {
    const token = getToken();
    if (!token) throw new Error('You must be signed in to update your profile');
    const isFileUpload = typeof File !== 'undefined' && (profileData === null || profileData === void 0 ? void 0 : profileData.avatar) instanceof File;
    const headers = {
        Authorization: "Bearer ".concat(token)
    };
    let body;
    if (isFileUpload) {
        const formData = new FormData();
        Object.entries(profileData).forEach((param)=>{
            let [key, value] = param;
            if (key === 'avatar') {
                formData.append('avatar', value);
            } else if (value !== undefined && value !== null) {
                formData.append(key, String(value));
            }
        });
        body = formData;
    } else {
        headers['Content-Type'] = 'application/json';
        body = JSON.stringify(profileData);
    }
    const res = await fetch("".concat(API_URL, "/auth/profile"), {
        method: 'PUT',
        headers,
        body
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to update profile details');
    }
    return json.data;
}
async function changePassword(passwordData) {
    const token = getToken();
    if (!token) throw new Error('You must be signed in to change your password');
    const res = await fetch("".concat(API_URL, "/auth/change-password"), {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: "Bearer ".concat(token)
        },
        body: JSON.stringify(passwordData)
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to update password');
    }
    return json.data;
}
async function getPaymentMethods() {
    const token = getToken();
    if (!token) return [];
    const res = await fetch("".concat(API_URL, "/auth/payment-methods"), {
        method: 'GET',
        headers: {
            Authorization: "Bearer ".concat(token)
        },
        cache: 'no-store'
    });
    if (!res.ok) return [];
    const json = await res.json().catch(()=>({}));
    return json.data || [];
}
async function addPaymentMethod(paymentData) {
    const token = getToken();
    if (!token) throw new Error('You must be signed in to save a payment method');
    const res = await fetch("".concat(API_URL, "/auth/payment-methods"), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: "Bearer ".concat(token)
        },
        body: JSON.stringify(paymentData)
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to save payment method');
    }
    return json.data;
}
async function deletePaymentMethod(id) {
    const token = getToken();
    if (!token) throw new Error('You must be signed in to remove a payment method');
    const res = await fetch("".concat(API_URL, "/auth/payment-methods/").concat(id), {
        method: 'DELETE',
        headers: {
            Authorization: "Bearer ".concat(token)
        }
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to remove payment method');
    }
    return json.data;
}
async function getWishlist() {
    const token = getToken();
    if (!token) return [];
    const res = await fetch("".concat(API_URL, "/auth/wishlist"), {
        headers: {
            Authorization: "Bearer ".concat(token)
        },
        cache: 'no-store'
    });
    if (!res.ok) return [];
    const json = await res.json().catch(()=>({}));
    return json.data || [];
}
async function syncWishlistToDb(wishlist) {
    const token = getToken();
    if (!token) return;
    await fetch("".concat(API_URL, "/auth/wishlist"), {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: "Bearer ".concat(token)
        },
        body: JSON.stringify({
            wishlist
        })
    });
}
async function toggleWishlistItemApi(productId) {
    const token = getToken();
    if (!token) throw new Error('Not authenticated');
    const res = await fetch("".concat(API_URL, "/auth/wishlist/toggle"), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: "Bearer ".concat(token)
        },
        body: JSON.stringify({
            productId
        })
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) throw new Error(json.message || 'Failed to toggle wishlist');
    return json.data;
}
async function updateNotificationPreferences(prefs) {
    const token = getToken();
    if (!token) throw new Error('You must be signed in to update notifications');
    const res = await fetch("".concat(API_URL, "/auth/notifications"), {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            Authorization: "Bearer ".concat(token)
        },
        body: JSON.stringify(prefs)
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to update preferences');
    }
    return json.data;
}
async function forgotPasswordApi(email) {
    const res = await fetch("".concat(API_URL, "/auth/forgot-password"), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: String(email).trim().toLowerCase()
        })
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        const errorMsg = json.message || json.error || 'Failed to request password reset code. Please check your email.';
        throw new Error(errorMsg);
    }
    return json.data || {};
}
async function verifyResetCodeApi(param) {
    let { email, code } = param;
    const res = await fetch("".concat(API_URL, "/auth/verify-reset-code"), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: String(email).trim().toLowerCase(),
            code: String(code).trim()
        })
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        const errorMsg = json.message || json.error || 'Invalid or expired verification code.';
        throw new Error(errorMsg);
    }
    return json.data || {
        valid: true
    };
}
async function resetPasswordApi(param) {
    let { email, code, newPassword } = param;
    const res = await fetch("".concat(API_URL, "/auth/reset-password"), {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            email: String(email).trim().toLowerCase(),
            code: String(code).trim(),
            newPassword
        })
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        const errorMsg = json.message || json.error || 'Failed to reset password. Please try again.';
        throw new Error(errorMsg);
    }
    return json.data || {};
}
const authApi = {
    registerUser,
    loginUser,
    forgotPasswordApi,
    verifyResetCodeApi,
    resetPasswordApi,
    getMe,
    updateProfile: updateUserProfile,
    updateUserProfile,
    changePassword,
    getUserAddresses,
    addUserAddress,
    updateUserAddress,
    deleteUserAddress,
    getPaymentMethods,
    addPaymentMethod,
    deletePaymentMethod,
    updateNotificationPreferences,
    getWishlist,
    syncWishlistToDb,
    toggleWishlistItemApi,
    logoutUser,
    getToken,
    setToken,
    removeToken
};
const __TURBOPACK__default__export__ = authApi;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/notificationApi.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "deleteMyNotification",
    ()=>deleteMyNotification,
    "getMyNotifications",
    ()=>getMyNotifications,
    "getUnreadNotificationCount",
    ()=>getUnreadNotificationCount,
    "markAllNotificationsRead",
    ()=>markAllNotificationsRead,
    "markNotificationRead",
    ()=>markNotificationRead,
    "registerFcmTokenApi",
    ()=>registerFcmTokenApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/authApi.js [app-client] (ecmascript)");
;
function buildHeaders() {
    const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getToken"])();
    if (!token) {
        throw new Error('Please log in to view notifications.');
    }
    return {
        'Content-Type': 'application/json',
        Authorization: "Bearer ".concat(token)
    };
}
async function getMyNotifications() {
    let type = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 'all';
    const params = new URLSearchParams();
    if (type && type !== 'all') params.set('type', type);
    const res = await fetch("".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_URL"], "/notifications?").concat(params.toString()), {
        method: 'GET',
        headers: buildHeaders(),
        cache: 'no-store'
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to load notifications');
    }
    return json.data || {
        notifications: [],
        unreadCount: 0
    };
}
async function getUnreadNotificationCount() {
    var _json_data;
    const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getToken"])();
    if (!token) return 0;
    const res = await fetch("".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_URL"], "/notifications/unread-count"), {
        method: 'GET',
        headers: {
            Authorization: "Bearer ".concat(token)
        },
        cache: 'no-store'
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) return 0;
    return Number((json === null || json === void 0 ? void 0 : (_json_data = json.data) === null || _json_data === void 0 ? void 0 : _json_data.unreadCount) || 0);
}
async function markNotificationRead(id) {
    const res = await fetch("".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_URL"], "/notifications/").concat(id, "/read"), {
        method: 'PATCH',
        headers: buildHeaders()
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to mark notification as read');
    }
    return json.data;
}
async function markAllNotificationsRead() {
    const res = await fetch("".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_URL"], "/notifications/read-all"), {
        method: 'PATCH',
        headers: buildHeaders()
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to mark all notifications as read');
    }
    return json.data;
}
async function deleteMyNotification(id) {
    const res = await fetch("".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_URL"], "/notifications/").concat(id), {
        method: 'DELETE',
        headers: buildHeaders()
    });
    const json = await res.json().catch(()=>({}));
    if (!res.ok) {
        throw new Error(json.message || 'Failed to remove notification');
    }
    return true;
}
async function registerFcmTokenApi(fcmToken) {
    if (!fcmToken) return false;
    const jwt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getToken"])();
    const headers = {
        'Content-Type': 'application/json'
    };
    if (jwt) {
        headers.Authorization = "Bearer ".concat(jwt);
    }
    const res = await fetch("".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_URL"], "/notifications/fcm-token"), {
        method: 'POST',
        headers,
        body: JSON.stringify({
            token: fcmToken
        })
    });
    return res.ok;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/StoreContext.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StoreProvider",
    ()=>StoreProvider,
    "useStore",
    ()=>useStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/authApi.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$notificationApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/notificationApi.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
;
;
;
const DEFAULT_WISHLIST = [];
const DEFAULT_CART_ITEMS = [];
const StoreContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    wishlistIds: DEFAULT_WISHLIST,
    cartCount: 0,
    cartItems: DEFAULT_CART_ITEMS,
    unreadNotificationCount: 0,
    currentUser: null,
    isLoggingOut: false,
    cartToast: {
        show: false,
        product: null,
        message: ''
    },
    undoToast: {
        show: false,
        type: null,
        label: ''
    },
    showCartToast: ()=>{},
    hideCartToast: ()=>{},
    undoLastAction: ()=>{},
    dismissUndoToast: ()=>{},
    toggleWishlist: ()=>{},
    removeFromWishlist: ()=>{},
    clearWishlist: ()=>{},
    addToCart: ()=>{},
    updateCartItemQuantity: ()=>{},
    removeFromCart: ()=>{},
    clearCart: ()=>{},
    buyNow: ()=>false,
    toggleCartItemSelection: ()=>{},
    selectAllCartItems: ()=>{},
    moveAllToWishlist: ()=>{},
    setCurrentUser: ()=>{},
    setUnreadNotificationCount: ()=>{},
    refreshUnreadNotifications: async ()=>0,
    logout: ()=>{}
});
function StoreProvider(param) {
    let { children } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [wishlistIds, setWishlistIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(DEFAULT_WISHLIST);
    const [cartItems, setCartItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(DEFAULT_CART_ITEMS);
    const [cartCount, setCartCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [unreadNotificationCount, setUnreadNotificationCount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [currentUser, setCurrentUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [isLoggingOut, setIsLoggingOut] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [cartToast, setCartToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        show: false,
        product: null,
        message: ''
    });
    const [undoToast, setUndoToast] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        show: false,
        type: null,
        label: '',
        id: 0
    });
    const lastAddTapRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new Map());
    const undoPayloadRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cartItemsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(DEFAULT_CART_ITEMS);
    const wishlistIdsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(DEFAULT_WISHLIST);
    const isAuthenticated = ()=>Boolean(currentUser || (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getToken"])());
    const redirectToRegister = ()=>{
        if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
        ;
        const currentPath = "".concat(window.location.pathname || '/').concat(window.location.search || '');
        const target = currentPath && !currentPath.startsWith('/register') && !currentPath.startsWith('/login') ? "/register?next=".concat(encodeURIComponent(currentPath)) : '/register';
        router.push(target);
    };
    const commitWishlistIds = (nextIds)=>{
        wishlistIdsRef.current = nextIds;
        setWishlistIds(nextIds);
        try {
            localStorage.setItem('pcs_website_wishlist', JSON.stringify(nextIds));
        } catch (e) {}
    };
    const dismissUndoToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[dismissUndoToast]": ()=>{
            undoPayloadRef.current = null;
            setUndoToast({
                show: false,
                type: null,
                label: '',
                id: 0
            });
        }
    }["StoreProvider.useCallback[dismissUndoToast]"], []);
    const hideCartToast = ()=>{
        setCartToast((prev)=>({
                ...prev,
                show: false
            }));
    };
    const showCartToast = function(product) {
        let message = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 'Product added to your cart!';
        if (!isAuthenticated()) return;
        setCartToast({
            show: true,
            product,
            message
        });
    };
    // Load persisted user and session cart/wishlist on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoreProvider.useEffect": ()=>{
            const init = {
                "StoreProvider.useEffect.init": async ()=>{
                    try {
                        const savedUserStr = localStorage.getItem('pcs_website_user');
                        const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getToken"])();
                        if (savedUserStr && token) {
                            try {
                                const parsedUser = JSON.parse(savedUserStr);
                                setCurrentUser(parsedUser);
                                // Load wishlist from MongoDB database (source of truth)
                                try {
                                    const dbWishlist = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getWishlist"])();
                                    if (Array.isArray(dbWishlist) && dbWishlist.length > 0) {
                                        commitWishlistIds(dbWishlist.map(String));
                                    } else {
                                        // Fallback to localStorage if DB returns empty
                                        const savedWishlist = localStorage.getItem('pcs_website_wishlist');
                                        if (savedWishlist) {
                                            const parsed = JSON.parse(savedWishlist);
                                            if (Array.isArray(parsed) && parsed.length > 0) {
                                                commitWishlistIds(parsed);
                                                // Sync localStorage wishlist up to DB
                                                await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syncWishlistToDb"])(parsed);
                                            }
                                        }
                                    }
                                } catch (e) {
                                    // DB fetch failed, use localStorage
                                    const savedWishlist = localStorage.getItem('pcs_website_wishlist');
                                    if (savedWishlist) {
                                        const parsed = JSON.parse(savedWishlist);
                                        if (Array.isArray(parsed)) commitWishlistIds(parsed);
                                    }
                                }
                                // Load user's saved cart
                                const savedCartItems = localStorage.getItem('pcs_website_cart_items');
                                if (savedCartItems) {
                                    const parsed = JSON.parse(savedCartItems);
                                    if (Array.isArray(parsed)) {
                                        cartItemsRef.current = parsed;
                                        setCartItems(parsed);
                                        const total = parsed.reduce({
                                            "StoreProvider.useEffect.init.total": (acc, it)=>acc + (it.quantity || 1)
                                        }["StoreProvider.useEffect.init.total"], 0);
                                        setCartCount(total);
                                    }
                                }
                            } catch (e) {
                            // ignore
                            }
                        } else {
                            const savedWishlist = localStorage.getItem('pcs_website_wishlist');
                            const parsedWishlist = savedWishlist ? JSON.parse(savedWishlist) : [];
                            commitWishlistIds(Array.isArray(parsedWishlist) ? parsedWishlist : []);
                            const savedCartItems = localStorage.getItem('pcs_website_cart_items');
                            const parsedCart = savedCartItems ? JSON.parse(savedCartItems) : [];
                            if (Array.isArray(parsedCart)) {
                                cartItemsRef.current = parsedCart;
                                setCartItems(parsedCart);
                                setCartCount(parsedCart.reduce({
                                    "StoreProvider.useEffect.init": (acc, item)=>acc + (item.quantity || 1)
                                }["StoreProvider.useEffect.init"], 0));
                            }
                        }
                    } catch (e) {
                    // ignore
                    }
                }
            }["StoreProvider.useEffect.init"];
            init();
        }
    }["StoreProvider.useEffect"], []);
    // ================= WISHLIST =================
    const toggleWishlist = async (productId)=>{
        if (!isAuthenticated()) {
            redirectToRegister();
            return false;
        }
        const idStr = String(productId);
        const prevIds = wishlistIdsRef.current;
        const nextIds = prevIds.includes(idStr) ? prevIds.filter((id)=>id !== idStr) : [
            ...prevIds,
            idStr
        ];
        commitWishlistIds(nextIds);
        if (!currentUser) return true;
        // Sync to MongoDB in background for legacy signed-in sessions.
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["toggleWishlistItemApi"])(productId);
        } catch (e) {
            const current = wishlistIdsRef.current;
            const reverted = current.includes(idStr) ? current.filter((id)=>id !== idStr) : [
                ...current,
                idStr
            ];
            commitWishlistIds(reverted);
        }
        return true;
    };
    const removeFromWishlist = function(productId) {
        let label = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : '';
        const idStr = String(productId);
        const prev = wishlistIdsRef.current;
        const removedIndex = prev.findIndex((id)=>String(id) === idStr);
        if (removedIndex === -1) return;
        const next = prev.filter((id)=>String(id) !== idStr);
        commitWishlistIds(next);
        undoPayloadRef.current = {
            type: 'wishlist',
            productId: idStr,
            index: removedIndex
        };
        setUndoToast({
            show: true,
            type: 'wishlist',
            label: label || 'Wishlist item',
            id: Date.now()
        });
        if (currentUser) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syncWishlistToDb"])(next).catch(()=>{});
    };
    const clearWishlist = ()=>{
        commitWishlistIds([]);
        if (currentUser) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syncWishlistToDb"])([]).catch(()=>{});
    };
    // ================= CART =================
    const syncCart = (nextItems)=>{
        cartItemsRef.current = nextItems;
        setCartItems(nextItems);
        const count = nextItems.reduce((acc, it)=>acc + (it.quantity || 1), 0);
        setCartCount(count);
        try {
            localStorage.setItem('pcs_website_cart_items', JSON.stringify(nextItems));
            localStorage.setItem('pcs_website_cart_count', String(count));
        } catch (e) {
        // ignore
        }
    };
    const addToCart = (productOrId)=>{
        if (!isAuthenticated()) {
            redirectToRegister();
            return false;
        }
        if (!productOrId) return false;
        const isObj = typeof productOrId === 'object' && productOrId !== null;
        const id = isObj ? productOrId.id || productOrId.slug || productOrId._id || "item-".concat(Date.now()) : productOrId;
        // Block rapid duplicate double-taps on the same item within 450ms
        const key = String(id);
        const now = Date.now();
        const prevTap = lastAddTapRef.current.get(key) || 0;
        if (now - prevTap < 450) {
            return false;
        }
        lastAddTapRef.current.set(key, now);
        const currentList = Array.isArray(cartItemsRef.current) ? cartItemsRef.current : [];
        const existingIndex = currentList.findIndex((it)=>it.id === id);
        let next;
        if (existingIndex > -1) {
            next = currentList.map((it, idx)=>idx === existingIndex ? {
                    ...it,
                    ...isObj ? productOrId : {},
                    id,
                    quantity: (it.quantity || 1) + (isObj && productOrId.quantity ? productOrId.quantity : 1)
                } : it);
        } else {
            const newObj = isObj ? {
                ...productOrId,
                id,
                quantity: productOrId.quantity || 1,
                selected: true
            } : {
                id,
                quantity: 1,
                selected: true
            };
            next = [
                ...currentList,
                newObj
            ];
        }
        syncCart(next);
        // Trigger feedback notification
        const toastProduct = isObj ? {
            id,
            name: productOrId.name || productOrId.title || 'Product',
            price: productOrId.price,
            image: productOrId.image || (Array.isArray(productOrId.images) ? productOrId.images[0] : '')
        } : {
            id,
            name: 'Product'
        };
        setCartToast({
            show: true,
            product: toastProduct,
            message: 'Product added to your cart successfully!'
        });
        return true;
    };
    const buyNow = (product)=>{
        if (!isAuthenticated()) {
            redirectToRegister();
            return false;
        }
        if (!product || typeof product !== 'object') return false;
        const id = product.id || product.slug || product._id;
        if (!id) return false;
        const quantity = Math.max(1, Number(product.quantity) || 1);
        const item = {
            ...product,
            id,
            quantity,
            selected: true
        };
        const currentList = Array.isArray(cartItemsRef.current) ? cartItemsRef.current : [];
        const next = [
            ...currentList.filter((cartItem)=>cartItem.id !== id && cartItem.slug !== id && cartItem._id !== id).map((cartItem)=>({
                    ...cartItem,
                    selected: false
                })),
            item
        ];
        syncCart(next);
        return true;
    };
    const updateCartItemQuantity = (productId, newQty)=>{
        if (newQty <= 0) {
            removeFromCart(productId);
            return;
        }
        const next = (Array.isArray(cartItemsRef.current) ? cartItemsRef.current : []).map((it)=>it.id === productId ? {
                ...it,
                quantity: newQty
            } : it);
        syncCart(next);
    };
    const removeFromCart = (productId)=>{
        const currentList = Array.isArray(cartItemsRef.current) ? cartItemsRef.current : [];
        const removedIndex = currentList.findIndex((it)=>it.id === productId || it._id === productId || it.slug === productId);
        if (removedIndex === -1) return;
        const removedItem = currentList[removedIndex];
        const next = currentList.filter((_, idx)=>idx !== removedIndex);
        syncCart(next);
        undoPayloadRef.current = {
            type: 'cart',
            item: removedItem,
            index: removedIndex
        };
        setUndoToast({
            show: true,
            type: 'cart',
            label: removedItem.name || removedItem.title || 'Cart item',
            id: Date.now()
        });
    };
    const undoLastAction = ()=>{
        const payload = undoPayloadRef.current;
        if (!payload) {
            dismissUndoToast();
            return;
        }
        undoPayloadRef.current = null;
        setUndoToast({
            show: false,
            type: null,
            label: '',
            id: 0
        });
        if (payload.type === 'cart' && payload.item) {
            const currentList = Array.isArray(cartItemsRef.current) ? cartItemsRef.current : [];
            const itemId = payload.item.id || payload.item._id || payload.item.slug;
            const existsIdx = currentList.findIndex((it)=>it.id === itemId || it._id === itemId || it.slug === itemId);
            let restored;
            if (existsIdx > -1) {
                restored = currentList.map((it, idx)=>idx === existsIdx ? {
                        ...payload.item,
                        quantity: (it.quantity || 1) + (payload.item.quantity || 1)
                    } : it);
            } else {
                const insertAt = Math.min(Math.max(0, payload.index), currentList.length);
                restored = [
                    ...currentList.slice(0, insertAt),
                    payload.item,
                    ...currentList.slice(insertAt)
                ];
            }
            syncCart(restored);
            return;
        }
        if (payload.type === 'wishlist' && payload.productId) {
            const prev = wishlistIdsRef.current;
            if (prev.includes(payload.productId)) return;
            const insertAt = Math.min(Math.max(0, payload.index), prev.length);
            const restored = [
                ...prev.slice(0, insertAt),
                payload.productId,
                ...prev.slice(insertAt)
            ];
            commitWishlistIds(restored);
            if (currentUser) (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["syncWishlistToDb"])(restored).catch(()=>{});
        }
    };
    const clearCart = ()=>{
        syncCart([]);
    };
    const toggleCartItemSelection = (productId)=>{
        const next = (Array.isArray(cartItemsRef.current) ? cartItemsRef.current : []).map((it)=>it.id === productId ? {
                ...it,
                selected: !it.selected
            } : it);
        syncCart(next);
    };
    const selectAllCartItems = function() {
        let selected = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : true;
        const next = (Array.isArray(cartItemsRef.current) ? cartItemsRef.current : []).map((it)=>({
                ...it,
                selected
            }));
        syncCart(next);
    };
    const moveAllToWishlist = ()=>{
        const newIds = cartItems.map((it)=>String(it.id)).filter((id)=>!wishlistIds.includes(id));
        if (newIds.length > 0) {
            setWishlistIds((prev)=>{
                const next = [
                    ...prev,
                    ...newIds
                ];
                try {
                    localStorage.setItem('pcs_website_wishlist', JSON.stringify(next));
                } catch (e) {
                // Keep the in-memory guest wishlist if browser storage is unavailable.
                }
                return next;
            });
        }
        clearCart();
    };
    const handleSetCurrentUser = (user)=>{
        if (user) {
            setIsLoggingOut(false);
        }
        setCurrentUser(user);
        try {
            if (user) {
                localStorage.setItem('pcs_website_user', JSON.stringify(user));
                // Load wishlist from DB after login
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getWishlist"])().then((dbWishlist)=>{
                    if (Array.isArray(dbWishlist)) {
                        const ids = dbWishlist.map(String);
                        setWishlistIds(ids);
                        localStorage.setItem('pcs_website_wishlist', JSON.stringify(ids));
                    }
                }).catch(()=>{});
            } else {
                localStorage.removeItem('pcs_website_user');
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removeToken"])();
            }
        } catch (e) {
        // ignore
        }
    };
    const refreshUnreadNotifications = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "StoreProvider.useCallback[refreshUnreadNotifications]": async ()=>{
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getToken"])()) {
                setUnreadNotificationCount(0);
                return 0;
            }
            try {
                const count = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$notificationApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUnreadNotificationCount"])();
                setUnreadNotificationCount(count);
                return count;
            } catch (e) {
                return 0;
            }
        }
    }["StoreProvider.useCallback[refreshUnreadNotifications]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "StoreProvider.useEffect": ()=>{
            if (!currentUser && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getToken"])()) {
                setUnreadNotificationCount(0);
                return undefined;
            }
            refreshUnreadNotifications();
            const timer = setInterval(refreshUnreadNotifications, 45000);
            const onFocus = {
                "StoreProvider.useEffect.onFocus": ()=>refreshUnreadNotifications()
            }["StoreProvider.useEffect.onFocus"];
            window.addEventListener('focus', onFocus);
            return ({
                "StoreProvider.useEffect": ()=>{
                    clearInterval(timer);
                    window.removeEventListener('focus', onFocus);
                }
            })["StoreProvider.useEffect"];
        }
    }["StoreProvider.useEffect"], [
        currentUser,
        refreshUnreadNotifications
    ]);
    const logout = function() {
        let redirectPath = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : '/';
        setIsLoggingOut(true);
        setCurrentUser(null);
        cartItemsRef.current = [];
        wishlistIdsRef.current = [];
        lastAddTapRef.current.clear();
        undoPayloadRef.current = null;
        setCartItems([]);
        setCartCount(0);
        setWishlistIds([]);
        setUnreadNotificationCount(0);
        setCartToast({
            show: false,
            product: null,
            message: ''
        });
        setUndoToast({
            show: false,
            type: null,
            label: '',
            id: 0
        });
        try {
            localStorage.removeItem('pcs_website_user');
            localStorage.removeItem('pcs_website_cart_items');
            localStorage.removeItem('pcs_website_cart_count');
            localStorage.removeItem('pcs_website_wishlist');
            sessionStorage.removeItem('pcs_applied_coupon');
            sessionStorage.removeItem('pcs_checkout_idempotency');
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["removeToken"])();
        } catch (e) {
        // ignore
        }
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$authApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["logoutUser"])();
        if (redirectPath) {
            router.replace(redirectPath);
        }
        setTimeout(()=>setIsLoggingOut(false), 400);
    };
    const contextValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "StoreProvider.useMemo[contextValue]": ()=>({
                wishlistIds,
                cartCount,
                cartItems,
                unreadNotificationCount,
                currentUser,
                isLoggingOut,
                cartToast,
                undoToast,
                showCartToast,
                hideCartToast,
                undoLastAction,
                dismissUndoToast,
                toggleWishlist,
                removeFromWishlist,
                clearWishlist,
                addToCart,
                updateCartItemQuantity,
                removeFromCart,
                clearCart,
                buyNow,
                toggleCartItemSelection,
                selectAllCartItems,
                moveAllToWishlist,
                setCurrentUser: handleSetCurrentUser,
                setUnreadNotificationCount,
                refreshUnreadNotifications,
                logout
            })
    }["StoreProvider.useMemo[contextValue]"], // eslint-disable-next-line react-hooks/exhaustive-deps
    [
        wishlistIds,
        cartCount,
        cartItems,
        unreadNotificationCount,
        currentUser,
        isLoggingOut,
        cartToast,
        undoToast
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(StoreContext.Provider, {
        value: contextValue,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/StoreContext.jsx",
        lineNumber: 573,
        columnNumber: 5
    }, this);
}
_s(StoreProvider, "7qOk569eaCSDWVoHuVitGi4YZxM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = StoreProvider;
function useStore() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(StoreContext);
    if (!context) {
        throw new Error('useStore must be used within a StoreProvider');
    }
    return context;
}
_s1(useStore, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
var _c;
__turbopack_context__.k.register(_c, "StoreProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/LanguageContext.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CATEGORY_TRANSLATIONS",
    ()=>CATEGORY_TRANSLATIONS,
    "LanguageProvider",
    ()=>LanguageProvider,
    "TRANSLATIONS",
    ()=>TRANSLATIONS,
    "default",
    ()=>__TURBOPACK__default__export__,
    "useLanguage",
    ()=>useLanguage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
const LanguageContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    language: 'en',
    setLanguage: ()=>{},
    isRtl: false,
    isArabic: false,
    t: (key, fallback)=>fallback || key
});
const CATEGORY_TRANSLATIONS = {
    all: 'جميع المنتجات',
    laptops: 'أجهزة لابتوب',
    laptop: 'أجهزة لابتوب',
    desktops: 'أجهزة مكتبية',
    desktop: 'أجهزة مكتبية',
    workstations: 'محطات عمل',
    workstation: 'محطات عمل',
    'gaming-pcs': 'تجميعات ألعاب',
    gaming: 'قسم الألعاب (جيمنج)',
    business: 'أجهزة الأعمال والشركات',
    'pre-owned': 'مستعمل مضمون (فحص كامل)',
    'genuine-pre-owned': 'مستعمل مضمون (فحص كامل)',
    components: 'قطع غيار',
    monitors: 'شاشات عرض',
    monitor: 'شاشات عرض',
    accessories: 'ملحقات وإكسسوارات',
    networking: 'أجهزة شبكات',
    software: 'برمجيات',
    'all-in-one': 'الكل في واحد'
};
const TRANSLATIONS = {
    en: {
        // Topbar
        callUs: 'Call Us',
        whatsapp: 'WhatsApp',
        trackOrder: 'Track Order',
        needHelp: 'Need Help?',
        storeLocator: 'Store Locator',
        language: 'Language',
        english: 'English',
        arabic: 'العربية',
        // Header & Search
        searchPlaceholder: 'Search for laptops, desktops, gaming PCs, accessories...',
        searchButton: 'Search',
        loginRegister: 'Guest Checkout',
        myAccount: 'My Account',
        signUpFree: 'Checkout as Guest',
        signedInAs: 'Signed in as',
        myProfile: 'My Profile',
        myOrders: 'My Orders',
        signOut: 'Sign Out',
        wishlist: 'Wishlist',
        cart: 'Cart',
        items: 'items',
        emptyWishlist: 'Your wishlist is empty',
        emptyCart: 'Your cart is empty',
        // Main Navigation
        allCategories: 'All Categories',
        loadingCategories: 'Loading categories...',
        noCategoriesFound: 'No categories found',
        home: 'Home',
        products: 'Products',
        aboutUs: 'About Us',
        rentOn: 'Accessories',
        contactUs: 'Contact Us',
        newBadge: 'New',
        // Common Buttons & Badges
        shopNow: 'Shop Now',
        exploreShowroom: 'Explore Our Showroom',
        viewOnGoogleMaps: 'View On Google Maps',
        viewDetails: 'View Details',
        addToCart: 'Add to Cart',
        learnMore: 'Learn More',
        filterBy: 'Filter By',
        sortBy: 'Sort By',
        price: 'Price',
        qar: 'QAR',
        inStock: 'In Stock',
        outOfStock: 'Out of Stock',
        leftInStock: 'Left',
        buyNow: 'Buy Now',
        addToCart: 'Add to Cart',
        added: 'Added!',
        freeDelivery: 'Delivery Terms',
        freeShipping: 'Zone-specific Delivery',
        isoCertifiedBadge: 'ISO-Certified in Qatar',
        readyInventoryBadge: '1,200+ Computers Ready',
        openDaily: 'Open Daily',
        latestBlogsTitle: 'Latest Blogs & Buying Guides',
        viewAllArticles: 'View All Articles',
        topBrandsTitle: 'Authorized Global Brands',
        topBrandsSubtitle: 'Official partners and authorized resellers in Qatar',
        // Home Sections
        featuredCategories: 'Featured Categories',
        exclusiveOffers: 'Exclusive Offers on Top Computers',
        offerEndsIn: 'Offer Ends In:',
        days: 'Days',
        hours: 'Hours',
        mins: 'Mins',
        secs: 'Secs',
        featuredProducts: 'Featured Products',
        featuredProductsSubtitle: 'Discover top-rated computers, laptops, and custom builds',
        tabAllProducts: 'All Products',
        tabBestSellers: 'Best Sellers',
        tabNewArrivals: 'New Arrivals',
        viewAllProducts: 'View All Products',
        offerCardBadge: 'Limited Time Offer',
        saveUpTo: 'Save Up to',
        saveUpToDesc: 'On Selected Laptops & Accessories',
        // Trust Strip
        trustShippingTitle: 'Zone-Specific Delivery',
        trustShippingSubtitle: 'Fees and estimated delivery window depend on your area',
        trustReturnsTitle: 'Prestige Guarantee Returns',
        trustReturnsSubtitle: 'Official return & replacement warranty terms',
        trustWarrantyTitle: '100% Genuine Warranty',
        trustWarrantySubtitle: 'Official manufacturer & PCS warranty included',
        trustPaymentsTitle: 'Secure Payments',
        trustPaymentsSubtitle: 'Cards, Bank Transfer & Showroom POS',
        trustSupportTitle: 'Dedicated Hardware Desk',
        trustSupportSubtitle: 'Phone & WhatsApp technical support',
        // Newsletter
        newsletterTitle: 'Stay Updated with Prestige Computers',
        newsletterSubtitle: 'Get verified new arrivals and hardware updates straight to your inbox.',
        subscribe: 'Subscribe',
        enterEmail: 'Enter your email address',
        subscribedSuccess: "You're subscribed! Watch your inbox for hardware updates.",
        // Footer
        footerAbout: 'Prestige Computer Services (PCS Doha) is an ISO-certified leading reseller of brand-new and certified pre-owned computers, laptops, gaming rigs, and IT solutions in Qatar since 2020.',
        showroomLocation: 'Tower I, 2nd Floor, Office 201, Al-Mirqab Mall, Al Mirqab Al Jadeed St, Doha, Qatar',
        workingHours: 'Sat–Thu: 10:00 AM – 10:00 PM | Fri: 2:30 PM – 10:30 PM',
        allRightsReserved: 'All rights reserved. Prestige Computers.',
        shopColumn: 'Shop',
        serviceColumn: 'Services',
        supportColumn: 'Support',
        companyColumn: 'Company',
        // Policy & Terms
        customerAgreement: 'I have read and understood the above conditions and agree to them.',
        serviceHoursNote: 'Warranty claims and replacements: Sunday–Thursday, 10:00 AM–5:00 PM only.',
        printPolicy: 'Print Policy',
        legalDesk: 'Legal Desk',
        allDocuments: 'All Legal Documents',
        complianceGrievance: 'Compliance & Grievance'
    },
    ar: {
        // Topbar
        callUs: 'اتصل بنا',
        whatsapp: 'واتساب',
        trackOrder: 'تتبع طلبك',
        needHelp: 'هل تحتاج مساعدة؟',
        storeLocator: 'مواقع المتاجر',
        language: 'اللغة',
        english: 'English',
        arabic: 'العربية',
        // Header & Search
        searchPlaceholder: 'ابحث عن أجهزة الكمبيوتر المحمولة، التجميعات، المعالجات، الملحقات...',
        searchButton: 'بحث',
        loginRegister: 'شراء كضيف',
        myAccount: 'حسابي',
        signUpFree: 'إتمام الطلب كضيف',
        signedInAs: 'تم تسجيل الدخول باسم',
        myProfile: 'ملفي الشخصي',
        myOrders: 'طلباتي',
        signOut: 'تسجيل الخروج',
        wishlist: 'المفضلة',
        cart: 'السلة',
        items: 'منتجات',
        emptyWishlist: 'قائمة المفضلة فارغة',
        emptyCart: 'سلة المشتريات فارغة',
        // Main Navigation
        allCategories: 'جميع التصنيفات',
        loadingCategories: 'جاري تحميل التصنيفات...',
        noCategoriesFound: 'لم يتم العثور على تصنيفات',
        home: 'الرئيسية',
        products: 'المنتجات',
        aboutUs: 'من نحن',
        rentOn: 'ملحقات',
        contactUs: 'اتصل بنا',
        newBadge: 'جديد',
        // Common Buttons & Badges
        shopNow: 'تسوق الآن',
        exploreShowroom: 'استكشف صالة العرض',
        viewOnGoogleMaps: 'عرض على خرائط Google',
        viewDetails: 'عرض التفاصيل',
        addToCart: 'أضف إلى السلة',
        learnMore: 'اعرف المزيد',
        filterBy: 'تصفية حسب',
        sortBy: 'ترتيب حسب',
        price: 'السعر',
        qar: 'ر.ق',
        inStock: 'متوفر بالمخزون',
        outOfStock: 'نفدت الكمية',
        leftInStock: 'متبقي',
        buyNow: 'اشتري الآن',
        addToCart: 'أضف للسلة',
        added: 'تمت الإضافة!',
        freeDelivery: 'شروط التوصيل',
        freeShipping: 'توصيل حسب المنطقة',
        isoCertifiedBadge: 'معتمد بشهادة ISO في قطر',
        readyInventoryBadge: '+1,200 جهاز كمبيوتر جاهز',
        openDaily: 'مفتوح يومياً',
        latestBlogsTitle: 'أحدث المقالات ودليل الشراء',
        viewAllArticles: 'عرض جميع المقالات',
        topBrandsTitle: 'كبرى العلامات التجارية العالمية',
        topBrandsSubtitle: 'موزع ووكيل معتمد وموثوق في دولة قطر',
        // Home Sections
        featuredCategories: 'التصنيفات المميزة',
        exclusiveOffers: 'تخفيضات استثنائية على أجهزة الكمبيوتر',
        offerEndsIn: 'ينتهي العرض خلال:',
        days: 'أيام',
        hours: 'ساعات',
        mins: 'دقائق',
        secs: 'ثواني',
        featuredProducts: 'المنتجات المميزة',
        featuredProductsSubtitle: 'استكشف أفضل أجهزة الكمبيوتر المحمولة والمكتبية والتجميعات المعتمدة في قطر',
        tabAllProducts: 'جميع المنتجات',
        tabBestSellers: 'الأكثر مبيعاً',
        tabNewArrivals: 'وصل حديثاً',
        viewAllProducts: 'عرض جميع المنتجات',
        offerCardBadge: 'عرض لفترة محدودة',
        saveUpTo: 'وفر حتى',
        saveUpToDesc: 'على أجهزة لابتوب وملحقات مختارة',
        // Trust Strip
        trustShippingTitle: 'توصيل حسب المنطقة',
        trustShippingSubtitle: 'تُحدد الرسوم والمدة التقديرية وفقاً للمنطقة',
        trustReturnsTitle: 'ضمان الإرجاع المعتمد',
        trustReturnsSubtitle: 'وفق الشروط الرسمية لضمان بريستيج',
        trustWarrantyTitle: 'ضمان أصلي 100%',
        trustWarrantySubtitle: 'ضمان الشركة المصنعة الرسمي ومركز PCS',
        trustPaymentsTitle: 'دفع آمن 100%',
        trustPaymentsSubtitle: 'بطاقات بنكية، تحويل ونقاط بيع في المعرض',
        trustSupportTitle: 'مكتب الدعم الفني المتخصص',
        trustSupportSubtitle: 'دعم فني واستشارات عبر الهاتف والواتساب',
        // Newsletter
        newsletterTitle: 'ابقَ على اطلاع مع بريستيج للكمبيوتر',
        newsletterSubtitle: 'احصل على تحديثات المنتجات الجديدة وأخبار الأجهزة عبر بريدك الإلكتروني.',
        subscribe: 'اشتراك',
        enterEmail: 'أدخل بريدك الإلكتروني',
        subscribedSuccess: 'تم اشتراكك بنجاح! تفقد بريدك الإلكتروني للعروض الحصرية.',
        // Footer
        footerAbout: 'شركة Prestige Computer Services (PCS الدوحة) هي شركة معتمدة بشهادة ISO وأبرز موزع لأجهزة الكمبيوتر الجديدة والمستعملة المعتمدة، التجميعات الاحترافية، وحلول تكنولوجيا المعلومات في قطر منذ عام 2020.',
        showroomLocation: 'البرج 1، الطابق الثاني، مكتب 201، مول المرقاب، شارع المرقاب الجديد، الدوحة، قطر',
        workingHours: 'السبت – الخميس: 10:00 ص – 10:00 م | الجمعة: 2:30 م – 10:30 م',
        allRightsReserved: 'جميع الحقوق محفوظة. بريستيج للكمبيوتر.',
        shopColumn: 'المتجر',
        serviceColumn: 'الخدمات',
        supportColumn: 'الدعم والمساعدة',
        companyColumn: 'عن بريستيج',
        // Policy & Terms
        customerAgreement: 'لقد قرأت وفهمت الشروط المذكورة أعلاه وأوافق عليها.',
        serviceHoursNote: 'ساعات الخدمة: يتم التعامل مع مطالبات الضمان والاستبدال من الأحد إلى الخميس، من 10:00 صباحًا حتى 5:00 مساءً فقط.',
        printPolicy: 'طباعة الوثيقة',
        legalDesk: 'المكتب القانوني',
        allDocuments: 'جميع الوثائق القانونية',
        complianceGrievance: 'الامتثال والشكاوى'
    }
};
function LanguageProvider(param) {
    let { children } = param;
    _s();
    const [language, setLanguageState] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('en');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageProvider.useEffect": ()=>{
            try {
                const saved = localStorage.getItem('pcs_language');
                if (saved === 'ar' || saved === 'en') {
                    setLanguageState(saved);
                }
            } catch (e) {}
        }
    }["LanguageProvider.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageProvider.useEffect": ()=>{
            if (typeof document !== 'undefined') {
                document.documentElement.lang = language;
                document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
            }
        }
    }["LanguageProvider.useEffect"], [
        language
    ]);
    const setLanguage = (lang)=>{
        if (lang !== 'en' && lang !== 'ar') return;
        setLanguageState(lang);
        try {
            localStorage.setItem('pcs_language', lang);
        } catch (e) {}
    };
    const isRtl = language === 'ar';
    const isArabic = language === 'ar';
    const t = (key, fallback)=>{
        var _TRANSLATIONS_language;
        return ((_TRANSLATIONS_language = TRANSLATIONS[language]) === null || _TRANSLATIONS_language === void 0 ? void 0 : _TRANSLATIONS_language[key]) || fallback || TRANSLATIONS.en[key] || key;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LanguageContext.Provider, {
        value: {
            language,
            setLanguage,
            isRtl,
            isArabic,
            t
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/LanguageContext.jsx",
        lineNumber: 315,
        columnNumber: 5
    }, this);
}
_s(LanguageProvider, "6heUTvE9vfou9W5uJs02OyLgRqY=");
_c = LanguageProvider;
const useLanguage = ()=>{
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(LanguageContext);
};
_s1(useLanguage, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
const __TURBOPACK__default__export__ = LanguageContext;
var _c;
__turbopack_context__.k.register(_c, "LanguageProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/categoryApi.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_URL",
    ()=>API_URL,
    "BACKEND_URL",
    ()=>BACKEND_URL,
    "getActiveCategories",
    ()=>getActiveCategories,
    "getCategoryImageUrl",
    ()=>getCategoryImageUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const BACKEND_URL = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
const API_URL = ("TURBOPACK compile-time value", "http://localhost:5000/api/v1") || 'http://localhost:5000/api/v1';
function getCategoryImageUrl(imagePath) {
    if (!imagePath) return '';
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://') || imagePath.startsWith('data:')) {
        return imagePath;
    }
    return "".concat(BACKEND_URL).concat(imagePath);
}
async function getActiveCategories() {
    try {
        const res = await fetch("".concat(API_URL, "/categories"), {
            cache: 'no-store'
        });
        if (!res.ok) throw new Error("HTTP error ".concat(res.status));
        const result = await res.json();
        return result.data || [];
    } catch (err) {
        console.warn('⚠️ Category API fetch note:', err.message);
        return null;
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/utils/formatCurrency.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

/**
 * Format currency in Qatari Riyal (QAR / ر.ق)
 * English: "QAR 2,499"
 * Arabic: "2,499 ر.ق"
 */ __turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "formatCurrency",
    ()=>formatCurrency
]);
function formatCurrency(amount) {
    let isArabic = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
    if (amount === null || amount === undefined || isNaN(amount)) {
        return isArabic ? '0 ر.ق' : 'QAR 0';
    }
    const formatted = Number(amount).toLocaleString('en-US', {
        maximumFractionDigits: 0
    });
    return isArabic ? "".concat(formatted, " ر.ق") : "QAR ".concat(formatted);
}
const __TURBOPACK__default__export__ = formatCurrency;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/services/productApi.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "API_URL",
    ()=>API_URL,
    "BACKEND_URL",
    ()=>BACKEND_URL,
    "default",
    ()=>__TURBOPACK__default__export__,
    "getFeaturedProducts",
    ()=>getFeaturedProducts,
    "getLatestProducts",
    ()=>getLatestProducts,
    "getProductByIdOrSlug",
    ()=>getProductByIdOrSlug,
    "getProductImageUrl",
    ()=>getProductImageUrl,
    "getProducts",
    ()=>getProducts,
    "isProductReadyForSale",
    ()=>isProductReadyForSale
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const BACKEND_URL = ("TURBOPACK compile-time value", "http://localhost:5000") || 'http://localhost:5000';
const API_URL = ("TURBOPACK compile-time value", "http://localhost:5000/api/v1") || 'http://localhost:5000/api/v1';
function getProductImageUrl(imagePath) {
    if (!imagePath) return '';
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://') || imagePath.startsWith('data:')) {
        return imagePath;
    }
    const cleanPath = imagePath.startsWith('/') ? imagePath : "/".concat(imagePath);
    // If the path is an uploaded asset in /uploads/, return /uploads/filename directly
    // so Next.js static asset serving on port 3000 serves it reliably!
    if (cleanPath.startsWith('/uploads/')) {
        return cleanPath;
    }
    return "".concat(BACKEND_URL).concat(cleanPath);
}
function isProductReadyForSale(product) {
    if (!product) return false;
    if (product.status === 'Inactive' || product.isActive === false) return false;
    const price = Number(product.price);
    if (!Number.isFinite(price) || price <= 0) return false;
    return true;
}
async function getProducts() {
    let params = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    try {
        const searchParams = new URLSearchParams();
        Object.entries(params).forEach((param)=>{
            let [key, value] = param;
            if (value !== undefined && value !== null && value !== '') {
                searchParams.append(key, String(value));
            }
        });
        const res = await fetch("".concat(API_URL, "/products?").concat(searchParams.toString()), {
            cache: 'no-store'
        });
        if (!res.ok) throw new Error("HTTP error ".concat(res.status));
        const result = await res.json();
        return result.data || {
            products: [],
            pagination: {
                total: 0
            }
        };
    } catch (err) {
        console.warn('⚠️ Product API fetch note:', err.message);
        return {
            products: [],
            pagination: {
                total: 0
            }
        };
    }
}
async function getFeaturedProducts() {
    try {
        const res = await fetch("".concat(API_URL, "/products/featured"), {
            cache: 'no-store'
        });
        if (!res.ok) throw new Error("HTTP error ".concat(res.status));
        const result = await res.json();
        return result.data || [];
    } catch (err) {
        console.warn('⚠️ Featured products API fetch note:', err.message);
        return [];
    }
}
async function getLatestProducts() {
    let limit = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 8;
    try {
        const res = await fetch("".concat(API_URL, "/products/latest?limit=").concat(limit), {
            cache: 'no-store'
        });
        if (res.ok) {
            const result = await res.json();
            const items = Array.isArray(result === null || result === void 0 ? void 0 : result.data) ? result.data : [];
            if (items.length > 0) return items.slice(0, limit);
        }
    } catch (e) {
    // Fallback below if /latest route is unavailable
    }
    const fallback = await getProducts({
        limit,
        sort: 'newest'
    });
    return Array.isArray(fallback === null || fallback === void 0 ? void 0 : fallback.products) ? fallback.products.slice(0, limit) : [];
}
async function getProductByIdOrSlug(idOrSlug) {
    const res = await fetch("".concat(API_URL, "/products/").concat(encodeURIComponent(idOrSlug)), {
        cache: 'no-store'
    });
    if (res.status === 404) return {
        product: null,
        relatedProducts: []
    };
    if (!res.ok) throw new Error("Product details request failed (".concat(res.status, ")"));
    const result = await res.json();
    return result.data || {
        product: null,
        relatedProducts: []
    };
}
const productApi = {
    getProducts,
    getFeaturedProducts,
    getLatestProducts,
    getProductByIdOrSlug,
    getProductImageUrl,
    isProductReadyForSale,
    BACKEND_URL,
    API_URL
};
const __TURBOPACK__default__export__ = productApi;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/HeaderSearchBar.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HeaderSearchBar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$formatCurrency$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/formatCurrency.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/productApi.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
/* Micro Icons */ function SearchIcon(param) {
    let { className = 'w-4 h-4' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "11",
                cy: "11",
                r: "8"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m21 21-4.35-4.35"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                lineNumber: 15,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
_c = SearchIcon;
function HistoryClockIcon(param) {
    let { className = 'w-4 h-4' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "10"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("polyline", {
                points: "12 6 12 12 16 14"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                lineNumber: 24,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_c1 = HistoryClockIcon;
function TrendingFlameIcon(param) {
    let { className = 'w-4 h-4' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "currentColor",
        className: className,
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12.87 2.22a1 1 0 0 0-1.25.13C9.8 4.2 6.5 8.1 6.5 12.5a5.5 5.5 0 0 0 11 0c0-2.8-1.5-5.3-2.9-7.1-.6-.8-1.2-1.6-1.73-2.42v-.01a1 1 0 0 0-.5-.75ZM12 14a2 2 0 1 1 2-2 2 2 0 0 1-2 2Z"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
            lineNumber: 32,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
        lineNumber: 31,
        columnNumber: 5
    }, this);
}
_c2 = TrendingFlameIcon;
function CloseXIcon(param) {
    let { className = 'w-3.5 h-3.5' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M18 6 6 18M6 6l12 12"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
            lineNumber: 40,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_c3 = CloseXIcon;
function TrashMiniIcon(param) {
    let { className = 'w-3.5 h-3.5' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
            lineNumber: 48,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
        lineNumber: 47,
        columnNumber: 5
    }, this);
}
_c4 = TrashMiniIcon;
function ArrowUpRightIcon(param) {
    let { className = 'w-3.5 h-3.5' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M7 17 17 7M7 7h10v10"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
            lineNumber: 56,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
        lineNumber: 55,
        columnNumber: 5
    }, this);
}
_c5 = ArrowUpRightIcon;
function SpinnerIcon(param) {
    let { className = 'w-4 h-4' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: "animate-spin ".concat(className),
        viewBox: "0 0 24 24",
        fill: "none",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                className: "opacity-25",
                cx: "12",
                cy: "12",
                r: "10",
                stroke: "currentColor",
                strokeWidth: "3"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                className: "opacity-75",
                fill: "currentColor",
                d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
_c6 = SpinnerIcon;
const STORAGE_KEY = 'pcs_recent_searches';
const TRENDING_SEARCHES = [
    {
        en: 'Gaming Laptops',
        ar: 'أجهزة لابتوب للألعاب',
        query: 'gaming laptop'
    },
    {
        en: 'RTX 4060 PC',
        ar: 'تجميعة RTX 4060',
        query: 'RTX 4060'
    },
    {
        en: 'Dell Inspiron 15',
        ar: 'ديل انسبيرون 15',
        query: 'Dell Inspiron 15'
    },
    {
        en: 'MacBook Pro',
        ar: 'ماك بوك برو',
        query: 'MacBook'
    },
    {
        en: 'Workstations',
        ar: 'محطات عمل',
        query: 'workstation'
    },
    {
        en: 'Gaming Monitors',
        ar: 'شاشات ألعاب',
        query: 'monitor'
    },
    {
        en: 'Mechanical Keyboards',
        ar: 'لوحات مفاتيح',
        query: 'keyboard'
    }
];
function HeaderSearchBar(param) {
    let { onSearchSubmit } = param;
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { isArabic, isRtl, t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [recentSearches, setRecentSearches] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [liveProducts, setLiveProducts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isLoading, setIsLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [selectedIndex, setSelectedIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(-1);
    const containerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const debounceTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // 1. Load recent searches from localStorage on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeaderSearchBar.useEffect": ()=>{
            try {
                const stored = localStorage.getItem(STORAGE_KEY);
                if (stored) {
                    const parsed = JSON.parse(stored);
                    if (Array.isArray(parsed)) {
                        setRecentSearches(parsed.filter(Boolean).slice(0, 8));
                    }
                } else {
                    // Starter defaults for first-time users
                    setRecentSearches([
                        'Dell Inspiron 15',
                        'RTX 4060',
                        'Gaming PCs'
                    ]);
                }
            } catch (e) {
                setRecentSearches([
                    'Dell Inspiron 15',
                    'RTX 4060',
                    'Gaming PCs'
                ]);
            }
        }
    }["HeaderSearchBar.useEffect"], []);
    // 2. Save a term to recent searches
    const saveRecentSearch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "HeaderSearchBar.useCallback[saveRecentSearch]": (term)=>{
            const clean = (term || '').trim();
            if (!clean) return;
            setRecentSearches({
                "HeaderSearchBar.useCallback[saveRecentSearch]": (prev)=>{
                    const updated = [
                        clean,
                        ...prev.filter({
                            "HeaderSearchBar.useCallback[saveRecentSearch].updated": (item)=>item.toLowerCase() !== clean.toLowerCase()
                        }["HeaderSearchBar.useCallback[saveRecentSearch].updated"])
                    ].slice(0, 8);
                    try {
                        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
                    } catch (e) {}
                    return updated;
                }
            }["HeaderSearchBar.useCallback[saveRecentSearch]"]);
        }
    }["HeaderSearchBar.useCallback[saveRecentSearch]"], []);
    // 3. Remove single recent search item
    const handleRemoveRecent = (termToRemove, e)=>{
        e.stopPropagation();
        e.preventDefault();
        setRecentSearches((prev)=>{
            const updated = prev.filter((item)=>item !== termToRemove);
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            } catch (e) {}
            return updated;
        });
    };
    // 4. Clear all recent searches
    const handleClearAllRecent = (e)=>{
        e.stopPropagation();
        e.preventDefault();
        setRecentSearches([]);
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (e) {}
    };
    // 5. Click outside listener
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeaderSearchBar.useEffect": ()=>{
            const handleOutsideClick = {
                "HeaderSearchBar.useEffect.handleOutsideClick": (e)=>{
                    if (containerRef.current && !containerRef.current.contains(e.target)) {
                        setIsOpen(false);
                        setSelectedIndex(-1);
                    }
                }
            }["HeaderSearchBar.useEffect.handleOutsideClick"];
            document.addEventListener('mousedown', handleOutsideClick);
            return ({
                "HeaderSearchBar.useEffect": ()=>document.removeEventListener('mousedown', handleOutsideClick)
            })["HeaderSearchBar.useEffect"];
        }
    }["HeaderSearchBar.useEffect"], []);
    // 6. Live product fetch with 180ms debounce
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "HeaderSearchBar.useEffect": ()=>{
            const trimmed = query.trim();
            if (trimmed.length < 1) {
                setLiveProducts([]);
                setIsLoading(false);
                return;
            }
            setIsLoading(true);
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
            debounceTimerRef.current = setTimeout({
                "HeaderSearchBar.useEffect": async ()=>{
                    try {
                        const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProducts"])({
                            search: trimmed,
                            limit: 6
                        });
                        setLiveProducts((res === null || res === void 0 ? void 0 : res.products) || []);
                    } catch (err) {
                        console.warn('Live search error:', err.message);
                        setLiveProducts([]);
                    } finally{
                        setIsLoading(false);
                    }
                }
            }["HeaderSearchBar.useEffect"], 180);
            return ({
                "HeaderSearchBar.useEffect": ()=>{
                    if (debounceTimerRef.current) {
                        clearTimeout(debounceTimerRef.current);
                    }
                }
            })["HeaderSearchBar.useEffect"];
        }
    }["HeaderSearchBar.useEffect"], [
        query
    ]);
    // 7. Navigation handler on select
    const executeSearch = (searchTerm)=>{
        const term = (searchTerm !== undefined ? searchTerm : query).trim();
        if (!term) return;
        saveRecentSearch(term);
        setIsOpen(false);
        setSelectedIndex(-1);
        onSearchSubmit === null || onSearchSubmit === void 0 ? void 0 : onSearchSubmit(term);
        router.push("/products?search=".concat(encodeURIComponent(term)));
    };
    const handleProductClick = (product)=>{
        const term = (product === null || product === void 0 ? void 0 : product.name) || (product === null || product === void 0 ? void 0 : product.title) || query;
        saveRecentSearch(term);
        setIsOpen(false);
        setSelectedIndex(-1);
        const target = (product === null || product === void 0 ? void 0 : product.slug) || (product === null || product === void 0 ? void 0 : product._id) || (product === null || product === void 0 ? void 0 : product.id);
        router.push("/products/".concat(target));
    };
    const handleSubmit = (e)=>{
        e.preventDefault();
        executeSearch();
    };
    // 8. Keyboard navigation: Arrow Down, Arrow Up, Enter, Escape
    const totalItems = query.trim().length >= 1 ? liveProducts.length : recentSearches.length;
    const handleKeyDown = (e)=>{
        if (!isOpen) {
            if (e.key === 'ArrowDown' || e.key === 'Enter') {
                setIsOpen(true);
            }
            return;
        }
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex((prev)=>prev + 1 >= totalItems ? 0 : prev + 1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex((prev)=>prev <= 0 ? totalItems - 1 : prev - 1);
        } else if (e.key === 'Enter') {
            if (selectedIndex >= 0 && selectedIndex < totalItems) {
                e.preventDefault();
                if (query.trim().length >= 1) {
                    handleProductClick(liveProducts[selectedIndex]);
                } else {
                    executeSearch(recentSearches[selectedIndex]);
                }
            } else {
                handleSubmit(e);
            }
        } else if (e.key === 'Escape') {
            var _inputRef_current;
            setIsOpen(false);
            setSelectedIndex(-1);
            (_inputRef_current = inputRef.current) === null || _inputRef_current === void 0 ? void 0 : _inputRef_current.blur();
        }
    };
    // Filter recent searches matching user typing if length is 1
    const filteredRecent = query.trim() ? recentSearches.filter((item)=>item.toLowerCase().includes(query.toLowerCase().trim())) : recentSearches;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: containerRef,
        className: "relative w-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                onSubmit: handleSubmit,
                className: "relative w-full",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center rounded-[10px] p-1 pl-4 rtl:pl-1 rtl:pr-4 border transition-all ".concat(isOpen ? 'bg-white border-action-red ring-2 ring-action-red/15 shadow-xs' : 'bg-[#F8FAFC] border-slate-200 hover:border-slate-300 focus-within:bg-white focus-within:border-action-red focus-within:ring-2 focus-within:ring-action-red/15'),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            ref: inputRef,
                            type: "text",
                            value: query,
                            onChange: (e)=>{
                                setQuery(e.target.value);
                                if (!isOpen) setIsOpen(true);
                                setSelectedIndex(-1);
                            },
                            onFocus: ()=>setIsOpen(true),
                            onKeyDown: handleKeyDown,
                            placeholder: isArabic ? 'ابحث عن أجهزة لابتوب، تجميعات PC، شاشات، ملحقات...' : 'Search laptops, gaming PCs, components and stock codes...',
                            className: "w-full bg-transparent text-[13px] sm:text-[13.5px] font-medium text-charcoal placeholder:text-slate-400 focus:outline-none",
                            "aria-autocomplete": "list",
                            "aria-expanded": isOpen
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                            lineNumber: 274,
                            columnNumber: 11
                        }, this),
                        query && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: ()=>{
                                var _inputRef_current;
                                setQuery('');
                                setLiveProducts([]);
                                setSelectedIndex(-1);
                                (_inputRef_current = inputRef.current) === null || _inputRef_current === void 0 ? void 0 : _inputRef_current.focus();
                            },
                            "aria-label": "Clear search",
                            className: "!min-h-7 !min-w-7 p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-200/70 transition-colors mr-1 rtl:mr-0 rtl:ml-1 cursor-pointer shrink-0",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CloseXIcon, {
                                className: "w-4 h-4"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                lineNumber: 308,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                            lineNumber: 297,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            "aria-label": t ? t('searchButton') : 'Search',
                            className: "!min-h-[38px] h-[38px] w-[42px] sm:w-[44px] rounded-[7px] bg-action-red hover:bg-[#a81228] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer",
                            children: isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SpinnerIcon, {
                                className: "w-[18px] h-[18px]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                lineNumber: 319,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchIcon, {
                                className: "w-[18px] h-[18px]"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                lineNumber: 321,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                            lineNumber: 313,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                    lineNumber: 267,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                lineNumber: 266,
                columnNumber: 7
            }, this),
            isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute left-0 right-0 top-full mt-2 w-full bg-white rounded-2xl shadow-sm border border-gray-150 overflow-hidden z-50 text-gray-900 animate-in fade-in slide-in-from-top-1 duration-150 text-left rtl:text-right",
                children: query.trim().length >= 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "divide-y divide-gray-100",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            onClick: ()=>executeSearch(),
                            className: "px-4 py-3 bg-red-50/50 hover:bg-red-50 text-action-red flex items-center justify-between cursor-pointer transition-colors",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-2.5 min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchIcon, {
                                            className: "w-4 h-4 shrink-0 text-action-red"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 339,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[13px] font-bold truncate",
                                            children: [
                                                isArabic ? 'البحث عن ' : 'Search for ',
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-900 font-extrabold",
                                                    children: [
                                                        "“",
                                                        query,
                                                        "”"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 342,
                                                    columnNumber: 21
                                                }, this),
                                                isArabic ? ' في جميع المنتجات' : ' in All Products'
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 340,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 338,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ArrowUpRightIcon, {
                                    className: "w-4 h-4 shrink-0 rtl:rotate-90 text-action-red"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 346,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                            lineNumber: 334,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-500 flex items-center justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: isArabic ? 'المنتجات المتوفرة' : 'Matching Products'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 352,
                                            columnNumber: 19
                                        }, this),
                                        isLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1 text-[11px] font-normal text-gray-400",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SpinnerIcon, {
                                                    className: "w-3 h-3 text-action-red"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 355,
                                                    columnNumber: 23
                                                }, this),
                                                isArabic ? 'جاري البحث...' : 'Searching...'
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 354,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 351,
                                    columnNumber: 17
                                }, this),
                                isLoading && liveProducts.length === 0 ? // Loading Skeletons
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-1.5 p-2",
                                    children: [
                                        1,
                                        2,
                                        3
                                    ].map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 p-2 rounded-xl  bg-gray-50",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-10 h-10 rounded-lg bg-gray-200 shrink-0"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 366,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1 space-y-1.5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "h-3.5 bg-gray-200 rounded w-3/4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                            lineNumber: 368,
                                                            columnNumber: 27
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "h-3 bg-gray-200 rounded w-1/3"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                            lineNumber: 369,
                                                            columnNumber: 27
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 367,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, n, true, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 365,
                                            columnNumber: 23
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 363,
                                    columnNumber: 19
                                }, this) : liveProducts.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-1 mt-1",
                                    children: liveProducts.map((prod, idx)=>{
                                        var _prod_images;
                                        const isHighlighted = selectedIndex === idx;
                                        const rawImg = prod.image || ((_prod_images = prod.images) === null || _prod_images === void 0 ? void 0 : _prod_images[0]) || '';
                                        const imgUrl = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductImageUrl"])(rawImg);
                                        const title = prod.name || prod.title || 'Product';
                                        const price = Number(prod.price) || 0;
                                        const category = prod.categoryName || prod.categorySlug || prod.brand || 'Computer';
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            onClick: ()=>handleProductClick(prod),
                                            onMouseEnter: ()=>setSelectedIndex(idx),
                                            className: "flex items-center justify-between gap-3 p-2.5 rounded-xl cursor-pointer transition-all ".concat(isHighlighted ? 'bg-red-50/70 border border-red-200 shadow-2xs' : 'hover:bg-gray-50 border border-transparent'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-3 min-w-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-11 h-11 rounded-lg bg-white border border-gray-150 p-1 flex items-center justify-center shrink-0 overflow-hidden shadow-2xs",
                                                            children: imgUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: imgUrl,
                                                                alt: title,
                                                                className: "w-full h-full object-contain",
                                                                onError: (e)=>{
                                                                    e.currentTarget.style.display = 'none';
                                                                }
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                                lineNumber: 399,
                                                                columnNumber: 33
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchIcon, {
                                                                className: "w-5 h-5 text-gray-300"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                                lineNumber: 408,
                                                                columnNumber: 33
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                            lineNumber: 397,
                                                            columnNumber: 29
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "min-w-0 leading-tight",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                    className: "text-[13px] font-bold text-gray-900 truncate",
                                                                    children: title
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                                    lineNumber: 414,
                                                                    columnNumber: 31
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-2 mt-1",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "inline-block text-[10.5px] font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-md",
                                                                            children: category
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                                            lineNumber: 418,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        prod.brand && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-[11px] text-gray-500 font-medium",
                                                                            children: prod.brand
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                                            lineNumber: 422,
                                                                            columnNumber: 35
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                                    lineNumber: 417,
                                                                    columnNumber: 31
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                            lineNumber: 413,
                                                            columnNumber: 29
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 395,
                                                    columnNumber: 27
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-right rtl:text-left shrink-0 pl-2 rtl:pl-0 rtl:pr-2",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[13.5px] font-extrabold text-action-red block",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$formatCurrency$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(price, isArabic)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                        lineNumber: 432,
                                                        columnNumber: 29
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 431,
                                                    columnNumber: 27
                                                }, this)
                                            ]
                                        }, prod._id || prod.slug || idx, true, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 385,
                                            columnNumber: 25
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 375,
                                    columnNumber: 19
                                }, this) : // No live products found
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "p-6 text-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-10 h-10 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-2",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchIcon, {
                                                className: "w-5 h-5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                lineNumber: 444,
                                                columnNumber: 23
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 443,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[13px] font-bold text-gray-800",
                                            children: isArabic ? 'لم يتم العثور على منتجات مطابقة' : 'No products found'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 446,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-[11.5px] text-gray-500 mt-0.5",
                                            children: isArabic ? 'لا توجد نتائج لـ "'.concat(query, '". جرّب البحث بكلمة عامة مثل Dell أو Laptop.') : 'No direct matches for "'.concat(query, '". Try searching with broader terms.')
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 449,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>executeSearch(),
                                            className: "mt-3 px-4 py-1.5 rounded-lg bg-action-red hover:bg-charcoal text-white text-[12px] font-bold transition-colors cursor-pointer shadow-xs inline-flex items-center gap-1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchIcon, {
                                                    className: "w-3.5 h-3.5"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 459,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: isArabic ? 'عرض جميع النتائج في المتجر' : 'Search all in catalog'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 460,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 454,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 442,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                            lineNumber: 350,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            onClick: ()=>executeSearch(),
                            className: "px-4 py-2.5 bg-gray-50 hover:bg-gray-100 flex items-center justify-between text-xs font-semibold text-gray-700 cursor-pointer transition-colors",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: isArabic ? 'عرض جميع النتائج لـ "'.concat(query, '"') : 'See all search results for "'.concat(query, '"')
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 471,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-action-red flex items-center gap-1 font-bold",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: isArabic ? 'انتقال' : 'View all'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 477,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "rtl:rotate-180",
                                            children: "→"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 478,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 476,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                            lineNumber: 467,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                    lineNumber: 332,
                    columnNumber: 13
                }, this) : /* STATE 2: Empty Query => Flipkart Recent Searches + Trending */ /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "divide-y divide-gray-100 max-h-[460px] overflow-y-auto no-scrollbar",
                    children: [
                        filteredRecent.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between px-2 pb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[11.5px] font-bold uppercase tracking-wider text-gray-600 flex items-center gap-1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HistoryClockIcon, {
                                                    className: "w-3.5 h-3.5 text-action-red"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 490,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: isArabic ? 'عمليات البحث الأخيرة' : 'Recent Searches'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 491,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 489,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: handleClearAllRecent,
                                            className: "text-[11.5px] font-bold text-action-red hover:text-action-red hover:underline flex items-center gap-1 cursor-pointer transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TrashMiniIcon, {
                                                    className: "w-3 h-3"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 498,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: isArabic ? 'مسح السجل' : 'Clear History'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 499,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 493,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 488,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-0.5",
                                    children: filteredRecent.map((term, idx)=>{
                                        const isHighlighted = selectedIndex === idx;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            onClick: ()=>executeSearch(term),
                                            onMouseEnter: ()=>setSelectedIndex(idx),
                                            className: "flex items-center justify-between px-3 py-2 rounded-xl text-[13px] font-medium transition-colors cursor-pointer group ".concat(isHighlighted ? 'bg-red-50 text-action-red' : 'text-gray-700 hover:bg-gray-50'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2.5 min-w-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HistoryClockIcon, {
                                                            className: "w-3.5 h-3.5 text-gray-400 group-hover:text-action-red shrink-0 transition-colors"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                            lineNumber: 516,
                                                            columnNumber: 29
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "truncate group-hover:text-gray-900",
                                                            children: term
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                            lineNumber: 517,
                                                            columnNumber: 29
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 515,
                                                    columnNumber: 27
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: (e)=>handleRemoveRecent(term, e),
                                                    "aria-label": "Remove ".concat(term),
                                                    title: isArabic ? 'حذف من السجل' : 'Remove from history',
                                                    className: "w-6 h-6 rounded-md flex items-center justify-center text-gray-300 hover:text-action-red hover:bg-red-100/50 transition-colors cursor-pointer opacity-70 group-hover:opacity-100 shrink-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CloseXIcon, {
                                                        className: "w-3 h-3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                        lineNumber: 526,
                                                        columnNumber: 29
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 519,
                                                    columnNumber: 27
                                                }, this)
                                            ]
                                        }, term, true, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 507,
                                            columnNumber: 25
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 503,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                            lineNumber: 487,
                            columnNumber: 17
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-3 bg-gray-50/60",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1.5 px-2 pb-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TrendingFlameIcon, {
                                            className: "w-3.5 h-3.5 text-amber-500"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 538,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[11.5px] font-bold uppercase tracking-wider text-gray-600",
                                            children: isArabic ? 'عمليات البحث الشائعة' : 'Trending Searches'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 539,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 537,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-wrap gap-2 px-1",
                                    children: TRENDING_SEARCHES.map((item)=>{
                                        const label = isArabic ? item.ar : item.en;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>executeSearch(item.query),
                                            className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-gray-200 hover:border-action-red hover:text-action-red text-gray-700 text-[12px] font-medium shadow-2xs transition-all cursor-pointer hover:shadow-xs ",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchIcon, {
                                                    className: "w-3 h-3 text-gray-400 shrink-0"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 554,
                                                    columnNumber: 25
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                                    lineNumber: 555,
                                                    columnNumber: 25
                                                }, this)
                                            ]
                                        }, item.query, true, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 548,
                                            columnNumber: 23
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 544,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                            lineNumber: 536,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "p-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between px-2 pb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-[11px] font-bold uppercase tracking-wider text-gray-500",
                                            children: isArabic ? 'أبرز الأقسام' : 'Explore Top Categories'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 565,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/categories",
                                            onClick: ()=>setIsOpen(false),
                                            className: "text-[11px] font-bold text-action-red hover:underline",
                                            children: isArabic ? 'عرض الكل' : 'View all'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 568,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 564,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 sm:grid-cols-4 gap-2 px-1",
                                    children: [
                                        {
                                            label: isArabic ? 'أجهزة لابتوب' : 'Laptops',
                                            slug: 'laptops'
                                        },
                                        {
                                            label: isArabic ? 'تجميعات ألعاب' : 'Gaming PCs',
                                            slug: 'gaming'
                                        },
                                        {
                                            label: isArabic ? 'شاشات العرض' : 'Monitors',
                                            slug: 'monitors'
                                        }
                                    ].map((cat, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: cat.href || "/products?cat=".concat(cat.slug),
                                            onClick: ()=>setIsOpen(false),
                                            className: "px-2.5 py-2 rounded-xl bg-gray-50 hover:bg-red-50/70 border border-gray-200/70 hover:border-red-200 text-center text-[12px] font-semibold text-gray-800 hover:text-action-red transition-all",
                                            children: cat.label
                                        }, i, false, {
                                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                            lineNumber: 583,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                                    lineNumber: 577,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                            lineNumber: 563,
                            columnNumber: 15
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                    lineNumber: 484,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
                lineNumber: 329,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/HeaderSearchBar.jsx",
        lineNumber: 264,
        columnNumber: 5
    }, this);
}
_s(HeaderSearchBar, "5J0fXr9HbCHqnSHWVqa3TCohZ+c=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c7 = HeaderSearchBar;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7;
__turbopack_context__.k.register(_c, "SearchIcon");
__turbopack_context__.k.register(_c1, "HistoryClockIcon");
__turbopack_context__.k.register(_c2, "TrendingFlameIcon");
__turbopack_context__.k.register(_c3, "CloseXIcon");
__turbopack_context__.k.register(_c4, "TrashMiniIcon");
__turbopack_context__.k.register(_c5, "ArrowUpRightIcon");
__turbopack_context__.k.register(_c6, "SpinnerIcon");
__turbopack_context__.k.register(_c7, "HeaderSearchBar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/AnimatedCounter.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AnimatedCounter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
function AnimatedCounter(param) {
    let { value = 0, duration = 220, className = '' } = param;
    _s();
    const target = Number.isFinite(Number(value)) ? Number(value) : 0;
    const [displayValue, setDisplayValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(target);
    const [bumping, setBumping] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const currentRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(target);
    const rafRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AnimatedCounter.useEffect": ()=>{
            const startVal = currentRef.current;
            if (startVal === target) return undefined;
            if (rafRef.current) {
                window.cancelAnimationFrame(rafRef.current);
                rafRef.current = null;
            }
            const reducedMotion = "object" !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (reducedMotion || "object" === 'undefined') {
                currentRef.current = target;
                setDisplayValue(target);
                return undefined;
            }
            setBumping(true);
            const startTime = window.performance.now();
            const tick = {
                "AnimatedCounter.useEffect.tick": (now)=>{
                    const elapsed = now - startTime;
                    const t = Math.min(1, elapsed / duration);
                    const eased = 1 - Math.pow(1 - t, 3);
                    const next = Math.round(startVal + (target - startVal) * eased);
                    currentRef.current = next;
                    setDisplayValue(next);
                    if (t < 1) {
                        rafRef.current = window.requestAnimationFrame(tick);
                    } else {
                        currentRef.current = target;
                        setDisplayValue(target);
                        setBumping(false);
                        rafRef.current = null;
                    }
                }
            }["AnimatedCounter.useEffect.tick"];
            rafRef.current = window.requestAnimationFrame(tick);
            return ({
                "AnimatedCounter.useEffect": ()=>{
                    if (rafRef.current) {
                        window.cancelAnimationFrame(rafRef.current);
                        rafRef.current = null;
                    }
                }
            })["AnimatedCounter.useEffect"];
        }
    }["AnimatedCounter.useEffect"], [
        target,
        duration
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-block tabular-nums transition-transform duration-150 ".concat(bumping ? 'scale-110' : 'scale-100', " ").concat(className),
        children: displayValue
    }, void 0, false, {
        fileName: "[project]/src/components/common/AnimatedCounter.jsx",
        lineNumber: 63,
        columnNumber: 5
    }, this);
}
_s(AnimatedCounter, "2vEThN72TDmaYtW6orlnhMpGJE8=");
_c = AnimatedCounter;
var _c;
__turbopack_context__.k.register(_c, "AnimatedCounter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/MorphIcons.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartAddMorphIcon",
    ()=>CartAddMorphIcon,
    "MenuMorphIcon",
    ()=>MenuMorphIcon,
    "MorphHeartIcon",
    ()=>MorphHeartIcon
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
'use client';
;
function MorphHeartIcon(param) {
    let { filled = false, className = 'w-[18px] h-[18px]' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        className: "".concat(className, " transition-transform duration-250 ease-out ").concat(filled ? 'pcs-heart-pop scale-105' : 'scale-100'),
        fill: filled ? 'currentColor' : 'none',
        stroke: "currentColor",
        strokeWidth: "1.9",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 20.4s-7.5-4.8-9.3-9.3C1.4 7.8 3.6 4.5 7.1 4.5c2 0 3.7 1.1 4.9 2.7 1.2-1.6 2.9-2.7 4.9-2.7 3.5 0 5.7 3.3 4.4 6.6-1.8 4.5-9.3 9.3-9.3 9.3Z"
        }, void 0, false, {
            fileName: "[project]/src/components/common/MorphIcons.jsx",
            lineNumber: 17,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/common/MorphIcons.jsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
_c = MorphHeartIcon;
function CartAddMorphIcon(param) {
    let { added = false, className = 'w-[18px] h-[18px]' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "relative inline-flex items-center justify-center ".concat(className),
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.1",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "absolute inset-0 w-full h-full transition-all duration-220 ease-out ".concat(added ? 'opacity-0 scale-50 -rotate-12' : 'opacity-100 scale-100 rotate-0'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/MorphIcons.jsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 6h18"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/MorphIcons.jsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M16 10a4 4 0 0 1-8 0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/MorphIcons.jsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/MorphIcons.jsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "2.5",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                className: "absolute inset-0 w-full h-full transition-all duration-220 ease-out ".concat(added ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 rotate-12'),
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M20 6 9 17l-5-5"
                }, void 0, false, {
                    fileName: "[project]/src/components/common/MorphIcons.jsx",
                    lineNumber: 51,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/common/MorphIcons.jsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/MorphIcons.jsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c1 = CartAddMorphIcon;
function MenuMorphIcon(param) {
    let { open = false, className = 'w-5 h-5' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.1",
        strokeLinecap: "round",
        className: className,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 6.5h16",
                className: "origin-center transition-transform duration-220 ease-out ".concat(open ? 'translate-y-[5.5px] rotate-45' : '')
            }, void 0, false, {
                fileName: "[project]/src/components/common/MorphIcons.jsx",
                lineNumber: 68,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 12h16",
                className: "origin-center transition-all duration-180 ease-out ".concat(open ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100')
            }, void 0, false, {
                fileName: "[project]/src/components/common/MorphIcons.jsx",
                lineNumber: 74,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 17.5h16",
                className: "origin-center transition-transform duration-220 ease-out ".concat(open ? '-translate-y-[5.5px] -rotate-45' : '')
            }, void 0, false, {
                fileName: "[project]/src/components/common/MorphIcons.jsx",
                lineNumber: 80,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/MorphIcons.jsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
_c2 = MenuMorphIcon;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "MorphHeartIcon");
__turbopack_context__.k.register(_c1, "CartAddMorphIcon");
__turbopack_context__.k.register(_c2, "MenuMorphIcon");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/Navbar.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$constants$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/constants/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$categoryApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/categoryApi.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$HeaderSearchBar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/layout/HeaderSearchBar.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$AnimatedCounter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/AnimatedCounter.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$MorphIcons$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/MorphIcons.jsx [app-client] (ecmascript)");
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
;
;
;
function GlobeIcon(param) {
    let { className = 'w-4 h-4' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "9.2"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M2.8 12h18.4"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 21,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 2.8a14.5 14.5 0 0 1 0 18.4 14.5 14.5 0 0 1 0-18.4Z"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 22,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_c = GlobeIcon;
function TruckIcon(param) {
    let { className = 'w-4 h-4' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M2 7h11v9H2z"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M13 10h4.5l3 3.2V16H13v-6Z"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "6.5",
                cy: "17.5",
                r: "2"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "17",
                cy: "17.5",
                r: "2"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 33,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_c1 = TruckIcon;
function ShieldCheckIcon(param) {
    let { className = 'w-4 h-4' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 3 5 6v6c0 4.5 3 8 7 9.3 4-1.3 7-4.8 7-9.3V6l-7-3Z"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 41,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m9 12.2 2 2 4-4.2"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 42,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 40,
        columnNumber: 5
    }, this);
}
_c2 = ShieldCheckIcon;
function HeadsetIcon(param) {
    let { className = 'w-4 h-4' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.7",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 13a8 8 0 0 1 16 0"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3",
                y: "13",
                width: "3.2",
                height: "5.5",
                rx: "1.4"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "17.8",
                y: "13",
                width: "3.2",
                height: "5.5",
                rx: "1.4"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M19.4 18.5A3 3 0 0 1 16.5 21H13"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 53,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
_c3 = HeadsetIcon;
function SearchIcon(param) {
    let { className = 'w-[18px] h-[18px]' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "11",
                cy: "11",
                r: "7"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m20 20-3.8-3.8"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 62,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 60,
        columnNumber: 5
    }, this);
}
_c4 = SearchIcon;
function HeartIcon(param) {
    let { className = 'w-[22px] h-[22px]' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.75",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 20.4s-7.5-4.8-9.3-9.3C1.4 7.8 3.6 4.5 7.1 4.5c2 0 3.7 1.1 4.9 2.7 1.2-1.6 2.9-2.7 4.9-2.7 3.5 0 5.7 3.3 4.4 6.6-1.8 4.5-9.3 9.3-9.3 9.3Z"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/Navbar.jsx",
            lineNumber: 70,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 69,
        columnNumber: 5
    }, this);
}
_c5 = HeartIcon;
function BellNavIcon(param) {
    let { className = 'w-[21px] h-[21px]' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.75",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75v-.7V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/Navbar.jsx",
            lineNumber: 78,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 77,
        columnNumber: 5
    }, this);
}
_c6 = BellNavIcon;
function CartIcon(param) {
    let { className = 'w-[23px] h-[23px]' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.75",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M2.5 4h2.5l2.2 10.2a1.5 1.5 0 0 0 1.46 1.2h8.84a1.5 1.5 0 0 0 1.45-1.13L20.5 7.5H6.2"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 86,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "9.2",
                cy: "19.5",
                r: "1.4",
                fill: "currentColor",
                stroke: "none"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 87,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "17.2",
                cy: "19.5",
                r: "1.4",
                fill: "currentColor",
                stroke: "none"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 88,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 85,
        columnNumber: 5
    }, this);
}
_c7 = CartIcon;
function MenuIcon(param) {
    let { className = 'w-5 h-5' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.1",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3.5 6.5h17"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 96,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3.5 12h17"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 97,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3.5 17.5h17"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 98,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 95,
        columnNumber: 5
    }, this);
}
_c8 = MenuIcon;
function CloseIcon(param) {
    let { className = 'w-5 h-5' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.1",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M6 6l12 12"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 106,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M18 6 6 18"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 107,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 105,
        columnNumber: 5
    }, this);
}
_c9 = CloseIcon;
function ChevronDownIcon(param) {
    let { className = 'w-3.5 h-3.5' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: className,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m6 9 6 6 6-6"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/Navbar.jsx",
            lineNumber: 115,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 114,
        columnNumber: 5
    }, this);
}
_c10 = ChevronDownIcon;
function SocialIcons() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2.5",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: "https://facebook.com",
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "Facebook",
                className: "w-[18px] h-[18px] rounded-full bg-white text-charcoal hover:bg-action-red hover:text-white flex items-center justify-center transition-colors",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 24 24",
                    className: "w-[11px] h-[11px] fill-current",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 132,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/Navbar.jsx",
                    lineNumber: 131,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: "https://instagram.com",
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "Instagram",
                className: "w-[18px] h-[18px] text-white hover:text-action-red flex items-center justify-center transition-colors",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    className: "w-[16px] h-[16px]",
                    "aria-hidden": "true",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                            x: "2",
                            y: "2",
                            width: "20",
                            height: "20",
                            rx: "5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Navbar.jsx",
                            lineNumber: 154,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Navbar.jsx",
                            lineNumber: 155,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                            x1: "17.5",
                            y1: "6.5",
                            x2: "17.51",
                            y2: "6.5"
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Navbar.jsx",
                            lineNumber: 156,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/Navbar.jsx",
                    lineNumber: 144,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 137,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: "https://youtube.com",
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "YouTube",
                className: "w-[18px] h-[18px] text-white hover:text-action-red flex items-center justify-center transition-colors",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 24 24",
                    className: "w-[18px] h-[18px] fill-current",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M21.58 7.19a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.68.49a2.7 2.7 0 0 0-1.9 1.9C2 8.87 2 12 2 12s0 3.13.42 4.81a2.7 2.7 0 0 0 1.9 1.9c1.68.49 7.68.49 7.68.49s6 0 7.68-.49a2.7 2.7 0 0 0 1.9-1.9c.42-1.68.42-4.81.42-4.81s0-3.13-.42-4.81ZM9.9 15.2V8.8l5.6 3.2-5.6 3.2Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 169,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/Navbar.jsx",
                    lineNumber: 168,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 161,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: "https://linkedin.com",
                target: "_blank",
                rel: "noopener noreferrer",
                "aria-label": "LinkedIn",
                className: "w-[18px] h-[18px] text-white hover:text-action-red flex items-center justify-center transition-colors",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 24 24",
                    className: "w-[16px] h-[16px] fill-current",
                    "aria-hidden": "true",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 182,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/Navbar.jsx",
                    lineNumber: 181,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 174,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/Navbar.jsx",
        lineNumber: 122,
        columnNumber: 5
    }, this);
}
_c11 = SocialIcons;
function NavTabIcon(param) {
    let { id, className = 'w-[16px] h-[16px] shrink-0' } = param;
    switch(id){
        case 'home':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: className,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 194,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M15 21v-6a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 195,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 193,
                columnNumber: 9
            }, this);
        case 'gaming':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: className,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "6",
                        x2: "10",
                        y1: "11",
                        y2: "11"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 201,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "8",
                        x2: "8",
                        y1: "9",
                        y2: "13"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 202,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "15",
                        x2: "15.01",
                        y1: "12",
                        y2: "12"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 203,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                        x1: "18",
                        x2: "18.01",
                        y1: "10",
                        y2: "10"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 204,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 205,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 200,
                columnNumber: 9
            }, this);
        case 'business':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: className,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 211,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        width: "20",
                        height: "14",
                        x: "2",
                        y: "6",
                        rx: "2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 212,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 210,
                columnNumber: 9
            }, this);
        case 'pre-owned':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: className,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 218,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 3v5h5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 219,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "m9.5 12 2 2 4-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 220,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 217,
                columnNumber: 9
            }, this);
        case 'laptops':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: className,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/Navbar.jsx",
                    lineNumber: 226,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 225,
                columnNumber: 9
            }, this);
        case 'accessories':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: className,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M3 18v-6a9 9 0 0 1 18 0v6"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 232,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 233,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 231,
                columnNumber: 9
            }, this);
        case 'components':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: className,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        width: "16",
                        height: "16",
                        x: "4",
                        y: "4",
                        rx: "2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 239,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        width: "6",
                        height: "6",
                        x: "9",
                        y: "9",
                        rx: "1"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 240,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 241,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 238,
                columnNumber: 9
            }, this);
        case 'products':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: className,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "3",
                        y: "3",
                        width: "7",
                        height: "7",
                        rx: "1.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 247,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "14",
                        y: "3",
                        width: "7",
                        height: "7",
                        rx: "1.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 248,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "3",
                        y: "14",
                        width: "7",
                        height: "7",
                        rx: "1.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 249,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                        x: "14",
                        y: "14",
                        width: "7",
                        height: "7",
                        rx: "1.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 250,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 246,
                columnNumber: 9
            }, this);
        case 'contact':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: className,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/Navbar.jsx",
                    lineNumber: 256,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 255,
                columnNumber: 9
            }, this);
        case 'about':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: className,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: "12",
                        cy: "12",
                        r: "9.5"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 262,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 16v-4"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 263,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M12 8h.01"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 264,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 261,
                columnNumber: 9
            }, this);
        case 'blog':
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: className,
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.9",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                "aria-hidden": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 270,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 271,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 269,
                columnNumber: 9
            }, this);
        default:
            return null;
    }
}
_c12 = NavTabIcon;
function NavSearchParamsSync(param) {
    let { onQueryChange } = param;
    _s();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const serialized = (searchParams === null || searchParams === void 0 ? void 0 : searchParams.toString()) || '';
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavSearchParamsSync.useEffect": ()=>{
            onQueryChange(serialized);
        }
    }["NavSearchParamsSync.useEffect"], [
        serialized,
        onQueryChange
    ]);
    return null;
}
_s(NavSearchParamsSync, "wpYCjx3Iuh0YGg4csUQIo9F8Zhk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c13 = NavSearchParamsSync;
function isNavLinkActive(linkHref, pathname, queryString) {
    if (!linkHref || !pathname) return false;
    if (linkHref === '/') return pathname === '/';
    const [basePath, rawQuery] = linkHref.split('?');
    if (rawQuery) {
        const targetParams = new URLSearchParams(rawQuery);
        const targetCategory = (targetParams.get('category') || '').toLowerCase();
        const currentParams = new URLSearchParams(queryString || '');
        const currentCategory = (currentParams.get('category') || currentParams.get('cat') || '').toLowerCase();
        return pathname === basePath && Boolean(targetCategory) && currentCategory === targetCategory;
    }
    if (basePath === '/products') {
        const currentParams = new URLSearchParams(queryString || '');
        const currentCategory = currentParams.get('category') || currentParams.get('cat') || '';
        if (pathname === '/products' && currentCategory) {
            return false;
        }
        return pathname.startsWith('/products');
    }
    return pathname.startsWith(basePath);
}
function Navbar(param) {
    let { wishlistCount, cartCount, onSearch } = param;
    var _this = this;
    _s1();
    const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const { language, setLanguage, isRtl, isArabic, t } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [queryString, setQueryString] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const displayWishlist = wishlistCount !== null && wishlistCount !== void 0 ? wishlistCount : store.wishlistIds.length;
    const displayCart = cartCount !== null && cartCount !== void 0 ? cartCount : store.cartCount;
    const displayNotifications = store.unreadNotificationCount || 0;
    const currentUser = store.currentUser;
    const firstUserName = ((currentUser === null || currentUser === void 0 ? void 0 : currentUser.name) || '').trim().split(/\s+/)[0] || (isArabic ? 'حسابي' : 'Account');
    const [country, setCountry] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('Qatar');
    const [countryOpen, setCountryOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [langOpen, setLangOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [accountOpen, setAccountOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [openDropdownId, setOpenDropdownId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [mobileMenuOpen, setMobileMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [searchValue, setSearchValue] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [liveCategories, setLiveCategories] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showHeader, setShowHeader] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const topHeaderRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const headerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lastScrollYRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Navbar.useEffect": ()=>{
            let isMounted = true;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$categoryApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getActiveCategories"])().then({
                "Navbar.useEffect": (data)=>{
                    if (isMounted) {
                        const categories = Array.isArray(data) ? data : [];
                        setLiveCategories(categories.filter({
                            "Navbar.useEffect": (category)=>{
                                const text = [
                                    category.name,
                                    category.slug,
                                    category.description,
                                    category.type
                                ].filter(Boolean).join(' ');
                                const slugOrName = String(category.slug || category.name || '').trim();
                                return category.type !== 'Rent Only' && !/\b(rental|rentals|renting|rent|leasing|lease)\b|تأجير|استئجار|الإيجار/i.test(text) && !/^desktops?$/i.test(slugOrName);
                            }
                        }["Navbar.useEffect"]));
                    }
                }
            }["Navbar.useEffect"]);
            return ({
                "Navbar.useEffect": ()=>{
                    isMounted = false;
                }
            })["Navbar.useEffect"];
        }
    }["Navbar.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Navbar.useEffect": ()=>{
            let rafId = null;
            const updateVisibility = {
                "Navbar.useEffect.updateVisibility": ()=>{
                    var _headerRef_current, _document_activeElement;
                    rafId = null;
                    const currentY = Math.max(0, window.scrollY || 0);
                    const lastY = lastScrollYRef.current;
                    const diff = currentY - lastY;
                    const isInputFocused = typeof document !== 'undefined' && ((_headerRef_current = headerRef.current) === null || _headerRef_current === void 0 ? void 0 : _headerRef_current.contains(document.activeElement)) && ((_document_activeElement = document.activeElement) === null || _document_activeElement === void 0 ? void 0 : _document_activeElement.tagName) === 'INPUT';
                    if (currentY <= 24 || mobileMenuOpen || langOpen || accountOpen || openDropdownId || isInputFocused) {
                        setShowHeader(true);
                        lastScrollYRef.current = currentY;
                        return;
                    }
                    if (diff > 6 && currentY > 80) {
                        setShowHeader(false);
                        setCountryOpen(false);
                        setLangOpen(false);
                        setAccountOpen(false);
                        setOpenDropdownId(null);
                        lastScrollYRef.current = currentY;
                    } else if (diff < -3) {
                        setShowHeader(true);
                        lastScrollYRef.current = currentY;
                    }
                }
            }["Navbar.useEffect.updateVisibility"];
            const handleScroll = {
                "Navbar.useEffect.handleScroll": ()=>{
                    if (rafId !== null) return;
                    rafId = window.requestAnimationFrame(updateVisibility);
                }
            }["Navbar.useEffect.handleScroll"];
            window.addEventListener('scroll', handleScroll, {
                passive: true
            });
            return ({
                "Navbar.useEffect": ()=>{
                    window.removeEventListener('scroll', handleScroll);
                    if (rafId !== null) window.cancelAnimationFrame(rafId);
                }
            })["Navbar.useEffect"];
        }
    }["Navbar.useEffect"], [
        mobileMenuOpen,
        langOpen,
        accountOpen,
        openDropdownId
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Navbar.useEffect": ()=>{
            const handleOutside = {
                "Navbar.useEffect.handleOutside": (e)=>{
                    var _topHeaderRef_current, _headerRef_current;
                    const insideTop = (_topHeaderRef_current = topHeaderRef.current) === null || _topHeaderRef_current === void 0 ? void 0 : _topHeaderRef_current.contains(e.target);
                    const insideSticky = (_headerRef_current = headerRef.current) === null || _headerRef_current === void 0 ? void 0 : _headerRef_current.contains(e.target);
                    if (!insideTop && !insideSticky) {
                        setCountryOpen(false);
                        setLangOpen(false);
                        setAccountOpen(false);
                        setOpenDropdownId(null);
                    }
                }
            }["Navbar.useEffect.handleOutside"];
            const handleEsc = {
                "Navbar.useEffect.handleEsc": (e)=>{
                    if (e.key === 'Escape') {
                        setCountryOpen(false);
                        setLangOpen(false);
                        setAccountOpen(false);
                        setOpenDropdownId(null);
                        setMobileMenuOpen(false);
                    }
                }
            }["Navbar.useEffect.handleEsc"];
            document.addEventListener('mousedown', handleOutside);
            document.addEventListener('keydown', handleEsc);
            return ({
                "Navbar.useEffect": ()=>{
                    document.removeEventListener('mousedown', handleOutside);
                    document.removeEventListener('keydown', handleEsc);
                }
            })["Navbar.useEffect"];
        }
    }["Navbar.useEffect"], []);
    const handleSearchSubmit = (e)=>{
        e.preventDefault();
        const query = searchValue.trim();
        if (query) {
            router.push("/products?search=".concat(encodeURIComponent(query)));
        } else {
            router.push('/products');
        }
        onSearch === null || onSearch === void 0 ? void 0 : onSearch(query);
    };
    const renderLanguageDropdown = function() {
        let variant = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 'default';
        const mobileCompact = variant === true || variant === 'mobile';
        const topBarCompact = variant === 'topbar';
        const buttonClasses = topBarCompact ? '!min-h-7 h-7 gap-1.5 px-2.5 py-0.5 text-[11.5px] bg-white hover:bg-slate-100 border border-slate-200/90 shadow-2xs' : mobileCompact ? 'min-h-10 gap-1.5 px-2.5 py-1.5 text-[12px] bg-[#F1F5F9] hover:bg-[#E2E8F0]' : 'min-h-10 gap-2 px-4 py-2 text-[12.5px] bg-[#F1F5F9] hover:bg-[#E2E8F0]';
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative",
            onMouseEnter: ()=>{
                setLangOpen(true);
                setOpenDropdownId(null);
            },
            onMouseLeave: ()=>setLangOpen(false),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    type: "button",
                    onClick: ()=>{
                        setLangOpen((prev)=>!prev);
                        setOpenDropdownId(null);
                    },
                    "aria-expanded": langOpen,
                    "aria-haspopup": "listbox",
                    "aria-label": isArabic ? 'تغيير اللغة' : 'Switch language',
                    className: "inline-flex items-center rounded-full font-semibold text-charcoal transition-colors cursor-pointer ".concat(buttonClasses),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GlobeIcon, {
                            className: "".concat(topBarCompact ? 'w-3.5 h-3.5' : 'w-4 h-4', " text-action-red shrink-0")
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Navbar.jsx",
                            lineNumber: 489,
                            columnNumber: 9
                        }, _this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            children: language === 'ar' ? 'العربية' : 'English'
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Navbar.jsx",
                            lineNumber: 490,
                            columnNumber: 9
                        }, _this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChevronDownIcon, {
                            className: "".concat(topBarCompact ? 'w-3 h-3' : 'w-3.5 h-3.5', " text-muted-text transition-transform duration-200 ").concat(langOpen ? 'rotate-180' : '')
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Navbar.jsx",
                            lineNumber: 491,
                            columnNumber: 9
                        }, _this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/Navbar.jsx",
                    lineNumber: 478,
                    columnNumber: 7
                }, _this),
                langOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "pcs-menu-enter absolute top-full pt-2 z-[60] ".concat(topBarCompact ? 'left-0 rtl:left-auto rtl:right-0' : 'right-0 rtl:right-auto rtl:left-0'),
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        role: "listbox",
                        "aria-label": isArabic ? 'اختر اللغة' : 'Select language',
                        className: "w-48 rounded-2xl bg-white shadow-xl border border-slate-100 py-1.5 overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-3.5 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-muted-text",
                                children: isArabic ? 'اللغة' : 'Language'
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                lineNumber: 507,
                                columnNumber: 13
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "option",
                                "aria-selected": language === 'en',
                                onClick: ()=>{
                                    setLanguage('en');
                                    setLangOpen(false);
                                },
                                className: "w-full px-3.5 py-2.5 flex items-center justify-between text-[13px] font-semibold transition-colors cursor-pointer ".concat(language === 'en' ? 'bg-[#FEF2F2] text-action-red' : 'text-charcoal hover:bg-[#F5F5F7]'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#F5F5F7] text-charcoal",
                                                children: "EN"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 524,
                                                columnNumber: 17
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "English"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 525,
                                                columnNumber: 17
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 523,
                                        columnNumber: 15
                                    }, _this),
                                    language === 'en' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        viewBox: "0 0 20 20",
                                        fill: "currentColor",
                                        className: "w-4 h-4 text-action-red",
                                        "aria-hidden": "true",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            fillRule: "evenodd",
                                            d: "M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z",
                                            clipRule: "evenodd"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 529,
                                            columnNumber: 19
                                        }, _this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 528,
                                        columnNumber: 17
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                lineNumber: 510,
                                columnNumber: 13
                            }, _this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                role: "option",
                                "aria-selected": language === 'ar',
                                onClick: ()=>{
                                    setLanguage('ar');
                                    setLangOpen(false);
                                },
                                className: "w-full px-3.5 py-2.5 flex items-center justify-between text-[13px] font-semibold transition-colors cursor-pointer ".concat(language === 'ar' ? 'bg-[#FEF2F2] text-action-red' : 'text-charcoal hover:bg-[#F5F5F7]'),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#F5F5F7] text-charcoal",
                                                children: "AR"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 547,
                                                columnNumber: 17
                                            }, _this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: "العربية"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 548,
                                                columnNumber: 17
                                            }, _this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 546,
                                        columnNumber: 15
                                    }, _this),
                                    language === 'ar' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        viewBox: "0 0 20 20",
                                        fill: "currentColor",
                                        className: "w-4 h-4 text-action-red",
                                        "aria-hidden": "true",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                            fillRule: "evenodd",
                                            d: "M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z",
                                            clipRule: "evenodd"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 552,
                                            columnNumber: 19
                                        }, _this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 551,
                                        columnNumber: 17
                                    }, _this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                lineNumber: 533,
                                columnNumber: 13
                            }, _this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 502,
                        columnNumber: 11
                    }, _this)
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/Navbar.jsx",
                    lineNumber: 495,
                    columnNumber: 9
                }, _this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/layout/Navbar.jsx",
            lineNumber: 470,
            columnNumber: 5
        }, _this);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                fallback: null,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavSearchParamsSync, {
                    onQueryChange: setQueryString
                }, void 0, false, {
                    fileName: "[project]/src/components/layout/Navbar.jsx",
                    lineNumber: 566,
                    columnNumber: 7
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 565,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: topHeaderRef,
                className: "w-full bg-white text-charcoal relative z-[55]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            backgroundColor: '#F8FAFC',
                            color: '#334155'
                        },
                        className: "w-full border-b border-slate-200/80 [&_a]:!min-h-7 [&_a]:!min-w-7",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-[1450px] mx-auto px-4 lg:px-6 h-9 flex items-center justify-between gap-3 text-[12px]",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "hidden sm:block min-w-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/store-locator",
                                        className: "inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-action-red transition-colors truncate",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "#C51630",
                                                strokeWidth: "2.1",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                className: "w-3.5 h-3.5 shrink-0",
                                                "aria-hidden": "true",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 584,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        cx: "12",
                                                        cy: "10",
                                                        r: "3"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 585,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 583,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "truncate",
                                                children: isArabic ? 'المرقاب مول، الدوحة' : 'Al Mirqab Mall, Doha'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 587,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 579,
                                        columnNumber: 13
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                    lineNumber: 578,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full sm:w-auto flex items-center justify-between sm:justify-end gap-3 sm:gap-4 shrink-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-3 sm:gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "hidden lg:inline-flex items-center",
                                                    children: renderLanguageDropdown('topbar')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 594,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/track-order",
                                                    className: "inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-action-red transition-colors whitespace-nowrap",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TruckIcon, {
                                                            className: "w-3.5 h-3.5 text-slate-500"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 601,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: isArabic ? 'تتبع الطلب' : 'Track order'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 602,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 597,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/faq",
                                                    className: "inline-flex items-center font-medium text-slate-600 hover:text-action-red transition-colors whitespace-nowrap",
                                                    children: isArabic ? 'المساعدة والدعم' : 'Help & Support'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 604,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 593,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-1.5",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: "tel:+97441453868",
                                                    title: "+974 4145 3868",
                                                    "aria-label": "Call +974 4145 3868",
                                                    className: "w-7 h-7 rounded-[6px] bg-rose-50 border border-rose-200 text-action-red hover:bg-action-red hover:text-white inline-flex items-center justify-center transition-colors",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        strokeWidth: "2.1",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        className: "w-3.5 h-3.5",
                                                        "aria-hidden": "true",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 620,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 619,
                                                        columnNumber: 17
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 613,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: "https://wa.me/97466919155",
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    title: "".concat(t('whatsapp'), " +974 6691 9155"),
                                                    "aria-label": "".concat(t('whatsapp'), " +974 6691 9155"),
                                                    className: "w-7 h-7 rounded-[6px] bg-emerald-50 border border-emerald-200 text-[#15803D] hover:bg-[#15803D] hover:text-white inline-flex items-center justify-center transition-colors",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "currentColor",
                                                        className: "w-3.5 h-3.5",
                                                        "aria-hidden": "true",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 632,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 631,
                                                        columnNumber: 17
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 623,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 612,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                    lineNumber: 592,
                                    columnNumber: 11
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Navbar.jsx",
                            lineNumber: 576,
                            columnNumber: 9
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 572,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lg:hidden bg-white",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-[1450px] mx-auto px-4 pt-2.5 pb-1.5 flex items-center justify-between gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/",
                                    className: "inline-flex items-center shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                        src: "/logo.png",
                                        alt: "Prestige Computers",
                                        className: "h-[46px] sm:h-[58px] w-auto object-contain",
                                        width: 200,
                                        height: 58
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 644,
                                        columnNumber: 13
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                    lineNumber: 643,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center gap-1.5 sm:gap-3 shrink-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: currentUser ? '/profile' : '/login',
                                            "aria-label": currentUser ? isArabic ? 'حسابي' : 'My Account' : isArabic ? 'تسجيل الدخول' : 'Sign In',
                                            className: "relative w-9 h-9 inline-flex items-center justify-center text-charcoal hover:text-action-red transition-colors",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "1.85",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                className: "w-[21px] h-[21px]",
                                                "aria-hidden": "true",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                        d: "M20 21a8 8 0 1 0-16 0"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 660,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        cx: "12",
                                                        cy: "8",
                                                        r: "4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 661,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 659,
                                                columnNumber: 15
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 654,
                                            columnNumber: 13
                                        }, this),
                                        currentUser && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/profile?tab=notifications",
                                            "aria-label": isArabic ? 'الإشعارات' : 'Notifications',
                                            className: "relative w-9 h-9 inline-flex items-center justify-center text-charcoal hover:text-action-red transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BellNavIcon, {
                                                    className: "w-[21px] h-[21px]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 671,
                                                    columnNumber: 17
                                                }, this),
                                                displayNotifications > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-action-red text-white text-[10px] font-bold flex items-center justify-center leading-none border border-white",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$AnimatedCounter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        value: displayNotifications
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 674,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 673,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 666,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: currentUser ? '/profile?tab=wishlist' : '/register?next=%2Fprofile%3Ftab%3Dwishlist',
                                            "aria-label": isArabic ? 'المفضلة' : 'Wishlist',
                                            className: "relative w-9 h-9 inline-flex items-center justify-center text-charcoal hover:text-action-red transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HeartIcon, {
                                                    className: "w-[21px] h-[21px]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 685,
                                                    columnNumber: 15
                                                }, this),
                                                displayWishlist > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-charcoal text-white text-[10px] font-bold flex items-center justify-center leading-none border border-white",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$AnimatedCounter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        value: displayWishlist
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 688,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 687,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 680,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: currentUser ? '/profile?tab=cart' : '/register?next=%2Fprofile%3Ftab%3Dcart',
                                            "aria-label": t('cart'),
                                            className: "relative w-9 h-9 inline-flex items-center justify-center text-charcoal hover:text-action-red transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CartIcon, {
                                                    className: "w-[21px] h-[21px]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 698,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-action-red text-white text-[10px] font-bold flex items-center justify-center leading-none border border-white",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$AnimatedCounter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        value: displayCart
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 700,
                                                        columnNumber: 17
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 699,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 693,
                                            columnNumber: 13
                                        }, this),
                                        renderLanguageDropdown(true)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                    lineNumber: 653,
                                    columnNumber: 11
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Navbar.jsx",
                            lineNumber: 642,
                            columnNumber: 9
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 641,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 570,
                columnNumber: 5
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                ref: headerRef,
                className: "sticky top-0 z-50 w-full bg-white text-charcoal shadow-xs transition-transform duration-200 ease-out will-change-transform ".concat(showHeader ? 'translate-y-0' : '-translate-y-full lg:translate-y-0'),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-white",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-[1450px] mx-auto px-4 lg:px-6 py-2.5 lg:py-3 flex items-center justify-between gap-3 lg:gap-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "hidden lg:flex items-center shrink-0",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/",
                                        className: "inline-flex items-center shrink-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: "/logo.png",
                                            alt: "Prestige Computers — A Tiny City Full of Amazing Computers",
                                            className: "h-[68px] w-auto object-contain",
                                            width: 240,
                                            height: 68
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 723,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 722,
                                        columnNumber: 13
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                    lineNumber: 721,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-full lg:flex-1 lg:max-w-[590px] flex items-center gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            onClick: ()=>setMobileMenuOpen((prev)=>!prev),
                                            "aria-expanded": mobileMenuOpen,
                                            "aria-label": isArabic ? 'فتح القائمة' : 'Open menu',
                                            className: "lg:hidden !min-h-[46px] h-[46px] w-11 rounded-[10px] border border-slate-200 bg-[#F8FAFC] hover:bg-slate-100 text-charcoal inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$MorphIcons$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuMorphIcon"], {
                                                open: mobileMenuOpen,
                                                className: "w-5 h-5"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 742,
                                                columnNumber: 15
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 735,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 min-w-0",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$layout$2f$HeaderSearchBar$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                onSearchSubmit: onSearch
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 745,
                                                columnNumber: 15
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 744,
                                            columnNumber: 13
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                    lineNumber: 734,
                                    columnNumber: 11
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "hidden lg:flex items-center gap-5 shrink-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/track-order",
                                            onClick: ()=>{
                                                setCountryOpen(false);
                                            },
                                            className: "min-h-11 inline-flex items-center gap-2 text-left rtl:text-right group cursor-pointer",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-8 h-8 text-charcoal group-hover:text-action-red inline-flex items-center justify-center transition-colors shrink-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TruckIcon, {
                                                        className: "w-[21px] h-[21px]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 759,
                                                        columnNumber: 17
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 758,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "leading-tight hidden xl:block",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "block text-[12.5px] font-bold text-charcoal group-hover:text-action-red transition-colors",
                                                            children: isArabic ? 'تتبع طلبك' : 'Track Order'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 762,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "block text-[11px] text-muted-text mt-0.5",
                                                            children: isArabic ? 'رقم الطلب والبريد' : 'Order number'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 765,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 761,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 751,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: currentUser ? '/profile?tab=wishlist' : '/register?next=%2Fprofile%3Ftab%3Dwishlist',
                                            "aria-label": isArabic ? 'المفضلة' : 'Wishlist',
                                            className: "relative min-h-11 inline-flex items-center gap-2 text-charcoal hover:text-action-red transition-colors cursor-pointer group",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "relative w-8 h-8 text-charcoal group-hover:text-action-red inline-flex items-center justify-center transition-colors shrink-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(HeartIcon, {
                                                            className: "w-[21px] h-[21px]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 777,
                                                            columnNumber: 17
                                                        }, this),
                                                        displayWishlist > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "absolute -top-1 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-charcoal text-white text-[10px] font-bold flex items-center justify-center leading-none shadow-xs border border-white",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$AnimatedCounter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                value: displayWishlist
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 780,
                                                                columnNumber: 21
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 779,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 776,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[13px] font-bold",
                                                    children: isArabic ? 'المفضلة' : 'Wishlist'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 784,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 771,
                                            columnNumber: 13
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: currentUser ? '/profile?tab=cart' : '/register?next=%2Fprofile%3Ftab%3Dcart',
                                            "aria-label": t('cart'),
                                            className: "relative min-h-11 inline-flex items-center gap-2 text-charcoal hover:text-action-red transition-colors cursor-pointer group",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "relative w-8 h-8 text-charcoal group-hover:text-action-red inline-flex items-center justify-center transition-colors shrink-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(CartIcon, {
                                                            className: "w-[21px] h-[21px]"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 795,
                                                            columnNumber: 17
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "absolute -top-1 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-action-red text-white text-[10px] font-bold flex items-center justify-center leading-none shadow-xs border border-white",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$AnimatedCounter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                value: displayCart
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 797,
                                                                columnNumber: 19
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 796,
                                                            columnNumber: 17
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 794,
                                                    columnNumber: 15
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-[13px] font-bold",
                                                    children: t('cart')
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 800,
                                                    columnNumber: 15
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 789,
                                            columnNumber: 13
                                        }, this),
                                        currentUser && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/profile?tab=notifications",
                                            "aria-label": isArabic ? 'الإشعارات' : 'Notifications',
                                            title: isArabic ? 'الإشعارات' : 'Notifications',
                                            className: "relative w-10 h-10 rounded-full hover:bg-slate-100 inline-flex items-center justify-center text-charcoal hover:text-action-red transition-colors",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BellNavIcon, {
                                                    className: "w-[21px] h-[21px]"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 812,
                                                    columnNumber: 17
                                                }, this),
                                                displayNotifications > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-action-red text-white text-[10px] font-bold flex items-center justify-center leading-none shadow-xs border border-white",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$AnimatedCounter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        value: displayNotifications
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 815,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 814,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 806,
                                            columnNumber: 15
                                        }, this),
                                        currentUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative",
                                            onMouseEnter: ()=>{
                                                setAccountOpen(true);
                                                setLangOpen(false);
                                            },
                                            onMouseLeave: ()=>setAccountOpen(false),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>setAccountOpen((prev)=>!prev),
                                                    "aria-expanded": accountOpen,
                                                    "aria-haspopup": "menu",
                                                    className: "min-h-10 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200/80 text-[12.5px] font-bold text-charcoal transition-colors cursor-pointer",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "w-6 h-6 rounded-full bg-action-red text-white text-[11px] font-black flex items-center justify-center shrink-0 overflow-hidden",
                                                            children: currentUser.avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: currentUser.avatar,
                                                                alt: currentUser.name || 'Profile',
                                                                className: "w-full h-full object-cover"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 840,
                                                                columnNumber: 23
                                                            }, this) : firstUserName.charAt(0).toUpperCase()
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 838,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "max-w-[92px] truncate",
                                                            children: firstUserName
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 849,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChevronDownIcon, {
                                                            className: "w-3.5 h-3.5 text-muted-text transition-transform ".concat(accountOpen ? 'rotate-180' : '')
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 850,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 831,
                                                    columnNumber: 17
                                                }, this),
                                                accountOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "pcs-menu-enter absolute right-0 rtl:right-auto rtl:left-0 top-full pt-2 z-[60]",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        role: "menu",
                                                        className: "w-52 rounded-2xl bg-white shadow-xl border border-slate-100 py-1.5 overflow-hidden",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "px-4 py-2 border-b border-slate-100",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-[12.5px] font-bold text-charcoal truncate",
                                                                        children: currentUser.name
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                        lineNumber: 860,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-[11px] text-muted-text truncate",
                                                                        children: currentUser.email
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                        lineNumber: 861,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 859,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/profile",
                                                                onClick: ()=>setAccountOpen(false),
                                                                className: "block px-4 py-2 text-[13px] font-semibold text-charcoal hover:bg-[#FEF2F2] hover:text-action-red transition-colors",
                                                                children: isArabic ? 'حسابي' : 'My Profile'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 863,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/profile?tab=orders",
                                                                onClick: ()=>setAccountOpen(false),
                                                                className: "block px-4 py-2 text-[13px] font-semibold text-charcoal hover:bg-[#FEF2F2] hover:text-action-red transition-colors",
                                                                children: isArabic ? 'طلباتي' : 'My Orders'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 870,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/profile?tab=addresses",
                                                                onClick: ()=>setAccountOpen(false),
                                                                className: "block px-4 py-2 text-[13px] font-semibold text-charcoal hover:bg-[#FEF2F2] hover:text-action-red transition-colors",
                                                                children: isArabic ? 'العناوين المحفوظة' : 'Saved Addresses'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 877,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/profile?tab=notifications",
                                                                onClick: ()=>setAccountOpen(false),
                                                                className: "flex items-center justify-between px-4 py-2 text-[13px] font-semibold text-charcoal hover:bg-[#FEF2F2] hover:text-action-red transition-colors",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        children: isArabic ? 'الإشعارات' : 'Notifications'
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                        lineNumber: 889,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    displayNotifications > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        className: "px-1.5 py-0.5 rounded-full bg-action-red text-white text-[10px] font-bold leading-none",
                                                                        children: displayNotifications
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                        lineNumber: 891,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 884,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                type: "button",
                                                                onClick: ()=>{
                                                                    setAccountOpen(false);
                                                                    store.logout('/');
                                                                },
                                                                className: "w-full text-left rtl:text-right px-4 py-2 mt-1 border-t border-slate-100 text-[13px] font-bold text-action-red hover:bg-red-50 transition-colors cursor-pointer",
                                                                children: isArabic ? 'تسجيل الخروج' : 'Sign Out'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 896,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 855,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 854,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 823,
                                            columnNumber: 15
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/login",
                                            className: "min-h-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 bg-white hover:border-action-red hover:text-action-red text-[12.5px] font-bold text-charcoal transition-colors whitespace-nowrap",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                    viewBox: "0 0 24 24",
                                                    fill: "none",
                                                    stroke: "currentColor",
                                                    strokeWidth: "1.9",
                                                    strokeLinecap: "round",
                                                    strokeLinejoin: "round",
                                                    className: "w-4 h-4 shrink-0",
                                                    "aria-hidden": "true",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            d: "M20 21a8 8 0 1 0-16 0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 916,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                            cx: "12",
                                                            cy: "8",
                                                            r: "4"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 917,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 915,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: isArabic ? 'تسجيل الدخول' : 'Sign In'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 919,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 911,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                    lineNumber: 750,
                                    columnNumber: 11
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/Navbar.jsx",
                            lineNumber: 719,
                            columnNumber: 9
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 718,
                        columnNumber: 7
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        style: {
                            backgroundColor: '#101318',
                            color: '#FFFFFF'
                        },
                        className: "bg-charcoal border-t border-b border-white/10 text-[#FFFFFF] relative z-40",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-[1450px] mx-auto px-4 lg:px-6 h-[54px] flex items-center gap-2 lg:gap-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: "w-full flex items-center justify-start lg:justify-center gap-1 lg:gap-2.5 xl:gap-3 overflow-x-auto lg:overflow-visible no-scrollbar",
                                children: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$constants$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAIN_NAV_LINKS"].map((link)=>{
                                    const isOpen = openDropdownId === link.id;
                                    const isCurrent = isNavLinkActive(link.href, pathname, queryString);
                                    const displayLabel = isRtl && link.labelAr ? link.labelAr : link.label;
                                    const displayBadge = isRtl && link.badgeAr ? link.badgeAr : link.badge;
                                    if (link.hasDropdown) {
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                            className: "relative shrink-0",
                                            onMouseEnter: ()=>setOpenDropdownId(link.id),
                                            onMouseLeave: ()=>setOpenDropdownId(null),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: link.href,
                                                        style: {
                                                            color: '#FFFFFF'
                                                        },
                                                        className: "group relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border text-[12.5px] xl:text-[13px] whitespace-nowrap transition-all duration-200 ".concat(isCurrent ? 'bg-action-red border-action-red text-[#FFFFFF] font-bold shadow-xs' : 'border-transparent text-[#FFFFFF] font-semibold hover:bg-white/10 hover:border-white/20 hover:text-[#FFFFFF]'),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavTabIcon, {
                                                                id: link.id
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 957,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: displayLabel
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 958,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChevronDownIcon, {
                                                                className: "w-3 h-3 text-[#FFFFFF] transition-transform duration-200 group-hover:translate-y-0.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 959,
                                                                columnNumber: 25
                                                            }, this),
                                                            !isCurrent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                "aria-hidden": "true",
                                                                style: {
                                                                    background: 'linear-gradient(90deg, #FFFFFF 0%, #FF3B5C 100%)'
                                                                },
                                                                className: "pointer-events-none absolute left-3 right-3 bottom-[3px] h-[2px] rounded-full origin-left rtl:origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-250 ease-out"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 961,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 949,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 948,
                                                    columnNumber: 21
                                                }, this),
                                                isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "pcs-menu-enter hidden lg:block absolute top-full left-0 rtl:left-auto rtl:right-0 pt-2 z-50",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-60 rounded-2xl bg-white shadow-xl py-2 overflow-hidden",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "px-4 py-1.5 text-[10.5px] font-bold uppercase tracking-wider text-muted-text mb-1",
                                                                children: displayLabel
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                lineNumber: 975,
                                                                columnNumber: 27
                                                            }, this),
                                                            link.items.map((subItem)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                    href: subItem.href,
                                                                    onClick: ()=>setOpenDropdownId(null),
                                                                    className: "flex items-center gap-2.5 w-full px-4 py-2.5 text-left rtl:text-right text-[13px] font-semibold text-charcoal hover:bg-[#FEF2F2] hover:text-action-red transition-colors",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "w-1.5 h-1.5 rounded-full bg-border shrink-0"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                            lineNumber: 985,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: subItem.label
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                            lineNumber: 986,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, subItem.label, true, {
                                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                                    lineNumber: 979,
                                                                    columnNumber: 29
                                                                }, this))
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 974,
                                                        columnNumber: 25
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 973,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, link.id, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 942,
                                            columnNumber: 19
                                        }, this);
                                    }
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: "shrink-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: link.href,
                                            style: {
                                                color: '#FFFFFF'
                                            },
                                            className: "group relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] border text-[12.5px] xl:text-[13px] whitespace-nowrap transition-all duration-200 ".concat(isCurrent ? 'bg-action-red border-action-red text-[#FFFFFF] font-bold shadow-xs' : 'border-transparent text-[#FFFFFF] font-semibold hover:bg-white/10 hover:border-white/20 hover:text-[#FFFFFF]'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavTabIcon, {
                                                    id: link.id
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 1006,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: displayLabel
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 1007,
                                                    columnNumber: 21
                                                }, this),
                                                link.badge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "ml-1 rtl:ml-0 rtl:mr-1 px-2 py-0.5 rounded-full bg-action-red text-white text-[10px] font-semibold leading-none shadow-xs",
                                                    children: displayBadge
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 1009,
                                                    columnNumber: 23
                                                }, this),
                                                !isCurrent && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    "aria-hidden": "true",
                                                    style: {
                                                        background: 'linear-gradient(90deg, #FFFFFF 0%, #FF3B5C 100%)'
                                                    },
                                                    className: "pointer-events-none absolute left-3 right-3 bottom-[3px] h-[2px] rounded-full origin-left rtl:origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-250 ease-out"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 1014,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 998,
                                            columnNumber: 19
                                        }, this)
                                    }, link.id, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 997,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                lineNumber: 933,
                                columnNumber: 11
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/Navbar.jsx",
                            lineNumber: 931,
                            columnNumber: 9
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 927,
                        columnNumber: 7
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 711,
                columnNumber: 5
            }, this),
            mobileMenuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 z-50 lg:hidden flex",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        onClick: ()=>setMobileMenuOpen(false),
                        className: "fixed inset-0 bg-black/65 backdrop-blur-[1px]",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 1034,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                        className: "relative z-10 w-[290px] max-w-[85vw] h-full bg-white text-gray-900 flex flex-col shadow-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between px-4 py-3.5 border-b border-gray-100",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: "/logo.png",
                                            alt: "Prestige Computers",
                                            className: "h-9 w-auto object-contain",
                                            width: 120,
                                            height: 36
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 1043,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1042,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        "aria-label": "Close menu",
                                        className: "p-1.5 rounded-lg text-muted-text hover:text-charcoal hover:bg-slate-100 cursor-pointer",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$MorphIcons$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MenuMorphIcon"], {
                                            open: mobileMenuOpen,
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 1057,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1051,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                lineNumber: 1041,
                                columnNumber: 13
                            }, this),
                            currentUser ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-4 py-3 border-b border-gray-100 flex items-center justify-between gap-2 bg-slate-50",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/profile",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: "flex items-center gap-2.5 min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "w-9 h-9 rounded-full bg-action-red text-white text-sm font-black flex items-center justify-center shrink-0 overflow-hidden",
                                                children: currentUser.avatar ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: currentUser.avatar,
                                                    alt: currentUser.name || 'Profile',
                                                    className: "w-full h-full object-cover"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 1071,
                                                    columnNumber: 23
                                                }, this) : firstUserName.charAt(0).toUpperCase()
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1069,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "min-w-0 leading-tight",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[13px] font-bold text-charcoal truncate",
                                                        children: currentUser.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 1081,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-[11px] text-muted-text",
                                                        children: isArabic ? 'عرض الملف الشخصي' : 'View Profile & Orders'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 1082,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1080,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1064,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>{
                                            setMobileMenuOpen(false);
                                            store.logout('/');
                                        },
                                        className: "px-2.5 py-1.5 rounded-lg bg-red-50 text-action-red text-[11.5px] font-bold shrink-0 cursor-pointer",
                                        children: isArabic ? 'خروج' : 'Logout'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1085,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                lineNumber: 1063,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-4 py-3 border-b border-gray-100 flex items-center gap-2 bg-slate-50",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/login",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: "flex-1 min-h-9 rounded-lg bg-action-red text-white text-[12.5px] font-bold flex items-center justify-center",
                                        children: isArabic ? 'تسجيل الدخول' : 'Sign In'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1098,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/register",
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: "flex-1 min-h-9 rounded-lg bg-white border border-slate-200 text-charcoal text-[12.5px] font-bold flex items-center justify-center",
                                        children: isArabic ? 'إنشاء حساب' : 'Register'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1105,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                lineNumber: 1097,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/track-order",
                                onClick: ()=>setMobileMenuOpen(false),
                                className: "px-4 py-3 border-b border-gray-100 flex items-center gap-3 bg-slate-50 hover:bg-slate-100 transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-9 h-9 rounded-full bg-rose-50 border border-rose-200 text-action-red flex items-center justify-center shrink-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TruckIcon, {
                                            className: "w-5 h-5"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 1122,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1121,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "leading-tight",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[13px] font-bold text-charcoal",
                                                children: isArabic ? 'تتبع طلبك' : 'Track Order'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1125,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[11.5px] text-muted-text",
                                                children: isArabic ? 'رقم الطلب والبريد الإلكتروني' : 'Order number and email'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1128,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1124,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                lineNumber: 1116,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 overflow-y-auto no-scrollbar px-3 py-3 space-y-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-text",
                                        children: isRtl ? 'القائمة الرئيسية' : 'Main Navigation'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1136,
                                        columnNumber: 15
                                    }, this),
                                    __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$constants$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MAIN_NAV_LINKS"].map((link)=>{
                                        const displayLabel = isRtl && link.labelAr ? link.labelAr : link.label;
                                        const displayBadge = isRtl && link.badgeAr ? link.badgeAr : link.badge;
                                        const isCurrentMobile = isNavLinkActive(link.href, pathname, queryString);
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: link.href,
                                            onClick: ()=>setMobileMenuOpen(false),
                                            className: "w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-[13.5px] font-medium transition-colors ".concat(isCurrentMobile ? 'bg-action-red/20 text-action-red' : 'text-gray-800 hover:bg-gray-100 hover:text-action-red'),
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "inline-flex items-center gap-2.5",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavTabIcon, {
                                                            id: link.id,
                                                            className: "w-4 h-4 shrink-0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 1154,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: displayLabel
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 1155,
                                                            columnNumber: 23
                                                        }, this),
                                                        displayBadge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "px-2 py-0.5 rounded-full bg-action-red text-white text-[10px] font-semibold leading-none",
                                                            children: displayBadge
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 1157,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 1153,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChevronDownIcon, {
                                                    className: "w-3.5 h-3.5 ".concat(isRtl ? 'rotate-90' : '-rotate-90', " text-muted-text")
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 1162,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, link.id, true, {
                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                            lineNumber: 1144,
                                            columnNumber: 19
                                        }, this);
                                    }),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        href: currentUser ? '/profile?tab=cart' : '/register?next=%2Fprofile%3Ftab%3Dcart',
                                        onClick: ()=>setMobileMenuOpen(false),
                                        className: "w-full px-3 py-2.5 rounded-lg flex items-center justify-between text-[13.5px] font-medium transition-colors ".concat(pathname === '/profile' ? 'bg-action-red/20 text-action-red' : 'text-gray-800 hover:bg-gray-100 hover:text-action-red'),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "My Cart"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 1175,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "px-2 py-0.5 rounded-full bg-action-red text-white text-[10px] font-semibold leading-none",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$AnimatedCounter$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                            value: displayCart
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 1177,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 1176,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1174,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ChevronDownIcon, {
                                                className: "w-3.5 h-3.5 -rotate-90 text-muted-text"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1180,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1166,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "pt-3 border-t border-gray-100",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "px-2.5 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-muted-text",
                                                children: "Explore Categories"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1185,
                                                columnNumber: 17
                                            }, this),
                                            liveCategories && liveCategories.length > 0 ? liveCategories.slice(0, 6).map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/products?category=".concat(c.slug),
                                                    onClick: ()=>setMobileMenuOpen(false),
                                                    className: "w-full px-3 py-2 rounded-lg flex items-center justify-between text-[12.5px] font-medium text-charcoal hover:text-action-red hover:bg-slate-100 transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: c.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 1196,
                                                            columnNumber: 23
                                                        }, this),
                                                        c.productCount ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[10.5px] text-muted-text",
                                                            children: [
                                                                c.productCount,
                                                                " Items"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/layout/Navbar.jsx",
                                                            lineNumber: 1198,
                                                            columnNumber: 25
                                                        }, this) : null
                                                    ]
                                                }, c.slug || c._id, true, {
                                                    fileName: "[project]/src/components/layout/Navbar.jsx",
                                                    lineNumber: 1190,
                                                    columnNumber: 21
                                                }, this)) : null,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/categories",
                                                onClick: ()=>setMobileMenuOpen(false),
                                                className: "w-full px-3 py-2 rounded-lg flex items-center justify-between text-[12.5px] font-semibold text-action-red hover:bg-rose-50 transition-colors",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "View All Categories"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 1210,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: "→"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                                        lineNumber: 1211,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1205,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1184,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                lineNumber: 1135,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "px-4 py-3.5 border-t border-gray-100 space-y-2 text-[11.5px] text-[#d1d5db] bg-[#08080a]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(TruckIcon, {
                                                className: "w-3.5 h-3.5 text-action-red"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1219,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: isArabic ? 'شروط التوصيل حسب المنطقة' : 'Delivery terms vary by Qatar area'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1220,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1218,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ShieldCheckIcon, {
                                                className: "w-3.5 h-3.5 text-action-red"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1223,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: isArabic ? 'تختلف شروط الضمان والإرجاع حسب المنتج' : 'Warranty and returns vary by product'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                                lineNumber: 1224,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/Navbar.jsx",
                                        lineNumber: 1222,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/Navbar.jsx",
                                lineNumber: 1217,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/Navbar.jsx",
                        lineNumber: 1039,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/Navbar.jsx",
                lineNumber: 1033,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}
_s1(Navbar, "XYoYJddHcScDL08f15DtHahBtJk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c14 = Navbar;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7, _c8, _c9, _c10, _c11, _c12, _c13, _c14;
__turbopack_context__.k.register(_c, "GlobeIcon");
__turbopack_context__.k.register(_c1, "TruckIcon");
__turbopack_context__.k.register(_c2, "ShieldCheckIcon");
__turbopack_context__.k.register(_c3, "HeadsetIcon");
__turbopack_context__.k.register(_c4, "SearchIcon");
__turbopack_context__.k.register(_c5, "HeartIcon");
__turbopack_context__.k.register(_c6, "BellNavIcon");
__turbopack_context__.k.register(_c7, "CartIcon");
__turbopack_context__.k.register(_c8, "MenuIcon");
__turbopack_context__.k.register(_c9, "CloseIcon");
__turbopack_context__.k.register(_c10, "ChevronDownIcon");
__turbopack_context__.k.register(_c11, "SocialIcons");
__turbopack_context__.k.register(_c12, "NavTabIcon");
__turbopack_context__.k.register(_c13, "NavSearchParamsSync");
__turbopack_context__.k.register(_c14, "Navbar");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/layout/FooterClient.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>FooterClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
function PhoneOutlineIcon(param) {
    let { className = 'w-5 h-5' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/FooterClient.jsx",
            lineNumber: 9,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/FooterClient.jsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_c = PhoneOutlineIcon;
function WhatsAppIcon(param) {
    let { className = 'w-5 h-5' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "currentColor",
        className: className,
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.5-1.41-1.75-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/FooterClient.jsx",
            lineNumber: 17,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/FooterClient.jsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
_c1 = WhatsAppIcon;
function MailOutlineIcon(param) {
    let { className = 'w-5 h-5' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                width: "20",
                height: "16",
                x: "2",
                y: "4",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterClient.jsx",
                lineNumber: 25,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterClient.jsx",
                lineNumber: 26,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/FooterClient.jsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c2 = MailOutlineIcon;
function LocationPinIcon(param) {
    let { className = 'w-5 h-5' } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.1",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        "aria-hidden": "true",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterClient.jsx",
                lineNumber: 34,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "10",
                r: "3"
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterClient.jsx",
                lineNumber: 35,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/FooterClient.jsx",
        lineNumber: 33,
        columnNumber: 5
    }, this);
}
_c3 = LocationPinIcon;
function LinkChevronIcon() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 20 20",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.4",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: "w-3.5 h-3.5 text-[#DC1414] shrink-0 transition-transform group-hover:translate-x-0.5 rtl:rotate-180",
        "aria-hidden": "true",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "m7.5 5 5 5-5 5"
        }, void 0, false, {
            fileName: "[project]/src/components/layout/FooterClient.jsx",
            lineNumber: 52,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/layout/FooterClient.jsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_c4 = LinkChevronIcon;
function FooterClient() {
    _s();
    const { isArabic } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const shopLinks = [
        {
            href: '/products',
            label: isArabic ? 'جميع المنتجات' : 'All Products'
        },
        {
            href: '/products?category=gaming',
            label: isArabic ? 'أجهزة الألعاب' : 'Gaming'
        },
        {
            href: '/products?category=business',
            label: isArabic ? 'أجهزة الأعمال' : 'Business'
        },
        {
            href: '/products?category=pre-owned',
            label: isArabic ? 'مستعمل مضمون' : 'Pre-Owned'
        },
        {
            href: '/products?category=accessories',
            label: isArabic ? 'الملحقات' : 'Accessories'
        },
        {
            href: '/track-order',
            label: isArabic ? 'تتبع الطلب' : 'Track Order'
        },
        {
            href: '/contact',
            label: isArabic ? 'اتصل بنا' : 'Contact Us'
        }
    ];
    const supportLinks = [
        {
            href: '/about',
            label: isArabic ? 'عن المتجر' : 'About PCS'
        },
        {
            href: '/warranty',
            label: isArabic ? 'الضمان' : 'Warranty'
        },
        {
            href: '/policies',
            label: isArabic ? 'السياسات' : 'Policies'
        },
        {
            href: '/refund-policy',
            label: isArabic ? 'الاستبدال والإرجاع' : 'Refund & Return'
        },
        {
            href: '/shipping-policy',
            label: isArabic ? 'سياسة التوصيل' : 'Delivery Policy'
        },
        {
            href: '/faq',
            label: isArabic ? 'الأسئلة الشائعة' : 'FAQ'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "w-full overflow-x-clip bg-white text-[#101318] border-t-2 border-[#DC1414]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-[1450px] mx-auto px-4 lg:px-6 pt-6 sm:pt-7",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "tel:+97441453868",
                            className: "rounded-2xl px-4 py-3 bg-gradient-to-b from-white to-[#F5F7FA] hover:to-white text-charcoal shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_22px_rgba(220,20,20,0.1)] border border-slate-200/80 transition-all flex items-center gap-3.5 group",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "w-10 h-10 rounded-full bg-[#DC1414] text-white flex items-center justify-center shrink-0 shadow-xs",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PhoneOutlineIcon, {
                                        className: "w-[18px] h-[18px]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                        lineNumber: 89,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 88,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[10.5px] font-bold uppercase tracking-wider text-slate-500",
                                            children: isArabic ? 'اتصل بنا' : 'CALL US'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 92,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[14px] font-extrabold text-charcoal group-hover:text-[#DC1414] truncate transition-colors",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                dir: "ltr",
                                                children: "+974 4145 3868"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 96,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 95,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 91,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                            lineNumber: 84,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "https://wa.me/97466919155",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "rounded-2xl px-4 py-3 bg-gradient-to-b from-white to-[#F5F7FA] hover:to-white text-charcoal shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_22px_rgba(220,20,20,0.1)] border border-slate-200/80 transition-all flex items-center gap-3.5 group",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "w-10 h-10 rounded-full bg-[#DC1414] text-white flex items-center justify-center shrink-0 shadow-xs",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WhatsAppIcon, {
                                        className: "w-5 h-5"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                        lineNumber: 108,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 107,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[10.5px] font-bold uppercase tracking-wider text-slate-500",
                                            children: isArabic ? 'واتساب' : 'WHATSAPP'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 111,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[14px] font-extrabold text-charcoal group-hover:text-[#DC1414] truncate transition-colors",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("bdi", {
                                                dir: "ltr",
                                                children: "+974 6691 9155"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 115,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 114,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 110,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                            lineNumber: 101,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                            href: "mailto:info@pcsdoha.net",
                            className: "rounded-2xl px-4 py-3 bg-gradient-to-b from-white to-[#F5F7FA] hover:to-white text-charcoal shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_22px_rgba(220,20,20,0.1)] border border-slate-200/80 transition-all flex items-center gap-3.5 group",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "w-10 h-10 rounded-full bg-[#DC1414] text-white flex items-center justify-center shrink-0 shadow-xs",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MailOutlineIcon, {
                                        className: "w-[18px] h-[18px]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                        lineNumber: 125,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 124,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[10.5px] font-bold uppercase tracking-wider text-slate-500",
                                            children: isArabic ? 'البريد الإلكتروني' : 'MAIL SUPPORT'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 128,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[14px] font-extrabold text-charcoal group-hover:text-[#DC1414] truncate transition-colors",
                                            children: "info@pcsdoha.net"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 131,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 127,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                            lineNumber: 120,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/store-locator",
                            className: "rounded-2xl px-4 py-3 bg-gradient-to-b from-white to-[#F5F7FA] hover:to-white text-charcoal shadow-[0_6px_18px_rgba(15,23,42,0.06)] hover:shadow-[0_8px_22px_rgba(220,20,20,0.1)] border border-slate-200/80 transition-all flex items-center gap-3.5 group",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "w-10 h-10 rounded-full bg-[#DC1414] text-white flex items-center justify-center shrink-0 shadow-xs",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LocationPinIcon, {
                                        className: "w-[18px] h-[18px]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                        lineNumber: 142,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 141,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[10.5px] font-bold uppercase tracking-wider text-slate-500",
                                            children: isArabic ? 'المعرض' : 'SHOWROOM'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 145,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-[14px] font-extrabold text-charcoal group-hover:text-[#DC1414] truncate transition-colors",
                                            children: isArabic ? 'المرقاب مول، الدوحة' : 'Al-Mirqab Mall, Doha'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 148,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 144,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                            lineNumber: 137,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                    lineNumber: 83,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterClient.jsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-[1450px] mx-auto px-4 lg:px-6 pt-7 sm:pt-8 pb-4 sm:pb-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-0 items-stretch",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-3 lg:pe-6 flex flex-col justify-between text-center sm:text-start",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/",
                                            className: "inline-block",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: "/logo.png",
                                                alt: "Prestige Computers",
                                                className: "h-24 sm:h-28 lg:h-[116px] w-auto object-contain mx-auto sm:mx-0",
                                                width: 360,
                                                height: 124
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 163,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 162,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "mt-2.5 text-[13px] leading-relaxed text-slate-700 max-w-[300px] mx-auto sm:mx-0",
                                            children: isArabic ? 'وجهتك الموثوقة في الدوحة لأجهزة الكمبيوتر والملحقات المتوفرة مع دعم محلي مباشر.' : 'Trusted in Doha for in-stock computers, accessories, and direct local support.'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 171,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 161,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-2.5",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "https://www.facebook.com/pcsdoha/",
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            "aria-label": "Facebook",
                                            className: "w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-[#1877F2] shadow-[0_3px_12px_rgba(15,23,42,0.08)] border border-slate-200/80 flex items-center justify-center transition-all hover:-translate-y-0.5",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                viewBox: "0 0 24 24",
                                                fill: "currentColor",
                                                className: "w-[18px] h-[18px]",
                                                "aria-hidden": "true",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                    d: "M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.6v3h2.6V21h3.3Z"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                    lineNumber: 187,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 186,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 179,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "https://www.instagram.com/pcsdoha/",
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            "aria-label": "Instagram",
                                            className: "w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-[#E4405F] shadow-[0_3px_12px_rgba(15,23,42,0.08)] border border-slate-200/80 flex items-center justify-center transition-all hover:-translate-y-0.5",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                viewBox: "0 0 24 24",
                                                fill: "none",
                                                stroke: "currentColor",
                                                strokeWidth: "2",
                                                strokeLinecap: "round",
                                                strokeLinejoin: "round",
                                                className: "w-[18px] h-[18px]",
                                                "aria-hidden": "true",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                        x: "3",
                                                        y: "3",
                                                        width: "18",
                                                        height: "18",
                                                        rx: "5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 199,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        cx: "12",
                                                        cy: "12",
                                                        r: "4"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 200,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                        cx: "17.4",
                                                        cy: "6.6",
                                                        r: "1",
                                                        fill: "currentColor",
                                                        stroke: "none"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 201,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 198,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 191,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "https://wa.me/97466919155",
                                            target: "_blank",
                                            rel: "noopener noreferrer",
                                            "aria-label": "WhatsApp",
                                            className: "w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-[#16A34A] shadow-[0_3px_12px_rgba(15,23,42,0.08)] border border-slate-200/80 flex items-center justify-center transition-all hover:-translate-y-0.5",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WhatsAppIcon, {
                                                className: "w-[18px] h-[18px]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 212,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 205,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                            href: "tel:+97441453868",
                                            "aria-label": "Call Us",
                                            className: "w-10 h-10 rounded-full bg-white hover:bg-slate-50 text-[#DC1414] shadow-[0_3px_12px_rgba(15,23,42,0.08)] border border-slate-200/80 flex items-center justify-center transition-all hover:-translate-y-0.5",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(PhoneOutlineIcon, {
                                                className: "w-[18px] h-[18px]"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 220,
                                                columnNumber: 17
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 215,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 178,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                            lineNumber: 160,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-4 grid grid-cols-2 gap-5 sm:gap-6 lg:border-s lg:border-[#DC1414]/30",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lg:px-6",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "inline-flex items-center gap-2 pb-2 mb-3 border-b-[1.5px] border-[#DC1414]/70",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-7 h-7 rounded-lg bg-[#DC1414] text-white flex items-center justify-center shrink-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        strokeWidth: "2.1",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        className: "w-4 h-4",
                                                        "aria-hidden": "true",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                lineNumber: 232,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                lineNumber: 233,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 231,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                    lineNumber: 230,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-[12px] sm:text-[13px] font-extrabold uppercase tracking-wide text-charcoal whitespace-nowrap",
                                                    children: isArabic ? 'التسوق والروابط' : 'SHOP & LINKS'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                    lineNumber: 236,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 229,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "space-y-1.5 text-[13.5px] font-medium text-slate-800",
                                            children: shopLinks.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: item.href,
                                                        className: "group inline-flex items-center gap-2 py-0.5 hover:text-[#DC1414] transition-colors",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LinkChevronIcon, {}, void 0, false, {
                                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                lineNumber: 247,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: item.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                lineNumber: 248,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 243,
                                                        columnNumber: 21
                                                    }, this)
                                                }, item.href, false, {
                                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                    lineNumber: 242,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 240,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 228,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "lg:px-6 lg:border-s lg:border-[#DC1414]/30",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "inline-flex items-center gap-2 pb-2 mb-3 border-b-[1.5px] border-[#DC1414]/70",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "w-7 h-7 rounded-lg bg-[#DC1414] text-white flex items-center justify-center shrink-0",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        strokeWidth: "2.1",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        className: "w-4 h-4",
                                                        "aria-hidden": "true",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M3 18v-6a9 9 0 0 1 18 0v6"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                lineNumber: 260,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                lineNumber: 261,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 259,
                                                        columnNumber: 19
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                    lineNumber: 258,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-[12px] sm:text-[13px] font-extrabold uppercase tracking-wide text-charcoal whitespace-nowrap",
                                                    children: isArabic ? 'الدعم والسياسات' : 'SUPPORT & POLICIES'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                    lineNumber: 264,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 257,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                            className: "space-y-1.5 text-[13.5px] font-medium text-slate-800",
                                            children: supportLinks.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: item.href,
                                                        className: "group inline-flex items-center gap-2 py-0.5 hover:text-[#DC1414] transition-colors",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LinkChevronIcon, {}, void 0, false, {
                                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                lineNumber: 275,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: item.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                lineNumber: 276,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 271,
                                                        columnNumber: 21
                                                    }, this)
                                                }, item.href, false, {
                                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                    lineNumber: 270,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 268,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 256,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                            lineNumber: 226,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:col-span-5 lg:ps-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative h-full rounded-2xl bg-white border border-[#DC1414]/35 shadow-[0_6px_22px_rgba(15,23,42,0.06)] overflow-hidden flex flex-col sm:flex-row items-center justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        "aria-hidden": "true",
                                        className: "pointer-events-none absolute -end-10 top-1/2 -translate-y-1/2 w-60 h-60 sm:w-64 sm:h-64 rounded-full bg-gradient-to-br from-[#FDE7E9] via-[#FDF2F2] to-white"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                        lineNumber: 288,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative z-10 w-full sm:w-[58%] p-5 sm:p-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "inline-flex items-center gap-2 bg-[#DC1414] text-white px-4 py-1.5 rounded-full text-[11.5px] font-extrabold uppercase tracking-wider shadow-xs",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LocationPinIcon, {
                                                        className: "w-4 h-4 shrink-0"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 296,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: isArabic ? 'عنوان المعرض' : 'SHOWROOM ADDRESS'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 297,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 295,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3.5 text-[14.5px] font-extrabold text-charcoal leading-snug",
                                                children: isArabic ? 'مكتب 201، برج 1، المرقاب مول، الدوحة' : 'Office 201, Tower 1, Al Mirqab Mall, Doha'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 300,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-2 flex items-start gap-2 text-[12px] text-slate-700 font-medium",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        viewBox: "0 0 24 24",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        strokeWidth: "2",
                                                        strokeLinecap: "round",
                                                        strokeLinejoin: "round",
                                                        className: "w-4 h-4 text-[#DC1414] shrink-0 mt-0.5",
                                                        "aria-hidden": "true",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                                cx: "12",
                                                                cy: "12",
                                                                r: "9.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                lineNumber: 308,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "M12 7v5l3 2"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                lineNumber: 309,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 307,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: isArabic ? 'السبت–الخميس 10:00 ص – 10:00 م | الجمعة 2:30 م – 10:30 م' : 'Sat–Thu 10:00 am – 10:00 pm | Fri 2:30 pm – 10:30 pm'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 311,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 306,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-4",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: "https://wa.me/97466919155?text=Hello%20Prestige%20Computers,%20please%20subscribe%20me%20to%20weekly%20flyer%20updates",
                                                    target: "_blank",
                                                    rel: "noopener noreferrer",
                                                    className: "inline-flex items-center gap-2.5 bg-[#DC1414] hover:bg-[#B81111] text-white ps-4 pe-2.5 py-2 rounded-full text-[12.5px] font-bold shadow-sm transition-colors",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WhatsAppIcon, {
                                                            className: "w-4 h-4 shrink-0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                            lineNumber: 325,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: isArabic ? 'نشرات واتساب' : 'WhatsApp Flyers'
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                            lineNumber: 326,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "w-5 h-5 rounded-full bg-white text-[#DC1414] inline-flex items-center justify-center shrink-0",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                                viewBox: "0 0 20 20",
                                                                fill: "none",
                                                                stroke: "currentColor",
                                                                strokeWidth: "2.5",
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round",
                                                                className: "w-3 h-3 rtl:rotate-180",
                                                                "aria-hidden": "true",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                    d: "m7.5 5 5 5-5 5"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                    lineNumber: 329,
                                                                    columnNumber: 25
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                                lineNumber: 328,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                            lineNumber: 327,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                    lineNumber: 319,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 318,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                    href: "mailto:qc@pcsdoha.net",
                                                    className: "inline-flex items-center gap-2 text-[12.5px] font-medium text-slate-700 hover:text-[#DC1414] transition-colors break-all",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MailOutlineIcon, {
                                                            className: "w-4 h-4 text-[#DC1414] shrink-0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                            lineNumber: 340,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            children: "qc@pcsdoha.net"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                            lineNumber: 341,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                    lineNumber: 336,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 335,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                        lineNumber: 294,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative z-10 w-full sm:w-[42%] flex items-end justify-center sm:justify-end px-4 sm:px-0 sm:pe-3 pb-4 sm:pb-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                            src: "/banner/footer-devices.webp",
                                            alt: "Prestige Computers Laptops, Headphones & Devices",
                                            className: "w-[190px] sm:w-[215px] lg:w-[225px] h-auto object-contain mix-blend-multiply select-none pointer-events-none",
                                            width: 700,
                                            height: 525
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                                            lineNumber: 348,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                        lineNumber: 347,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                lineNumber: 286,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/layout/FooterClient.jsx",
                            lineNumber: 285,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                    lineNumber: 158,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/layout/FooterClient.jsx",
                lineNumber: 157,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        viewBox: "0 0 1440 70",
                        preserveAspectRatio: "none",
                        className: "block w-full h-10 sm:h-14",
                        "aria-hidden": "true",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M0,12 C180,52 380,4 680,30 C980,56 1220,24 1440,2 L1440,70 L0,70 Z",
                                fill: "#DC1414"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                lineNumber: 371,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M0,48 C220,34 450,52 760,36 C1060,20 1260,34 1440,14 L1440,70 L0,70 Z",
                                fill: "#0B0C0F"
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                lineNumber: 376,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                        lineNumber: 364,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative bg-[#0B0C0F] text-white",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                viewBox: "0 0 360 90",
                                fill: "none",
                                className: "pointer-events-none hidden lg:block absolute bottom-0 end-4 w-64 h-16 opacity-60",
                                "aria-hidden": "true",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M0,88 L22,88 L22,68 L36,68 L36,88 L46,88 L46,52 L54,44 L62,52 L62,88 L76,88 L76,34 L94,26 L94,88 L108,88 L108,48 L124,48 L124,88 L138,88 L138,22 C144,12 152,12 158,22 L158,88 L174,88 L174,40 L190,40 L190,88 L206,88 L206,28 C212,18 220,18 226,28 L226,88 L244,88 L244,54 L260,54 L260,88 L278,88 L284,18 L289,4 L294,18 L300,88 L316,88 L316,60 L336,60 L336,88 L360,88",
                                    stroke: "#DC1414",
                                    strokeWidth: "1.4",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/layout/FooterClient.jsx",
                                    lineNumber: 390,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                lineNumber: 384,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative z-10 max-w-[1450px] mx-auto px-4 lg:px-6 pt-1 pb-5 flex flex-col md:flex-row items-center justify-between gap-3 text-[12.5px] text-center md:text-start",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2 sm:gap-3 text-slate-200",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "inline-flex items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "w-5 h-5 rounded-full border border-white/60 inline-flex items-center justify-center text-[10px] font-bold",
                                                        children: "C"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 402,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        children: isArabic ? '2026 برستيج كمبيوترز (PCS Doha). جميع الحقوق محفوظة.' : '2026 Prestige Computers (PCS Doha). All rights reserved.'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 405,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 401,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "hidden sm:inline text-white/30",
                                                children: "|"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 411,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: [
                                                    isArabic ? 'تصميم' : 'Designed by',
                                                    ' ',
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                        href: "https://www.worknestconnect.com/",
                                                        target: "_blank",
                                                        rel: "noopener noreferrer",
                                                        className: "font-bold text-[#EF4444] hover:underline",
                                                        children: "Worknest Connect"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                        lineNumber: 414,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 412,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                        lineNumber: 400,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-semibold text-slate-200 lg:pe-56",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/terms",
                                                className: "hover:text-[#EF4444] transition-colors",
                                                children: isArabic ? 'الشروط' : 'Terms'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 426,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-white/30",
                                                children: "|"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 429,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/privacy",
                                                className: "hover:text-[#EF4444] transition-colors",
                                                children: isArabic ? 'الخصوصية' : 'Privacy'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 430,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-white/30",
                                                children: "|"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 433,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                href: "/policies",
                                                className: "hover:text-[#EF4444] transition-colors",
                                                children: isArabic ? 'السياسات' : 'Policies'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                                lineNumber: 434,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                                        lineNumber: 425,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/layout/FooterClient.jsx",
                                lineNumber: 399,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/layout/FooterClient.jsx",
                        lineNumber: 382,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/layout/FooterClient.jsx",
                lineNumber: 362,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/layout/FooterClient.jsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
_s(FooterClient, "QewEaOQhQK7ygwiy5a8mxH/g0mk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c5 = FooterClient;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "PhoneOutlineIcon");
__turbopack_context__.k.register(_c1, "WhatsAppIcon");
__turbopack_context__.k.register(_c2, "MailOutlineIcon");
__turbopack_context__.k.register(_c3, "LocationPinIcon");
__turbopack_context__.k.register(_c4, "LinkChevronIcon");
__turbopack_context__.k.register(_c5, "FooterClient");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/CartToastNotification.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CartToastNotification
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$formatCurrency$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/formatCurrency.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/productApi.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function CartToastNotification() {
    _s();
    const { cartToast, hideCartToast, cartCount } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CartToastNotification.useEffect": ()=>{
            if (!(cartToast === null || cartToast === void 0 ? void 0 : cartToast.show)) return;
            const timer = setTimeout({
                "CartToastNotification.useEffect.timer": ()=>{
                    hideCartToast();
                }
            }["CartToastNotification.useEffect.timer"], 5500);
            return ({
                "CartToastNotification.useEffect": ()=>clearTimeout(timer)
            })["CartToastNotification.useEffect"];
        }
    }["CartToastNotification.useEffect"], [
        cartToast === null || cartToast === void 0 ? void 0 : cartToast.show,
        hideCartToast
    ]);
    if (!(cartToast === null || cartToast === void 0 ? void 0 : cartToast.show)) return null;
    const prod = cartToast.product || {};
    const rawImg = prod.image || (Array.isArray(prod.images) ? prod.images[0] : '');
    const imgUrl = rawImg ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductImageUrl"])(rawImg) : '';
    const handleGoToCart = ()=>{
        hideCartToast();
        router.push('/profile?tab=cart');
    };
    const handleCheckoutNow = ()=>{
        hideCartToast();
        router.push('/checkout');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "alert",
        "aria-live": "polite",
        className: "fixed top-20 right-3 sm:right-6 z-[9999] max-w-[390px] w-[calc(100vw-24px)] bg-white rounded-2xl border-2 border-emerald-500/30 shadow-sm p-4 sm:p-5 animate-fade-in transition-all duration-300",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between pb-3 border-b border-gray-100",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs shrink-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 20 20",
                                    fill: "currentColor",
                                    className: "w-4 h-4",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        fillRule: "evenodd",
                                        d: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",
                                        clipRule: "evenodd"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                        lineNumber: 49,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                        className: "text-[13.5px] font-bold text-gray-900 leading-tight",
                                        children: "Product Added to Cart!"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                        lineNumber: 57,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-[11px] text-emerald-700 font-medium",
                                        children: [
                                            "Cart updated (",
                                            cartCount,
                                            " ",
                                            cartCount === 1 ? 'item' : 'items',
                                            ")"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                        lineNumber: 60,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                lineNumber: 56,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                        lineNumber: 46,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: hideCartToast,
                        "aria-label": "Close notification",
                        className: "text-gray-400 hover:text-gray-700 p-1 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 20 20",
                            fill: "currentColor",
                            className: "w-4 h-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                fillRule: "evenodd",
                                d: "M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",
                                clipRule: "evenodd"
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                lineNumber: 73,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/CartToastNotification.jsx",
                            lineNumber: 72,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "py-3 flex items-center gap-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-14 h-14 rounded-xl bg-gray-50 border border-gray-150 p-1 flex items-center justify-center shrink-0 overflow-hidden",
                        children: imgUrl ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                            src: imgUrl,
                            alt: prod.name || 'Product',
                            className: "w-full h-full object-contain"
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/CartToastNotification.jsx",
                            lineNumber: 86,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.8",
                            className: "w-6 h-6 text-gray-400",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                    x: "2",
                                    y: "3",
                                    width: "20",
                                    height: "14",
                                    rx: "2"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                    lineNumber: 93,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M8 21h8M12 17v4"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                    lineNumber: 94,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/common/CartToastNotification.jsx",
                            lineNumber: 92,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                        lineNumber: 84,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-0 flex-1",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[13px] font-bold text-gray-900 truncate",
                                children: prod.name || 'Product'
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                lineNumber: 100,
                                columnNumber: 11
                            }, this),
                            prod.price && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[13px] font-extrabold text-action-red mt-0.5",
                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$formatCurrency$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(prod.price)
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                lineNumber: 104,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[11px] text-gray-500 leading-tight mt-0.5",
                                children: "Click below to review items and place your order."
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                lineNumber: 108,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                        lineNumber: 99,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                lineNumber: 83,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pt-2 flex flex-col gap-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: handleGoToCart,
                                className: "flex-1 py-2.5 px-3 rounded-xl bg-action-red hover:bg-charcoal  text-white text-[12.5px] font-bold shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                        viewBox: "0 0 24 24",
                                        fill: "none",
                                        stroke: "currentColor",
                                        strokeWidth: "2.2",
                                        className: "w-4 h-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M2.5 4h2.5l2.2 10.2a1.5 1.5 0 0 0 1.46 1.2h8.84a1.5 1.5 0 0 0 1.45-1.13L20.5 7.5H6.2"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                                lineNumber: 123,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "9.2",
                                                cy: "19.5",
                                                r: "1.4",
                                                fill: "currentColor",
                                                stroke: "none"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                                lineNumber: 124,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                                cx: "17.2",
                                                cy: "19.5",
                                                r: "1.4",
                                                fill: "currentColor",
                                                stroke: "none"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                                lineNumber: 125,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                        lineNumber: 122,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "View Cart & Order"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                        lineNumber: 127,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        children: "→"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                        lineNumber: 128,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                lineNumber: 117,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: handleCheckoutNow,
                                className: "py-2.5 px-3 rounded-xl border border-gray-300 hover:border-gray-400 bg-white hover:bg-gray-50 text-gray-800 text-[12px] font-semibold transition-colors cursor-pointer",
                                children: "Checkout"
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                                lineNumber: 131,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                        lineNumber: 116,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: hideCartToast,
                        className: "text-center text-[11px] text-gray-500 hover:text-gray-800 transition-colors py-0.5 cursor-pointer",
                        children: "← Continue Shopping"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/CartToastNotification.jsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/CartToastNotification.jsx",
                lineNumber: 115,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/CartToastNotification.jsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(CartToastNotification, "p71Wg2jK46mPdxu3jB5sR8N9lx0=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = CartToastNotification;
var _c;
__turbopack_context__.k.register(_c, "CartToastNotification");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/UndoToastNotification.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>UndoToastNotification
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function UndoToastNotification() {
    _s();
    const { undoToast, undoLastAction, dismissUndoToast } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const { isArabic } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const [paused, setPaused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UndoToastNotification.useEffect": ()=>{
            setPaused(false);
        }
    }["UndoToastNotification.useEffect"], [
        undoToast === null || undoToast === void 0 ? void 0 : undoToast.id
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "UndoToastNotification.useEffect": ()=>{
            if (!(undoToast === null || undoToast === void 0 ? void 0 : undoToast.show) || paused) return undefined;
            const timer = window.setTimeout({
                "UndoToastNotification.useEffect.timer": ()=>{
                    dismissUndoToast();
                }
            }["UndoToastNotification.useEffect.timer"], 10000);
            return ({
                "UndoToastNotification.useEffect": ()=>window.clearTimeout(timer)
            })["UndoToastNotification.useEffect"];
        }
    }["UndoToastNotification.useEffect"], [
        undoToast === null || undoToast === void 0 ? void 0 : undoToast.show,
        undoToast === null || undoToast === void 0 ? void 0 : undoToast.id,
        paused,
        dismissUndoToast
    ]);
    if (!(undoToast === null || undoToast === void 0 ? void 0 : undoToast.show)) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "status",
        "aria-live": "polite",
        dir: isArabic ? 'rtl' : 'ltr',
        onMouseEnter: ()=>setPaused(true),
        onMouseLeave: ()=>setPaused(false),
        onFocusCapture: ()=>setPaused(true),
        onBlurCapture: ()=>setPaused(false),
        className: "pcs-menu-enter fixed bottom-5 left-1/2 -translate-x-1/2 z-[9998] w-[calc(100vw-24px)] max-w-[440px] rounded-2xl bg-charcoal text-white px-4 py-3 shadow-2xl border border-white/10 flex items-center justify-between gap-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex items-center gap-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "w-2 h-2 rounded-full bg-action-red shrink-0",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/UndoToastNotification.jsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[13px] font-medium truncate",
                        children: isArabic ? "تمت إزالة ".concat(undoToast.label) : "Removed ".concat(undoToast.label)
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/UndoToastNotification.jsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/UndoToastNotification.jsx",
                lineNumber: 37,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center gap-1.5 shrink-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: undoLastAction,
                        className: "min-h-9 px-3.5 py-1.5 rounded-full bg-action-red hover:bg-[#a81228] text-white text-[12.5px] font-bold transition-colors cursor-pointer",
                        children: isArabic ? 'تراجع' : 'Undo'
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/UndoToastNotification.jsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: dismissUndoToast,
                        "aria-label": isArabic ? 'إغلاق' : 'Dismiss',
                        className: "min-h-9 min-w-9 rounded-full text-white/70 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 20 20",
                            fill: "currentColor",
                            className: "w-4 h-4",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                fillRule: "evenodd",
                                d: "M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",
                                clipRule: "evenodd"
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/UndoToastNotification.jsx",
                                lineNumber: 61,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/UndoToastNotification.jsx",
                            lineNumber: 60,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/UndoToastNotification.jsx",
                        lineNumber: 54,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/UndoToastNotification.jsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/UndoToastNotification.jsx",
        lineNumber: 27,
        columnNumber: 5
    }, this);
}
_s(UndoToastNotification, "1o/Ac7kCk5sorLOupzxhZt9veQU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = UndoToastNotification;
var _c;
__turbopack_context__.k.register(_c, "UndoToastNotification");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/context/QuickViewContext.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "QuickViewProvider",
    ()=>QuickViewProvider,
    "useQuickView",
    ()=>useQuickView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
'use client';
;
const QuickViewContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])({
    activeProduct: null,
    sourceRect: null,
    openQuickView: ()=>{},
    closeQuickView: ()=>{}
});
function QuickViewProvider(param) {
    let { children } = param;
    _s();
    const [activeProduct, setActiveProduct] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [sourceRect, setSourceRect] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const triggerElRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const savedScrollYRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const openQuickView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "QuickViewProvider.useCallback[openQuickView]": function(product) {
            let triggerEl = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : null;
            if (!product) return;
            const target = triggerEl || (typeof document !== 'undefined' ? document.activeElement : null);
            triggerElRef.current = target && typeof target.focus === 'function' ? target : null;
            if ("TURBOPACK compile-time truthy", 1) {
                savedScrollYRef.current = window.scrollY;
            }
            if (target && typeof target.getBoundingClientRect === 'function') {
                const card = target.closest('article') || target;
                const rect = card.getBoundingClientRect();
                setSourceRect({
                    left: rect.left,
                    top: rect.top,
                    width: rect.width,
                    height: rect.height
                });
            } else {
                setSourceRect(null);
            }
            setActiveProduct(product);
        }
    }["QuickViewProvider.useCallback[openQuickView]"], []);
    const closeQuickView = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "QuickViewProvider.useCallback[closeQuickView]": ()=>{
            setActiveProduct(null);
            const triggerEl = triggerElRef.current;
            const scrollY = savedScrollYRef.current;
            if ("TURBOPACK compile-time truthy", 1) {
                window.requestAnimationFrame({
                    "QuickViewProvider.useCallback[closeQuickView]": ()=>{
                        if (typeof scrollY === 'number') {
                            window.scrollTo({
                                top: scrollY,
                                behavior: 'auto'
                            });
                        }
                        if (triggerEl && triggerEl.isConnected && typeof triggerEl.focus === 'function') {
                            triggerEl.focus({
                                preventScroll: true
                            });
                        }
                    }
                }["QuickViewProvider.useCallback[closeQuickView]"]);
            }
        }
    }["QuickViewProvider.useCallback[closeQuickView]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "QuickViewProvider.useEffect": ()=>{
            if (!activeProduct) return undefined;
            const handleKeyDown = {
                "QuickViewProvider.useEffect.handleKeyDown": (e)=>{
                    if (e.key === 'Escape') {
                        e.preventDefault();
                        closeQuickView();
                    }
                }
            }["QuickViewProvider.useEffect.handleKeyDown"];
            window.addEventListener('keydown', handleKeyDown);
            return ({
                "QuickViewProvider.useEffect": ()=>window.removeEventListener('keydown', handleKeyDown)
            })["QuickViewProvider.useEffect"];
        }
    }["QuickViewProvider.useEffect"], [
        activeProduct,
        closeQuickView
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(QuickViewContext.Provider, {
        value: {
            activeProduct,
            sourceRect,
            openQuickView,
            closeQuickView
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/src/context/QuickViewContext.jsx",
        lineNumber: 73,
        columnNumber: 5
    }, this);
}
_s(QuickViewProvider, "77yhsHIFWqCcq18TQntf9K6SYM4=");
_c = QuickViewProvider;
function useQuickView() {
    _s1();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(QuickViewContext);
}
_s1(useQuickView, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
__turbopack_context__.k.register(_c, "QuickViewProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/utils/productCardHelpers.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "extractCardQuickSpecs",
    ()=>extractCardQuickSpecs,
    "extractProductCardImages",
    ()=>extractProductCardImages,
    "getPreOwnedBadgeText",
    ()=>getPreOwnedBadgeText,
    "isPreOwnedProduct",
    ()=>isPreOwnedProduct
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/productApi.js [app-client] (ecmascript)");
;
function extractProductCardImages(product) {
    if (!product) return [];
    const candidates = [];
    if (product.image) candidates.push(product.image);
    if (Array.isArray(product.images)) {
        product.images.forEach((img)=>{
            const url = typeof img === 'string' ? img : img === null || img === void 0 ? void 0 : img.url;
            if (url) candidates.push(url);
        });
    }
    const seen = new Set();
    const resolved = [];
    candidates.forEach((raw)=>{
        const url = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getProductImageUrl"])(raw);
        if (url && !seen.has(url)) {
            seen.add(url);
            resolved.push(url);
        }
    });
    return resolved;
}
function extractCardQuickSpecs(product) {
    let isArabic = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
    if (!product) return [];
    const specs = product.specs && typeof product.specs === 'object' ? product.specs : {};
    const customSpecs = Array.isArray(product.customSpecs) ? product.customSpecs : [];
    const lookupCustom = function() {
        for(var _len = arguments.length, keys = new Array(_len), _key = 0; _key < _len; _key++){
            keys[_key] = arguments[_key];
        }
        var _customSpecs_find;
        const wanted = keys.map((k)=>String(k).toLowerCase().replace(/[^a-z0-9]/g, ''));
        return ((_customSpecs_find = customSpecs.find((entry)=>wanted.includes(String((entry === null || entry === void 0 ? void 0 : entry.key) || '').toLowerCase().replace(/[^a-z0-9]/g, '')))) === null || _customSpecs_find === void 0 ? void 0 : _customSpecs_find.value) || '';
    };
    const cpu = specs.cpu || specs.processor || lookupCustom('CPU', 'Processor', 'CPU model');
    const gpu = specs.graphics || specs.gpu || lookupCustom('GPU', 'Graphics', 'GPU & VRAM');
    const ram = specs.ram || lookupCustom('RAM', 'Memory', 'RAM type & speed');
    const storage = specs.storage || specs.ssd || lookupCustom('Storage', 'SSD', 'Storage type & capacity');
    const rows = [
        {
            key: 'cpu',
            label: isArabic ? 'المعالج' : 'CPU',
            value: cpu
        },
        {
            key: 'gpu',
            label: isArabic ? 'الرسومات' : 'GPU',
            value: gpu
        },
        {
            key: 'ram',
            label: isArabic ? 'الذاكرة' : 'RAM',
            value: ram
        },
        {
            key: 'storage',
            label: isArabic ? 'التخزين' : 'Storage',
            value: storage
        }
    ].filter((item)=>Boolean(String(item.value || '').trim()));
    return rows.slice(0, 4);
}
function isPreOwnedProduct(product) {
    var _product_category, _product_category1;
    if (!product) return false;
    const text = [
        product.condition,
        product.categorySlug,
        product.categoryName,
        (_product_category = product.category) === null || _product_category === void 0 ? void 0 : _product_category.slug,
        (_product_category1 = product.category) === null || _product_category1 === void 0 ? void 0 : _product_category1.name,
        product.name,
        product.title
    ].filter(Boolean).join(' ');
    return /pre-?owned|مستعمل/i.test(text);
}
function getPreOwnedBadgeText(product) {
    let isArabic = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : false;
    if (!isPreOwnedProduct(product)) return '';
    const parts = [];
    if (product.preOwnedGrade) {
        parts.push(String(product.preOwnedGrade).trim());
    } else {
        parts.push(isArabic ? 'مستعمل معتمد' : 'Certified Grade');
    }
    if (product.warranty) {
        parts.push(String(product.warranty).trim());
    } else {
        parts.push(isArabic ? 'ضمان المتجر' : 'Store Warranty');
    }
    return parts.join(' · ');
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/ProductQuickViewModal.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProductQuickViewModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$QuickViewContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/QuickViewContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/LanguageContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/productApi.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$formatCurrency$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/formatCurrency.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$MorphIcons$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/common/MorphIcons.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$productCardHelpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/utils/productCardHelpers.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
;
;
;
;
function ProductQuickViewModal() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const { activeProduct, sourceRect, closeQuickView } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$QuickViewContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuickView"])();
    const { wishlistIds, toggleWishlist, addToCart, buyNow } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const { isArabic } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"])();
    const panelRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const backdropRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const closeBtnRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const activeAnimRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [activeImageIdx, setActiveImageIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [isAdded, setIsAdded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isClosing, setIsClosing] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProductQuickViewModal.useEffect": ()=>{
            setActiveImageIdx(0);
            setIsAdded(false);
            setIsClosing(false);
        }
    }["ProductQuickViewModal.useEffect"], [
        activeProduct
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLayoutEffect"])({
        "ProductQuickViewModal.useLayoutEffect": ()=>{
            var _activeAnimRef_current;
            const panel = panelRef.current;
            const backdrop = backdropRef.current;
            if (!activeProduct || !panel) return undefined;
            (_activeAnimRef_current = activeAnimRef.current) === null || _activeAnimRef_current === void 0 ? void 0 : _activeAnimRef_current.cancel();
            const reducedMotion = "object" !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            if (reducedMotion || typeof panel.animate !== 'function') {
                var _closeBtnRef_current;
                (_closeBtnRef_current = closeBtnRef.current) === null || _closeBtnRef_current === void 0 ? void 0 : _closeBtnRef_current.focus({
                    preventScroll: true
                });
                return undefined;
            }
            const panelRect = panel.getBoundingClientRect();
            let fromTransform = 'scale(0.92) translateY(14px)';
            if (sourceRect && panelRect.width > 0 && panelRect.height > 0) {
                const sourceCx = sourceRect.left + sourceRect.width / 2;
                const sourceCy = sourceRect.top + sourceRect.height / 2;
                const targetCx = panelRect.left + panelRect.width / 2;
                const targetCy = panelRect.top + panelRect.height / 2;
                const dx = sourceCx - targetCx;
                const dy = sourceCy - targetCy;
                const sx = Math.max(0.28, Math.min(0.85, sourceRect.width / panelRect.width));
                const sy = Math.max(0.28, Math.min(0.85, sourceRect.height / panelRect.height));
                fromTransform = "translate3d(".concat(dx, "px, ").concat(dy, "px, 0) scale(").concat(sx, ", ").concat(sy, ")");
            }
            backdrop === null || backdrop === void 0 ? void 0 : backdrop.animate([
                {
                    opacity: 0
                },
                {
                    opacity: 1
                }
            ], {
                duration: 210,
                easing: 'ease-out',
                fill: 'forwards'
            });
            const anim = panel.animate([
                {
                    opacity: 0.45,
                    transform: fromTransform
                },
                {
                    opacity: 1,
                    transform: 'translate3d(0, 0, 0) scale(1, 1)'
                }
            ], {
                duration: 280,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                fill: 'forwards'
            });
            activeAnimRef.current = anim;
            const focusTimer = window.setTimeout({
                "ProductQuickViewModal.useLayoutEffect.focusTimer": ()=>{
                    var _closeBtnRef_current;
                    (_closeBtnRef_current = closeBtnRef.current) === null || _closeBtnRef_current === void 0 ? void 0 : _closeBtnRef_current.focus({
                        preventScroll: true
                    });
                }
            }["ProductQuickViewModal.useLayoutEffect.focusTimer"], 40);
            return ({
                "ProductQuickViewModal.useLayoutEffect": ()=>{
                    window.clearTimeout(focusTimer);
                    anim.cancel();
                }
            })["ProductQuickViewModal.useLayoutEffect"];
        }
    }["ProductQuickViewModal.useLayoutEffect"], [
        activeProduct,
        sourceRect
    ]);
    if (!activeProduct) return null;
    const prodId = activeProduct.slug || activeProduct.id || activeProduct._id;
    const prodName = activeProduct.name || activeProduct.title || 'Computer System';
    const images = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$productCardHelpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractProductCardImages"])(activeProduct);
    const activeImg = images[activeImageIdx] || images[0] || '';
    const quickSpecs = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$productCardHelpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractCardQuickSpecs"])(activeProduct, isArabic);
    const preOwnedNote = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$productCardHelpers$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getPreOwnedBadgeText"])(activeProduct, isArabic);
    const isWishlisted = wishlistIds.includes(prodId);
    const stock = typeof activeProduct.stock === 'number' ? activeProduct.stock : 0;
    const isOutOfStock = stock <= 0 || activeProduct.inStock === false || activeProduct.status === 'Out of Stock';
    const canPurchase = !isOutOfStock && (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["isProductReadyForSale"])(activeProduct);
    var _activeProduct_price;
    const price = Number((_activeProduct_price = activeProduct.price) !== null && _activeProduct_price !== void 0 ? _activeProduct_price : 0);
    const handleClose = ()=>{
        var _activeAnimRef_current, _backdropRef_current;
        if (isClosing) {
            closeQuickView();
            return;
        }
        const panel = panelRef.current;
        const reducedMotion = "object" !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reducedMotion || !panel || typeof panel.animate !== 'function') {
            closeQuickView();
            return;
        }
        setIsClosing(true);
        (_activeAnimRef_current = activeAnimRef.current) === null || _activeAnimRef_current === void 0 ? void 0 : _activeAnimRef_current.cancel();
        (_backdropRef_current = backdropRef.current) === null || _backdropRef_current === void 0 ? void 0 : _backdropRef_current.animate([
            {
                opacity: 1
            },
            {
                opacity: 0
            }
        ], {
            duration: 160,
            easing: 'ease-in',
            fill: 'forwards'
        });
        const anim = panel.animate([
            {
                opacity: 1,
                transform: 'translate3d(0, 0, 0) scale(1)'
            },
            {
                opacity: 0,
                transform: 'translate3d(0, 10px, 0) scale(0.93)'
            }
        ], {
            duration: 170,
            easing: 'ease-in',
            fill: 'forwards'
        });
        activeAnimRef.current = anim;
        anim.onfinish = ()=>{
            closeQuickView();
        };
    };
    const handleAdd = ()=>{
        if (!canPurchase) return;
        const ok = addToCart({
            ...activeProduct,
            id: prodId,
            quantity: 1
        });
        if (ok !== false) {
            setIsAdded(true);
            window.setTimeout(()=>setIsAdded(false), 1800);
        }
    };
    const handleBuyNow = ()=>{
        if (!canPurchase) return;
        if (buyNow({
            ...activeProduct,
            id: prodId,
            quantity: 1
        })) {
            closeQuickView();
            router.push('/checkout');
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "quick-view-title",
        dir: isArabic ? 'rtl' : 'ltr',
        className: "fixed inset-0 z-[9990] flex items-center justify-center p-3 sm:p-6 overflow-y-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: backdropRef,
                onClick: handleClose,
                className: "fixed inset-0 bg-charcoal/55 backdrop-blur-[2px]",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                lineNumber: 184,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: panelRef,
                className: "relative z-10 w-full max-w-[820px] rounded-2xl bg-white border border-border shadow-2xl overflow-hidden my-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        ref: closeBtnRef,
                        type: "button",
                        onClick: handleClose,
                        "aria-label": isArabic ? 'إغلاق المعاينة السريعة' : 'Close quick preview',
                        className: "absolute top-3 right-3 rtl:right-auto rtl:left-3 z-20 w-10 h-10 rounded-full bg-[#F5F5F7] hover:bg-charcoal text-charcoal hover:text-white flex items-center justify-center transition-colors cursor-pointer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.2",
                            className: "w-5 h-5",
                            "aria-hidden": "true",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M6 6l12 12M18 6 6 18",
                                strokeLinecap: "round"
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                lineNumber: 204,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                            lineNumber: 203,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                        lineNumber: 196,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "md:col-span-5 bg-[#F5F5F7] p-4 sm:p-5 flex flex-col justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative h-[220px] sm:h-[260px] flex items-center justify-center overflow-hidden rounded-xl bg-white/70",
                                        children: [
                                            activeImg ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                src: activeImg,
                                                alt: prodName,
                                                className: "max-h-[230px] w-auto object-contain transition-opacity duration-200"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                lineNumber: 213,
                                                columnNumber: 17
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-muted-text",
                                                children: isArabic ? 'لا توجد صورة' : 'No image'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                lineNumber: 219,
                                                columnNumber: 17
                                            }, this),
                                            images.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>setActiveImageIdx((i)=>(i - 1 + images.length) % images.length),
                                                        "aria-label": isArabic ? 'الصورة السابقة' : 'Previous photo',
                                                        className: "absolute left-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 text-charcoal shadow-sm flex items-center justify-center cursor-pointer",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            viewBox: "0 0 24 24",
                                                            fill: "none",
                                                            stroke: "currentColor",
                                                            strokeWidth: "2.2",
                                                            className: "w-4 h-4",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "m15 18-6-6 6-6",
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                                lineNumber: 235,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                            lineNumber: 234,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                        lineNumber: 226,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>setActiveImageIdx((i)=>(i + 1) % images.length),
                                                        "aria-label": isArabic ? 'الصورة التالية' : 'Next photo',
                                                        className: "absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/95 text-charcoal shadow-sm flex items-center justify-center cursor-pointer",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                            viewBox: "0 0 24 24",
                                                            fill: "none",
                                                            stroke: "currentColor",
                                                            strokeWidth: "2.2",
                                                            className: "w-4 h-4",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                                d: "m9 18 6-6-6-6",
                                                                strokeLinecap: "round",
                                                                strokeLinejoin: "round"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                                lineNumber: 245,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                            lineNumber: 244,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                        lineNumber: 238,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                        lineNumber: 211,
                                        columnNumber: 13
                                    }, this),
                                    images.length > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-3 flex items-center justify-center gap-2 overflow-x-auto pb-1",
                                        children: images.slice(0, 5).map((imgUrl, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>setActiveImageIdx(idx),
                                                "aria-label": "Photo ".concat(idx + 1),
                                                className: "w-12 h-12 rounded-lg p-1 bg-white border transition-all cursor-pointer shrink-0 ".concat(idx === activeImageIdx ? 'border-action-red ring-1 ring-action-red' : 'border-border opacity-70 hover:opacity-100'),
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: imgUrl,
                                                    alt: "",
                                                    className: "w-full h-full object-contain"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                    lineNumber: 266,
                                                    columnNumber: 21
                                                }, this)
                                            }, imgUrl, false, {
                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                lineNumber: 255,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                        lineNumber: 253,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                lineNumber: 210,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "md:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            activeProduct.brand && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[11px] font-bold uppercase tracking-wider text-muted-text",
                                                children: activeProduct.brand
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                lineNumber: 277,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                id: "quick-view-title",
                                                className: "mt-1 text-lg sm:text-xl font-bold text-charcoal leading-snug pr-8 rtl:pr-0 rtl:pl-8",
                                                children: prodName
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                lineNumber: 281,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-3 flex flex-wrap items-baseline gap-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-2xl font-black text-action-red tracking-tight",
                                                        dir: "ltr",
                                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$utils$2f$formatCurrency$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["formatCurrency"])(price, isArabic)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                        lineNumber: 290,
                                                        columnNumber: 17
                                                    }, this),
                                                    activeProduct.condition === 'Pre-Owned' && preOwnedNote ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F4F5F7] border border-border text-[11px] font-semibold text-charcoal",
                                                        children: preOwnedNote
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                        lineNumber: 294,
                                                        columnNumber: 19
                                                    }, this) : activeProduct.warranty ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#F4F5F7] border border-border text-[11px] font-semibold text-charcoal",
                                                        children: activeProduct.warranty
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                        lineNumber: 298,
                                                        columnNumber: 19
                                                    }, this) : null
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                lineNumber: 289,
                                                columnNumber: 15
                                            }, this),
                                            quickSpecs.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dl", {
                                                className: "mt-4 rounded-xl bg-[#F8F9FB] border border-border/80 divide-y divide-border/70 text-[12.5px]",
                                                children: quickSpecs.map((spec)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "px-3.5 py-2 flex items-center justify-between gap-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dt", {
                                                                className: "font-semibold text-muted-text shrink-0",
                                                                children: spec.label
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                                lineNumber: 309,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("dd", {
                                                                className: "font-semibold text-charcoal text-right rtl:text-left truncate",
                                                                dir: "auto",
                                                                children: spec.value
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                                lineNumber: 310,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, spec.key, true, {
                                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                        lineNumber: 308,
                                                        columnNumber: 21
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                lineNumber: 306,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                        lineNumber: 275,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-2.5 pt-2 border-t border-border/80",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        disabled: !canPurchase,
                                                        onClick: handleAdd,
                                                        className: "flex-1 h-11 rounded-full bg-action-red hover:bg-[#a81228] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$MorphIcons$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartAddMorphIcon"], {
                                                                added: isAdded,
                                                                className: "w-4 h-4 shrink-0"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                                lineNumber: 328,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: isAdded ? isArabic ? 'تمت الإضافة' : 'Added to Cart' : isArabic ? 'أضف إلى السلة' : 'Add to Cart'
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                                lineNumber: 329,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                        lineNumber: 322,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        onClick: ()=>toggleWishlist(prodId),
                                                        "aria-label": isWishlisted ? 'Remove from wishlist' : 'Add to wishlist',
                                                        className: "w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ".concat(isWishlisted ? 'border-action-red/40 bg-[#FEF2F2] text-action-red' : 'border-border bg-white text-charcoal hover:text-action-red'),
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$common$2f$MorphIcons$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MorphHeartIcon"], {
                                                            filled: isWishlisted,
                                                            className: "w-5 h-5"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                            lineNumber: 350,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                        lineNumber: 340,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                lineNumber: 321,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 gap-2.5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        disabled: !canPurchase,
                                                        onClick: handleBuyNow,
                                                        className: "h-10 rounded-full bg-charcoal hover:bg-action-red text-white text-xs sm:text-[13px] font-bold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
                                                        children: isArabic ? 'اشترِ الآن' : 'Buy Now'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                        lineNumber: 355,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/products/".concat(prodId),
                                                        onClick: ()=>closeQuickView(),
                                                        className: "h-10 rounded-full border border-border hover:border-charcoal bg-white text-charcoal text-xs sm:text-[13px] font-bold inline-flex items-center justify-center transition-colors",
                                                        children: isArabic ? 'عرض المواصفات الكاملة' : 'Full Specifications'
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                        lineNumber: 363,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                                lineNumber: 354,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                        lineNumber: 320,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                                lineNumber: 274,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                        lineNumber: 208,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
                lineNumber: 192,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/ProductQuickViewModal.jsx",
        lineNumber: 176,
        columnNumber: 5
    }, this);
}
_s(ProductQuickViewModal, "3qn7AJPNTaVSDKGE+ke+Frb+idA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$QuickViewContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuickView"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$LanguageContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLanguage"]
    ];
});
_c = ProductQuickViewModal;
var _c;
__turbopack_context__.k.register(_c, "ProductQuickViewModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/RouteTransitionLoader.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>RouteTransitionLoader
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
/**
 * Slim top progress bar — starts instantly on link click,
 * completes when Next.js finishes the route change.
 * URL changes immediately, no fullscreen blocking overlay.
 */ function ProgressBar() {
    _s();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const [progress, setProgress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const rafRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const timerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const safetyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const currentUrlRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])('');
    const activeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const isPopNavigationRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProgressBar.useEffect": ()=>{
            const onPopState = {
                "ProgressBar.useEffect.onPopState": ()=>{
                    isPopNavigationRef.current = true;
                    try {
                        sessionStorage.setItem('pcs_last_nav_pop', '1');
                    } catch (e) {}
                }
            }["ProgressBar.useEffect.onPopState"];
            window.addEventListener('popstate', onPopState);
            return ({
                "ProgressBar.useEffect": ()=>window.removeEventListener('popstate', onPopState)
            })["ProgressBar.useEffect"];
        }
    }["ProgressBar.useEffect"], []);
    const clearTimers = ()=>{
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        if (timerRef.current) clearTimeout(timerRef.current);
        if (safetyRef.current) clearTimeout(safetyRef.current);
    };
    const start = ()=>{
        clearTimers();
        activeRef.current = true;
        setVisible(true);
        setProgress(0);
        // Safety fallback so the bar never hangs if navigation is cancelled
        safetyRef.current = setTimeout(()=>{
            if (activeRef.current) finish();
        }, 2500);
        // Animate progress from 0 → ~85% quickly, then slow down (never reaches 100 until done)
        let current = 0;
        const tick = ()=>{
            if (!activeRef.current) return;
            // Fast at start, slows down as it approaches 85
            const increment = current < 30 ? 8 : current < 60 ? 4 : current < 80 ? 1.5 : 0.3;
            current = Math.min(current + increment, 85);
            setProgress(current);
            if (current < 85) {
                rafRef.current = requestAnimationFrame(tick);
            }
        };
        rafRef.current = requestAnimationFrame(tick);
    };
    const finish = ()=>{
        clearTimers();
        activeRef.current = false;
        setProgress(100);
        timerRef.current = setTimeout(()=>{
            setVisible(false);
            setProgress(0);
        }, 300);
    };
    // Complete bar and reset scroll to top on fresh navigation (keep scroll on Back/Forward popstate)
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProgressBar.useEffect": ()=>{
            const newUrl = pathname + ((searchParams === null || searchParams === void 0 ? void 0 : searchParams.toString()) ? "?".concat(searchParams.toString()) : '');
            if (currentUrlRef.current && currentUrlRef.current !== newUrl) {
                finish();
                const isPop = isPopNavigationRef.current;
                isPopNavigationRef.current = false;
                if (!isPop && "object" !== 'undefined' && !window.location.hash) {
                    window.scrollTo(0, 0);
                    document.documentElement.scrollTop = 0;
                    window.requestAnimationFrame({
                        "ProgressBar.useEffect": ()=>{
                            if (!window.location.hash) {
                                window.scrollTo(0, 0);
                            }
                        }
                    }["ProgressBar.useEffect"]);
                }
            }
            currentUrlRef.current = newUrl;
        }
    }["ProgressBar.useEffect"], [
        pathname,
        searchParams
    ]);
    // Start on link click
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ProgressBar.useEffect": ()=>{
            const handleClick = {
                "ProgressBar.useEffect.handleClick": (e)=>{
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                    const anchor = e.target.closest('a');
                    if (!anchor) return;
                    if (anchor.getAttribute('data-no-loader') !== null) return;
                    if (anchor.hasAttribute('download') || anchor.target === '_blank') return;
                    const href = anchor.getAttribute('href');
                    if (!href) return;
                    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return;
                    try {
                        const url = new URL(href, window.location.href);
                        if (url.origin !== window.location.origin) return;
                        try {
                            sessionStorage.removeItem('pcs_last_nav_pop');
                        } catch (e) {}
                        const current = window.location.pathname + window.location.search;
                        const target = url.pathname + url.search;
                        if (current === target && !url.hash) return;
                        start();
                    } catch (e) {
                    // invalid URL
                    }
                }
            }["ProgressBar.useEffect.handleClick"];
            const handlePopState = {
                "ProgressBar.useEffect.handlePopState": ()=>start()
            }["ProgressBar.useEffect.handlePopState"];
            document.addEventListener('click', handleClick, {
                capture: true
            });
            window.addEventListener('popstate', handlePopState);
            return ({
                "ProgressBar.useEffect": ()=>{
                    document.removeEventListener('click', handleClick, {
                        capture: true
                    });
                    window.removeEventListener('popstate', handlePopState);
                    clearTimers();
                }
            })["ProgressBar.useEffect"];
        }
    }["ProgressBar.useEffect"], []);
    if (!visible) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed top-0 left-0 right-0 z-[9999] h-[3px] pointer-events-none",
        style: {
            background: 'transparent'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            style: {
                width: "".concat(progress, "%"),
                transition: progress === 100 ? 'width 0.15s ease-out' : 'width 0.08s linear',
                height: '100%',
                background: 'var(--action-red)',
                borderRadius: '0 2px 2px 0'
            }
        }, void 0, false, {
            fileName: "[project]/src/components/common/RouteTransitionLoader.jsx",
            lineNumber: 148,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/common/RouteTransitionLoader.jsx",
        lineNumber: 144,
        columnNumber: 5
    }, this);
}
_s(ProgressBar, "Y0RutXRwJ/jrI4ngBeBQlK04slw=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c = ProgressBar;
function RouteTransitionLoader() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: null,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ProgressBar, {}, void 0, false, {
            fileName: "[project]/src/components/common/RouteTransitionLoader.jsx",
            lineNumber: 164,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/common/RouteTransitionLoader.jsx",
        lineNumber: 163,
        columnNumber: 5
    }, this);
}
_c1 = RouteTransitionLoader;
var _c, _c1;
__turbopack_context__.k.register(_c, "ProgressBar");
__turbopack_context__.k.register(_c1, "RouteTransitionLoader");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/common/PushNotificationManager.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PushNotificationManager
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$messaging$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/messaging/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$messaging$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/messaging/dist/esm/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/context/StoreContext.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/firebaseClient.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$notificationApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/notificationApi.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function PushNotificationManager() {
    _s();
    const { currentUser, refreshUnreadNotifications } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"])();
    const [liveBanner, setLiveBanner] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const registeredTokenRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])('');
    const syncedUserIdRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])('');
    const listenerAttachedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const syncTokenWithBackend = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PushNotificationManager.useCallback[syncTokenWithBackend]": async ()=>{
            try {
                if ("object" === 'undefined' || !('Notification' in window) || !('serviceWorker' in navigator)) {
                    return;
                }
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasFirebaseConfig"])() || Notification.permission !== 'granted') {
                    return;
                }
                const swRegistration = await navigator.serviceWorker.register('/firebase-messaging-sw.js', {
                    scope: '/'
                });
                const messaging = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFirebaseMessagingClient"])();
                if (!messaging) return;
                const fcmToken = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$messaging$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getToken"])(messaging, {
                    vapidKey: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["FIREBASE_VAPID_KEY"],
                    serviceWorkerRegistration: swRegistration
                });
                const currentUserKey = (currentUser === null || currentUser === void 0 ? void 0 : currentUser._id) || 'guest';
                if (fcmToken && (registeredTokenRef.current !== fcmToken || syncedUserIdRef.current !== currentUserKey)) {
                    const ok = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$notificationApi$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["registerFcmTokenApi"])(fcmToken);
                    if (ok) {
                        registeredTokenRef.current = fcmToken;
                        syncedUserIdRef.current = currentUserKey;
                    }
                }
                if (!listenerAttachedRef.current) {
                    listenerAttachedRef.current = true;
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$messaging$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onMessage"])(messaging, {
                        "PushNotificationManager.useCallback[syncTokenWithBackend]": (payload)=>{
                            var _payload_notification, _payload_data, _payload_notification1, _payload_data1, _payload_fcmOptions, _payload_data2;
                            const title = (payload === null || payload === void 0 ? void 0 : (_payload_notification = payload.notification) === null || _payload_notification === void 0 ? void 0 : _payload_notification.title) || (payload === null || payload === void 0 ? void 0 : (_payload_data = payload.data) === null || _payload_data === void 0 ? void 0 : _payload_data.title) || 'Prestige Computers';
                            const body = (payload === null || payload === void 0 ? void 0 : (_payload_notification1 = payload.notification) === null || _payload_notification1 === void 0 ? void 0 : _payload_notification1.body) || (payload === null || payload === void 0 ? void 0 : (_payload_data1 = payload.data) === null || _payload_data1 === void 0 ? void 0 : _payload_data1.body) || '';
                            const link = (payload === null || payload === void 0 ? void 0 : (_payload_fcmOptions = payload.fcmOptions) === null || _payload_fcmOptions === void 0 ? void 0 : _payload_fcmOptions.link) || (payload === null || payload === void 0 ? void 0 : (_payload_data2 = payload.data) === null || _payload_data2 === void 0 ? void 0 : _payload_data2.link) || '/profile?tab=notifications';
                            refreshUnreadNotifications === null || refreshUnreadNotifications === void 0 ? void 0 : refreshUnreadNotifications();
                            setLiveBanner({
                                title,
                                body,
                                link,
                                id: Date.now()
                            });
                        }
                    }["PushNotificationManager.useCallback[syncTokenWithBackend]"]);
                }
            } catch (err) {
                console.warn('FCM setup skipped:', (err === null || err === void 0 ? void 0 : err.message) || err);
            }
        }
    }["PushNotificationManager.useCallback[syncTokenWithBackend]"], [
        currentUser === null || currentUser === void 0 ? void 0 : currentUser._id,
        refreshUnreadNotifications
    ]);
    // Request Google/Chrome native browser notification permission automatically on site visit
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PushNotificationManager.useEffect": ()=>{
            if ("object" === 'undefined' || !('Notification' in window) || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$firebaseClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasFirebaseConfig"])()) {
                return undefined;
            }
            let cancelled = false;
            const requestNativePermission = {
                "PushNotificationManager.useEffect.requestNativePermission": async ()=>{
                    try {
                        if (Notification.permission === 'granted') {
                            await syncTokenWithBackend();
                            return;
                        }
                        if (Notification.permission === 'default') {
                            const permission = await Notification.requestPermission();
                            if (!cancelled && permission === 'granted') {
                                await syncTokenWithBackend();
                            }
                        }
                    } catch (e) {
                    // Fallback handled below on first interaction if browser requires user gesture
                    }
                }
            }["PushNotificationManager.useEffect.requestNativePermission"];
            const timer = setTimeout(requestNativePermission, 900);
            const onFirstInteraction = {
                "PushNotificationManager.useEffect.onFirstInteraction": async ()=>{
                    if (Notification.permission !== 'default') return;
                    try {
                        if (sessionStorage.getItem('pcs_notif_prompt_attempted')) return;
                        sessionStorage.setItem('pcs_notif_prompt_attempted', '1');
                        const permission = await Notification.requestPermission();
                        if (!cancelled && permission === 'granted') {
                            await syncTokenWithBackend();
                        }
                    } catch (e) {
                    // ignore
                    }
                }
            }["PushNotificationManager.useEffect.onFirstInteraction"];
            window.addEventListener('pointerdown', onFirstInteraction, {
                once: true,
                passive: true
            });
            return ({
                "PushNotificationManager.useEffect": ()=>{
                    cancelled = true;
                    clearTimeout(timer);
                    window.removeEventListener('pointerdown', onFirstInteraction);
                }
            })["PushNotificationManager.useEffect"];
        }
    }["PushNotificationManager.useEffect"], [
        syncTokenWithBackend
    ]);
    // Re-bind already-granted FCM token when user logs in or signs up
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PushNotificationManager.useEffect": ()=>{
            if ("object" !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
                syncTokenWithBackend();
            }
        }
    }["PushNotificationManager.useEffect"], [
        currentUser === null || currentUser === void 0 ? void 0 : currentUser._id,
        syncTokenWithBackend
    ]);
    // Auto-hide foreground push banner after 6 seconds
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "PushNotificationManager.useEffect": ()=>{
            if (!liveBanner) return undefined;
            const timer = setTimeout({
                "PushNotificationManager.useEffect.timer": ()=>setLiveBanner(null)
            }["PushNotificationManager.useEffect.timer"], 6000);
            return ({
                "PushNotificationManager.useEffect": ()=>clearTimeout(timer)
            })["PushNotificationManager.useEffect"];
        }
    }["PushNotificationManager.useEffect"], [
        liveBanner
    ]);
    if (!liveBanner) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "status",
        "aria-live": "polite",
        className: "fixed top-20 right-4 z-[90] max-w-sm w-[calc(100vw-2rem)] bg-white border border-action-red/30 rounded-2xl shadow-2xl p-4 flex items-start gap-3 animate-in fade-in slide-in-from-top-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "w-9 h-9 rounded-xl bg-red-50 text-action-red flex items-center justify-center shrink-0",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    className: "w-5 h-5",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        d: "M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/PushNotificationManager.jsx",
                        lineNumber: 143,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/common/PushNotificationManager.jsx",
                    lineNumber: 142,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/common/PushNotificationManager.jsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 min-w-0",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[13px] font-bold text-charcoal leading-snug",
                        children: liveBanner.title
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/PushNotificationManager.jsx",
                        lineNumber: 147,
                        columnNumber: 9
                    }, this),
                    liveBanner.body && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-[12px] text-muted-text mt-0.5 line-clamp-2",
                        children: liveBanner.body
                    }, void 0, false, {
                        fileName: "[project]/src/components/common/PushNotificationManager.jsx",
                        lineNumber: 149,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-2 flex items-center gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: liveBanner.link || '/profile?tab=notifications',
                                onClick: ()=>setLiveBanner(null),
                                className: "text-[11.5px] font-bold text-action-red hover:underline",
                                children: "View Notification →"
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/PushNotificationManager.jsx",
                                lineNumber: 152,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: ()=>setLiveBanner(null),
                                className: "text-[11.5px] font-medium text-gray-400 hover:text-charcoal cursor-pointer",
                                children: "Dismiss"
                            }, void 0, false, {
                                fileName: "[project]/src/components/common/PushNotificationManager.jsx",
                                lineNumber: 159,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/common/PushNotificationManager.jsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/common/PushNotificationManager.jsx",
                lineNumber: 146,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/common/PushNotificationManager.jsx",
        lineNumber: 136,
        columnNumber: 5
    }, this);
}
_s(PushNotificationManager, "VXKb3a7+TNib7NrKe5+JcguYtcs=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$context$2f$StoreContext$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"]
    ];
});
_c = PushNotificationManager;
var _c;
__turbopack_context__.k.register(_c, "PushNotificationManager");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_83359c8e._.js.map