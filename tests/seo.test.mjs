import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const head = await readFile(new URL('partials/head.php', root), 'utf8');
const sitemap = await readFile(new URL('sitemap.xml', root), 'utf8');
const siteUrl = head.match(/\$siteUrl = '([^']+)'/)?.[1];

describe('référencement', () => {
    it('a une adresse publique absolue, terminée par une barre oblique', () => {
        assert.match(siteUrl, /^https:\/\/.+\/$/);
    });

    it('déclare une URL canonique, sauf sur la page 404', () => {
        assert.match(head, /<link rel="canonical" href="<\?= htmlspecialchars\(\$canonical\) \?>">/);
        assert.match(head, /<meta name="robots" content="noindex">/);
    });

    it('donne aux aperçus de partage une image en URL absolue', () => {
        assert.match(head, /\$shareImage = \$siteUrl \. /);
        assert.doesNotMatch(head, /og:image" content="img\//);
    });

    it('liste chaque page publique dans le sitemap, à la bonne adresse', async () => {
        const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc);
        const pages = (await readdir(new URL('pages/', root)))
            .filter((file) => file.endsWith('.php') && file !== '404.php')
            .map((file) => (file === 'home.php' ? siteUrl : siteUrl + file.replace('.php', '')));

        assert.deepEqual([...locs].sort(), [...pages].sort());
    });
});
