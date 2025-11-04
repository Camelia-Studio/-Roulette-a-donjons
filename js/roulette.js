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

    // Animation d'apparition des éléments
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = '0.2s';
                entry.target.classList.add('slide-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observer les éléments slide-up
    document.querySelectorAll('.slide-up:not(.fade-in)').forEach(el => {
        observer.observe(el);
    });

    // Animation immédiate pour fade-in
    setTimeout(() => {
        document.querySelectorAll('.fade-in').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }, 100);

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