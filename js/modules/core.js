/**
 * Module Core - Calculs purs, sans DOM ni stockage
 * Roulette à donjons v3
 * @author : Camélia Studio
 *
 * Chargé comme script classique par les pages (global RouletteCore)
 * et importé tel quel par les tests Node (tests/core.test.mjs).
 */

const RouletteCore = (() => {
    /** Taille des tranches de niveaux du livre (1 à 50, 51 à 100…). */
    const TRANCHE = 50;

    /**
     * Tranche de niveaux d'un donjon : sa clé (stable, gardée pour les groupes repliés) et son libellé.
     * Le niveau maximum du jeu forme une tranche à part (Dofus : 151 à 199, puis 200).
     */
    function levelBand(niveau, niveauMax = 200) {
        const level = Math.max(Number(niveau) || 1, 1);
        if (level >= niveauMax) return { key: 'max', label: `Niveau ${niveauMax}` };
        const index = Math.floor((level - 1) / TRANCHE);
        const max = Math.min((index + 1) * TRANCHE, niveauMax - 1);
        return { key: String(index), label: `Niveaux ${index * TRANCHE + 1} à ${max}` };
    }

    /** Corrige les caractères mal encodés hérités des anciennes données. */
    function cleanText(text) {
        return String(text ?? '')
            .replace(/Ã‰/g, 'É')
            .replace(/Ã /g, 'à')
            .replace(/Ã©/g, 'é')
            .replace(/Ã¨/g, 'è')
            .replace(/Ã´/g, 'ô')
            .replace(/Ã®/g, 'î')
            .replace(/Ã»/g, 'û')
            .replace(/Ãª/g, 'ê')
            .replace(/Ã§/g, 'ç');
    }

    /** Texte comparable : sans accents ni majuscules (« Écaflip » → « ecaflip »). */
    function normalize(text) {
        return cleanText(text)
            .normalize('NFD')
            .replace(/[̀-ͯ]/g, '')
            .toLowerCase()
            .replace(/œ/g, 'oe')
            .trim();
    }

    function clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }

    /**
     * Fourchette de niveaux valide à partir de valeurs quelconques (URL, stockage…).
     * Le minimum est ramené dans les bornes, puis le maximum garde au moins `gap` niveaux d'écart.
     *
     * @returns {{min: number, max: number}}
     */
    function parseRange(minRaw, maxRaw, { lo = 1, hi = 200, gap = 10 } = {}) {
        const minParsed = parseInt(minRaw, 10);
        const maxParsed = parseInt(maxRaw, 10);
        const min = clamp(Number.isNaN(minParsed) ? lo : minParsed, lo, hi - gap);
        const max = clamp(Number.isNaN(maxParsed) ? hi : maxParsed, min + gap, hi);
        return { min, max };
    }

    function inRange(donjons, min, max) {
        return donjons.filter((donjon) => donjon.niveau >= min && donjon.niveau <= max);
    }

    /**
     * Donjon au hasard, en évitant si possible ceux de `avoidIds` (derniers tirages).
     * Si tous sont à éviter, le tirage se fait sur l'ensemble plutôt que de ne rien proposer.
     */
    function pickRandom(pool, avoidIds = [], random = Math.random) {
        if (!pool.length) return null;
        const avoid = new Set(avoidIds);
        const candidates = pool.filter((donjon) => !avoid.has(donjon.id));
        const from = candidates.length ? candidates : pool;
        return from[Math.floor(random() * from.length)] ?? null;
    }

    /**
     * Events présents dans les données (champ `event` des donjons), triés, avec leur nombre de donjons.
     * @returns {Array<{name: string, count: number}>}
     */
    function listEvents(donjons) {
        const counts = new Map();
        for (const donjon of donjons) {
            const name = typeof donjon.event === 'string' ? donjon.event.trim() : '';
            if (name) counts.set(name, (counts.get(name) ?? 0) + 1);
        }
        return [...counts]
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' }));
    }

    /** Écarte les donjons d'events, sauf ceux des events activés. */
    function filterEvents(donjons, enabled = []) {
        const allowed = new Set(enabled);
        return donjons.filter((donjon) => {
            const name = typeof donjon.event === 'string' ? donjon.event.trim() : '';
            return !name || allowed.has(name);
        });
    }

    /** Ajoute un identifiant en tête d'historique, sans doublon, limité à `size` entrées. */
    function pushHistory(history, id, size = 5) {
        return [id, ...history.filter((other) => other !== id)].slice(0, size);
    }

    /** Ajoute ou retire un identifiant d'une liste. */
    function toggleId(list, id) {
        return list.includes(id) ? list.filter((other) => other !== id) : [...list, id];
    }

    /** Commande de voyage du jeu pour une position « x,y », ou null si la position est inconnue. */
    function travelCommand(position) {
        const match = String(position ?? '').match(/^\s*(-?\d+)\s*,\s*(-?\d+)\s*$/);
        return match ? `/travel ${match[1]},${match[2]}` : null;
    }

    /** Le donjon correspond-il à la recherche (nom, boss, zone, position, clef, niveau, succès) ? */
    function matchesSearch(donjon, term) {
        const wanted = normalize(term);
        if (!wanted) return true;

        const fields = [donjon.donjon, donjon.boss, donjon.zone, donjon.position, donjon.clef, String(donjon.niveau)];
        if (Array.isArray(donjon.succes)) fields.push(...donjon.succes);

        return fields.some((field) => normalize(field).includes(wanted));
    }

    /**
     * Filtres du livre.
     * @param {Array} donjons
     * @param {{term?: string, min?: number, max?: number, status?: 'all'|'todo'|'done', done?: string[]}} filters
     */
    function filterDonjons(donjons, { term = '', min = -Infinity, max = Infinity, status = 'all', done = [] } = {}) {
        const doneIds = new Set(done);
        return donjons.filter((donjon) => {
            if (donjon.niveau < min || donjon.niveau > max) return false;
            if (status === 'done' && !doneIds.has(donjon.id)) return false;
            if (status === 'todo' && doneIds.has(donjon.id)) return false;
            return matchesSearch(donjon, term);
        });
    }

    /** Copie triée. `field` : niveau, donjon, boss ou zone. Le niveau départage les égalités. */
    function sortDonjons(donjons, field = 'niveau', order = 'asc') {
        const direction = order === 'desc' ? -1 : 1;
        const byText = (a, b) => cleanText(a).localeCompare(cleanText(b), 'fr', { sensitivity: 'base' });

        return [...donjons].sort((a, b) => {
            let result = 0;
            if (field === 'niveau') {
                result = a.niveau - b.niveau;
            } else if (['donjon', 'boss', 'zone'].includes(field)) {
                result = byText(a[field], b[field]);
            }
            return direction * result || a.niveau - b.niveau || byText(a.donjon, b.donjon);
        });
    }

    /**
     * Regroupe une liste déjà triée, dans l'ordre où les groupes apparaissent.
     * Par tranches de niveaux pour un tri par niveau, par zone pour un tri par zone ; null sinon.
     *
     * `niveauMax` : niveau maximum du jeu, dont les donjons forment une tranche à part.
     *
     * @returns {Array<{key: string, label: string, donjons: Array}>|null}
     */
    function groupDonjons(donjons, field, niveauMax = 200) {
        let keyOf;
        let labelOf;

        if (field === 'niveau') {
            const labels = new Map();
            keyOf = (donjon) => {
                const band = levelBand(donjon.niveau, niveauMax);
                labels.set(band.key, band.label);
                return band.key;
            };
            labelOf = (key) => labels.get(key);
        } else if (field === 'zone') {
            keyOf = (donjon) => cleanText(donjon.zone) || 'Zone inconnue';
            labelOf = (key) => key;
        } else {
            return null;
        }

        const groups = new Map();
        for (const donjon of donjons) {
            const key = keyOf(donjon);
            if (!groups.has(key)) groups.set(key, { key: `${field}:${key}`, label: labelOf(key), donjons: [] });
            groups.get(key).donjons.push(donjon);
        }
        return [...groups.values()];
    }

    return {
        cleanText,
        normalize,
        parseRange,
        inRange,
        pickRandom,
        listEvents,
        filterEvents,
        pushHistory,
        toggleId,
        travelCommand,
        matchesSearch,
        filterDonjons,
        sortDonjons,
        groupDonjons,
    };
})();

globalThis.RouletteCore = RouletteCore;
