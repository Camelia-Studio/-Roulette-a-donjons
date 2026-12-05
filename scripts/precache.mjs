/**
 * Chemins de la liste PRECACHE de sw.js. Le service worker n'est pas un module
 * importable par Node (il utilise `self`), on lit donc la liste dans son texte.
 *
 * @param {string} source texte de sw.js
 * @returns {string[]}
 */
export function precacheList(source) {
    const block = source.match(/const PRECACHE = \[([\s\S]*?)\];/);
    if (!block) throw new Error('sw.js : liste PRECACHE introuvable.');
    return [...block[1].matchAll(/'([^']+)'/g)].map(([, path]) => path);
}

/**
 * Fichier du dépôt qui sert une entrée de PRECACHE : les pages (« roulette »,
 * « ./ ») sont des routes réécrites vers pages/<nom>.php par le .htaccess.
 *
 * @param {string} path
 * @returns {string}
 */
export function precacheSource(path) {
    if (path === './') return 'pages/home.php';
    return path.includes('.') ? path : `pages/${path}.php`;
}
