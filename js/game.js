document.addEventListener("readystatechange", () => {
    if (document.readyState === "complete") {
        const uri = new URLSearchParams(window.location.search);
        console.log(uri)
        const gameInput = document.getElementById('game')
        let game = 'dofus';
        if (gameInput) {
            let games = [
                'dofus'
            ];
            if (uri.has('game')) {
                game = uri.get('game')
            }

            for (const availableGame of games) {
                let option = document.createElement('option')
                const displayName = availableGame[0].toUpperCase() + availableGame.substring(1)
                option.value = availableGame
                option.innerText = displayName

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

    }
})