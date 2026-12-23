// Service Worker for Gerador CPF/CNPJ
// PWA Support - Offline functionality

const CACHE_NAME = 'gerador-cpf-v5';
const ASSETS = [
	'/',
	'/pt/',
	'/en/',
	'/pt/index.html',
	'/en/index.html',
	'/pt/about/index.html',
	'/en/about/index.html',
	'/pt/algorithm/index.html',
	'/en/algorithm/index.html',
	'/pt/faq/index.html',
	'/en/faq/index.html',
	'/pt/matriz-filial/index.html',
	'/en/matriz-filial/index.html',
	'/site.webmanifest',
		'/manifest.webmanifest',
	'/favicon-96x96.png',
	'/favicon.ico',
	'/favicon.svg',
	'/web-app-manifest-192x192.png',
	'/web-app-manifest-512x512.png',
	'/apple-touch-icon.png',
	'/og-image.png',
];

// Install event - cache assets
self.addEventListener('install', (event) => {
	event.waitUntil(
		caches.open(CACHE_NAME).then((cache) => {
			return cache.addAll(ASSETS).catch((err) => {
				console.warn('Some assets failed to cache:', err);
			});
		})
	);
	self.skipWaiting();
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
	self.clients.claim();
});

// Fetch event - network-first for HTML pages, cache-first for static assets
self.addEventListener('fetch', (event) => {
	// Skip non-GET requests
	if (event.request.method !== 'GET') {
		return;
	}

	// Skip external requests and localhost dev server
	const url = new URL(event.request.url);
	if (
		url.origin !== location.origin ||
		url.hostname === 'localhost' ||
		url.hostname === '127.0.0.1' ||
		url.hostname === '[::1]'
	) {
		return;
	}

	const isHtmlRequest =
		event.request.mode === 'navigate' ||
		event.request.headers.get('accept')?.includes('text/html');

	if (isHtmlRequest) {
		event.respondWith(
			fetch(event.request)
				.then((networkResponse) => {
					if (networkResponse && networkResponse.status === 200) {
						const responseClone = networkResponse.clone();
						caches.open(CACHE_NAME).then((cache) => {
							cache.put(event.request, responseClone);
						});
					}
					return networkResponse;
				})
				.catch(() => {
					return caches.match(event.request).then(
						(cached) => cached || caches.match('/pt/') || caches.match('/') || new Response('Offline', { status: 503 })
					);
				})
		);
		return;
	}

	event.respondWith(
		caches.match(event.request).then((cachedResponse) => {
			if (cachedResponse) {
				return cachedResponse;
			}

			return fetch(event.request).then((networkResponse) => {
				// Cache successful responses
				if (networkResponse && networkResponse.status === 200) {
					const responseClone = networkResponse.clone();
					caches.open(CACHE_NAME).then((cache) => {
						cache.put(event.request, responseClone);
					});
				}
				return networkResponse;
			}).catch(() => {
				return new Response('Offline', { status: 503 });
			});
		})
	);
});