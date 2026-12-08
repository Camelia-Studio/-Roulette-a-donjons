/**
 * Module Store - Préférences et progression gardées dans le navigateur (localStorage)
 * Roulette à donjons v3
 * @author : Camélia Studio
 *
 * Toutes les clés commencent par « rd- », comme celle du thème (rd-theme).
 * Les données propres à un jeu portent son nom : rd-done-dofus, rd-range-dofus…
 * Sans stockage disponible (navigation privée stricte), tout marche le temps de la visite.
 */

const Store = (() => {
    const PREFIX = 'rd-';
    const memory = new Map();

    function read(key, fallback) {
        try {
            const raw = localStorage.getItem(PREFIX + key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch (e) {
            return memory.has(key) ? memory.get(key) : fallback;
        }
    }

    function write(key, value) {
        memory.set(key, value);
        try {
            localStorage.setItem(PREFIX + key, JSON.stringify(value));
        } catch (e) {
            // Stockage indisponible ou plein : la valeur vaut pour la visite en cours.
        }
    }

    const asIds = (value) => (Array.isArray(value) ? value.map(String) : []);

    return {
        /** Fourchette de niveaux de la roulette : {min, max} ou null. */
        getRange(game) {
            const range = read(`range-${game}`, null);
            return range && typeof range === 'object' ? range : null;
        },
        setRange(game, range) {
            write(`range-${game}`, { min: range.min, max: range.max });
        },

        /** Identifiants des derniers donjons tirés, du plus récent au plus ancien. */
        getHistory(game) {
            return asIds(read(`history-${game}`, []));
        },
        setHistory(game, ids) {
            write(`history-${game}`, ids);
        },

        /** Identifiants des donjons marqués comme faits. */
        getDone(game) {
            return asIds(read(`done-${game}`, []));
        },
        setDone(game, ids) {
            write(`done-${game}`, ids);
            document.dispatchEvent(new CustomEvent('store:done', { detail: { game, ids } }));
        },

        /** La roulette écarte-t-elle les donjons faits ? */
        getExcludeDone() {
            return read('exclude-done', false) === true;
        },
        setExcludeDone(value) {
            write('exclude-done', Boolean(value));
        },

        /** Events dont la roulette propose les donjons (aucun par défaut). */
        getEvents(game) {
            return asIds(read(`events-${game}`, []));
        },
        setEvents(game, names) {
            write(`events-${game}`, names);
        },

        /** Groupes repliés du livre (clés de RouletteCore.groupDonjons). */
        getCollapsed(game) {
            return asIds(read(`collapsed-${game}`, []));
        },
        setCollapsed(game, keys) {
            write(`collapsed-${game}`, keys);
        },
    };
})();

globalThis.Store = Store;
