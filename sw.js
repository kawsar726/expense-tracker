const CACHE_NAME = "expense-app-pro-v1";
const ASSETS = [
    "./",
    "./index.html",
    "./expense.html",
    "./lend.html",
    "./history.html",
    "./person.html",
    "./index.js",
    "./expense.js",
    "./lend.js",
    "./history.js",
    "./person.js",
    "./lang.js",    // নতুন ফাইল
    "./popup.js",   // নতুন ফাইল
    "./manifest.json",
    "https://cdn.tailwindcss.com",
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
];

// Install
self.addEventListener("install", (event) => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

// Activate & Cleanup
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) => Promise.all(
            keys.map((key) => key !== CACHE_NAME ? caches.delete(key) : null)
        )).then(() => self.clients.claim())
    );
});

// Fetch (Offline Logic)
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});