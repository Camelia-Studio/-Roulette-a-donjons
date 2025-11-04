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
