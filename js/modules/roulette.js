/**
 * Module Roulette - Logique de la page roulette
 * Roulette à donjons v3
 * @author : Camélia Studio
 *
 * La fourchette et l'option « écarter les donjons faits » sont retenues (Store).
 * L'URL du résultat (?min=…&max=…&donjon=…) se partage telle quelle :
 * l'ouvrir affiche directement le même donjon.
 */

const Roulette = {
    config: {
        minLevelGap: 10, // Écart minimum entre min et max
        easterEggChance: 0.02, // 2% de chance d'easter egg
        suspense: 700, // Durée de « réflexion » d'Écaflip (ms)
        historySize: 5, // Derniers tirages affichés
        avoidRecent: 3 // Derniers tirages évités au tirage suivant
    },

    elements: {
        minSlider: null,
        maxSlider: null,
        form: null,
        button: null,
        resultContainer: null,
        resultText: null,
        buttonContainer: null,
        poolCount: null,
        excludeDone: null,
        doneCount: null,
        history: null,
        historyList: null,
        events: null,
        eventsList: null
    },

    state: {
        minLevel: 1,
        maxLevel: 200,
        isGenerating: false,
        lastDonjon: null
    },

    async init() {
        await dungeon.ready;

        if (!Common.init()) {
            console.error('Impossible d\'initialiser le module Common');
            return;
        }

        if (!this.bindElements()) return;
        this.restoreSettings();
        this.setupEventListeners();
        this.updatePool();
        this.renderHistory();
        this.restoreSharedResult();
    },

    bindElements() {
        const dom = Common.dom;

        this.elements.minSlider = dom.$('#min');
        this.elements.maxSlider = dom.$('#max');
        this.elements.form = dom.$('#roulette-form');
        this.elements.button = dom.$('#quoteButton');
        this.elements.resultContainer = dom.$('#quoteContainer');
        this.elements.resultText = dom.$('#quoteGenius');
        this.elements.buttonContainer = dom.$('#buttonContainer');
        this.elements.poolCount = dom.$('#pool-count');
        this.elements.excludeDone = dom.$('#exclude-done');
        this.elements.doneCount = dom.$('#done-count');
        this.elements.history = dom.$('#history');
        this.elements.historyList = dom.$('#history-list');
        this.elements.events = dom.$('#events');
        this.elements.eventsList = dom.$('#events-list');

        const requiredElements = ['minSlider', 'maxSlider', 'form', 'resultContainer', 'resultText', 'buttonContainer'];
        const missingElements = requiredElements.filter(key => !this.elements[key]);

        if (missingElements.length > 0) {
            console.error('Éléments DOM manquants:', missingElements);
            return false;
        }

        return true;
    },

    /** Bornes de niveaux du jeu chargé. */
    bounds() {
        const config = dungeon.datas.config || {};
        return { lo: config.niveauMin ?? 1, hi: config.niveauMax ?? 200, gap: this.config.minLevelGap };
    },

    /**
     * Fourchette de départ : celle de l'URL (lien partagé), sinon la dernière utilisée.
     */
    restoreSettings() {
        const params = new URLSearchParams(window.location.search);
        const saved = Store.getRange(game);
        const fromUrl = params.has('min') || params.has('max');
        const range = RouletteCore.parseRange(
            fromUrl ? params.get('min') : saved?.min,
            fromUrl ? params.get('max') : saved?.max,
            this.bounds()
        );

        const { lo, hi, gap } = this.bounds();
        this.elements.minSlider.min = lo;
        this.elements.minSlider.max = hi - gap;
        this.elements.maxSlider.max = hi;
        this.elements.minSlider.value = range.min;
        this.updateSliderConstraints();
        this.elements.maxSlider.value = range.max;
        this.updateSliderConstraints();
        this.updateLevels();

        if (this.elements.excludeDone) {
            this.elements.excludeDone.checked = Store.getExcludeDone();
        }

        this.renderEvents();
    },

    /** Une case par event présent dans les données ; le bloc reste caché s'il n'y en a aucun. */
    renderEvents() {
        if (!this.elements.events || !this.elements.eventsList) return;

        const { escape } = Common.dom;
        const events = RouletteCore.listEvents(dungeon.datas.donjons);
        const enabled = new Set(Store.getEvents(game));

        this.elements.events.hidden = events.length === 0;
        this.elements.eventsList.innerHTML = events.map(({ name, count }) => `
            <label class="check">
                <input type="checkbox" name="event" value="${escape(name)}"${enabled.has(name) ? ' checked' : ''}>
                <span>${escape(name)} <small class="muted">· ${count} donjon${count > 1 ? 's' : ''}</small></span>
            </label>
        `).join('');
    },

    /** Events cochés. */
    enabledEvents() {
        return [...(this.elements.eventsList?.querySelectorAll('input[name="event"]:checked') ?? [])]
            .map((input) => input.value);
    },

    setupEventListeners() {
        const dom = Common.dom;

        dom.on(this.elements.form, 'submit', (e) => {
            e.preventDefault();
            this.generateRandomDonjon();
        });

        const onSlide = () => {
            this.updateSliderConstraints();
            this.updateLevels();
            Store.setRange(game, { min: this.state.minLevel, max: this.state.maxLevel });
            this.updatePool();
        };

        dom.on(this.elements.minSlider, 'input', onSlide);
        dom.on(this.elements.maxSlider, 'input', onSlide);

        dom.on(this.elements.excludeDone, 'change', () => {
            Store.setExcludeDone(this.elements.excludeDone.checked);
            this.updatePool();
        });

        dom.on(this.elements.eventsList, 'change', () => {
            Store.setEvents(game, this.enabledEvents());
            this.updatePool();
        });

        // Boutons d'action du résultat (délégation)
        dom.on(this.elements.buttonContainer, 'click', (e) => {
            const action = e.target.closest('[data-action]')?.dataset.action;
            const donjon = this.state.lastDonjon;

            if (action === 'reroll') {
                this.generateRandomDonjon();
            } else if (action === 'details' && donjon) {
                Common.details.show(donjon);
            } else if (action === 'travel' && donjon) {
                Common.clipboard.travel(donjon);
            } else if (action === 'done' && donjon) {
                Common.done.toggle(donjon.id);
            } else if (action === 'share') {
                this.share();
            }
        });

        dom.on(this.elements.history, 'click', (e) => {
            const item = e.target.closest('[data-donjon-id]');
            if (item) {
                Common.details.show(dungeon.getDonjonById(item.dataset.donjonId));
            } else if (e.target.closest('[data-action="clear-history"]')) {
                Store.setHistory(game, []);
                this.renderHistory();
            }
        });

        // Un donjon marqué fait (ici, dans la fiche ou dans un autre onglet) : compteurs et bouton à jour.
        document.addEventListener('store:done', () => {
            this.updatePool();
            this.renderDoneButton();
        });
        window.addEventListener('storage', (e) => {
            if (e.key === `rd-done-${game}`) {
                this.updatePool();
                this.renderDoneButton();
            }
        });

        // R : relancer, hors saisie et hors fiche ouverte.
        document.addEventListener('keydown', (e) => {
            if (e.key.toLowerCase() !== 'r' || e.ctrlKey || e.metaKey || e.altKey) return;
            if (dom.isTyping(e) || document.querySelector('dialog[open]')) return;
            e.preventDefault();
            this.generateRandomDonjon();
        });
    },

    updateLevels() {
        this.state.minLevel = parseInt(this.elements.minSlider.value, 10);
        this.state.maxLevel = parseInt(this.elements.maxSlider.value, 10);
    },

    /**
     * Garde toujours au moins minLevelGap niveaux entre les deux curseurs
     */
    updateSliderConstraints() {
        const min = parseInt(this.elements.minSlider.value, 10);
        const max = parseInt(this.elements.maxSlider.value, 10);

        if (max < min + this.config.minLevelGap) {
            this.elements.maxSlider.value = min + this.config.minLevelGap;
        }

        this.elements.maxSlider.min = min + this.config.minLevelGap;
        this.elements.maxSlider.dispatchEvent(new CustomEvent('range:sync'));
    },

    /** Donjons tirables : dans la fourchette, hors events non cochés, moins les donjons faits si l'option est cochée. */
    getPool() {
        const available = RouletteCore.filterEvents(dungeon.datas.donjons, this.enabledEvents());
        const inRange = RouletteCore.inRange(available, this.state.minLevel, this.state.maxLevel);
        const done = new Set(Store.getDone(game));
        const excludeDone = this.elements.excludeDone?.checked;
        const pool = excludeDone ? inRange.filter((donjon) => !done.has(donjon.id)) : inRange;
        return { pool, inRange, doneInRange: inRange.filter((donjon) => done.has(donjon.id)).length, totalDone: done.size };
    },

    /** Nombre de donjons possibles, mis à jour à chaque réglage. */
    updatePool() {
        const { pool, doneInRange, totalDone } = this.getPool();
        const excludeDone = this.elements.excludeDone?.checked;
        const count = pool.length;

        if (this.elements.poolCount) {
            const label = count > 1 ? 'donjons possibles' : 'donjon possible';
            const skipped = excludeDone && doneInRange ? ` (${doneInRange} déjà fait${doneInRange > 1 ? 's' : ''} écarté${doneInRange > 1 ? 's' : ''})` : '';
            this.elements.poolCount.innerHTML = `<strong>${count}</strong> ${label}${skipped}`;
            this.elements.poolCount.classList.toggle('pool-count--empty', count === 0);
        }

        if (this.elements.doneCount) {
            this.elements.doneCount.textContent = totalDone
                ? `· ${totalDone} marqué${totalDone > 1 ? 's' : ''} comme fait${totalDone > 1 ? 's' : ''}`
                : '· à marquer depuis un tirage ou le livre';
        }
    },

    generateRandomDonjon() {
        if (this.state.isGenerating) return;

        this.updateLevels();
        const validation = Common.validation.validateNiveauRange(this.state.minLevel, this.state.maxLevel);

        if (!validation.valid) {
            this.showError(validation.message);
            return;
        }

        this.state.isGenerating = true;
        this.elements.button.disabled = true;
        this.showLoadingState();

        setTimeout(() => {
            this.performRandomSelection();
            this.state.isGenerating = false;
            this.elements.button.disabled = false;
        }, this.config.suspense);
    },

    performRandomSelection() {
        if (Math.random() < this.config.easterEggChance) {
            const easterEgg = this.getRandomEasterEgg();
            if (easterEgg) {
                this.displayResult(easterEgg, true);
                return;
            }
        }

        const { pool, inRange } = this.getPool();

        if (pool.length === 0) {
            this.showError(inRange.length
                ? 'Vous avez déjà fait tous les donjons de cette fourchette. Élargissez-la, ou décochez « Écarter les donjons déjà faits ».'
                : 'Aucun donjon trouvé dans cette fourchette de niveaux.');
            return;
        }

        // Pas le même donjon deux fois de suite, ni (si possible) un des tout derniers.
        const recent = Store.getHistory(game).slice(0, Math.min(this.config.avoidRecent, Math.floor(pool.length / 2)));
        const avoid = this.state.lastDonjon ? [this.state.lastDonjon.id, ...recent] : recent;
        const donjon = RouletteCore.pickRandom(pool, avoid);

        Store.setHistory(game, RouletteCore.pushHistory(Store.getHistory(game), donjon.id, this.config.historySize));
        this.displayResult(donjon);
        this.renderHistory();
    },

    getRandomEasterEgg() {
        const appropriateEggs = dungeon.datas.easterEggs.filter(egg =>
            egg.niveau >= this.state.minLevel && egg.niveau <= this.state.maxLevel
        );

        if (appropriateEggs.length === 0) return null;

        return appropriateEggs[Math.floor(Math.random() * appropriateEggs.length)];
    },

    /** Lien partagé (?donjon=…) : le résultat s'affiche directement, sans tirage. */
    restoreSharedResult() {
        const id = new URLSearchParams(window.location.search).get('donjon');
        const donjon = id ? dungeon.getDonjonById(id) : null;
        if (donjon) this.displayResult(donjon);
    },

    displayResult(donjon, isEasterEgg = false) {
        if (!donjon) return;

        const { escape, icon } = Common.dom;
        const donjonName = escape(Common.format.cleanText(donjon.donjon));
        const bossName = escape(Common.format.cleanText(donjon.boss));

        this.state.lastDonjon = isEasterEgg ? null : donjon;
        this.updateUrl();

        this.elements.resultText.innerHTML = `
            <div class="result-main">
                <span class="result-boss">
                    <img src="${escape(donjon.imageSource)}" alt="${bossName}" onerror="this.remove()">
                </span>
                <p class="eyebrow">${isEasterEgg ? 'Écaflip a une autre idée' : 'Écaflip a choisi'}</p>
                <h2>${donjonName}</h2>
                ${isEasterEgg ? `<p class="muted">— ${bossName}</p>` : `
                    <div class="result-tags">
                        <span class="chip chip--ink">Niveau ${escape(donjon.niveau)}</span>
                        ${bossName ? `<span class="chip chip--gold">${icon('crown')}${bossName}</span>` : ''}
                        ${donjon.zone ? `<span class="chip">${icon('pin')}${escape(Common.format.cleanText(donjon.zone))}</span>` : ''}
                        ${donjon.position ? `<span class="chip">[${escape(donjon.position)}]</span>` : ''}
                        ${donjon.event ? `<span class="chip chip--rose">${icon('sparkle')}${escape(donjon.event)}</span>` : ''}
                    </div>
                `}
            </div>
        `;

        this.createActionButtons(isEasterEgg);
        Common.animation.fadeIn(this.elements.resultContainer);
    },

    createActionButtons(isEasterEgg = false) {
        const { icon } = Common.dom;
        const donjon = this.state.lastDonjon;

        let buttonsHTML = `
            <button type="button" class="btn btn--rose" data-action="reroll">${icon('dice')}Relancer</button>
        `;

        if (!isEasterEgg && donjon) {
            buttonsHTML += `
                <button type="button" class="btn btn--dark" data-action="details">${icon('info')}Détails</button>
                ${RouletteCore.travelCommand(donjon.position) ? `<button type="button" class="btn btn--ghost" data-action="travel" title="Copier la commande de voyage à coller dans le chat du jeu">${icon('pin')}Copier /travel</button>` : ''}
                <button type="button" class="btn btn--ghost" data-action="done" aria-pressed="false"></button>
                <button type="button" class="btn btn--ghost" data-action="share">${icon('share')}Partager</button>
            `;
        }

        this.elements.buttonContainer.innerHTML = buttonsHTML;
        this.renderDoneButton();
    },

    renderDoneButton() {
        const button = this.elements.buttonContainer?.querySelector('[data-action="done"]');
        const donjon = this.state.lastDonjon;
        if (!button || !donjon) return;

        const isDone = Common.done.has(donjon.id);
        button.setAttribute('aria-pressed', String(isDone));
        button.classList.toggle('is-done', isDone);
        button.innerHTML = `${Common.dom.icon('check')}${isDone ? 'Fait' : 'Marquer fait'}`;
    },

    /** L'URL reflète le dernier résultat : un rechargement ou un lien copié montre le même donjon. */
    updateUrl() {
        const url = new URL(window.location.href);
        url.searchParams.set('min', this.state.minLevel);
        url.searchParams.set('max', this.state.maxLevel);
        if (this.state.lastDonjon) {
            url.searchParams.set('donjon', this.state.lastDonjon.id);
        } else {
            url.searchParams.delete('donjon');
        }
        history.replaceState(null, '', url);
    },

    /** Partage natif sur mobile, copie du lien ailleurs. */
    async share() {
        const donjon = this.state.lastDonjon;
        const url = window.location.href;
        const text = donjon
            ? `Écaflip a choisi : ${Common.format.cleanText(donjon.donjon)} (niveau ${donjon.niveau})`
            : 'Roulette à donjons';

        if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
            try {
                await navigator.share({ title: 'Roulette à donjons', text, url });
                return;
            } catch (e) {
                if (e.name === 'AbortError') return;
            }
        }

        Common.clipboard.copy(`${text} ${url}`, 'Lien du tirage copié');
    },

    renderHistory() {
        if (!this.elements.history || !this.elements.historyList) return;

        const { escape } = Common.dom;
        const donjons = Store.getHistory(game)
            .map((id) => dungeon.getDonjonById(id))
            .filter(Boolean);

        this.elements.history.hidden = donjons.length === 0;
        this.elements.historyList.innerHTML = donjons.map((donjon) => `
            <li>
                <button type="button" class="history-item" data-donjon-id="${escape(donjon.id)}" aria-haspopup="dialog">
                    <span class="dungeon-img"><img src="${escape(donjon.imageSource)}" alt="" loading="lazy" onerror="this.remove()"></span>
                    <span class="history-name">${escape(Common.format.cleanText(donjon.donjon))}</span>
                    <span class="level">${escape(donjon.niveau)}</span>
                </button>
            </li>
        `).join('');
    },

    showLoadingState() {
        this.elements.resultText.innerHTML = `
            <div class="thinking" role="status">
                <img src="img/ui/logo_ecaflip.png" alt="">
                <p>Écaflip lance les dés…</p>
            </div>
        `;
        this.elements.buttonContainer.innerHTML = '';
        Common.animation.fadeIn(this.elements.resultContainer);
        this.elements.resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    },

    showError(message) {
        Common.display.showError(message, this.elements.resultText);
        this.elements.buttonContainer.innerHTML = '';
        Common.animation.fadeIn(this.elements.resultContainer);
        Common.animation.shake(this.elements.resultContainer);
    },

    clearResults() {
        Common.display.clear(this.elements.resultText);
        Common.display.clear(this.elements.buttonContainer);
        this.elements.resultContainer.hidden = true;
    },
};

document.addEventListener('DOMContentLoaded', () => Roulette.init());

if (typeof window !== 'undefined') {
    window.Roulette = Roulette;
}
