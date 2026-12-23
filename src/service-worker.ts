// Service Worker for Gerador CPF/CNPJ
// PWA Support - Offline functionality

const CACHE_NAME = 'gerador-cpf-v1';
const ASSETS = [
	'/',
	'/index.html',
	'/about.html',
	'/manifest.webmanifest',
	'/src/styles/globals.css',
	'/favicon.ico',
];

// Install event - cache assets
self.addEventListener('install', (event) => {
	event.waitUntil(
		caches.open(CACHE_NAME).then((cache) => {
			return cache.addAll(ASSETS);
		})
	);
});

// Activate event - clean old caches
self.addEventListener('activate', (event) => {
	event.waitUntil(
		caches.keys().then((cacheNames) => {
			return Promise.all(
				cacheNames
					.filter((name) => name !== CACHE_NAME)
					.map((name) => caches.delete(name))
			);
		})
	);
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
	event.respondWith(
		caches.match(event.request).then((response) => {
			return response || fetch(event.request);
		})
	);
});

// Push notification (optional for future)
self.addEventListener('push', (event) => {
	// Handle push notifications if needed
});

// Notification click (optional for future)
self.addEventListener('notificationclick', (event) => {
	// Handle notification clicks if needed
});
