
document.addEventListener('readystatechange', function() {
    if (document.readyState === "complete") {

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

        // Focus automatique sur le champ de recherche
        setTimeout(() => {
            const searchInput = document.getElementById('query');
            if (searchInput && window.innerWidth > 768) {
                searchInput.focus();
            }
        }, 500);

        // Raccourcis clavier
        document.addEventListener('keydown', function(e) {
            // Ctrl/Cmd + K pour focus sur recherche
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                document.getElementById('query').focus();
            }

            // Escape pour effacer la recherche
            if (e.key === 'Escape') {
                const searchInput = document.getElementById('query');
                if (searchInput.value) {
                    Livre.clearSearch();
                }
            }
        });

        // Gestion du tri - mise à jour du module Livre
        const sortSelect = document.getElementById('sort-select');
        if (sortSelect && typeof Livre !== 'undefined') {
            sortSelect.addEventListener('change', function(e) {
                const value = e.target.value;

                if (value.startsWith('-')) {
                    Livre.state.currentSort = value.substring(1);
                    Livre.state.currentOrder = 'desc';
                } else {
                    Livre.state.currentSort = value;
                    Livre.state.currentOrder = 'asc';
                }

                Livre.filterAndRender();
            });
        }
    }

    // Fonction pour mettre à jour le compteur depuis le module Livre
    window.updateLivreCounter = function(current, total) {
        const counterText = document.getElementById('counter-text');
        if (counterText) {
            if (current === total) {
                counterText.innerHTML = `Nombre de donjons dans la base : <strong>${total}</strong>`;
            } else {
                counterText.innerHTML = `<strong>${current}</strong> donjon(s) trouvé(s) sur <strong>${total}</strong> total`;
            }
        }
    }
});