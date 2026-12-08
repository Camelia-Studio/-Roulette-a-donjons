/**
 * Module Livre - Logique de la page livre (liste des donjons)
 * Roulette à donjons v3
 * @author : Camélia Studio
 *
 * Filtres et tri vivent dans l'URL (?q=…&tri=…&min=…&max=…&statut=…) :
 * un retour arrière ou un lien partagé retrouve le même affichage.
 * Les donjons faits et les groupes repliés sont retenus par le Store.
 */

const Livre = {
    config: {
        defaultSort: 'niveau',
        statuses: ['all', 'todo', 'done']
    },

    elements: {
        searchInput: null,
        sortSelect: null,
        statusSelect: null,
        levelMin: null,
        levelMax: null,
        notebook: null,
        counter: null
    },

    state: {
        donjons: [],
        filteredDonjons: [],
        sort: 'niveau', // valeur du sélecteur : « -niveau » pour l'ordre décroissant
        searchTerm: '',
        min: '',
        max: '',
        status: 'all'
    },

    async init() {
        await dungeon.ready;

        if (!Common.init()) {
            console.error('Impossible d\'initialiser le module Common');
            return;
        }

        if (!this.bindElements()) return;
        this.state.donjons = [...dungeon.datas.donjons];
        this.readUrl();
        this.syncInputs();
        this.setupEventListeners();
        this.filterAndRender();
    },

    bindElements() {
        const dom = Common.dom;

        this.elements.searchInput = dom.$('#query');
        this.elements.sortSelect = dom.$('#sort-select');
        this.elements.statusSelect = dom.$('#status-select');
        this.elements.levelMin = dom.$('#level-min');
        this.elements.levelMax = dom.$('#level-max');
        this.elements.notebook = dom.$('#notebook');
        this.elements.counter = dom.$('#counter-text');

        const requiredElements = ['searchInput', 'sortSelect', 'notebook'];
        const missingElements = requiredElements.filter(key => !this.elements[key]);

        if (missingElements.length > 0) {
            console.error('Éléments DOM manquants:', missingElements);
            return false;
        }

        return true;
    },

    /** Champ de niveau : nombre entier dans les bornes du jeu (1 à 200 pour Dofus), ou vide. */
    parseLevel(value) {
        const level = parseInt(value, 10);
        const { niveauMin = 1, niveauMax = 200 } = dungeon.datas.config || {};
        return Number.isNaN(level) ? '' : String(Math.min(Math.max(level, niveauMin), niveauMax));
    },

    readUrl() {
        const params = new URLSearchParams(window.location.search);
        const sortValues = [...this.elements.sortSelect.options].map((option) => option.value);

        this.state.searchTerm = params.get('q') ?? '';
        this.state.sort = sortValues.includes(params.get('tri')) ? params.get('tri') : this.config.defaultSort;
        this.state.status = this.config.statuses.includes(params.get('statut')) ? params.get('statut') : 'all';
        this.state.min = this.parseLevel(params.get('min'));
        this.state.max = this.parseLevel(params.get('max'));
    },

    syncInputs() {
        const { niveauMin = 1, niveauMax = 200 } = dungeon.datas.config || {};
        for (const input of [this.elements.levelMin, this.elements.levelMax]) {
            if (!input) continue;
            input.min = niveauMin;
            input.max = niveauMax;
        }
        if (this.elements.levelMax) this.elements.levelMax.placeholder = niveauMax;

        this.elements.searchInput.value = this.state.searchTerm;
        this.elements.sortSelect.value = this.state.sort;
        if (this.elements.statusSelect) this.elements.statusSelect.value = this.state.status;
        if (this.elements.levelMin) this.elements.levelMin.value = this.state.min;
        if (this.elements.levelMax) this.elements.levelMax.value = this.state.max;
    },

    /** Reporte les filtres dans l'URL, sans créer d'entrée d'historique à chaque frappe. */
    writeUrl() {
        const url = new URL(window.location.href);
        const values = {
            q: this.state.searchTerm.trim(),
            tri: this.state.sort === this.config.defaultSort ? '' : this.state.sort,
            min: this.state.min,
            max: this.state.max,
            statut: this.state.status === 'all' ? '' : this.state.status
        };

        for (const [key, value] of Object.entries(values)) {
            if (value) {
                url.searchParams.set(key, value);
            } else {
                url.searchParams.delete(key);
            }
        }
        history.replaceState(null, '', url);
    },

    setupEventListeners() {
        const dom = Common.dom;
        const update = () => {
            this.writeUrl();
            this.filterAndRender();
        };

        dom.on(this.elements.searchInput, 'input', (e) => {
            this.state.searchTerm = e.target.value;
            update();
        });

        dom.on(this.elements.sortSelect, 'change', (e) => {
            this.state.sort = e.target.value;
            update();
        });

        dom.on(this.elements.statusSelect, 'change', (e) => {
            this.state.status = e.target.value;
            update();
        });

        for (const [input, key] of [[this.elements.levelMin, 'min'], [this.elements.levelMax, 'max']]) {
            dom.on(input, 'input', () => {
                this.state[key] = this.parseLevel(input.value);
                update();
            });
            // En quittant le champ, la valeur affichée devient celle retenue (bornée).
            dom.on(input, 'change', () => {
                input.value = this.state[key];
            });
        }

        // Clic sur une fiche, sur « fait » ou sur « Réinitialiser » (délégation)
        dom.on(this.elements.notebook, 'click', (e) => {
            const doneButton = e.target.closest('[data-action="done"]');
            if (doneButton) {
                Common.done.toggle(doneButton.dataset.id);
                return;
            }

            const card = e.target.closest('[data-donjon-id]');
            if (card) {
                this.showDonjonDetails(card.dataset.donjonId);
                return;
            }

            if (e.target.closest('[data-action="clear"]')) {
                this.resetFilters();
            }
        });

        // Groupes repliés : retenus, sauf pendant une recherche (qui ouvre tout).
        // « toggle » ne remonte pas : on l'écoute en phase de capture.
        this.elements.notebook.addEventListener('toggle', (e) => {
            const group = e.target.closest?.('details[data-group]');
            if (!group || this.state.searchTerm.trim()) return;

            const keys = new Set(Store.getCollapsed(game));
            if (group.open) {
                keys.delete(group.dataset.group);
            } else {
                keys.add(group.dataset.group);
            }
            Store.setCollapsed(game, [...keys]);
        }, true);

        // Donjon marqué fait (ici, dans la fiche ou dans un autre onglet)
        document.addEventListener('store:done', () => this.filterAndRender());
        window.addEventListener('storage', (e) => {
            if (e.key === `rd-done-${game}`) this.filterAndRender();
        });

        dom.on(dom.$('[data-action="export"]'), 'click', () => this.exportData());
    },

    filterAndRender() {
        const [field, order] = this.state.sort.startsWith('-')
            ? [this.state.sort.substring(1), 'desc']
            : [this.state.sort, 'asc'];
        const done = Store.getDone(game);

        const filtered = RouletteCore.filterDonjons(this.state.donjons, {
            term: this.state.searchTerm,
            min: this.state.min === '' ? -Infinity : Number(this.state.min),
            max: this.state.max === '' ? Infinity : Number(this.state.max),
            status: this.state.status,
            done
        });

        this.state.filteredDonjons = RouletteCore.sortDonjons(filtered, field, order);
        this.renderList(field, new Set(done));
        this.updateCounter(done);
    },

    hasFilters() {
        return Boolean(this.state.searchTerm.trim() || this.state.min || this.state.max || this.state.status !== 'all');
    },

    renderList(field, doneIds) {
        if (!this.elements.notebook) return;

        const { escape } = Common.dom;

        if (this.state.filteredDonjons.length === 0) {
            const term = this.state.searchTerm.trim();
            this.elements.notebook.innerHTML = `
                <div class="empty">
                    <p>${term ? `Aucun donjon trouvé pour « ${escape(term)} ».` : 'Aucun donjon ne correspond à ces filtres.'}</p>
                    <button type="button" class="btn btn--ghost btn--sm" data-action="clear">Réinitialiser les filtres</button>
                </div>
            `;
            return;
        }

        const renderItems = (donjons) => `
            <ul class="dungeons">${donjons.map((donjon) => this.renderDonjonItem(donjon, doneIds.has(donjon.id))).join('')}</ul>
        `;

        const groups = RouletteCore.groupDonjons(this.state.filteredDonjons, field, dungeon.datas.config?.niveauMax);
        if (!groups || groups.length < 2) {
            this.elements.notebook.innerHTML = renderItems(this.state.filteredDonjons);
            return;
        }

        const searching = Boolean(this.state.searchTerm.trim());
        const collapsed = new Set(Store.getCollapsed(game));

        this.elements.notebook.innerHTML = groups.map((group) => {
            const doneCount = group.donjons.filter((donjon) => doneIds.has(donjon.id)).length;
            const open = searching || !collapsed.has(group.key);
            return `
                <details class="group" data-group="${escape(group.key)}"${open ? ' open' : ''}>
                    <summary>
                        <span class="group-title">${escape(group.label)}</span>
                        <span class="chip">${group.donjons.length}</span>
                        ${doneCount ? `<span class="chip chip--ok">${Common.dom.icon('check')}${doneCount} fait${doneCount > 1 ? 's' : ''}</span>` : ''}
                        ${Common.dom.icon('chevron')}
                    </summary>
                    ${renderItems(group.donjons)}
                </details>
            `;
        }).join('');
    },

    renderDonjonItem(donjon, isDone) {
        const { escape, icon } = Common.dom;
        const clean = Common.format.cleanText;
        const name = escape(clean(donjon.donjon));
        const succesCount = Array.isArray(donjon.succes) ? donjon.succes.length : 0;

        return `
            <li class="dungeon-item${isDone ? ' is-done' : ''}">
                <button type="button" class="dungeon" data-donjon-id="${escape(donjon.id)}" aria-haspopup="dialog">
                    <span class="dungeon-img">
                        <img src="${escape(donjon.imageSource)}" alt="" loading="lazy" onerror="this.remove()">
                    </span>
                    <span class="dungeon-body">
                        <span class="dungeon-top">
                            <span class="dungeon-name">${name}</span>
                            <span class="level" title="Niveau">${escape(donjon.niveau)}</span>
                        </span>
                        ${donjon.boss ? `<span class="dungeon-boss">Boss : <b>${escape(clean(donjon.boss))}</b></span>` : ''}
                        <span class="dungeon-tags">
                            ${donjon.zone ? `<span class="chip">${icon('pin')}${escape(clean(donjon.zone))}</span>` : ''}
                            ${donjon.position ? `<span class="chip">[${escape(donjon.position)}]</span>` : ''}
                            ${donjon.event ? `<span class="chip chip--rose">${icon('sparkle')}${escape(donjon.event)}</span>` : ''}
                            ${succesCount ? `<span class="chip chip--gold">${icon('trophy')}${succesCount} succès</span>` : ''}
                        </span>
                    </span>
                </button>
                <button type="button" class="done-toggle" data-action="done" data-id="${escape(donjon.id)}"
                        aria-pressed="${isDone}" aria-label="${name} : ${isDone ? 'fait' : 'marquer comme fait'}"
                        title="${isDone ? 'Fait : cliquer pour le remettre à faire' : 'Marquer comme fait'}">${icon('check')}</button>
            </li>
        `;
    },

    updateCounter(done) {
        if (!this.elements.counter) return;

        const total = this.state.donjons.length;
        const filtered = this.state.filteredDonjons.length;
        const doneTotal = this.state.donjons.filter((donjon) => done.includes(donjon.id)).length;
        const progress = doneTotal ? ` · <strong>${doneTotal}</strong> fait${doneTotal > 1 ? 's' : ''}` : '';

        this.elements.counter.innerHTML = (filtered === total
            ? `<strong>${total}</strong> donjons dans le livre`
            : `<strong>${filtered}</strong> donjon${filtered > 1 ? 's' : ''} trouvé${filtered > 1 ? 's' : ''} sur ${total}`) + progress;
    },

    showDonjonDetails(donjonId) {
        Common.details.show(dungeon.getDonjonById(donjonId));
    },

    clearSearch() {
        this.elements.searchInput.value = '';
        this.state.searchTerm = '';
        this.writeUrl();
        this.filterAndRender();
        this.elements.searchInput.focus();
    },

    resetFilters() {
        Object.assign(this.state, { searchTerm: '', min: '', max: '', status: 'all' });
        this.syncInputs();
        this.writeUrl();
        this.filterAndRender();
        this.elements.searchInput.focus();
    },

    /**
     * Exporte les donjons affichés au format JSON
     */
    exportData() {
        const done = new Set(Store.getDone(game));
        const data = this.state.filteredDonjons.map(donjon => ({
            donjon: Common.format.cleanText(donjon.donjon),
            boss: Common.format.cleanText(donjon.boss),
            niveau: donjon.niveau,
            zone: Common.format.cleanText(donjon.zone),
            position: donjon.position,
            fait: done.has(donjon.id)
        }));

        const dataBlob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = 'donjons-filtered.json';
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    }
};

document.addEventListener('DOMContentLoaded', () => Livre.init());

if (typeof window !== 'undefined') {
    window.Livre = Livre;
}
