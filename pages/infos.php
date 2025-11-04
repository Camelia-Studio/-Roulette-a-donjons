<!DOCTYPE html>
<html lang="fr">

<?php
$pageName = 'Informations';
$description = "Informations sur le projet Roulette à donjons : équipe de développement, technologies utilisées et remerciements.";
$keywords = "camélia studio, cila, développement, dofus, open source";
include "partials/head.php";
?>

<body data-page="infos">
    <!-- Menu de navigation -->
    <?php include "partials/menu.php"; ?>
    
    <!-- Contenu principal -->
    <div class="main-container">
        <div class="container">
            <!-- En-tête -->
            <div class="content-card text-center fade-in">
                <h1 class="text-primary mb-3">
                    <i class="fas fa-info-circle"></i> Informations générales
                </h1>
                <p class="lead text-muted">
                    Tout ce que vous devez savoir sur le projet Roulette à donjons
                </p>
            </div>
            
            <!-- Origine du projet -->
            <div class="content-card slide-up">
                <h2 class="text-primary mb-4">
                    <i class="fas fa-seedling"></i> Origine du projet
                </h2>
                <div class="row align-items-center">
                    <div class="col-lg-8">
                        <p class="mb-3">
                            Cet outil a été réalisé originellement pour 
                            <a href="https://camelia-studio.org/sufokia/" 
                               target="_blank" rel="noopener" class="text-primary">
                                <strong>La Compagnie de Sufokia</strong> <i class="fas fa-external-link-alt"></i>
                            </a>, 
                            guilde du serveur <strong>Orukam</strong>, gérée par <strong>Caramel-Myrtilles</strong>.
                        </p>
                        <p class="mb-3">
                            Le projet a été développé par la branche <strong>CILA</strong> de l'association 
                            <strong>Camélia Studio</strong>. La guilde sus-nommée dépendant de la branche 
                            <strong>Alt Tab</strong> de cette même association.
                        </p>
                        <p class="mb-0">
                            Face au succès de l'outil au sein de la guilde, nous avons décidé de le rendre 
                            public pour que toute la communauté <span class="games-to-show"></span> puisse en profiter !
                        </p>
                    </div>
                    <div class="col-lg-4 text-center">
                        <img src="img/ui/logo-sufokia.png"
                             alt="La Compagnie de Sufokia" 
                             class="img-fluid"
                             style="max-width: 200px;"
                             onerror="this.style.display='none'">
                    </div>
                </div>
            </div>
            
            <!-- Équipe de développement -->
            <div class="content-card slide-up">
                <h2 class="text-primary mb-4">
                    <i class="fas fa-users"></i> Équipe de développement
                </h2>
                <div class="row">
                    <div class="col-lg-4 text-center mb-4">
                        <div class="bg-light p-4 rounded h-100">
                            <img src="img/ui/logo_camelia.png"
                                 alt="Camélia Studio" 
                                 class="img-fluid mb-3"
                                 style="max-height: 80px;"
                                 onerror="this.style.display='none'">
                            <h5 class="text-primary">Camélia Studio</h5>
                            <p class="small text-muted mb-3">
                                Association française dédiée à la promotion de la culture et l'art en France.
                            </p>
                            <a href="https://camelia-studio.org" 
                               target="_blank" rel="noopener" 
                               class="btn btn-outline-primary btn-sm">
                                <i class="fas fa-globe"></i> Site web
                            </a>
                        </div>
                    </div>
                    
                    <div class="col-lg-4 text-center mb-4">
                        <div class="bg-light p-4 rounded h-100">
                            <img src="img/ui/logo_cila.png"
                                 alt="CILA" 
                                 class="img-fluid mb-3"
                                 style="max-height: 80px;"
                                 onerror="this.style.display='none'">
                            <h5 class="text-primary">CILA</h5>
                            <p class="small text-muted mb-3">
                                Branche développement de Camélia Studio, spécialisée dans les outils web et applications.
                            </p>
                            <a href="https://cila.camelia-studio.org" 
                               target="_blank" rel="noopener" 
                               class="btn btn-outline-primary btn-sm">
                                <i class="fas fa-code"></i> Projets
                            </a>
                        </div>
                    </div>
                    
                    <div class="col-lg-4 text-center mb-4">
                        <div class="bg-light p-4 rounded h-100">
                            <img src="img/ui/logo_zaap.png"
                                 alt="Alt+Tab" 
                                 class="img-fluid mb-3"
                                 style="max-height: 80px;"
                                 onerror="this.style.display='none'">
                            <h5 class="text-primary">Alt Tab</h5>
                            <p class="small text-muted mb-3">
                                Branche jeux en ligne de Camélia Studio, regroupant guildes et communautés de jeux coopératifs.
                            </p>
                            <a href="https://camelia-studio.org/alt-tab/" 
                               target="_blank" rel="noopener" 
                               class="btn btn-outline-primary btn-sm">
                                <i class="fas fa-gamepad"></i> Communautés
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Mise à jour et versions -->
            <div class="content-card slide-up">
                <h2 class="text-primary mb-4">
                    <i class="fas fa-history"></i> Versions et mises à jour
                </h2>
                <div class="row">
                    <div class="mt-4 p-3 border-start border-primary border-3 bg-light">
                            <h6 class="text-primary mb-2">Mise à jour du contenu</h6>
                            <p class="mb-0 small">
                                Projet à jour avec la <span class="games-with-version"></span>.
                                Les données sont régulièrement mises à jour pour inclure les nouveaux donjons 
                                et modifications apportées par <span class="editors-list"></span>.
                            </p>
                        </div>
                </div>
            </div>
            
            <!-- Liens utiles -->
            <div class="content-card slide-up">
                <h2 class="text-primary mb-4">
                    <i class="fas fa-link"></i> Liens utiles
                </h2>
                <div class="row">
                    <div class="col-md-6">
                        <h5 class="mb-3">Projet</h5>
                        <ul class="list-unstyled">
                            <li class="mb-2">
                                <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" 
                                   target="_blank" rel="noopener" class="text-decoration-none">
                                    <i class="fab fa-git-alt me-2"></i> Code source sur Gitea
                                </a>
                            </li>
                            <li class="mb-2">
                                <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/activity" 
                                   target="_blank" rel="noopener" class="text-decoration-none">
                                    <i class="fas fa-chart-line me-2"></i> Activité du projet
                                </a>
                            </li>
                            <li class="mb-2">
                                <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/issues" 
                                   target="_blank" rel="noopener" class="text-decoration-none">
                                    <i class="fas fa-bug me-2"></i> Signaler un problème
                                </a>
                            </li>
                        </ul>
                    </div>
                    
                    <div class="col-md-6">
                        <h5 class="mb-3">Communauté</h5>
                        <ul class="list-unstyled">
                            <li class="mb-2">
                                <a href="https://discord.gg/nBuZ9vJ" 
                                   target="_blank" rel="noopener" class="text-decoration-none">
                                    <i class="fab fa-discord me-2"></i> Discord Camélia Studio
                                </a>
                            </li>
                            <li class="mb-2">
                                <a href="https://camelia-studio.org" 
                                   target="_blank" rel="noopener" class="text-decoration-none">
                                    <i class="fas fa-home me-2"></i> Site de l'association
                                </a>
                            </li>
                            <li class="mb-2">
                                <a href="https://cila.camelia-studio.org" 
                                   target="_blank" rel="noopener" class="text-decoration-none">
                                    <i class="fas fa-laptop-code me-2"></i> CILA - Nos projets
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <!-- Support et contact -->
            <div class="content-card slide-up">
                <h2 class="text-primary mb-4">
                    <i class="fas fa-headset"></i> Support et contact
                </h2>
                <div class="row">
                    <div class="col-lg-8">
                        <p class="mb-3">
                            En cas de soucis avec cet outil, ou si vous avez des améliorations à soumettre, 
                            merci de nous contacter de préférence 
                            <a href="https://discord.gg/nBuZ9vJ" target="_blank" rel="noopener" class="text-primary">
                                <strong>sur le Discord de Camélia Studio</strong> <i class="fab fa-discord"></i>
                            </a>.
                        </p>
                        <p class="mb-3">
                            Vous pouvez également ouvrir un ticket directement sur 
                            <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/issues" 
                               target="_blank" rel="noopener" class="text-primary">
                                <strong>notre Gitea</strong> <i class="fas fa-external-link-alt"></i>
                            </a> 
                            (pensez à bien vérifier qu'un sujet similaire ne soit pas déjà ouvert).
                        </p>
                        <div class="alert alert-info">
                            <i class="fas fa-info-circle me-2"></i>
                            <strong>Temps de réponse :</strong> Nous sommes bénévoles, donc le temps de réponse 
                            peut varier, mais nous faisons de notre mieux pour répondre rapidement !
                        </div>
                    </div>
                    <div class="col-lg-4 text-center">
                        <div class="bg-light p-4 rounded">
                            <i class="fas fa-heart text-danger fa-3x mb-3"></i>
                            <h6>Projet bénévole</h6>
                            <p class="small text-muted mb-3">
                                Développé avec passion par des bénévoles 
                                pour la communauté <span class="games-to-show"></span>
                            </p>
                            <a href="soutenir" class="btn btn-outline-primary btn-sm">
                                <i class="fas fa-donate"></i> Soutenir
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Navigation -->
            <div class="text-center mt-4">
                <div class="btn-group" role="group">
                    <a href="home" class="btn btn-outline-secondary">
                        <i class="fas fa-home"></i> Accueil
                    </a>
                    <a href="roulette" class="btn btn-primary">
                        <i class="fas fa-dice"></i> Essayer la roulette
                    </a>
                    <a href="livre" class="btn btn-outline-primary">
                        <i class="fas fa-book"></i> Voir les donjons
                    </a>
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
