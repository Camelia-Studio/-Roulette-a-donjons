/*
 * Jeux disponibles : sélecteur de jeu (roulette, livre) et mentions des jeux,
 * versions et éditeurs dans les pages d'information.
 * Le texte des données passe par textContent, jamais innerHTML.
 */
document.addEventListener("readystatechange", async () => {
    if (document.readyState !== "complete") return;

    const games = ['dofus', 'wakfu'];
    const current = new URLSearchParams(window.location.search).get('game') || 'dofus';
    const infos = [];

    for (const game of games) {
        try {
            const response = await fetch(`datas/${game}.json`);
            // Données pas encore générées (datas/wakfu.json vient de la CI) : le jeu n'est simplement pas proposé.
            if (response.status === 404) continue;
            const { config = {} } = await response.json();
            infos.push({
                game,
                displayName: config.displayName || game[0].toUpperCase() + game.slice(1),
                version: config.version,
                editor: config.editor
            });
        } catch (error) {
            console.error(`Impossible de charger les données du jeu ${game}`, error);
        }
    }

    const gameInput = document.getElementById('game');
    if (gameInput) {
        for (const info of infos) {
            gameInput.add(new Option(info.displayName, info.game, false, info.game === current));
        }

        // Changer de jeu recharge la page avec ses données ; les autres paramètres sont gardés.
        gameInput.addEventListener('change', () => {
            const url = new URL(window.location.href);
            url.searchParams.set('game', gameInput.value);
            url.searchParams.delete('donjon');
            window.location.href = url.href;
        });
    }

    /** Remplit un élément avec des morceaux de texte, reliés par « et ». */
    const fill = (element, parts) => {
        element.replaceChildren();
        parts.forEach((part, index) => {
            if (index > 0) element.append(' et ');
            element.append(part);
        });
    };

    for (const span of document.querySelectorAll('.games-to-show')) {
        fill(span, infos.map((info) => info.displayName));
    }

    for (const span of document.querySelectorAll('.games-with-version')) {
        fill(span, infos.filter((info) => info.version).map((info) => {
            const fragment = document.createDocumentFragment();
            const strong = document.createElement('strong');
            strong.textContent = `version ${info.version}`;
            fragment.append('la ', strong, ` du jeu ${info.displayName}`);
            return fragment;
        }));
    }

    const editors = [...new Set(infos.map((info) => info.editor).filter(Boolean))];
    for (const span of document.querySelectorAll('.editors-list')) {
        fill(span, editors);
    }
});
