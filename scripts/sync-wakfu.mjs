#!/usr/bin/env node
// Génère datas/wakfu.json et les illustrations des boss.
//
// Sources :
// - Noms, niveaux et illustrations : wakassets (https://github.com/Vertylo/wakassets),
//   jsons/dungeons.json et bossIllustrations/<id>.png. L'identifiant local est celui de wakassets.
//   Ses données sont fournies pour des projets communautaires non commerciaux.
// - Boss, zone et donjons écartés : scripts/wakfu-manuel.json, tenu à la main (aucune source
//   réutilisable ne les donne).
// - Version du jeu : le CDN d'Ankama (gamedata/config.json).
//
// Sont écartés d'office les versions « Néo- » et les brèches dimensionnelles, puis les donjons
// listés dans « exclus » (boss ultimes, combats spéciaux). Un nouveau donjon de wakassets est
// ajouté au site et signalé dans le résumé, pour être classé dans scripts/wakfu-manuel.json.
// Les images existantes ne sont jamais remplacées.
//
// Usage : node scripts/sync-wakfu.mjs [--check]
//   --check  n'écrit rien, sort en erreur si datas/wakfu.json n'est pas à jour.

import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const WAKASSETS = process.env.WAKASSETS_URL || 'https://vertylo.github.io/wakassets';
const GAMEDATA = 'https://wakfu.cdn.ankama.com/gamedata/config.json';
const ROOT = new URL('../', import.meta.url);
const OUTPUT = fileURLToPath(new URL('datas/wakfu.json', ROOT));
const MANUAL = fileURLToPath(new URL('scripts/wakfu-manuel.json', ROOT));
const IMAGE_DIR = 'img/boss/wakfu';
const CHECK = process.argv.includes('--check');
// En dessous, wakassets a sans doute répondu à moitié : mieux vaut s'arrêter.
const MIN_DUNGEONS = 80;
// Écartés d'office, quel que soit leur identifiant.
const EXCLUDED_NAMES = /^(Néo-|Brèche dimensionnelle)/;

const DEFAULT_CONFIG = {
    niveauMin: 1,
    niveauMax: 245,
    displayName: 'Wakfu',
    editor: 'Ankama Games',
};

async function get(url, as = 'json') {
    for (let attempt = 1; ; attempt++) {
        try {
            const res = await fetch(url, { headers: { 'User-Agent': 'roulette-a-donjons (sync)' } });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return as === 'json' ? await res.json() : Buffer.from(await res.arrayBuffer());
        } catch (error) {
            if (attempt >= 3) throw new Error(`${url} : ${error.message}`);
            await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
        }
    }
}

async function exists(path) {
    try {
        await access(path);
        return true;
    } catch {
        return false;
    }
}

/** Une ligne par donjon : le fichier reste lisible et les différences des pull requests courtes. */
function format(config, easterEggs, donjons) {
    const line = (d) => '    { ' + Object.entries(d).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(', ') + ' }';
    return `{\n  "config": ${JSON.stringify(config, null, 2).replace(/\n/g, '\n  ')},\n`
        + `  "easterEggs": ${JSON.stringify(easterEggs)},\n`
        + `  "donjons": [\n${donjons.map(line).join(',\n')}\n  ]\n}\n`;
}

async function main() {
    const previousText = await readFile(OUTPUT, 'utf8').catch(() => null);
    const previous = previousText ? JSON.parse(previousText) : { config: {}, easterEggs: [], donjons: [] };
    const previousIds = new Set(previous.donjons.map((d) => d.id));
    const manual = JSON.parse(await readFile(MANUAL, 'utf8'));
    const excluded = manual.exclus ?? {};
    const complements = manual.complements ?? {};

    // 1. Les donjons classiques de wakassets.
    const dungeons = (await get(`${WAKASSETS}/jsons/dungeons.json`))
        .filter((d) => d.name?.[0] && !EXCLUDED_NAMES.test(d.name[0]) && !(String(d.id) in excluded));

    const result = dungeons.map((dungeon) => {
        const id = String(dungeon.id);
        const extra = complements[id] ?? {};
        return {
            id,
            donjon: dungeon.name[0].replace(/’/g, "'").replace(/\s*\?$/, '').trim(),
            boss: extra.boss || '',
            imageSource: `${IMAGE_DIR}/${id}.png`,
            niveau: dungeon.level,
            zone: extra.zone || '',
            ...(extra.event ? { event: extra.event } : {}),
        };
    });

    if (result.length < MIN_DUNGEONS) {
        throw new Error(`Synchro suspecte : seulement ${result.length} donjons trouvés (minimum ${MIN_DUNGEONS}).`);
    }

    result.sort((a, b) => a.niveau - b.niveau || a.donjon.localeCompare(b.donjon, 'fr'));

    // 2. Version du jeu (majeure.mineure).
    const config = { ...DEFAULT_CONFIG, ...previous.config };
    const gameVersion = String((await get(GAMEDATA).catch(() => ({}))).version ?? '').split('.').slice(0, 2).join('.');
    if (/^\d+\.\d+$/.test(gameVersion)) config.version = gameVersion;

    const json = format(config, previous.easterEggs ?? [], result);

    // Résumé
    const unclassified = result.filter((d) => !(d.id in complements));
    const added = result.filter((d) => !previousIds.has(d.id));
    const removed = previous.donjons.filter((d) => !result.some((r) => r.id === d.id));
    console.log(`Wakfu ${config.version ?? '?'} : ${result.length} donjons (${added.length} ajouté(s), ${removed.length} retiré(s)).`);
    console.log(`${result.filter((d) => d.boss).length} avec boss, ${result.filter((d) => d.zone).length} avec zone (scripts/wakfu-manuel.json).`);
    for (const d of added) console.log(`  + ${d.donjon} (niveau ${d.niveau})`);
    for (const d of removed) console.log(`  - ${d.donjon}`);
    for (const d of unclassified) console.log(`  ? ${d.donjon} (id ${d.id}, niveau ${d.niveau}) : nouveau, à classer dans scripts/wakfu-manuel.json`);

    if (CHECK) {
        if (json !== previousText) {
            console.error('datas/wakfu.json n\'est pas à jour.');
            process.exit(1);
        }
        console.log('datas/wakfu.json est à jour.');
        return;
    }

    // 3. Illustrations manquantes (les images existantes ne sont jamais remplacées).
    await mkdir(fileURLToPath(new URL(IMAGE_DIR, ROOT)), { recursive: true });
    for (const d of result) {
        const target = fileURLToPath(new URL(d.imageSource, ROOT));
        if (await exists(target)) continue;
        try {
            await writeFile(target, await get(`${WAKASSETS}/bossIllustrations/${d.id}.png`, 'buffer'));
        } catch (error) {
            console.warn(`Attention : pas d'image pour ${d.donjon} (${error.message})`);
        }
    }

    if (json === previousText) {
        console.log('Aucun changement.');
        return;
    }

    await writeFile(OUTPUT, json);
    console.log('datas/wakfu.json mis à jour.');
}

main().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
