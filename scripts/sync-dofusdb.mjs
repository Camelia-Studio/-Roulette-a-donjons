#!/usr/bin/env node
// Met à jour datas/dofus.json à partir de l'API DofusDB (même principe que Moisson Rouge).
//
// Source : les donjons DofusDB proposés dans l'interface de recherche de groupe
// (availableInLobby). Ce filtre écarte les donjons d'événement (Nowel, Halouine…)
// et les expéditions, que la roulette ne propose volontairement pas.
//
// Pour chaque donjon déjà connu, les champs issus du jeu sont rafraîchis (nom, boss,
// niveau, zone, position, clef, succès). L'identifiant local et l'image sont conservés.
// Un donjon local est retrouvé par son identifiant DofusDB, puis par le nom du donjon,
// puis par le nom du boss. Les nouveaux donjons sont ajoutés avec l'image de leur boss.
// Les donjons locaux absents de DofusDB sont laissés tels quels (saisie manuelle).
//
// Usage : node scripts/sync-dofusdb.mjs [--check]
//   --check  n'écrit rien, sort en erreur si datas/dofus.json n'est pas à jour.

import { mkdir, readFile, writeFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const API = process.env.DOFUSDB_API || 'https://api.dofusdb.fr';
const PAGE_SIZE = 50; // limite maximale de l'API
const ROOT = new URL('../', import.meta.url);
const OUTPUT = fileURLToPath(new URL('datas/dofus.json', ROOT));
const IMAGE_DIR = 'img/boss/dofus';
const CHECK = process.argv.includes('--check');
// Succès présents dans presque tous les donjons, rangés en fin de liste dans cet ordre.
// indexOf renvoie -1 pour les autres, qui passent donc devant en gardant leur ordre (tri stable).
const COMMON_SUCCES = ['Duo', 'Spécial', 'Compagnon'];

async function get(path, params = []) {
    const url = new URL(path, API);
    for (const [key, value] of params) url.searchParams.append(key, value);

    for (let attempt = 1; ; attempt++) {
        try {
            const res = await fetch(url, { headers: { Accept: 'application/json' } });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return await res.json();
        } catch (error) {
            if (attempt >= 3) throw new Error(`${url} : ${error.message}`);
            await new Promise((resolve) => setTimeout(resolve, 1000 * attempt));
        }
    }
}

// Parcourt toutes les pages d'une liste (l'API plafonne à 50 résultats par page).
async function getAll(path, params = []) {
    const items = [];
    for (let skip = 0; ; skip += PAGE_SIZE) {
        const page = await get(path, [['$limit', String(PAGE_SIZE)], ['$skip', String(skip)], ...params]);
        items.push(...page.data);
        if (items.length >= page.total || page.data.length === 0) return items;
    }
}

// Récupère des entités par lots d'identifiants.
async function getByIds(path, ids, fields) {
    const result = new Map();
    const unique = [...new Set(ids)].filter((id) => id !== undefined && id !== null);

    for (let i = 0; i < unique.length; i += PAGE_SIZE) {
        const batch = unique.slice(i, i + PAGE_SIZE);
        const params = [
            ['$limit', String(PAGE_SIZE)],
            ...batch.map((id) => ['id[$in][]', String(id)]),
            ...['id', ...fields].map((field) => ['$select[]', field]),
        ];
        const { data } = await get(path, params);
        for (const entity of data) result.set(entity.id, entity);
    }

    const missing = unique.filter((id) => !result.has(id));
    if (missing.length) console.warn(`Attention : ${path} introuvables : ${missing.join(', ')}`);
    return result;
}

function normalize(text) {
    return String(text || '')
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/œ/g, 'oe')
        .replace(/[’']/g, "'")
        .toLowerCase()
        .trim();
}

async function exists(path) {
    try {
        await access(path);
        return true;
    } catch {
        return false;
    }
}

async function downloadImage(url, relativePath) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${url} : HTTP ${res.status}`);
    const target = fileURLToPath(new URL(relativePath, ROOT));
    await writeFile(target, Buffer.from(await res.arrayBuffer()));
}

async function main() {
    const previousText = await readFile(OUTPUT, 'utf8');
    const previous = JSON.parse(previousText);
    const local = previous.donjons;

    // 1. Les donjons DofusDB jouables toute l'année, avec un boss.
    const dungeons = (await getAll('/dungeons'))
        .filter((d) => d.availableInLobby && d.bosses?.length && d.name?.fr);

    // 2. Les fiches liées, récupérées en lots.
    const bosses = await getByIds('/monsters', dungeons.map((d) => d.bosses[0]), ['name', 'img', 'gfxId']);
    const subareas = await getByIds('/subareas', dungeons.map((d) => d.subarea), ['name', 'areaId']);
    const areas = await getByIds('/areas', [...subareas.values()].map((s) => s.areaId), ['name']);
    const maps = await getByIds('/map-positions', dungeons.map((d) => d.entranceMapId), ['posX', 'posY']);
    const keys = await getByIds('/items', dungeons.map((d) => d.requiredObjects?.[0]?.id), ['name']);
    const achievements = await getByIds('/achievements', dungeons.flatMap((d) => d.achievements || []), ['name']);

    // 3. Correspondance avec les donjons locaux.
    const byDofusdbId = new Map(local.filter((l) => l.dofusdbId).map((l) => [l.dofusdbId, l]));
    const byName = new Map(local.map((l) => [normalize(l.donjon), l]));
    const byBoss = new Map(local.map((l) => [normalize(l.boss), l]));
    const matched = new Set();
    let nextId = local.reduce((max, l) => Math.max(max, Number(l.id) || 0), 0) + 1;

    const updated = [];
    const added = [];

    for (const dungeon of dungeons) {
        const boss = bosses.get(dungeon.bosses[0]);
        const bossName = boss?.name?.fr;
        const candidate = byDofusdbId.get(dungeon.id)
            || byName.get(normalize(dungeon.name.fr))
            || (bossName && byBoss.get(normalize(bossName)));
        const known = candidate && !matched.has(candidate) ? candidate : null;

        const subarea = subareas.get(dungeon.subarea);
        const area = subarea && areas.get(subarea.areaId);
        const map = maps.get(dungeon.entranceMapId);
        const key = keys.get(dungeon.requiredObjects?.[0]?.id);

        // Succès de challenge : « Boss (Duo) » -> « Duo ». Le succès de base (nom du donjon) est ignoré.
        // Les succès propres au donjon d'abord, puis les succès communs, dans un ordre fixe.
        const succes = (dungeon.achievements || [])
            .map((id) => achievements.get(id)?.name?.fr)
            .map((name) => name && name.match(/\(([^()]+)\)\s*$/)?.[1])
            .filter(Boolean)
            .sort((a, b) => COMMON_SUCCES.indexOf(a) - COMMON_SUCCES.indexOf(b));

        // Plusieurs boss (Blops Royaux, Gelées Royales…) : le nom collectif saisi à la main est gardé.
        const bossLabel = dungeon.bosses.length > 1 && known?.boss ? known.boss : bossName || known?.boss || '';

        // Une clef expliquée à la main (« Il faut manger une Multigely… ») est plus utile que le nom de l'objet.
        const handwrittenKey = known?.clef && !/^(clef|clé)\b/i.test(known.clef);
        const clef = handwrittenKey ? known.clef : key?.name?.fr || known?.clef || 'Aucune';

        const fresh = {
            dofusdbId: dungeon.id,
            donjon: dungeon.name.fr,
            boss: bossLabel,
            niveau: dungeon.optimalPlayerLevel,
            zone: area?.name?.fr || subarea?.name?.fr || known?.zone || '',
            position: map ? `${map.posX},${map.posY}` : known?.position || '',
            clef,
            succes: succes.length ? succes : known?.succes || [],
        };

        if (known) {
            matched.add(known);
            const changes = Object.keys(fresh).filter((field) => JSON.stringify(known[field]) !== JSON.stringify(fresh[field]));
            if (changes.length) {
                updated.push({ entry: known, changes: changes.map((f) => `${f}: ${JSON.stringify(known[f])} -> ${JSON.stringify(fresh[f])}`) });
                Object.assign(known, fresh);
            }
            continue;
        }

        const id = String(nextId++);
        const entry = { id, ...fresh, imageSource: `${IMAGE_DIR}/${id}.png` };
        added.push({ entry, image: boss?.img });
    }

    const untouched = local.filter((l) => !matched.has(l));

    // 4. Version du jeu (majeure.mineure) annoncée par DofusDB.
    const gameVersion = String(await get('/version')).split('.').slice(0, 2).join('.');
    const config = { ...previous.config };
    if (/^\d+\.\d+$/.test(gameVersion)) config.version = gameVersion;

    // 5. Garde-fou : une API qui répond à moitié ne doit pas vider la base.
    if (matched.size < local.length * 0.8) {
        throw new Error(`Synchro suspecte : seulement ${matched.size} donjons retrouvés sur ${local.length}`);
    }

    // Ordre des clés stable dans le fichier : id et image d'abord, comme la saisie manuelle.
    const ordered = (d) => ({
        id: d.id,
        dofusdbId: d.dofusdbId,
        donjon: d.donjon,
        boss: d.boss,
        imageSource: d.imageSource,
        niveau: d.niveau,
        zone: d.zone,
        position: d.position,
        clef: d.clef,
        succes: d.succes,
    });

    const result = {
        ...previous,
        config,
        donjons: [...local, ...added.map((a) => a.entry)].map(ordered),
    };
    const json = JSON.stringify(result, null, 2) + '\n';

    // Résumé
    console.log(`DofusDB ${gameVersion} : ${dungeons.length} donjons jouables toute l'année.`);
    console.log(`${updated.length} donjon(s) mis à jour, ${added.length} ajouté(s), ${untouched.length} absent(s) de DofusDB (conservés).`);
    for (const { entry, changes } of updated) {
        console.log(`  ~ ${entry.donjon}`);
        for (const change of changes) console.log(`      ${change}`);
    }
    for (const { entry } of added) console.log(`  + ${entry.donjon} (niveau ${entry.niveau}, ${entry.zone})`);
    for (const entry of untouched) console.log(`  ? ${entry.donjon} : introuvable sur DofusDB`);

    if (CHECK) {
        if (json !== previousText) {
            console.error('datas/dofus.json n\'est pas à jour avec DofusDB.');
            process.exit(1);
        }
        console.log('datas/dofus.json est à jour.');
        return;
    }

    if (json === previousText) {
        console.log('Aucun changement.');
        return;
    }

    // Images des nouveaux boss (les images existantes ne sont jamais remplacées).
    await mkdir(fileURLToPath(new URL(IMAGE_DIR, ROOT)), { recursive: true });
    for (const { entry, image } of added) {
        const target = fileURLToPath(new URL(entry.imageSource, ROOT));
        if (await exists(target)) continue;
        if (!image) {
            console.warn(`Attention : pas d'image pour ${entry.boss}`);
            continue;
        }
        await downloadImage(image, entry.imageSource);
    }

    await writeFile(OUTPUT, json);
    console.log('datas/dofus.json mis à jour.');
}

main().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
