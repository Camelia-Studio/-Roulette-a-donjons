import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const data = JSON.parse(await readFile(new URL('datas/dofus.json', root), 'utf8'));

describe('datas/dofus.json', () => {
    it('a des identifiants uniques (ils servent aux donjons faits et aux liens partagés)', () => {
        const ids = [...data.donjons, ...data.easterEggs].map((donjon) => donjon.id);
        assert.equal(new Set(ids).size, ids.length);
        assert.ok(ids.every((id) => typeof id === 'string'));
    });

    it('a des niveaux dans les bornes du jeu', () => {
        const { niveauMin, niveauMax } = data.config;
        for (const donjon of data.donjons) {
            assert.ok(donjon.niveau >= niveauMin && donjon.niveau <= niveauMax, `${donjon.donjon} : niveau ${donjon.niveau}`);
        }
    });

    it('a des positions « x,y » ou vides (commande /travel)', () => {
        for (const donjon of data.donjons) {
            assert.match(donjon.position ?? '', /^(-?\d+,-?\d+)?$/, `${donjon.donjon} : position « ${donjon.position} »`);
        }
    });

    it('a une image locale pour chaque donjon', async () => {
        for (const donjon of [...data.donjons, ...data.easterEggs]) {
            await stat(new URL(donjon.imageSource, root));
        }
    });
});
