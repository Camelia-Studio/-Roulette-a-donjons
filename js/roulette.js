document.addEventListener('DOMContentLoaded', function() {
    // Éléments DOM
    const minSlider = document.getElementById('min');
    const maxSlider = document.getElementById('max');
    const minValue = document.getElementById('min-value');
    const maxValue = document.getElementById('max-value');
    const rangeMin = document.getElementById('range-min');
    const rangeMax = document.getElementById('range-max');
    const rangeGap = document.getElementById('range-gap');
    const resultContainer = document.getElementById('quoteContainer');

    // Fonction de mise à jour des valeurs affichées
    function updateDisplayValues() {
        const min = parseInt(minSlider.value);
        const max = parseInt(maxSlider.value);
        const gap = max - min;

        minValue.textContent = min;
        maxValue.textContent = max;
        rangeMin.textContent = min;
        rangeMax.textContent = max;
        rangeGap.textContent = gap;

        // Changer la couleur de l'écart selon sa validité
        if (gap < 10) {
            rangeGap.className = 'badge bg-danger';
        } else if (gap < 30) {
            rangeGap.className = 'badge bg-warning';
        } else {
            rangeGap.className = 'badge bg-success';
        }
    }

    // Écouteurs d'événements pour les sliders
    minSlider.addEventListener('input', updateDisplayValues);
    maxSlider.addEventListener('input', updateDisplayValues);

    // Initialisation
    updateDisplayValues();

    // Intercepter les soumissions de formulaire pour le module Roulette
    const form = document.getElementById('roulette-form');
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Afficher le conteneur de résultat s'il est caché
        if (resultContainer.style.display === 'none') {
            resultContainer.style.display = 'block';
            resultContainer.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    });
});