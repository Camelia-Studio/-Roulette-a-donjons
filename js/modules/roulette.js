/**
 * Module Roulette - Logique de la page roulette
 * Roulette à donjons v3
 * @author : Camélia Studio
 */

const Roulette = {
    config: {
        minLevelGap: 10, // Écart minimum entre min et max
        easterEggChance: 0.02, // 2% de chance d'easter egg
        suspense: 700 // Durée de « réflexion » d'Écaflip (ms)
    },

    elements: {
        minSlider: null,
        maxSlider: null,
        form: null,
        button: null,
        resultContainer: null,
        resultText: null,
        buttonContainer: null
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
        this.setupEventListeners();
        this.updateLevels();
        this.updateSliderConstraints();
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

        const requiredElements = ['minSlider', 'maxSlider', 'form', 'resultContainer', 'resultText', 'buttonContainer'];
        const missingElements = requiredElements.filter(key => !this.elements[key]);

        if (missingElements.length > 0) {
            console.error('Éléments DOM manquants:', missingElements);
            return false;
        }

        return true;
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
        };

        dom.on(this.elements.minSlider, 'input', onSlide);
        dom.on(this.elements.maxSlider, 'input', onSlide);

        // Boutons d'action du résultat (délégation)
        dom.on(this.elements.buttonContainer, 'click', (e) => {
            const action = e.target.closest('[data-action]')?.dataset.action;

            if (action === 'reroll') {
                this.generateRandomDonjon();
            } else if (action === 'details' && this.state.lastDonjon) {
                Common.details.show(this.state.lastDonjon);
            }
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

        const donjon = dungeon.getRandomDonjon(this.state.minLevel, this.state.maxLevel);

        if (!donjon) {
            this.showError('Aucun donjon trouvé dans cette fourchette de niveaux.');
            return;
        }

        this.displayResult(donjon);
    },

    getRandomEasterEgg() {
        const appropriateEggs = dungeon.datas.easterEggs.filter(egg =>
            egg.niveau >= this.state.minLevel && egg.niveau <= this.state.maxLevel
        );

        if (appropriateEggs.length === 0) return null;

        return appropriateEggs[Math.floor(Math.random() * appropriateEggs.length)];
    },

    displayResult(donjon, isEasterEgg = false) {
        if (!donjon) return;

        const { escape, icon } = Common.dom;
        const donjonName = escape(Common.format.cleanText(donjon.donjon));
        const bossName = escape(Common.format.cleanText(donjon.boss));

        this.state.lastDonjon = isEasterEgg ? null : donjon;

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
                        <span class="chip chip--gold">${icon('crown')}${bossName}</span>
                        ${donjon.zone ? `<span class="chip">${icon('pin')}${escape(Common.format.cleanText(donjon.zone))}</span>` : ''}
                    </div>
                `}
            </div>
        `;

        this.createActionButtons(isEasterEgg);
        Common.animation.fadeIn(this.elements.resultContainer);
    },

    createActionButtons(isEasterEgg = false) {
        const { icon } = Common.dom;

        let buttonsHTML = `
            <button type="button" class="btn btn--rose" data-action="reroll">${icon('dice')}Relancer</button>
        `;

        if (!isEasterEgg) {
            buttonsHTML += `
                <button type="button" class="btn btn--dark" data-action="details">${icon('info')}Détails</button>
                <a href="livre" class="btn btn--ghost">${icon('book')}Tous les donjons</a>
            `;
        }

        this.elements.buttonContainer.innerHTML = buttonsHTML;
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
