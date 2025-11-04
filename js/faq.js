
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('faq-search');
    const faqItems = document.querySelectorAll('.faq-item');
    const faqCategories = document.querySelectorAll('.faq-category');

    // Fonction de recherche
    function searchFAQ() {
        const searchTerm = searchInput.value.toLowerCase();
        let hasVisibleItems = false;

        faqCategories.forEach(category => {
            let categoryHasVisible = false;
            const items = category.querySelectorAll('.faq-item');

            items.forEach(item => {
                const keywords = item.getAttribute('data-keywords') || '';
                const title = item.querySelector('.accordion-button').textContent;
                const content = item.querySelector('.accordion-body').textContent;

                const searchText = (keywords + ' ' + title + ' ' + content).toLowerCase();
                const isVisible = searchTerm === '' || searchText.includes(searchTerm);

                item.style.display = isVisible ? 'block' : 'none';

                if (isVisible) {
                    categoryHasVisible = true;
                    hasVisibleItems = true;
                }
            });

            // Masquer la catégorie si aucun élément n'est visible
            category.style.display = categoryHasVisible ? 'block' : 'none';
        });

        // Afficher un message si aucun résultat
        let noResultsMessage = document.getElementById('no-results-message');
        if (!hasVisibleItems && searchTerm !== '') {
            if (!noResultsMessage) {
                noResultsMessage = document.createElement('div');
                noResultsMessage.id = 'no-results-message';
                noResultsMessage.className = 'alert alert-info text-center';
                noResultsMessage.innerHTML = `
                            <i class="fas fa-search"></i>
                            <strong>Aucun résultat trouvé pour "${searchTerm}"</strong><br>
                            <small>Essayez des mots-clés différents ou 
                            <a href="https://discord.gg/nBuZ9vJ" target="_blank">contactez-nous sur Discord</a></small>
                        `;
                document.querySelector('.container').appendChild(noResultsMessage);
            } else {
                noResultsMessage.querySelector('strong').innerHTML = `Aucun résultat trouvé pour "${searchTerm}"`;
                noResultsMessage.style.display = 'block';
            }
        } else if (noResultsMessage) {
            noResultsMessage.style.display = 'none';
        }
    }

    // Écouteur d'événement pour la recherche
    searchInput.addEventListener('input', searchFAQ);

    // Raccourci clavier pour focus sur recherche
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
        }
    });

    // Animation d'apparition des éléments
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = '0.1s';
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
});