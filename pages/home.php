<!DOCTYPE html>
<html lang="fr">

<?php
    include "partials/head.php";
?>

<body data-page="home">
<!-- Menu de navigation -->
<?php include "partials/menu.php"; ?>

<!-- Section héro -->
<section class="hero-section">
    <div class="container text-center">
        <h1 class="hero-title fade-in">Roulette à donjons</h1>
        <p class="hero-subtitle fade-in">Laissez Écaflip vous guider dans le choix de votre prochaine aventure !</p>

        <div class="fade-in">
            <img src="img/ui/logo_ecaflip.png" alt="Dé d'Écaflip" class="hero-logo">
        </div>

        <div class="fade-in">
            <a href="roulette" class="cta-button">
                <i class="fas fa-dice"></i> Lancer la roulette
            </a>
        </div>
    </div>
</section>

<!-- Contenu principal -->
<div class="main-container">
    <div class="container">
        <!-- Présentation -->
        <div class="content-card slide-up">
            <div class="row align-items-center">
                <div class="col-lg-8">
                    <h2 class="text-primary mb-3">
                        <i class="fas fa-question-circle"></i>
                        Ne savez-vous jamais quel donjon faire ?
                    </h2>
                    <p class="lead mb-4">
                        Voici la situation : vous êtes en guilde, tout le monde a envie de faire un donjon,
                        mais personne n'arrive à se décider sur lequel choisir.
                        Les débats s'éternisent, les idées fusent dans tous les sens...
                    </p>
                    <p class="mb-4">
                        <strong>Mais n'ayez crainte !</strong> Grâce à nos contacts privilégiés au sein de l'Inglorium,
                        nous avons obtenu la bénédiction d'<strong>Écaflip</strong> pour vous proposer cet outil exceptionnel.
                    </p>
                    <p class="mb-0">
                        Fini les débats sans fin ! Désormais, l'avis impartial du dieu de la chance
                        sera là pour vous départager et choisir votre prochaine aventure.
                    </p>
                </div>
                <div class="col-lg-4 text-center">
                    <i class="fas fa-dice-six text-primary" style="font-size: 6rem; opacity: 0.3;"></i>
                </div>
            </div>
        </div>

        <!-- Fonctionnalités -->
        <div class="row">
            <div class="col-md-4 mb-4">
                <div class="content-card text-center h-100 slide-up">
                    <div class="mb-3">
                        <i class="fas fa-dice text-primary" style="font-size: 3rem;"></i>
                    </div>
                    <h4 class="text-primary">Tirage aléatoire</h4>
                    <p class="mb-3">
                        Sélectionnez votre fourchette de niveaux et laissez Écaflip
                        choisir le donjon parfait pour votre équipe.
                    </p>
                    <a href="roulette" class="btn btn-primary">
                        <i class="fas fa-play"></i> Essayer maintenant
                    </a>
                </div>
            </div>

            <div class="col-md-4 mb-4">
                <div class="content-card text-center h-100 slide-up">
                    <div class="mb-3">
                        <i class="fas fa-book text-primary" style="font-size: 3rem;"></i>
                    </div>
                    <h4 class="text-primary">Base complète</h4>
                    <p class="mb-3">
                        Consultez la liste complète des 120+ donjons avec tous les détails :
                        boss, position, clefs, succès...
                    </p>
                    <a href="livre" class="btn btn-primary">
                        <i class="fas fa-search"></i> Explorer
                    </a>
                </div>
            </div>

            <div class="col-md-4 mb-4">
                <div class="content-card text-center h-100 slide-up">
                    <div class="mb-3">
                        <i class="fas fa-mobile-alt text-primary" style="font-size: 3rem;"></i>
                    </div>
                    <h4 class="text-primary">100% Responsive</h4>
                    <p class="mb-3">
                        Utilisez l'outil sur votre ordinateur, tablette ou smartphone.
                        Interface optimisée pour tous les écrans.
                    </p>
                    <a href="#" class="btn btn-outline-primary" onclick="alert('Vous y êtes déjà ! 😊')">
                        <i class="fas fa-check"></i> Parfait !
                    </a>
                </div>
            </div>
        </div>

        <!-- Carrousel des captures d'écran des joueurs -->
        <div class="content-card">
            <h3 class="text-center text-primary mb-4">
                <i class="fas fa-users"></i> La communauté utilise la roulette
            </h3>
            <div class="carousel-container">
                <div class="carousel-figure">
                    <img src="img/ui/carrousel/gg-ez.png" alt="Capture d'écran - Gg-Ez">
                    <img src="img/ui/carrousel/hidsad.png" alt="Capture d'écran - Hidsad">
                    <img src="img/ui/carrousel/nerf-this-x.png" alt="Capture d'écran - Nerf-This-X">
                    <img src="img/ui/carrousel/jmeposesurladalle.png" alt="Capture d'écran - Jmeposesurladalle">
                    <img src="img/ui/carrousel/okita-souji.png" alt="Capture d'écran - Okita-Souji">
                </div>
            </div>
            <p class="text-center text-muted mt-3">
                <small>Vos retours sont précieux !</small>
            </p>
        </div>

        <!-- Informations sur le projet -->
        <div class="content-card">
            <div class="row">
                <div class="col-lg-8">
                    <h3 class="text-primary mb-3">
                        <i class="fas fa-info-circle"></i> À propos du projet
                    </h3>
                    <p>
                        Cet outil a été créé originellement pour
                        <a href="https://camelia-studio.org/sufokia/"
                           target="_blank" rel="noopener">La Compagnie de Sufokia</a>,
                        guilde du serveur <strong>Orukam</strong>.
                    </p>
                    <p>
                        Le projet est développé bénévolement par la branche <strong>CILA</strong>
                        de l'association <strong>Camélia Studio</strong>. Nous croyons aux valeurs
                        du libre et de l'ouverture, c'est pourquoi cet outil est entièrement gratuit
                        et son code source est disponible publiquement.
                    </p>
                    <p class="mb-0">
                        Projet à jour avec <span class="games-with-version"></span>.
                    </p>
                </div>
                <div class="col-lg-4 text-center">
                    <div class="mt-3">
                        <a href="https://camelia-studio.org" target="_blank" rel="noopener" class="d-block mb-2">
                            <img src="img/ui/logo_camelia.png" alt="Camélia Studio" class="img-fluid" style="max-height: 200px;">
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <!-- Actions rapides -->
        <div class="row">
            <div class="col-md-6 mb-3">
                <div class="content-card text-center">
                    <h4 class="text-primary">
                        <i class="fas fa-heart"></i> Soutenir le projet
                    </h4>
                    <p class="mb-3">
                        Si vous appréciez cet outil, vous pouvez soutenir Camélia Studio
                        pour l'encourager à développer d'autres projets.
                    </p>
                    <a href="soutenir" class="btn btn-outline-primary">
                        <i class="fas fa-donate"></i> En savoir plus
                    </a>
                </div>
            </div>

            <div class="col-md-6 mb-3">
                <div class="content-card text-center">
                    <h4 class="text-primary">
                        <i class="fas fa-question-circle"></i> Besoin d'aide ?
                    </h4>
                    <p class="mb-3">
                        Des questions sur l'utilisation ? Un problème technique ?
                        Consultez notre FAQ ou rejoignez-nous sur Discord.
                    </p>
                    <a href="faq" class="btn btn-outline-primary me-2">
                        <i class="fas fa-book"></i> FAQ
                    </a>
                    <a href="https://discord.gg/nBuZ9vJ" target="_blank" rel="noopener" class="btn btn-outline-primary">
                        <i class="fab fa-discord"></i> Discord
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>

<?php include_once 'partials/footer.php'; ?>

<?php
$scripts = ['js/scroll.js', 'js/game.js'];
include_once 'partials/scripts.php';
?>
</body>

</html>
