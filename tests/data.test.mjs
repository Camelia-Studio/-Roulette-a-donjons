import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const gameJs = await readFile(new URL('js/game.js', root), 'utf8');
const games = JSON.parse(gameJs.match(/const games = (\[[^\]]*\]);/)[1].replace(/'/g, '"'));

describe('js/game.js', () => {
    it('propose Dofus et Wakfu', () => {
        assert.deepEqual(games, ['dofus', 'wakfu']);
    });
});

describe('scripts/wakfu-manuel.json', async () => {
    const manual = JSON.parse(await readFile(new URL('scripts/wakfu-manuel.json', root), 'utf8'));

    it('a des compléments (boss, zone) et des exclusions par identifiant wakassets', () => {
        for (const [id, extra] of Object.entries(manual.complements)) {
            assert.match(id, /^\d+$/);
            assert.equal(typeof extra.boss, 'string', `${id} : boss`);
            assert.equal(typeof extra.zone, 'string', `${id} : zone`);
        }
        for (const id of Object.keys(manual.exclus)) assert.match(id, /^\d+$/);
    });

    it("n'exclut pas un donjon qui a des compléments", () => {
        const both = Object.keys(manual.exclus).filter((id) => id in manual.complements);
        assert.deepEqual(both, []);
    });
});

describe("donjons d'events de Dofus", async () => {
    const { donjons } = JSON.parse(await readFile(new URL('datas/dofus.json', root), 'utf8'));

    it('a les donjons de Vulkania, un par difficulté', () => {
        const vulkania = donjons.filter((donjon) => donjon.event === 'Vulkania');
        assert.deepEqual(vulkania.map((donjon) => donjon.niveau), [50, 100, 150, 200]);
    });

    it("propose la Tempête de l'Eliocalypse toute l'année", () => {
        const eliocalypse = donjons.find((donjon) => donjon.dungeonId === 121);
        assert.ok(eliocalypse);
        assert.equal(eliocalypse.event, undefined);
    });
});

for (const game of games) {
    // datas/wakfu.json est créé par la CI (workflow sync-wakfu) : il peut manquer dans une copie neuve.
    const text = await readFile(new URL(`datas/${game}.json`, root), 'utf8').catch(() => null);
    if (text === null && game !== 'dofus') {
        describe(`datas/${game}.json`, () => {
            it.skip('absent : il est généré par la CI (npm run sync:wakfu pour le créer en local)');
        });
        continue;
    }
    const data = JSON.parse(text);

    describe(`datas/${game}.json`, () => {
        it('a un nom affiché et des bornes de niveaux', () => {
            assert.ok(data.config.displayName);
            assert.ok(data.config.niveauMin < data.config.niveauMax);
            assert.ok(Array.isArray(data.easterEggs));
            assert.ok(data.donjons.length > 0);
        });

        it('a des identifiants uniques (ils servent aux donjons faits et aux liens partagés)', () => {
            const ids = [...data.donjons, ...data.easterEggs].map((donjon) => donjon.id);
            assert.equal(new Set(ids).size, ids.length);
            assert.ok(ids.every((id) => typeof id === 'string'));
        });

        it('a un nom pour chaque donjon', () => {
            for (const donjon of data.donjons) {
                assert.ok(typeof donjon.donjon === 'string' && donjon.donjon.trim(), `donjon ${donjon.id} sans nom`);
            }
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
}
