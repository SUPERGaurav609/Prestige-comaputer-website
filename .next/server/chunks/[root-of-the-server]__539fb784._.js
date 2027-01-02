module.exports = [
"[project]/.next-internal/server/app/firebase-messaging-sw.js/route/actions.js [app-rsc] (server actions loader, ecmascript)", ((__turbopack_context__, module, exports) => {

}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/src/app/firebase-messaging-sw.js/route.js [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic
]);
const dynamic = 'force-dynamic';
async function GET() {
    const config = {
        apiKey: ("TURBOPACK compile-time value", "AIzaSyCGlmY-ior7xqv_-4PiQcs1CoePb7IDM90") || '',
        authDomain: ("TURBOPACK compile-time value", "collegepanel-1027b.firebaseapp.com") || '',
        projectId: ("TURBOPACK compile-time value", "collegepanel-1027b") || '',
        storageBucket: ("TURBOPACK compile-time value", "collegepanel-1027b.firebasestorage.app") || '',
        messagingSenderId: ("TURBOPACK compile-time value", "335340683871") || '',
        appId: ("TURBOPACK compile-time value", "1:335340683871:web:2755bd2b336f7c355bd1ea") || '',
        measurementId: ("TURBOPACK compile-time value", "G-23CQPHPZ8Q") || ''
    };
    const script = `importScripts('https://www.gstatic.com/firebasejs/13.5.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/13.5.1/firebase-messaging-compat.js');

var firebaseConfig = ${JSON.stringify(config)};

if (firebaseConfig && firebaseConfig.apiKey && firebaseConfig.projectId) {
  firebase.initializeApp(firebaseConfig);
  var messaging = firebase.messaging();

  messaging.onBackgroundMessage(function (payload) {
    // Only manually trigger showNotification for data-only payloads to avoid duplicate OS notifications
    if (!payload.notification && payload.data) {
      var title = payload.data.title || 'Prestige Computers';
      var options = {
        body: payload.data.body || '',
        icon: '/logo.png',
        badge: '/logo.png',
        data: {
          url: payload.data.url || payload.data.link || '/profile?tab=notifications',
        },
      };
      self.registration.showNotification(title, options);
    }
  });
}

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  var targetUrl =
    (event.notification && event.notification.data && (event.notification.data.url || event.notification.data.link)) ||
    '/profile?tab=notifications';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (windowClients) {
      for (var i = 0; i < windowClients.length; i++) {
        var client = windowClients[i];
        if (client.url && 'focus' in client) {
          client.focus();
          if ('navigate' in client) {
            return client.navigate(targetUrl);
          }
          return client;
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(targetUrl);
      }
    })
  );
});
`;
    return new Response(script, {
        status: 200,
        headers: {
            'Content-Type': 'application/javascript; charset=utf-8',
            'Service-Worker-Allowed': '/',
            'Cache-Control': 'no-store, no-cache, must-revalidate'
        }
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__539fb784._.js.map