import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// js/modules/core.js est un script classique (pas de module) : il pose globalThis.RouletteCore.
await import('../js/modules/core.js');
const core = globalThis.RouletteCore;

const data = JSON.parse(await readFile(new URL('../datas/dofus.json', import.meta.url), 'utf8'));

const sample = [
    { id: '1', donjon: 'Crypte de Kardorim', boss: 'Kardorim', niveau: 10, zone: 'Incarnam', position: '5,-1', succes: ['Zombie'] },
    { id: '2', donjon: 'Grange du Tournesol Affamé', boss: 'Tournesol Affamé', niveau: 20, zone: 'Astrub', position: '7,-24' },
    { id: '3', donjon: 'Antre du Dragon Cochon', boss: 'Dragon Cochon', niveau: 100, zone: 'Amakna', position: '' },
    { id: '4', donjon: 'Bibliothèque du Maître Corbac', boss: 'Maître Corbac', niveau: 60, zone: 'Amakna', position: '-2,-15' },
];

describe('normalize', () => {
    it('retire accents et majuscules', () => {
        assert.equal(core.normalize('  Écaflip Œuvre '), 'ecaflip oeuvre');
    });

    it('corrige les caractères mal encodés', () => {
        assert.equal(core.cleanText('Ã‰caflip'), 'Écaflip');
    });
});

describe('parseRange', () => {
    const bounds = { lo: 1, hi: 200, gap: 10 };

    it('garde une fourchette valide', () => {
        assert.deepEqual(core.parseRange('60', '110', bounds), { min: 60, max: 110 });
    });

    it('prend les bornes du jeu pour des valeurs absentes ou illisibles', () => {
        assert.deepEqual(core.parseRange(undefined, 'abc', bounds), { min: 1, max: 200 });
    });

    it('ramène les valeurs dans les bornes et garde l\'écart minimal', () => {
        assert.deepEqual(core.parseRange('-5', '999', bounds), { min: 1, max: 200 });
        assert.deepEqual(core.parseRange('195', '196', bounds), { min: 190, max: 200 });
        assert.deepEqual(core.parseRange('100', '50', bounds), { min: 100, max: 110 });
    });
});

describe('pickRandom', () => {
    const first = () => 0;

    it('renvoie null sans donjon', () => {
        assert.equal(core.pickRandom([], [], first), null);
    });

    it('évite les donjons demandés', () => {
        assert.equal(core.pickRandom(sample, ['1', '2'], first).id, '3');
    });

    it('tire quand même si tous sont à éviter', () => {
        assert.equal(core.pickRandom(sample.slice(0, 1), ['1'], first).id, '1');
    });

    it('reste dans la liste pour tout tirage', () => {
        for (const value of [0, 0.25, 0.5, 0.999999]) {
            assert.ok(sample.includes(core.pickRandom(sample, [], () => value)));
        }
    });
});

describe('donjons d\'events', () => {
    const withEvents = [
        ...sample,
        { id: '5', donjon: 'Donjon de Noël', niveau: 50, event: 'Noël' },
        { id: '6', donjon: 'Autre donjon de Noël', niveau: 90, event: 'Noël' },
        { id: '7', donjon: 'Donjon d\'Halloween', niveau: 80, event: 'Halloween' },
    ];

    it('liste les events présents, triés, avec leur nombre de donjons', () => {
        assert.deepEqual(core.listEvents(withEvents), [{ name: 'Halloween', count: 1 }, { name: 'Noël', count: 2 }]);
        assert.deepEqual(core.listEvents(sample), []);
    });

    it('écarte les donjons des events non activés', () => {
        assert.deepEqual(core.filterEvents(withEvents).map((d) => d.id), ['1', '2', '3', '4']);
        assert.deepEqual(core.filterEvents(withEvents, ['Noël']).map((d) => d.id), ['1', '2', '3', '4', '5', '6']);
    });
});

describe('historique et liste de faits', () => {
    it('met le dernier tirage en tête, sans doublon, en limitant la taille', () => {
        assert.deepEqual(core.pushHistory(['a', 'b', 'c'], 'b', 3), ['b', 'a', 'c']);
        assert.deepEqual(core.pushHistory(['a', 'b', 'c'], 'd', 3), ['d', 'a', 'b']);
    });

    it('ajoute ou retire un identifiant', () => {
        assert.deepEqual(core.toggleId(['1'], '2'), ['1', '2']);
        assert.deepEqual(core.toggleId(['1', '2'], '1'), ['2']);
    });
});

