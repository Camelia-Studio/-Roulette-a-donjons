#!/usr/bin/env node
// Régénère les fiches Dofus depuis les fichiers du client extraits avec PyDofus3.

import { execFile } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { constants } from 'node:fs';
import { access, copyFile, mkdir, mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs, promisify } from 'node:util';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const OUTPUT = join(ROOT, 'datas', 'dofus.json');
const IMAGE_DIR = 'img/boss/dofus';
const CONTENT = 'Dofus_Data/StreamingAssets/Content';
const TABLES = ['Dungeons', 'Monsters', 'Areas', 'SubAreas', 'MapsInformation', 'Items', 'Achievements'];
const COMMON_SUCCES = ['Duo', 'Spécial', 'Compagnon'];
const run = promisify(execFile);

async function exists(path) {
    try {
        await access(path);
        return true;
    } catch (error) {
        if (error.code === 'ENOENT') return false;
        throw error;
    }
}

async function readJson(path) {
    return JSON.parse(await readFile(path, 'utf8'));
}

async function extract(temp, ...args) {
    try {
        await run('pydofus3', args, { cwd: temp });
    } catch (error) {
        if (error.code === 'ENOENT') throw new Error('PyDofus3 est introuvable dans le PATH. Voir le README.');
        throw new Error(`PyDofus3 (${args[0]}) : ${error.stderr?.trim() || error.message}`);
    }
}

async function readClient(client, dataDir, temp) {
    const bundles = TABLES.map((table) => `${dataDir}/data_assets_${table.toLowerCase()}dataroot.asset.bundle`);
    const manifest = join(temp, 'bundles.json');
    await writeFile(manifest, JSON.stringify(bundles));
    await extract(temp, 'data', '--output', temp, '--process-reference', 'json', manifest, client);
    await extract(temp, 'i18n', client, temp);
    await extract(temp, 'version', temp, client);

    const data = await Promise.all(TABLES.map(async (table) => {
        const { objectsById } = await readJson(join(temp, CONTENT, 'Data', `${table}DataRoot.asset`));
        if (!objectsById || !Object.keys(objectsById).length) throw new Error(`Table PyDofus3 vide : ${table}.`);
        return [table, objectsById];
    }));
    const texts = await readJson(join(temp, CONTENT, 'I18n', 'i18n.json'));
    const { Version } = await readJson(join(temp, 'Dofus_Data', 'StreamingAssets', 'version.json'));
    const version = Version?.match(/^\d+\.\d+/)?.[0];
    if (!version) throw new Error('Version du client Dofus introuvable.');
    return { ...Object.fromEntries(data), texts, version, clientVersion: Version };
}

function nameOf(row, texts) {
    const name = texts[row?.nameId]?.fr;
    return name && !name.startsWith('UNKNOWN_TEXT_ID_') ? name : '';
}

function mergeCatalog(previous, game, overrides) {
    const knownById = new Map(previous.donjons.filter((entry) => entry.dungeonId).map((entry) => [entry.dungeonId, entry]));
    const manualByName = new Map(previous.donjons.filter((entry) => !entry.dungeonId).map((entry) => [entry.donjon, entry]));
    const entries = new Map();
    const added = [];
    const portraits = new Map();
    const { niveauMin, niveauMax } = previous.config;
    let matched = 0;
    const name = (row) => nameOf(row, game.texts);

    for (const dungeon of Object.values(game.Dungeons)) {
        // Les donjons d'events ne sont pas dans le lobby : on garde ceux que dofus-manuel.json rattache à un event.
        const isEvent = Boolean(overrides[dungeon.id]?.event);
        if (!(dungeon.availableInLobby || isEvent) || !dungeon.bosses.length) continue;

        const donjon = name(dungeon);
        const monster = game.Monsters[dungeon.bosses[0]];
        const boss = name(monster);
        const niveau = dungeon.optimalPlayerLevel;
        if (!donjon || !boss || !Number.isInteger(niveau) || niveau < niveauMin || niveau > niveauMax) {
            throw new Error(`Fiche Dofus incomplète ou invalide : donjon ${dungeon.id}.`);
        }

        const known = knownById.get(dungeon.id) ?? manualByName.get(donjon);
        const id = known?.id ?? `dofus-${dungeon.id}`;
        if (entries.has(id)) throw new Error(`Identifiant de roulette dupliqué : ${id}.`);
        const entrance = game.MapsInformation[dungeon.entranceMapId];
        const firstRoom = game.MapsInformation[dungeon.mapIds[0]];
        const subarea = game.SubAreas[firstRoom?.subAreaId ?? entrance?.subAreaId];
        const area = game.Areas[subarea?.areaId];
        const key = game.Items[dungeon.requiredObjects[0]?.id];
        const succes = [...new Set(dungeon.achievements
            .map((achievement) => name(game.Achievements[achievement]).match(/\(([^()]+)\)\s*$/)?.[1])
            .filter(Boolean))]
            .sort((a, b) => COMMON_SUCCES.indexOf(a) - COMMON_SUCCES.indexOf(b));

        const entry = {
            id,
            dungeonId: dungeon.id,
            donjon,
            boss,
            imageSource: known?.imageSource ?? `${IMAGE_DIR}/${id}.png`,
            niveau,
            zone: name(area) || name(subarea),
            position: entrance ? `${entrance.posX},${entrance.posY}` : '',
            clef: name(key) || 'Aucune',
            succes,
            ...overrides[dungeon.id],
        };
        entries.set(id, entry);
        portraits.set(entry.imageSource, { boss: entry.boss, gfxId: monster.gfxId });
        if (!known) added.push(entry);
        if (known?.dungeonId) matched++;
    }

    if (entries.size === 0 || matched < knownById.size * 0.8) {
        throw new Error(`Extraction incomplète : ${matched} donjons précédemment synchronisés retrouvés sur ${knownById.size}.`);
    }

    const missing = previous.donjons.filter((entry) => entry.dungeonId && !entries.has(entry.id));
    const donjons = [...previous.donjons.map((entry) => entries.get(entry.id) ?? entry), ...added];
    return { donjons, added, missing, portraits, extracted: entries.size };
}

