// Fonction de partage
function shareProject() {
    if (navigator.share) {
        // API Web Share native (mobile)
        navigator.share({
            title: 'Roulette à donjons',
            text: 'Découvrez cet outil génial pour choisir vos donjons Dofus au hasard !',
            url: window.location.origin
        }).catch(err => console.log('Erreur de partage:', err));
    } else {
        // Fallback : copier l'URL
        const url = window.location.origin;

        if (navigator.clipboard) {
            navigator.clipboard.writeText(url).then(() => {
                alert('Lien copié dans le presse-papiers !\n\n' + url);
            }).catch(() => {
                fallbackCopyTextToClipboard(url);
            });
        } else {
            fallbackCopyTextToClipboard(url);
        }
    }
}

// Fallback pour copier le texte
function fallbackCopyTextToClipboard(text) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";
    textArea.style.left = "-999999px";
    textArea.style.top = "-999999px";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
        document.execCommand('copy');
        alert('Lien copié dans le presse-papiers !\n\n' + text);
    } catch (err) {
        prompt('Copiez ce lien pour partager l\'outil :', text);
    }

    document.body.removeChild(textArea);
}

document.addEventListener('DOMContentLoaded', function() {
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