describe('travelCommand', () => {
    it('donne la commande de voyage du jeu', () => {
        assert.equal(core.travelCommand('5,-1'), '/travel 5,-1');
        assert.equal(core.travelCommand(' -2 , -15 '), '/travel -2,-15');
    });

    it('renvoie null sans position', () => {
        assert.equal(core.travelCommand(''), null);
        assert.equal(core.travelCommand(undefined), null);
        assert.equal(core.travelCommand('Incarnam'), null);
    });
});

describe('filterDonjons', () => {
    it('cherche sans tenir compte des accents ni des majuscules', () => {
        assert.deepEqual(core.filterDonjons(sample, { term: 'affame' }).map((d) => d.id), ['2']);
        assert.deepEqual(core.filterDonjons(sample, { term: 'BIBLIOTHEQUE' }).map((d) => d.id), ['4']);
    });

    it('cherche aussi dans les succès et la position', () => {
        assert.deepEqual(core.filterDonjons(sample, { term: 'zombie' }).map((d) => d.id), ['1']);
        assert.deepEqual(core.filterDonjons(sample, { term: '7,-24' }).map((d) => d.id), ['2']);
    });

    it('filtre par niveaux et par progression', () => {
        assert.deepEqual(core.filterDonjons(sample, { min: 15, max: 60 }).map((d) => d.id), ['2', '4']);
        assert.deepEqual(core.filterDonjons(sample, { status: 'done', done: ['3'] }).map((d) => d.id), ['3']);
        assert.deepEqual(core.filterDonjons(sample, { status: 'todo', done: ['3'] }).map((d) => d.id), ['1', '2', '4']);
    });

    it('trouve les donjons d\'Écaflip dans les vraies données en tapant « ecaflip »', () => {
        assert.ok(core.filterDonjons(data.donjons, { term: 'ecaflip' }).length > 0);
    });
});

describe('sortDonjons et groupDonjons', () => {
    it('trie par niveau, dans les deux sens, sans modifier la liste', () => {
        const copy = [...sample];
        assert.deepEqual(core.sortDonjons(sample, 'niveau').map((d) => d.niveau), [10, 20, 60, 100]);
        assert.deepEqual(core.sortDonjons(sample, 'niveau', 'desc').map((d) => d.niveau), [100, 60, 20, 10]);
        assert.deepEqual(sample, copy);
    });

    it('trie par nom en ignorant les accents, le niveau départageant', () => {
        assert.deepEqual(core.sortDonjons(sample, 'zone').map((d) => d.id), ['4', '3', '2', '1']);
    });

    it('regroupe par tranches de 50 niveaux', () => {
        const groups = core.groupDonjons(core.sortDonjons(sample, 'niveau'), 'niveau');
        assert.deepEqual(groups.map((g) => [g.label, g.donjons.length]), [
            ['Niveaux 1 à 50', 2],
            ['Niveaux 51 à 100', 2],
        ]);
    });

    it('sépare les niveaux 151 à 199 du niveau 200', () => {
        const hauts = [
            { id: 'a', donjon: 'A', niveau: 150 },
            { id: 'b', donjon: 'B', niveau: 151 },
            { id: 'c', donjon: 'C', niveau: 199 },
            { id: 'd', donjon: 'D', niveau: 200 },
        ];
        const groups = core.groupDonjons(core.sortDonjons(hauts, 'niveau'), 'niveau');
        assert.deepEqual(groups.map((g) => [g.label, g.donjons.map((d) => d.id)]), [
            ['Niveaux 101 à 150', ['a']],
            ['Niveaux 151 à 199', ['b', 'c']],
            ['Niveau 200', ['d']],
        ]);
    });

    it('suit le niveau maximum du jeu (Wakfu : 245)', () => {
        const hauts = [
            { id: 'a', donjon: 'A', niveau: 200 },
            { id: 'b', donjon: 'B', niveau: 231 },
        ];
        const groups = core.groupDonjons(core.sortDonjons(hauts, 'niveau'), 'niveau', 245);
        assert.deepEqual(groups.map((g) => [g.label, g.donjons.map((d) => d.id)]), [
            ['Niveaux 151 à 200', ['a']],
            ['Niveaux 201 à 244', ['b']],
        ]);
    });

    it('regroupe par zone, et pas pour les autres tris', () => {
        assert.deepEqual(core.groupDonjons(sample, 'zone').map((g) => g.label), ['Incarnam', 'Astrub', 'Amakna']);
        assert.equal(core.groupDonjons(sample, 'boss'), null);
    });
});
