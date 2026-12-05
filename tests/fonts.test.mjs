import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

import { FONTS, latinFontUrl } from '../scripts/fonts.mjs';

// Extrait réduit d'une feuille Google Fonts.
const css = `
/* latin-ext */
@font-face {
  font-family: 'DM Sans';
  src: url(https://fonts.gstatic.com/s/dmsans/latin-ext.woff2) format('woff2');
}
/* latin */
@font-face {
  font-family: 'DM Sans';
  font-weight: 400 900;
  src: url(https://fonts.gstatic.com/s/dmsans/latin.woff2) format('woff2');
}
/* latin */
@font-face {
  font-family: 'Fraunces';
  src: url(https://fonts.gstatic.com/l/font?kit=abc&skey=def&v=v38) format('woff2');
}
`;

describe('latinFontUrl', () => {
    it('trouve le woff2 latin de chaque famille, pas le latin-ext', () => {
        assert.equal(latinFontUrl(css, 'DM Sans'), 'https://fonts.gstatic.com/s/dmsans/latin.woff2');
    });

    it('accepte les URL sans extension que Google sert parfois', () => {
        assert.equal(latinFontUrl(css, 'Fraunces'), 'https://fonts.gstatic.com/l/font?kit=abc&skey=def&v=v38');
    });

    it('échoue si la famille est absente', () => {
        assert.throws(() => latinFontUrl(css, 'Inconnue'), /0 fichier/);
    });
});

describe('polices servies par le site', () => {
    it('sont versionnées dans fonts/ au format woff2', async () => {
        for (const font of FONTS) {
            const data = await readFile(new URL(`../fonts/${font.file}`, import.meta.url));
            assert.equal(data.subarray(0, 4).toString('latin1'), 'wOF2', `${font.file} n'est pas un woff2`);
        }
    });

    it('sont déclarées dans style.css', async () => {
        const style = await readFile(new URL('../css/style.css', import.meta.url), 'utf8');
        for (const font of FONTS) {
            assert.match(style, new RegExp(`font-family: "${font.family}";[^}]*url\\("\\.\\./fonts/${font.file}"\\)`));
        }
    });

    it('ne dépendent plus de Google Fonts', async () => {
        const head = await readFile(new URL('../partials/head.php', import.meta.url), 'utf8');
        assert.doesNotMatch(head, /fonts\.googleapis\.com|fonts\.gstatic\.com/);
    });
});
