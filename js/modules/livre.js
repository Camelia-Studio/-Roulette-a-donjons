/**
 * Module Livre - Logique de la page livre (liste des donjons)
 * Roulette à donjons v3
 * @author : Camélia Studio
 */

const Livre = {
    config: {
        defaultSort: 'niveau',
        defaultOrder: 'asc'
    },

    elements: {
        searchInput: null,
        sortSelect: null,
        donjonsList: null,
        counter: null
    },

    state: {
        donjons: [],
        filteredDonjons: [],
        currentSort: 'niveau',
        currentOrder: 'asc',
        searchTerm: ''
    },

    async init() {
        await dungeon.ready;

        if (!Common.init()) {
            console.error('Impossible d\'initialiser le module Common');
            return;
        }

        if (!this.bindElements()) return;
        this.loadData();
        this.setupEventListeners();
        this.filterAndRender();
    },

    bindElements() {
        const dom = Common.dom;

        this.elements.searchInput = dom.$('#query');
        this.elements.sortSelect = dom.$('#sort-select');
        this.elements.donjonsList = dom.$('#notebook_ul');
        this.elements.counter = dom.$('#counter-text');

        const requiredElements = ['searchInput', 'sortSelect', 'donjonsList'];
        const missingElements = requiredElements.filter(key => !this.elements[key]);

        if (missingElements.length > 0) {
            console.error('Éléments DOM manquants:', missingElements);
            return false;
        }

        return true;
    },

    loadData() {
        this.state.donjons = [...dungeon.datas.donjons];
        this.state.filteredDonjons = [...this.state.donjons];
        this.sortDonjons(this.config.defaultSort, this.config.defaultOrder);
    },

    setupEventListeners() {
        const dom = Common.dom;

        dom.on(this.elements.searchInput, 'input', (e) => {
            this.state.searchTerm = e.target.value;
            this.filterAndRender();
        });

        dom.on(this.elements.sortSelect, 'change', (e) => {
            const value = e.target.value;

            // Le préfixe '-' indique l'ordre décroissant
            if (value.startsWith('-')) {
                this.state.currentSort = value.substring(1);
                this.state.currentOrder = 'desc';
            } else {
                this.state.currentSort = value;
                this.state.currentOrder = 'asc';
            }

            this.filterAndRender();
        });

        // Clic sur une fiche ou sur « Effacer la recherche » (délégation)
        dom.on(this.elements.donjonsList, 'click', (e) => {
            const card = e.target.closest('[data-donjon-id]');
            if (card) {
                this.showDonjonDetails(card.dataset.donjonId);
                return;
            }

            if (e.target.closest('[data-action="clear"]')) {
                this.clearSearch();
            }
        });

        dom.on(dom.$('[data-action="export"]'), 'click', () => this.exportData());
    },

    filterAndRender() {
        this.filterDonjons();
        this.sortDonjons(this.state.currentSort, this.state.currentOrder);
        this.renderList();
        this.updateCounter();
    },

    filterDonjons() {
        const searchTerm = this.state.searchTerm.trim().toLowerCase();

        if (searchTerm === '') {
            this.state.filteredDonjons = [...this.state.donjons];
            return;
        }

        this.state.filteredDonjons = this.state.donjons.filter(donjon => {
            const searchFields = [
                donjon.donjon,
                donjon.boss,
                donjon.zone,
                donjon.position,
                donjon.clef,
                String(donjon.niveau)
            ];

            if (Array.isArray(donjon.succes)) {
                searchFields.push(...donjon.succes);
            }

            return searchFields.some(field => String(field ?? '').toLowerCase().includes(searchTerm));
        });
    },

    sortDonjons(field, order = 'asc') {
        this.state.filteredDonjons.sort((a, b) => {
            let valueA, valueB;

            switch (field) {
                case 'niveau':
                    valueA = a.niveau;
                    valueB = b.niveau;
                    break;
                case 'donjon':
                case 'boss':
                case 'zone':
                    return (order === 'asc' ? 1 : -1) *
                        String(a[field]).localeCompare(String(b[field]), 'fr', { sensitivity: 'base' });
                default:
                    return 0;
            }

            if (valueA < valueB) return order === 'asc' ? -1 : 1;
            if (valueA > valueB) return order === 'asc' ? 1 : -1;
            return 0;
        });
    },

    renderList() {
        if (!this.elements.donjonsList) return;

        if (this.state.filteredDonjons.length === 0) {
            this.elements.donjonsList.innerHTML = `
                <li class="empty">
                    <p>Aucun donjon trouvé pour « ${Common.dom.escape(this.state.searchTerm)} ».</p>
                    <button type="button" class="btn btn--ghost btn--sm" data-action="clear">Effacer la recherche</button>
                </li>
            `;
            return;
        }

        this.elements.donjonsList.innerHTML = this.state.filteredDonjons
            .map(donjon => this.renderDonjonItem(donjon))
            .join('');
    },

    renderDonjonItem(donjon) {
        const { escape, icon } = Common.dom;
        const clean = Common.format.cleanText;
        const succesCount = Array.isArray(donjon.succes) ? donjon.succes.length : 0;

        return `
            <li>
                <button type="button" class="dungeon" data-donjon-id="${escape(donjon.id)}" aria-haspopup="dialog">
                    <span class="dungeon-img">
                        <img src="${escape(donjon.imageSource)}" alt="" loading="lazy" onerror="this.remove()">
                    </span>
                    <span class="dungeon-body">
                        <span class="dungeon-top">
                            <span class="dungeon-name">${escape(clean(donjon.donjon))}</span>
                            <span class="level" title="Niveau">${escape(donjon.niveau)}</span>
                        </span>
                        <span class="dungeon-boss">Boss : <b>${escape(clean(donjon.boss))}</b></span>
                        <span class="dungeon-tags">
                            <span class="chip">${icon('pin')}${escape(clean(donjon.zone))}</span>
                            ${donjon.position ? `<span class="chip">[${escape(donjon.position)}]</span>` : ''}
                            ${succesCount ? `<span class="chip chip--gold">${icon('trophy')}${succesCount} succès</span>` : ''}
                        </span>
                    </span>
                </button>
            </li>
        `;
    },

    updateCounter() {
        if (!this.elements.counter) return;

        const total = this.state.donjons.length;
        const filtered = this.state.filteredDonjons.length;

        this.elements.counter.innerHTML = filtered === total
            ? `<strong>${total}</strong> donjons dans le livre`
            : `<strong>${filtered}</strong> donjon${filtered > 1 ? 's' : ''} trouvé${filtered > 1 ? 's' : ''} sur ${total}`;
    },

    showDonjonDetails(donjonId) {
        Common.details.show(dungeon.getDonjonById(donjonId));
    },

    clearSearch() {
        this.elements.searchInput.value = '';
        this.state.searchTerm = '';
        this.filterAndRender();
        this.elements.searchInput.focus();
    },

    /**
     * Exporte les donjons affichés au format JSON
     */
    exportData() {
        const data = this.state.filteredDonjons.map(donjon => ({
            donjon: Common.format.cleanText(donjon.donjon),
            boss: Common.format.cleanText(donjon.boss),
            niveau: donjon.niveau,
            zone: Common.format.cleanText(donjon.zone),
            position: donjon.position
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
