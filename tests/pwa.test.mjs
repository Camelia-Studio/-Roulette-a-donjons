import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';

import { precacheList, precacheSource } from '../scripts/precache.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');

const precache = precacheList(await read('sw.js'));
const manifest = JSON.parse(await read('manifest.webmanifest'));
const head = await read('partials/head.php');
const pages = (await readdir(new URL('pages/', root))).filter((file) => file.endsWith('.php'));

/** Scripts chargés par une page : ceux de partials/scripts.php et sa liste $scripts. */
async function scriptsOf(page) {
    const source = await read(`pages/${page}`);
    const list = source.match(/\$scripts = \[([^\]]*)\]/)?.[1] ?? '';
    return [...list.matchAll(/'([^']+)'/g)].map(([, path]) => path);
}

describe('mode hors ligne', () => {
    it('met en cache chaque page du menu', () => {
        for (const page of pages.filter((file) => !['home.php', '404.php'].includes(file))) {
            assert.ok(precache.includes(page.replace('.php', '')), `${page} absente de PRECACHE dans sw.js`);
        }
        assert.ok(precache.includes('./'));
    });

    it('met en cache chaque script de js/ et ceux chargés par les pages', async () => {
        const files = (await readdir(new URL('js/', root), { recursive: true }))
            .filter((file) => file.endsWith('.js'))
            .map((file) => `js/${file.split('\\').join('/')}`);
        for (const file of files) {
            assert.ok(precache.includes(file), `${file} absent de PRECACHE dans sw.js`);
        }

        const common = [...(await read('partials/scripts.php')).matchAll(/src="([^"<]+)"/g)].map(([, path]) => path);
        for (const page of pages) {
            for (const script of [...common, ...await scriptsOf(page)]) {
                assert.ok(precache.includes(script), `${script} (${page}) absent de PRECACHE`);
            }
        }
    });

    it('met en cache la feuille de style et les polices préchargées', () => {
        for (const [, path] of head.matchAll(/<link rel="(?:preload|stylesheet)" href="([^"]+)"/g)) {
            assert.ok(precache.includes(path), `${path} absent de PRECACHE`);
        }
    });

    it('ne met en cache que des fichiers qui existent', async () => {
        for (const path of precache) {
            await stat(new URL(precacheSource(path), root));
        }
    });

    it('a un manifeste installable', async () => {
        assert.equal(manifest.display, 'standalone');
        const sizes = manifest.icons.map((icon) => icon.sizes);
        assert.ok(sizes.includes('192x192') && sizes.includes('512x512'));
        for (const icon of manifest.icons) {
            await stat(new URL(icon.src, root));
            assert.ok(precache.includes(icon.src), `${icon.src} absent de PRECACHE`);
        }
        assert.ok(precache.includes(manifest.start_url.replace('./', '')), 'start_url absente de PRECACHE');
        assert.equal(manifest.theme_color, head.match(/<meta name="theme-color" content="([^"]+)">/)[1]);
        assert.match(head, /<link rel="manifest" href="manifest\.webmanifest">/);
    });

    it('a une identité propre à son dossier, pas au domaine partagé avec Moisson Rouge', () => {
        // L'id se résout par rapport à l'origine : « ./ » vaudrait la racine du domaine,
        // et toutes les PWA de cila.camelia-studio.org seraient la même application.
        const sitePath = new URL(head.match(/\$siteUrl = '([^']+)'/)[1]).pathname;
        assert.equal(manifest.id, sitePath);
    });

    it('ne supprime que ses propres caches (le stockage est partagé par le domaine)', async () => {
        const sw = await read('sw.js');
        const prefix = sw.match(/const PREFIX = '([^']+)'/)?.[1];
        assert.ok(prefix, 'PREFIX introuvable dans sw.js');
        assert.match(sw, /const CACHE = `\$\{PREFIX\}/);
        assert.match(sw, /const ASSETS = `\$\{PREFIX\}/);
        assert.match(sw, /\.filter\(\(key\) => key\.startsWith\(PREFIX\)/);
    });
});