async function copyPortraits(missing, temp, client) {
    await extract(temp, 'data', '--output', temp, '--force-texture2d', 'catalog', 'Picto_Monsters', client);
    const pictos = join(temp, CONTENT, 'Picto', 'Monsters', 'monsters');
    const sources = [];
    for (const [image, { boss, gfxId }] of missing) {
        const highRes = join(pictos, '2x', `${gfxId}.png`);
        const source = await exists(highRes) ? highRes : join(pictos, '1x', `${gfxId}.png`);
        if (!(await exists(source))) throw new Error(`Portrait introuvable dans le client pour ${boss} (gfxId ${gfxId}).`);
        sources.push([source, join(ROOT, image)]);
    }

    await mkdir(join(ROOT, IMAGE_DIR), { recursive: true });
    for (const [source, target] of sources) {
        await copyFile(source, target, constants.COPYFILE_EXCL).catch((error) => {
            if (error.code !== 'EEXIST') throw error;
        });
    }
}

async function main() {
    const { values, positionals } = parseArgs({ options: { check: { type: 'boolean' } }, allowPositionals: true });
    const clientPath = positionals[0] ?? process.env.DOFUS_PATH;
    if (!clientPath || positionals.length > 1) {
        throw new Error('Indiquez le dossier du client avec npm run sync -- <dossier> ou DOFUS_PATH.');
    }
    const client = resolve(clientPath);
    const dataDir = await exists(join(client, CONTENT, 'Data')) ? `${CONTENT}/Data` : 'DofusContent/Content/Data';
    if (!(await exists(join(client, dataDir)))) {
        throw new Error(`Dossier du client Dofus introuvable ou incomplet : ${client}`);
    }

    const previousText = await readFile(OUTPUT, 'utf8');
    const previous = JSON.parse(previousText);
    const overrides = await readJson(join(ROOT, 'scripts', 'dofus-manuel.json'));
    const temp = await mkdtemp(join(tmpdir(), 'roulette-dofus-'));

    try {
        const game = await readClient(client, dataDir, temp);
        const { donjons, added, missing, portraits, extracted } = mergeCatalog(previous, game, overrides);
        const desired = { ...previous, config: { ...previous.config, version: game.version }, donjons };
        const json = JSON.stringify(desired, null, 2) + '\n';
        const missingPortraits = [];
        for (const [image, portrait] of portraits) {
            if (!(await exists(join(ROOT, image)))) missingPortraits.push([image, portrait]);
        }

        console.log(`Dofus ${game.clientVersion} via PyDofus3 : ${extracted} donjons extraits, ${added.length} ajout(s).`);
        for (const entry of added) console.log(`  + ${entry.donjon} (niveau ${entry.niveau})`);
        for (const entry of missing) console.warn(`  ? ${entry.donjon} est absent de l’export et reste dans le catalogue.`);
        for (const [image] of missingPortraits) console.log(`  + Portrait : ${image}`);

        if (json === previousText && !missingPortraits.length) {
            console.log('Le catalogue Dofus est à jour.');
        } else if (values.check) {
            throw new Error('Le catalogue Dofus doit être régénéré.');
        } else {
            if (missingPortraits.length) await copyPortraits(missingPortraits, temp, client);
            const staged = `${OUTPUT}.${randomUUID()}.tmp`;
            try {
                await writeFile(staged, json);
                await rename(staged, OUTPUT);
            } finally {
                await rm(staged, { force: true });
            }
            console.log('Catalogue Dofus mis à jour.');
        }
    } finally {
        await rm(temp, { recursive: true, force: true });
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
});
