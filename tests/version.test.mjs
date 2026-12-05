import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const pkg = JSON.parse(await readFile(new URL('package.json', root), 'utf8'));
const footer = await readFile(new URL('partials/footer.php', root), 'utf8');

describe('version', () => {
    it('affiche dans le pied de page la version de package.json', () => {
        assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
        assert.equal(footer.match(/Roulette à donjons v(\d+\.\d+\.\d+)/)?.[1], pkg.version);
    });
});
