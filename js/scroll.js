/*
 * Bouton de retour en haut : visible dès que la page a défilé d'un écran environ.
 */
(function () {
    const button = document.querySelector('.back-to-top');
    if (!button) return;

    const update = () => button.classList.toggle('is-visible', window.scrollY > window.innerHeight * 0.8);

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();

    button.addEventListener('click', () => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        button.blur();
    });
}());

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
