/*
 * Page roulette : affichage de la fourchette de niveaux (valeurs, écart, remplissage des curseurs).
 * La logique du tirage est dans js/modules/roulette.js.
 */
document.addEventListener('DOMContentLoaded', function () {
    const minSlider = document.getElementById('min');
    const maxSlider = document.getElementById('max');
    const minValue = document.getElementById('min-value');
    const maxValue = document.getElementById('max-value');
    const rangeMin = document.getElementById('range-min');
    const rangeMax = document.getElementById('range-max');
    const rangeGap = document.getElementById('range-gap');

    if (!minSlider || !maxSlider) return;

    /** Remplit la piste jusqu'au curseur (WebKit n'a pas d'équivalent à ::-moz-range-progress). */
    function paintFill(slider) {
        const min = parseFloat(slider.min);
        const max = parseFloat(slider.max);
        const ratio = max > min ? (parseFloat(slider.value) - min) / (max - min) : 1;
        slider.style.setProperty('--fill', `${Math.round(ratio * 100)}%`);
    }

    function updateDisplayValues() {
        const min = parseInt(minSlider.value, 10);
        const max = parseInt(maxSlider.value, 10);
        const gap = max - min;

        minValue.textContent = min;
        maxValue.textContent = max;
        rangeMin.textContent = min;
        rangeMax.textContent = max;
        rangeGap.textContent = gap;

        // Couleur de l'écart selon sa largeur
        if (gap < 10) {
            rangeGap.className = 'chip chip--bad';
        } else if (gap < 30) {
            rangeGap.className = 'chip chip--gold';
        } else {
            rangeGap.className = 'chip chip--ok';
        }

        paintFill(minSlider);
        paintFill(maxSlider);
    }

    minSlider.addEventListener('input', updateDisplayValues);
    maxSlider.addEventListener('input', updateDisplayValues);
    maxSlider.addEventListener('range:sync', updateDisplayValues);

    updateDisplayValues();
});
