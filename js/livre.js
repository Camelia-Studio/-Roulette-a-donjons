/*
 * Page livre : raccourcis clavier de la recherche.
 * La liste, le tri et les fiches sont gérés par js/modules/livre.js.
 */
document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('query');
    if (!searchInput) return;

    // Focus automatique sur le champ de recherche (pas sur mobile : le clavier masquerait la liste)
    if (window.matchMedia('(min-width: 768px)').matches) {
        searchInput.focus({ preventScroll: true });
    }

    document.addEventListener('keydown', function (e) {
        // Ctrl/Cmd + K : aller à la recherche
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        }

        // Échap dans le champ : effacer la recherche (hors fiche ouverte, qu'Échap ferme déjà)
        if (e.key === 'Escape' && document.activeElement === searchInput && searchInput.value && typeof Livre !== 'undefined') {
            Livre.clearSearch();
        }
    });
});
