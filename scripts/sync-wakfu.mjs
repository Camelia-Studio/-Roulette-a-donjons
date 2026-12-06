#!/usr/bin/env node
// Génère datas/wakfu.json (même principe que sync-dofusdb.mjs, mais sans API officielle).
//
// Sources :
// - Liste des donjons : sommaire des guides de Method Wakfu (https://methodwakfu.com/donjons/),
//   tranche par tranche. Il ne contient que les donjons classiques : pas de brèches, de boss
//   ultimes, de versions « Néo- » ni de donjons d'événement, que la roulette ne propose pas.
// - Noms, niveaux et illustrations : wakassets (https://github.com/Vertylo/wakassets),
//   jsons/dungeons.json et bossIllustrations/<id>.png. L'identifiant local est celui de wakassets.
// - Boss et zone : la fiche Method Wakfu du donjon, quand elle existe.
// - Version du jeu : le CDN d'Ankama (gamedata/config.json).
//
// Un boss ou une zone saisis à la main dans datas/wakfu.json sont gardés quand les sources
// n'en donnent pas. Les zones sont ramenées à la région (ZONES) pour des groupes lisibles dans
// le livre. Les images existantes ne sont jamais remplacées.
//
// Usage : node scripts/sync-wakfu.mjs [--check]
//   --check  n'écrit rien, sort en erreur si datas/wakfu.json n'est pas à jour.

import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const METHOD = process.env.METHODWAKFU_URL || 'https://methodwakfu.com';
const WAKASSETS = process.env.WAKASSETS_URL || 'https://vertylo.github.io/wakassets';
const GAMEDATA = 'https://wakfu.cdn.ankama.com/gamedata/config.json';
const ROOT = new URL('../', import.meta.url);
const OUTPUT = fileURLToPath(new URL('datas/wakfu.json', ROOT));
const IMAGE_DIR = 'img/boss/wakfu';
const CHECK = process.argv.includes('--check');
// En dessous, la page de Method Wakfu a sans doute changé de forme : mieux vaut s'arrêter.
const MIN_DUNGEONS = 80;

const DEFAULT_CONFIG = {
    niveauMin: 1,
    niveauMax: 245,
    displayName: 'Wakfu',
    editor: 'Ankama Games',
};

// Région de chaque donjon (identifiant wakassets). Les fiches Method Wakfu décrivent le lieu
// en toutes lettres (« au sud de la cabane du Vieux Joe, dans les Champs qui Chantent ») :
// la région donne des groupes plus utiles. Un donjon absent d'ici garde le lieu de sa fiche.
const ZONES = {
    25: 'Amakna', 136: 'Amakna', 137: 'Amakna', 138: 'Amakna', 139: 'Amakna', 189: 'Amakna',
    26: 'Astrub', 27: 'Astrub', 65: 'Astrub', 89: 'Astrub', 90: 'Astrub', 125: 'Astrub',
    151: 'Brâkmar', 152: 'Brâkmar', 153: 'Brâkmar',
    148: 'Bonta', 149: 'Bonta',
    41: 'Domaine Sauvage', 80: 'Domaine Sauvage', 81: 'Domaine Sauvage',
    184: 'Ereboria', 185: 'Ereboria', 187: 'Ereboria', 188: 'Ereboria',
    10: 'Frigost',
    48: 'Île aux Moines', 12: 'Île aux Moines',
    197: 'Île des Brumes', 198: 'Île des Brumes', 199: 'Île des Brumes', 200: 'Île des Brumes', 201: 'Île des Brumes',
    67: 'Île des Wabbits', 72: 'Île des Wabbits', 74: 'Île des Wabbits', 193: 'Île des Wabbits',
    104: 'Île de Moon', 106: 'Île de Moon', 109: 'Île de Moon',
    88: 'Île de Kelba',
    133: 'Île de la Tour de la Fratrie', 134: 'Île de la Tour de la Fratrie', 164: 'Île de la Tour de la Fratrie',
    49: 'Katrepat',
    34: 'Mont Zinit', 121: 'Mont Zinit', 126: 'Mont Zinit', 127: 'Mont Zinit', 128: 'Mont Zinit', 129: 'Mont Zinit',
    160: 'Osamosa', 162: 'Osamosa',
    154: 'Pandalousie', 155: 'Pandalousie', 156: 'Pandalousie', 157: 'Pandalousie',
    166: 'Royaume Chuchoku', 167: 'Royaume Chuchoku',
    46: 'Royaume Sadida', 47: 'Royaume Sadida', 158: 'Royaume Sadida', 159: 'Royaume Sadida',
    83: 'Saharach',
    86: 'Srambad', 87: 'Enutrosor',
    140: 'Sufokia', 141: 'Sufokia', 142: 'Sufokia',
    8: 'Village Enseveli',
    95: 'Xélorium', 96: 'Xélorium',
    176: 'Royaume du Désespoir', 177: 'Spirale du Vide', 178: 'Citadelle de l\'Horreur', 179: 'Démentia', 180: 'Route des Morts',
};

