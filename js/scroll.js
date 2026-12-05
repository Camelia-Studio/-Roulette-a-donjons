/*
 * Apparition douce des blocs .reveal quand ils entrent dans l'écran.
 * Sans IntersectionObserver, tout est affiché d'emblée.
 */
(function () {
    const blocks = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
        blocks.forEach((block) => block.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    blocks.forEach((block) => observer.observe(block));
}());
