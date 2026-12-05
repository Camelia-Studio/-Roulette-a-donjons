/*
 * Page FAQ : recherche dans les questions et réponses.
 */
document.addEventListener('DOMContentLoaded', function () {
    const searchInput = document.getElementById('faq-search');
    const categories = document.querySelectorAll('.faq-category');
    const noResults = document.getElementById('no-results-message');

    if (!searchInput) return;

    /** Comme dans le livre : sans accents ni majuscules (« echap » trouve « Échap »). */
    const normalize = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

    function searchFAQ() {
        const searchTerm = normalize(searchInput.value.trim());
        let hasVisibleItems = false;

        categories.forEach((category) => {
            let categoryHasVisible = false;

            category.querySelectorAll('.faq-item').forEach((item) => {
                const searchText = normalize((item.dataset.keywords || '') + ' ' + item.textContent);
                const isVisible = searchTerm === '' || searchText.includes(searchTerm);

                item.hidden = !isVisible;
                // Ouvre les réponses trouvées pour que le texte cherché soit visible
                item.open = searchTerm !== '' && isVisible;

                if (isVisible) {
                    categoryHasVisible = true;
                    hasVisibleItems = true;
                }
            });

            category.hidden = !categoryHasVisible;
        });

        if (noResults) {
            noResults.querySelector('[data-ref="term"]').textContent = searchInput.value.trim();
            noResults.hidden = hasVisibleItems;
        }
    }

    searchInput.addEventListener('input', searchFAQ);

    // Ctrl/Cmd + K : aller à la recherche
    document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
    });
});
