/*
 * Mode hors ligne : enregistre le service worker (sw.js) et lui confie les images
 * des boss à garder. Elles se chargent à la demande (lazy) : il les met donc en
 * cache d'avance pour qu'elles soient là hors ligne, sur toutes les pages.
 */
(function () {
    if (!('serviceWorker' in navigator)) return;

    window.addEventListener('load', async () => {
        try {
            await navigator.serviceWorker.register('sw.js');
            const { active } = await navigator.serviceWorker.ready;
            const game = new URLSearchParams(window.location.search).get('game') || 'dofus';
            const data = await fetch(`datas/${game}.json`).then((response) => response.json());
            const urls = [...(data.donjons || []), ...(data.easterEggs || [])]
                .map((donjon) => donjon.imageSource)
                .filter(Boolean);
            active?.postMessage({ type: 'cache-images', urls });
        } catch (error) {
            // Le site marche sans : on le signale seulement.
            console.warn('Mode hors ligne indisponible :', error);
        }
    });
}());