// Noms du sommaire Method Wakfu qui diffèrent de ceux de wakassets.
const ALIASES = {
    "l'antre oublie": "l'antre oubliee",
};

async function get(url, as = 'json') {
    for (let attempt = 1; ; attempt++) {
        try {
            const res = await fetch(url, { headers: { 'User-Agent': 'roulette-a-donjons (sync)' } });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return as === 'json' ? await res.json() : as === 'text' ? await res.text() : Buffer.from(await res.arrayBuffer());
        } catch (error) {
            if (attempt >= 3) throw new Error(`${url} : ${error.message}`);
            await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
        }
    }
}

function decode(text) {
    return String(text ?? '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&rsquo;|&#8217;|&#039;|&#39;/g, "'")
        .replace(/&#8211;/g, '–')
        .replace(/&amp;/g, '&')
        .replace(/’/g, "'")
        .replace(/\s+/g, ' ')
        .trim();
}

function normalize(text) {
    return decode(text)
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9']+/g, ' ')
        .replace(/ \?$/, '')
        .trim();
}

/** Nom comparable : sans article ni « Donjon » en tête. */
function key(text) {
    const name = normalize(text);
    return (ALIASES[name] ?? name).replace(/^(le |la |les |l')/, '').replace(/^donjon (des |du |de la |de l'|de )?/, '').trim();
}

async function exists(path) {
    try {
        await access(path);
        return true;
    } catch {
        return false;
    }
}

/**
 * Sommaire Method Wakfu : donjons par tranche (« Donjons 36 », « Donjons 51 »…), avec le lien
 * de leur fiche quand elle existe. S'arrête aux donjons de quêtes et d'événement.
 */
function parseIndex(html) {
    const tokens = html.matchAll(/href="(https:\/\/methodwakfu\.com\/pvm\/donjons\/[^"]*)"|>([^<>]{1,80})</g);
    const list = [];
    let level = null;
    let link = null;
    let pending = '';

    for (const [, href, raw] of tokens) {
        if (href) {
            link = href;
            continue;
        }
        const text = decode(raw);
        const band = text.match(/^Donjons (\d+)$/);
        if (band) {
            // Le sommaire est répété en fin de page : on s'arrête au second passage.
            if (list.length && Number(band[1]) <= level) break;
            level = Number(band[1]);
            link = null;
            continue;
        }
        if (/^Donjons de/.test(text)) break;
        if (level === null || !text || /^[–?]$|^\d+$/.test(text)) continue;
        // Noms coupés par la mise en page (« L » + « a Tour Minérale », « Fosse du » + « Tourmenteur »).
        if (/^(L|Fosse du)$/.test(text)) {
            pending = text === 'L' ? 'L' : `${text} `;
            continue;
        }
        list.push({ level, name: pending + text, link });
        pending = '';
        link = null;
    }
    return list;
}

/** Fiche Method Wakfu : boss (titre « … (Boss) ») et lieu (description de la page). */
function parseGuide(html) {
    const texts = [...html.matchAll(/>([^<>]{2,300})</g)].map(([, text]) => decode(text));
    const bossTitle = texts.find((text) => /^\d+\.\d+ – .*\(Boss\)/i.test(text));
    const boss = bossTitle?.replace(/^\d+\.\d+ – /, '').replace(/\s*\(Boss\)\s*$/i, '').trim() ?? '';

    const description = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1]);
    const place = description.match(/se situen?t? (?:à |au |aux |en |sur |dans )?(?:la |le |les |l')?(.+?)(?:,| et (?:est|s'adresse|sont))/)?.[1] ?? '';

    // Un boss au nom brouillé (« !@#dh`~ ») n'est pas un vrai nom.
    return { boss: /[!@#`~]/.test(boss) ? '' : boss, place: place.trim() };
}

async function main() {
    const previousText = await readFile(OUTPUT, 'utf8').catch(() => null);
    const previous = previousText ? JSON.parse(previousText) : { config: {}, easterEggs: [], donjons: [] };
    const previousById = new Map(previous.donjons.map((d) => [d.id, d]));

    // 1. Les donjons classiques, d'après le sommaire Method Wakfu.
    const index = parseIndex(await get(`${METHOD}/donjons/`, 'text'));

    // 2. Noms et niveaux de wakassets.
    const dungeons = await get(`${WAKASSETS}/jsons/dungeons.json`);
    const byKey = new Map();
    for (const dungeon of dungeons) {
        const k = key(dungeon.name[0]);
        byKey.set(k, [...(byKey.get(k) ?? []), dungeon]);
    }

    const result = [];
    const missing = [];
    for (const entry of index) {
        const candidates = byKey.get(key(entry.name)) ?? [];
        // Même nom à plusieurs niveaux (La Tour Minérale) : celui de la tranche.
        const dungeon = candidates.find((d) => d.level === entry.level)
            ?? candidates.find((d) => Math.abs(d.level - entry.level) <= 15)
            ?? (candidates.length === 1 ? candidates[0] : null);
        if (!dungeon) {
            missing.push(`${entry.name} (tranche ${entry.level})`);
            continue;
        }
        const id = String(dungeon.id);
        if (result.some((d) => d.id === id)) continue;

        const guide = entry.link ? parseGuide(await get(entry.link, 'text')) : { boss: '', place: '' };
        const known = previousById.get(id);
        result.push({
            id,
            donjon: decode(dungeon.name[0]).replace(/ \?$/, ''),
            boss: guide.boss || known?.boss || '',
            imageSource: `${IMAGE_DIR}/${id}.png`,
            niveau: dungeon.level,
            zone: ZONES[id] || known?.zone || guide.place || '',
        });
    }

    if (result.length < MIN_DUNGEONS) {
        throw new Error(`Synchro suspecte : seulement ${result.length} donjons trouvés (minimum ${MIN_DUNGEONS}).`);
    }

    result.sort((a, b) => a.niveau - b.niveau || a.donjon.localeCompare(b.donjon, 'fr'));

    // 3. Version du jeu (majeure.mineure).
    const config = { ...DEFAULT_CONFIG, ...previous.config };
    const gameVersion = String((await get(GAMEDATA).catch(() => ({}))).version ?? '').split('.').slice(0, 2).join('.');
    if (/^\d+\.\d+$/.test(gameVersion)) config.version = gameVersion;

    // Une ligne par donjon : le fichier reste lisible et les différences des pull requests courtes.
    const lines = result.map((d) => `    ${JSON.stringify(d).replace(/^\{/, '{ ').replace(/\}$/, ' }').replace(/","/g, '", "').replace(/":/g, '": ').replace(/,"/g, ', "')}`);
    const json = `{\n  "config": ${JSON.stringify(config, null, 2).replace(/\n/g, '\n  ')},\n`
        + `  "easterEggs": ${JSON.stringify(previous.easterEggs ?? [])},\n`
        + `  "donjons": [\n${lines.join(',\n')}\n  ]\n}\n`;

    // Résumé
    const added = result.filter((d) => !previousById.has(d.id));
    const removed = previous.donjons.filter((d) => !result.some((r) => r.id === d.id));
    console.log(`Wakfu ${config.version ?? '?'} : ${result.length} donjons (${added.length} ajouté(s), ${removed.length} retiré(s)).`);
    console.log(`${result.filter((d) => !d.boss).length} sans boss, ${result.filter((d) => !d.zone).length} sans zone.`);
    for (const d of added) console.log(`  + ${d.donjon} (niveau ${d.niveau}${d.boss ? `, ${d.boss}` : ''})`);
    for (const d of removed) console.log(`  - ${d.donjon}`);
    for (const name of missing) console.log(`  ? ${name} : introuvable dans wakassets`);

    if (CHECK) {
        if (json !== previousText) {
            console.error('datas/wakfu.json n\'est pas à jour.');
            process.exit(1);
        }
        console.log('datas/wakfu.json est à jour.');
        return;
    }

    // 4. Illustrations manquantes (les images existantes ne sont jamais remplacées).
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
