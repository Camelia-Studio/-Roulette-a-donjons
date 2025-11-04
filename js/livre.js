
document.addEventListener('readystatechange', function() {
    if (document.readyState === "complete") {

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