/**
 * Module Livre - Logique de la page livre (liste des donjons)
 * Roulette à donjons v3 - Remplace AngularJS
 * @author : Camélia Studio
 */

const Livre = {
    /**
     * Configuration du module
     */
    config: {
        itemsPerPage: 50, // Nombre d'éléments par page (pagination future)
        defaultSort: 'niveau',
        defaultOrder: 'asc'
    },

    /**
     * Éléments DOM
     */
    elements: {
        searchInput: null,
        sortSelect: null,
        donjonsList: null,
        counter: null,
        container: null
    },

    /**
     * État actuel
     */
    state: {
        donjons: [],
        filteredDonjons: [],
        currentSort: 'niveau',
        currentOrder: 'asc',
        searchTerm: ''
    },

    /**
     * Initialise le module livre
     */
    init() {
        if (!Common.init()) {
            console.error('Impossible d\'initialiser le module Common');
            return;
        }

        this.bindElements();
        this.loadData();
        this.setupEventListeners();
        this.renderList();
        
        console.log('Module Livre initialisé');
    },

    /**
     * Lie les éléments DOM
     */
    bindElements() {
        const dom = Common.dom;
        
        this.elements.searchInput = dom.$('#query');
        this.elements.sortSelect = dom.$('select');
        this.elements.donjonsList = dom.$('#notebook_ul');
        this.elements.counter = dom.$('#notebooks span');
        this.elements.container = dom.$('#notebooks');

        // Vérifier que tous les éléments nécessaires sont présents
        const requiredElements = ['searchInput', 'sortSelect', 'donjonsList'];
        const missingElements = requiredElements.filter(key => !this.elements[key]);
        
        if (missingElements.length > 0) {
            console.error('Éléments DOM manquants:', missingElements);
            return false;
        }

        return true;
    },

    /**
     * Charge les données depuis DONJONS_DATA
     */
    loadData() {
        this.state.donjons = [...dungeon.datas.donjons];
        this.state.filteredDonjons = [...this.state.donjons];
        
        // Tri initial
        this.sortDonjons(this.config.defaultSort, this.config.defaultOrder);
    },

    /**
     * Configure les événements
     */
    setupEventListeners() {
        const dom = Common.dom;

        // Recherche en temps réel
        dom.on(this.elements.searchInput, 'input', (e) => {
            this.state.searchTerm = e.target.value;
            this.filterAndRender();
        });

        // Changement de tri
        dom.on(this.elements.sortSelect, 'change', (e) => {
            const value = e.target.value;
            
            // Gérer le préfixe '-' pour l'ordre décroissant
            if (value.startsWith('-')) {
                this.state.currentSort = value.substring(1);
                this.state.currentOrder = 'desc';
            } else {
                this.state.currentSort = value;
                this.state.currentOrder = 'asc';
            }
            
            this.filterAndRender();
        });
    },

    /**
     * Filtre et re-rend la liste
     */
    filterAndRender() {
        this.filterDonjons();
        this.sortDonjons(this.state.currentSort, this.state.currentOrder);
        this.renderList();
        this.updateCounter();
    },

    /**
     * Filtre les donjons selon le terme de recherche
     */
    filterDonjons() {
        if (!this.state.searchTerm || this.state.searchTerm.trim() === '') {
            this.state.filteredDonjons = [...this.state.donjons];
            return;
        }

        const searchTerm = this.state.searchTerm.toLowerCase();
        
        this.state.filteredDonjons = this.state.donjons.filter(donjon => {
            const searchFields = [
                donjon.donjon,
                donjon.boss,
                donjon.zone,
                donjon.position,
                donjon.clef,
                donjon.niveau.toString()
            ];
            
            // Chercher dans les succès aussi
            if (Array.isArray(donjon.succes)) {
                searchFields.push(...donjon.succes);
            }
            
            return searchFields.some(field => 
                field.toLowerCase().includes(searchTerm)
            );
        });
    },

    /**
     * Trie les donjons filtrés
     */
    sortDonjons(field, order = 'asc') {
        this.state.filteredDonjons.sort((a, b) => {
            let valueA, valueB;
            
            switch (field) {
                case 'niveau':
                    valueA = a.niveau;
                    valueB = b.niveau;
                    break;
                case 'donjon':
                    valueA = a.donjon.toLowerCase();
                    valueB = b.donjon.toLowerCase();
                    break;
                case 'boss':
                    valueA = a.boss.toLowerCase();
                    valueB = b.boss.toLowerCase();
                    break;
                case 'zone':
                    valueA = a.zone.toLowerCase();
                    valueB = b.zone.toLowerCase();
                    break;
                default:
                    return 0;
            }
            
            if (valueA < valueB) return order === 'asc' ? -1 : 1;
            if (valueA > valueB) return order === 'asc' ? 1 : -1;
            return 0;
        });
    },

    /**
     * Rend la liste des donjons
     */
    renderList() {
        if (!this.elements.donjonsList) return;

        if (this.state.filteredDonjons.length === 0) {
            this.elements.donjonsList.innerHTML = `
                <li class="text-center text-muted">
                    <p>Aucun donjon trouvé pour "${this.state.searchTerm}"</p>
                    <button class="btn btn-sm btn-outline-secondary" onclick="Livre.clearSearch()">
                        Effacer la recherche
                    </button>
                </li>
            `;
            return;
        }

        // Générer le HTML pour chaque donjon
        const listHTML = this.state.filteredDonjons.map(donjon => 
            this.renderDonjonItem(donjon)
        ).join('');

        this.elements.donjonsList.innerHTML = listHTML;
    },

    /**
     * Rend un élément donjon individuel
     */
    renderDonjonItem(donjon) {
        const cleanData = {
            donjon: Common.format.cleanText(donjon.donjon),
            boss: Common.format.cleanText(donjon.boss),
            zone: Common.format.cleanText(donjon.zone),
            position: donjon.position,
            clef: Common.format.cleanText(donjon.clef),
            succes: Common.format.formatSucces(donjon.succes)
        };

        return `
            <li onclick="Livre.showDonjonDetails('${donjon.id}')" title="Cliquer pour plus de détails">
                <div class="left top">
                    <img src="${donjon.imageSource}" alt="${cleanData.boss}" 
                         onerror="this.src='img/boss/default.png'"/>
                </div>
                <div class="donjon-content">
                    Donjon : <strong>${cleanData.donjon}</strong><br/>
                    Boss : <strong>${cleanData.boss}</strong><br/>
                    ${cleanData.clef}<br/>
                    Zone : <strong>${cleanData.zone}</strong><br/>
                    Position : <strong>${cleanData.position}</strong><br/>
                    Succès : <strong>${cleanData.succes}</strong><br/>
                </div>
                <div class="right top niveau-badge">
                    ${donjon.niveau}
                </div>
            </li>
        `;
    },

    /**
     * Met à jour le compteur
     */
    updateCounter() {
        if (!this.elements.counter) return;

        const total = this.state.donjons.length;
        const filtered = this.state.filteredDonjons.length;
        
        let counterText = '';
        if (filtered === total) {
            counterText = `Nombre de donjons dans la base : ${total}.`;
        } else {
            counterText = `${filtered} donjon(s) trouvé(s) sur ${total} total.`;
        }
        
        this.elements.counter.innerHTML = `
            ${counterText} 
            <a href="home">Revenir à l'accueil</a>
        `;
    },

    /**
     * Affiche les détails d'un donjon dans une modal
     */
    showDonjonDetails(donjonId) {
        const donjon = dungeon.getDonjonById(donjonId);
        if (!donjon) return;

        const cleanData = {
            donjon: Common.format.cleanText(donjon.donjon),
            boss: Common.format.cleanText(donjon.boss),
            zone: Common.format.cleanText(donjon.zone),
            position: donjon.position,
            clef: Common.format.cleanText(donjon.clef),
            succes: Common.format.formatSucces(donjon.succes)
        };

        // Créer une modal adaptée au design du livre
        const modalHTML = `
            <div id="donjonModal" class="modal-overlay" onclick="Livre.closeModal(event)">
                <div class="modal-content-livre" onclick="event.stopPropagation()">
                    <div class="modal-header-livre">
                        <h3>${cleanData.donjon}</h3>
                        <button class="modal-close" onclick="Livre.closeModal()">&times;</button>
                    </div>
                    <div class="modal-body-livre">
                        <div class="donjon-image">
                            <img src="${donjon.imageSource}" alt="${cleanData.boss}" 
                                 onerror="this.src='img/boss/default.png'"/>
                        </div>
                        <div class="donjon-details">
                            <div class="detail-row">
                                <span class="label">Boss :</span>
                                <span class="value">${cleanData.boss}</span>
                            </div>
                            <div class="detail-row">
                                <span class="label">Niveau :</span>
                                <span class="value">${donjon.niveau}</span>
                            </div>
                            <div class="detail-row">
                                <span class="label">Zone :</span>
                                <span class="value">${cleanData.zone}</span>
                            </div>
                            <div class="detail-row">
                                <span class="label">Position :</span>
                                <span class="value">${cleanData.position}</span>
                            </div>
                            <div class="detail-row">
                                <span class="label">Clef :</span>
                                <span class="value">${cleanData.clef}</span>
                            </div>
                            <div class="detail-row">
                                <span class="label">Succès :</span>
                                <span class="value">${cleanData.succes}</span>
                            </div>
                        </div>
                    </div>
                    <div class="modal-footer-livre">
                        <button class="btn-fermer" onclick="Livre.closeModal()">Fermer</button>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
    },

    /**
     * Ferme la modal
     */
    closeModal(event) {
        // Si on clique sur l'overlay ou sur le bouton fermer
        if (!event || event.target.classList.contains('modal-overlay') || 
            event.target.classList.contains('modal-close') ||
            event.target.classList.contains('btn-fermer')) {
            
            const modal = Common.dom.$('#donjonModal');
            if (modal) {
                modal.remove();
            }
        }
    },

    /**
     * Efface la recherche
     */
    clearSearch() {
        this.elements.searchInput.value = '';
        this.state.searchTerm = '';
        this.filterAndRender();
        this.elements.searchInput.focus();
    },

    /**
     * Exporte les données filtrées (fonctionnalité bonus)
     */
    exportData() {
        const data = this.state.filteredDonjons.map(donjon => ({
            donjon: Common.format.cleanText(donjon.donjon),
            boss: Common.format.cleanText(donjon.boss),
            niveau: donjon.niveau,
            zone: Common.format.cleanText(donjon.zone),
            position: donjon.position
        }));

        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = 'donjons-filtered.json';
        link.click();
    }
};

// Styles CSS pour la modal (ajoutés dynamiquement)
if (!document.querySelector('#livre-modal-styles')) {
    const style = document.createElement('style');
    style.id = 'livre-modal-styles';
    style.textContent = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        }
        
        .modal-content-livre {
            background: #f8f9fa;
            border-radius: 10px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        
        .modal-header-livre {
            background: #3388cc;
            color: white;
            padding: 15px 20px;
            border-radius: 10px 10px 0 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .modal-header-livre h3 {
            margin: 0;
            font-size: 1.3em;
        }
        
        .modal-close {
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            width: 30px;
            height: 30px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        .modal-close:hover {
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
        }
        
        .modal-body-livre {
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        
        .donjon-image {
            text-align: center;
        }
        
        .donjon-image img {
            max-width: 120px;
            height: auto;
            border-radius: 8px;
        }
        
        .donjon-details {
            display: grid;
            gap: 10px;
        }
        
        .detail-row {
            display: grid;
            grid-template-columns: 1fr 2fr;
            gap: 10px;
            padding: 8px;
            background: #fff;
            border-radius: 5px;
            border-left: 3px solid #3388cc;
        }
        
        .detail-row .label {
            font-weight: bold;
            color: #495057;
        }
        
        .detail-row .value {
            color: #212529;
        }
        
        .modal-footer-livre {
            padding: 15px 20px;
            border-top: 1px solid #dee2e6;
            text-align: center;
        }
        
        .btn-fermer {
            background: #6c757d;
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 14px;
        }
        
        .btn-fermer:hover {
            background: #5a6268;
        }
        
        .niveau-badge {
            background: #3388cc;
            color: white;
            padding: 5px 10px;
            border-radius: 15px;
            font-weight: bold;
        }
        
        @media (max-width: 768px) {
            .modal-content-livre {
                width: 95%;
                margin: 20px;
            }
            
            .detail-row {
                grid-template-columns: 1fr;
                gap: 5px;
            }
        }
    `;
    document.head.appendChild(style);
}

// Auto-initialisation quand le DOM est prêt
document.addEventListener('readystatechange', () => {
    if (document.readyState === 'complete') {
        if (typeof window.Common !== 'undefined') {
            Livre.init();
        } else {
            setTimeout(() => {
                if (typeof window.Common !== 'undefined') {
                    Livre.init();
                }
            }, 1000); // Attendre 1 seconde avant de réessayer
        }
    }
})

// Export pour utilisation globale
if (typeof window !== 'undefined') {
    window.Livre = Livre;
}
