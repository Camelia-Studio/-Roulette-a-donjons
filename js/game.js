document.addEventListener("readystatechange", async () => {
    if (document.readyState === "complete") {
        const uri = new URLSearchParams(window.location.search);
        const gameInput = document.getElementById('game')
        const gamesToShowSpans = document.querySelectorAll('.games-to-show')
        const gamesWithVersionSpans = document.querySelectorAll('.games-with-version')
        const editorsSpans = document.querySelectorAll('.editors-list')
        const games = [
            'dofus'
        ];
        let gameInfos = {}
        let editors = []

        for (const game of games) {
            let dataGame = await fetch(`datas/${game}.json`).then(resp => resp.json());

            if (dataGame.config !== undefined) {
                if (dataGame.config.version) {
                    gameInfos[game] = {
                        version: dataGame.config.version
                    }
                }

                if (dataGame.config.editor && !editors.includes(dataGame.config.editor)) {
                    editors.push(dataGame.config.editor)
                }


                // On ajoute aussi le nom d'affichage
                gameInfos[game].displayName = dataGame.config.displayName || game[0].toUpperCase() + game.slice(1);

            }
        }

        let game = 'dofus';
        if (gameInput) {
            if (uri.has('game')) {
                game = uri.get('game')
            }

            for (const availableGame of games) {
                let option = document.createElement('option')
                option.value = availableGame
                option.innerText = gameInfos[availableGame].displayName

                if (availableGame === game) {
                    option.setAttribute('selected', '')
                }

                gameInput.appendChild(option)
            }

            gameInput.addEventListener('change', () => {
                // On met à jour l'URL avec le jeu, et on recharge la page
                const game = gameInput.value
                let url = new URL(window.location.href)
                url.searchParams.set('game', game)
                window.location.href = url.href
            })
        }

        let gamesToShowInSpan = '';
        for (const game of Object.keys(gameInfos)) {
            if (gamesToShowInSpan !== '') {
                gamesToShowInSpan += ' et '
            }
            gamesToShowInSpan += gameInfos[game].displayName
        }
        for (const gamesToShowSpan of gamesToShowSpans) {
            gamesToShowSpan.innerHTML = gamesToShowInSpan;
        }

        let gamesToShowInVersionSpan = '';
        for (const game of Object.keys(gameInfos)) {
            if (gameInfos[game].version !== undefined) {
                if (gamesToShowInVersionSpan !== '') {
                    gamesToShowInVersionSpan += ' et '
                }
                gamesToShowInVersionSpan += `la <strong>version ${gameInfos[game].version}</strong> du jeu ${gameInfos[game].displayName}`
            }
        }

        for (const gamesWithVersionSpan of gamesWithVersionSpans) {
            gamesWithVersionSpan.innerHTML = gamesToShowInVersionSpan;
        }

        for (const editorsSpan of editorsSpans) {
            editorsSpan.innerHTML = editors.join(' et ');
        }
    }
})