/**
 * Module Roulette - Logique de la page roulette
 * Roulette à donjons v3
 * @author : Camélia Studio
 */

const Roulette = {
    /**
     * Configuration du module
     */
    config: {
        minLevelGap: 10, // Écart minimum entre min et max
        easterEggChance: 0.02 // 2% de chance d'easter egg
    },

    /**
     * Éléments DOM
     */
    elements: {
        minSlider: null,
        maxSlider: null,
        form: null,
        button: null,
        resultContainer: null,
        resultText: null,
        buttonContainer: null
    },

    /**
     * État actuel
     */
    state: {
        minLevel: 1,
        maxLevel: 200,
        isGenerating: false
    },

    /**
     * Initialise le module roulette
     */
    init() {
        if (!Common.init()) {
            console.error('Impossible d\'initialiser le module Common');
            return;
        }

        this.bindElements();
        this.setupEventListeners();
        this.updateSliderConstraints();

        console.log('Module Roulette initialisé');
    },

    /**
     * Lie les éléments DOM
     */
    bindElements() {
        const dom = Common.dom;
        
        this.elements.minSlider = dom.$('#min');
        this.elements.maxSlider = dom.$('#max');
        this.elements.form = dom.$('form');
        this.elements.button = dom.$('#quoteButton');
        this.elements.resultContainer = dom.$('#quoteContainer');
        this.elements.resultText = dom.$('#quoteGenius');
        this.elements.buttonContainer = dom.$('#buttonContainer');

        // Vérifier que tous les éléments nécessaires sont présents
        const requiredElements = ['minSlider', 'maxSlider', 'button', 'resultContainer'];
        const missingElements = requiredElements.filter(key => !this.elements[key]);
        
        if (missingElements.length > 0) {
            console.error('Éléments DOM manquants:', missingElements);
            return false;
        }

        return true;
    },

    /**
     * Configure les événements
     */
    setupEventListeners() {
        const dom = Common.dom;

        // Événement sur le formulaire (empêcher le submit par défaut)
        if (this.elements.form) {
            dom.on(this.elements.form, 'submit', (e) => {
                e.preventDefault();
                this.generateRandomDonjon();
            });
        }

        // Événement sur le bouton
        dom.on(this.elements.button, 'click', (e) => {
            e.preventDefault();
            this.generateRandomDonjon();
        });

        // Événements sur les sliders
        dom.on(this.elements.minSlider, 'input', () => {
            this.updateLevels();
            this.updateSliderConstraints();
        });

        dom.on(this.elements.maxSlider, 'input', () => {
            this.updateLevels();
            this.updateSliderConstraints();
        });
    },

    /**
     * Met à jour les niveaux depuis les sliders
     */
    updateLevels() {
        this.state.minLevel = parseInt(this.elements.minSlider.value);
        this.state.maxLevel = parseInt(this.elements.maxSlider.value);
    },

    /**
     * Met à jour les contraintes des sliders
     */
    updateSliderConstraints() {
        const min = parseInt(this.elements.minSlider.value);
        const max = parseInt(this.elements.maxSlider.value);

        // S'assurer que max est toujours au moins min + 10
        if (max < min + this.config.minLevelGap) {
            this.elements.maxSlider.value = min + this.config.minLevelGap;
            this.state.maxLevel = min + this.config.minLevelGap;
        }

        // Mettre à jour les limites
        this.elements.maxSlider.min = min + this.config.minLevelGap;
    },

    /**
     * Génère un donjon aléatoire
     */
    generateRandomDonjon() {
        if (this.state.isGenerating) return;

        this.state.isGenerating = true;
        this.showLoadingState();

        // Valider la fourchette de niveaux
        const validation = Common.validation.validateNiveauRange(
            this.state.minLevel, 
            this.state.maxLevel
        );

        if (!validation.valid) {
            this.showError(validation.message);
            this.state.isGenerating = false;
            return;
        }

        // Simuler un petit délai pour l'effet "roulette"
        setTimeout(() => {
            this.performRandomSelection();
            this.state.isGenerating = false;
        }, 500);
    },

    /**
     * Effectue la sélection aléatoire
     */
    performRandomSelection() {
        // Vérifier s'il faut afficher un easter egg
        if (Math.random() < this.config.easterEggChance) {
            const easterEgg = this.getRandomEasterEgg();
            if (easterEgg) {
                this.displayResult(easterEgg, true);
                return;
            }
        }

        // Sélection normale
        const donjon = dungeon.getRandomDonjon(
            this.state.minLevel, 
            this.state.maxLevel
        );

        if (!donjon) {
            this.showError('Aucun donjon trouvé dans cette fourchette de niveaux.');
            return;
        }

        this.displayResult(donjon);
    },

    /**
     * Sélectionne un easter egg aléatoire approprié
     */
    getRandomEasterEgg() {
        const appropriateEggs = dungeon.datas.easterEggs.filter(egg =>
            egg.niveau >= this.state.minLevel && egg.niveau <= this.state.maxLevel
        );

        if (appropriateEggs.length === 0) return null;

        const randomIndex = Math.floor(Math.random() * appropriateEggs.length);
        return appropriateEggs[randomIndex];
    },

    /**
     * Affiche le résultat
     */
    displayResult(donjon, isEasterEgg = false) {
        if (!donjon) return;

        const cleanDonjonName = Common.format.cleanText(donjon.donjon);
        const cleanBossName = Common.format.cleanText(donjon.boss);

        // Texte principal avec image du boss
        if (isEasterEgg) {
            this.elements.resultText.innerHTML = `
                <div class="text-center mb-3">
                    <img src="${donjon.imageSource}" alt="${cleanBossName}" class="img-fluid mb-2" style="max-width: 120px;" onerror="this.style.display='none'">
                </div>
                <strong>${cleanDonjonName}</strong><br>
            `;
        } else {
            this.elements.resultText.innerHTML = `
                <div class="text-center mb-3">
                    <img src="${donjon.imageSource}" alt="${cleanBossName}" class="img-fluid mb-2" style="max-width: 120px;" onerror="this.style.display='none'">
                </div>
                <strong>${cleanDonjonName}</strong><br>
                <span class="text-muted">Boss : ${cleanBossName} (Niveau ${donjon.niveau})</span>
            `;
        }

        // Boutons d'action
        this.createActionButtons(donjon, isEasterEgg);

        // Animation d'apparition
        Common.animation.fadeIn(this.elements.resultContainer);
    },

    /**
     * Crée les boutons d'action
     */
    createActionButtons(donjon, isEasterEgg = false) {
        const dom = Common.dom;
        
        let buttonsHTML = `
            <button type="button" class="btn btn-secondary me-2" onclick="Roulette.generateRandomDonjon()">
                🎲 Relancer
            </button>
        `;

        if (!isEasterEgg) {
            buttonsHTML += `
                <button type="button" class="btn btn-info me-2" onclick="Roulette.showDonjonDetails('${donjon.id}')">
                    📋 Détails
                </button>
                <a href="livre" class="btn btn-outline-primary">
                    📚 Voir tous les donjons
                </a>
            `;
        }

        this.elements.buttonContainer.innerHTML = buttonsHTML;
    },

    /**
     * Affiche les détails d'un donjon dans une modal simple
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

        // Créer une modal simple
        const modalHTML = `
            <div id="donjonModal" class="modal fade show" style="display: block; background: rgba(0,0,0,0.5);">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">${cleanData.donjon}</h5>
                            <button type="button" class="btn-close" onclick="Roulette.closeModal()"></button>
                        </div>
                        <div class="modal-body">
                            <div class="text-center mb-3">
                                <img src="${donjon.imageSource}" alt="${cleanData.boss}" class="img-fluid" style="max-width: 150px;">
                            </div>
                            <table class="table table-sm">
                                <tr>
                                    <td><strong>Boss :</strong></td>
                                    <td>${cleanData.boss}</td>
                                </tr>
                                <tr>
                                    <td><strong>Niveau :</strong></td>
                                    <td>${donjon.niveau}</td>
                                </tr>
                                <tr>
                                    <td><strong>Zone :</strong></td>
                                    <td>${cleanData.zone}</td>
                                </tr>
                                <tr>
                                    <td><strong>Position :</strong></td>
                                    <td>${cleanData.position}</td>
                                </tr>
                                <tr>
                                    <td><strong>Clef :</strong></td>
                                    <td>${cleanData.clef}</td>
                                </tr>
                                <tr>
                                    <td><strong>Succès :</strong></td>
                                    <td>${cleanData.succes}</td>
                                </tr>
                            </table>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" onclick="Roulette.closeModal()">Fermer</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
    },

    /**
     * Ferme la modal
     */
    closeModal() {
        const modal = Common.dom.$('#donjonModal');
        if (modal) {
            modal.remove();
        }
    },

    /**
     * Affiche l'état de chargement
     */
    showLoadingState() {
        this.elements.resultText.innerHTML = `
            <div class="text-center">
                <div class="spinner-border text-primary" role="status">
                    <span class="visually-hidden">Chargement...</span>
                </div>
                <p class="mt-2">Écaflip réfléchit...</p>
            </div>
        `;
        this.elements.buttonContainer.innerHTML = '';
    },

    /**
     * Affiche une erreur
     */
    showError(message) {
        Common.display.showError(message, this.elements.resultContainer);
        this.elements.buttonContainer.innerHTML = `
            <button type="button" class="btn btn-primary" onclick="Roulette.clearResults()">
                Réessayer
            </button>
        `;
        Common.animation.shake(this.elements.resultContainer);
    },

    /**
     * Efface les résultats
     */
    clearResults() {
        Common.display.clear(this.elements.resultContainer);
        Common.display.clear(this.elements.buttonContainer);
    },
};

// Auto-initialisation quand le DOM est prêt
document.addEventListener('readystatechange', () => {
    if (document.readyState === 'complete') {
        // On attend que window.Common soit dispo avant d'initialiser
        if (typeof window.Common !== 'undefined') {
            Roulette.init();
        } else {
            setTimeout(() => {
                if (typeof window.Common !== 'undefined') {
                    Roulette.init();
                }
            }, 1000); // Attendre 1 seconde avant de réessayer
        }
    }
})

// Export pour utilisation globale
if (typeof window !== 'undefined') {
    window.Roulette = Roulette;
}
