#!/usr/bin/env node
// Construit le site prêt à déposer sur le FTP, pour le ZIP des releases.
// Rien n'est transformé : le dépôt est déjà servi tel quel, on ne fait que
// trier ce qui doit partir (pas les tests, scripts, CI…).
//
// Usage : node scripts/build.mjs [dossier]   (par défaut : dist/roulette-donjons/)

import { cp, readFile, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { precacheList, precacheSource } from './precache.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

/** Tout ce que le site sert. */
export const SITE_FILES = [
    '.htaccess',
    'index.php',
    'favicon.ico',
    'manifest.webmanifest',
    'sitemap.xml',
    'sw.js',
    'css',
    'datas',
    'fonts',
    'icons',
    'img',
    'js',
    'pages',
    'partials',
];

const output = process.argv[2] ?? join(ROOT, 'dist', 'roulette-donjons');

await rm(output, { recursive: true, force: true });
for (const file of SITE_FILES) {
    await cp(join(ROOT, file), join(output, file), { recursive: true });
}

// Garde-fou : le service worker met en cache tout PRECACHE à l'installation,
// un seul fichier absent et il échoue.
const sw = await readFile(join(output, 'sw.js'), 'utf8');
for (const path of precacheList(sw)) {
    await stat(join(output, precacheSource(path)));
}
console.log(`Site construit dans ${output}`);
