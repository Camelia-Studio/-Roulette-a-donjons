// Service worker : le site s'installe et fonctionne hors ligne une fois visité
// (même principe que Moisson Rouge).
//
// - Pages, scripts, styles et données : réseau d'abord, pour toujours servir la
//   dernière version en ligne, et cache en secours hors ligne. Chaque réponse
//   réseau met le cache à jour : pas besoin de changer CACHE à chaque mise en ligne.
// - Images et polices (fichiers qui ne changent pas) : cache d'abord. Les pages
//   envoient la liste des images des boss (message « cache-images », voir
//   js/offline.js) pour qu'elles soient toutes là hors ligne, même celles pas
//   encore affichées.
//
// tests/pwa.test.mjs vérifie que PRECACHE couvre chaque script et feuille de style.

// Le stockage des caches est partagé par tout le domaine (Moisson Rouge et les
// autres outils de cila.camelia-studio.org) : on ne touche qu'aux caches
// portant ce préfixe.
const PREFIX = 'roulette-donjons-';
const CACHE = `${PREFIX}v1`;
const ASSETS = `${PREFIX}assets-v1`;

/** Pages et fichiers chargés au démarrage, mis en cache dès l'installation. */
const PRECACHE = [
    './',
    'roulette',
    'livre',
    'infos',
    'faq',
    'soutenir',
    'manifest.webmanifest',
    'favicon.ico',
    'icons/icon-192.png',
    'icons/icon-512.png',
    'icons/apple-touch-icon.png',
    'css/style.css',
    'fonts/dm-sans-latin.woff2',
    'fonts/fraunces-latin.woff2',
    'datas/dofus.json',
    'img/ui/logo_ecaflip.png',
    'img/ui/aisling.png',
    'img/ui/cc.png',
    'js/data/donjons.js',
    'js/faq.js',
    'js/game.js',
    'js/livre.js',
    'js/modules/common.js',
    'js/modules/core.js',
    'js/modules/livre.js',
    'js/modules/roulette.js',
    'js/modules/store.js',
    'js/offline.js',
    'js/roulette.js',
    'js/scroll.js',
    'js/soutenir.js',
    'js/theme.js',
];

/** Délai avant de se rabattre sur le cache quand le réseau traîne (connexion instable). */
const NETWORK_TIMEOUT = 4000;

self.addEventListener('install', (event) => {
    // `reload` : ignorer le cache HTTP pour ne pas figer une ancienne version.
    event.waitUntil(
        caches.open(CACHE)
            .then((cache) => cache.addAll(PRECACHE.map((path) => new Request(path, { cache: 'reload' }))))
            .then(() => self.skipWaiting()),
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(keys
                .filter((key) => key.startsWith(PREFIX) && key !== CACHE && key !== ASSETS)
                .map((key) => caches.delete(key))))
            .then(() => self.clients.claim()),
    );
});

self.addEventListener('message', (event) => {
    if (event.data?.type === 'cache-images' && Array.isArray(event.data.urls)) {
        event.waitUntil(cacheAssets(event.data.urls));
    }
});

self.addEventListener('fetch', (event) => {
    const { request } = event;
    if (request.method !== 'GET') return;

    const url = new URL(request.url);
    if (url.origin !== self.location.origin) return;

    if (request.destination === 'image' || request.destination === 'font') {
        event.respondWith(cacheFirst(request));
    } else {
        event.respondWith(networkFirst(request));
    }
});

/** Réseau d'abord (avec délai), cache en secours ; la roulette sert de secours aux pages jamais visitées. */
async function networkFirst(request) {
    const cache = await caches.open(CACHE);
    const isPage = request.mode === 'navigate';
    try {
        const response = await withTimeout(fetch(request), NETWORK_TIMEOUT);
        // Seules les réponses complètes sont gardées (pas les 404 ni les erreurs serveur).
        if (response.ok) await cache.put(isPage ? stripSearch(request.url) : request, response.clone());
        return response;
    } catch (error) {
        const cached = await cache.match(isPage ? stripSearch(request.url) : request)
            ?? (isPage ? await cache.match('roulette') : undefined);
        if (cached) return cached;
        throw error;
    }
}

/** Cache d'abord, réseau sinon (la réponse est alors gardée). */
async function cacheFirst(request) {
    const precached = await (await caches.open(CACHE)).match(request);
    if (precached) return precached;

    const cache = await caches.open(ASSETS);
    const cached = await cache.match(request);
    if (cached) return cached;

    const response = await fetch(request);
    if (response.ok) await cache.put(request, response.clone());
    return response;
}

/** Met en cache les fichiers pas encore gardés, sans bloquer sur ceux qui échouent. */
async function cacheAssets(urls) {
    const cache = await caches.open(ASSETS);
    await Promise.allSettled([...new Set(urls)].map(async (url) => {
        if (new URL(url, self.location.href).origin !== self.location.origin) return;
        if (await cache.match(url)) return;
        const response = await fetch(url);
        if (response.ok) await cache.put(url, response);
    }));
}

/** Une page se garde sans ses paramètres (?min=…&donjon=…) : une seule copie par page. */
function stripSearch(href) {
    const url = new URL(href);
    url.search = '';
    url.hash = '';
    return url.href;
}

function withTimeout(promise, ms) {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(new Error('Délai réseau dépassé')), ms);
        promise.then(resolve, reject).finally(() => clearTimeout(timer));
    });
}
