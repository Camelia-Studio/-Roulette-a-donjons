<!DOCTYPE html>
<html lang="fr">

<!--<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>FAQ - Roulette à donjons</title>

    <meta name="description" content="Foire aux questions de la Roulette à donjons : solutions aux problèmes courants, aide à l'utilisation et support technique.">
    <meta name="keywords" content="faq, aide, support, problèmes, javascript, mobile, responsive">

    <link rel="icon" href="/index.php" type="image/x-icon">


</head>-->

<?php
include "partials/head.php";
?>
<body data-page="faq">
    <!-- Menu de navigation -->
    <?php include "partials/menu.php"; ?>
    
    <!-- Contenu principal -->
    <div class="main-container">
        <div class="container">
            <!-- En-tête -->
            <div class="content-card text-center fade-in">
                <h1 class="text-primary mb-3">
                    <i class="fas fa-question-circle"></i> Foire aux questions
                </h1>
                <p class="lead text-muted">
                    Solutions aux problèmes les plus fréquents et aide à l'utilisation
                </p>
                <div class="mt-3">
                    <img src="img/ui/logo_ecaflip.png" alt="Écaflip" class="img-fluid" style="max-width: 100px;"
                         onerror="this.style.display='none'">
                </div>
            </div>
            
            <!-- Recherche dans la FAQ -->
            <div class="content-card slide-up">
                <div class="input-group">
                    <span class="input-group-text">
                        <i class="fas fa-search"></i>
                    </span>
                    <input type="text" 
                           id="faq-search" 
                           class="form-control" 
                           placeholder="Rechercher dans la FAQ..."
                           aria-label="Recherche dans la FAQ">
                </div>
            </div>
            
            <!-- FAQ - Problèmes techniques -->
            <div class="content-card slide-up faq-category" data-category="technique">
                <h2 class="text-primary mb-4">
                    <i class="fas fa-cog"></i> Problèmes techniques
                </h2>
                
                <div class="accordion" id="accordionTechnique">
                    <div class="accordion-item faq-item" data-keywords="bouton donjon affichage javascript">
                        <h3 class="accordion-header" id="headingTech1">
                            <button class="accordion-button collapsed" type="button" 
                                    data-bs-toggle="collapse" data-bs-target="#collapseTech1">
                                <i class="fas fa-exclamation-triangle text-warning me-2"></i>
                                J'ai cliqué sur le bouton, mais aucun donjon ne s'affiche, pourquoi ?
                            </button>
                        </h3>
                        <div id="collapseTech1" class="accordion-collapse collapse" data-bs-parent="#accordionTechnique">
                            <div class="accordion-body">
                                <p><strong>Causes possibles :</strong></p>
                                <div class="row">
                                    <div class="col-md-6">
                                        <h6 class="text-primary">1. Fourchette de niveaux trop petite</h6>
                                        <p class="small">
                                            La fourchette de niveaux que vous avez choisie est probablement trop petite 
                                            et aucun donjon n'est contenu dans cet intervalle. 
                                            <strong>Solution :</strong> Élargissez votre fourchette à au moins 10 niveaux.
                                        </p>
                                    </div>
                                    <div class="col-md-6">
                                        <h6 class="text-primary">2. JavaScript désactivé</h6>
                                        <p class="small">
                                            Le site utilise JavaScript pour fonctionner. Vérifiez que votre navigateur 
                                            autorise bien l'utilisation de JavaScript et que votre bloqueur de publicités 
                                            ne bloque pas les scripts (il n'y a aucune publicité chez nous !).
                                        </p>
                                    </div>
                                </div>
                                <div class="alert alert-info mt-3">
                                    <strong>Note v3 :</strong> Depuis la version 3, l'outil n'utilise plus de dépendances 
                                    externes, ce qui réduit considérablement les problèmes de compatibilité.
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="accordion-item faq-item" data-keywords="mobile tablette affichage responsive design">
                        <h3 class="accordion-header" id="headingTech2">
                            <button class="accordion-button collapsed" type="button" 
                                    data-bs-toggle="collapse" data-bs-target="#collapseTech2">
                                <i class="fas fa-mobile-alt text-success me-2"></i>
                                L'outil fonctionne-t-il sur mobile et tablette ?
                            </button>
                        </h3>
                        <div id="collapseTech2" class="accordion-collapse collapse" data-bs-parent="#accordionTechnique">
                            <div class="accordion-body">
                                <div class="alert alert-success">
                                    <h6 class="alert-heading">
                                        <i class="fas fa-check-circle"></i> Bonne nouvelle !
                                    </h6>
                                    <p class="mb-0">
                                        Depuis la <strong>version 3.0</strong>, notre outil est entièrement optimisé 
                                        pour une utilisation sur smartphones et tablettes. L'interface s'adapte 
                                        automatiquement à la taille de votre écran.
                                    </p>
                                </div>
                                
                                <div class="row mt-3">
                                    <div class="col-md-4 text-center">
                                        <i class="fas fa-mobile-alt fa-2x text-success mb-2"></i>
                                        <h6>Smartphones</h6>
                                        <p class="small text-muted">Interface tactile optimisée</p>
                                    </div>
                                    <div class="col-md-4 text-center">
                                        <i class="fas fa-tablet-alt fa-2x text-info mb-2"></i>
                                        <h6>Tablettes</h6>
                                        <p class="small text-muted">Affichage adaptatif</p>
                                    </div>
                                    <div class="col-md-4 text-center">
                                        <i class="fas fa-desktop fa-2x text-primary mb-2"></i>
                                        <h6>Ordinateurs</h6>
                                        <p class="small text-muted">Expérience complète</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="accordion-item faq-item" data-keywords="lent chargement performance">
                        <h3 class="accordion-header" id="headingTech3">
                            <button class="accordion-button collapsed" type="button" 
                                    data-bs-toggle="collapse" data-bs-target="#collapseTech3">
                                <i class="fas fa-clock text-warning me-2"></i>
                                Le site est lent à charger, que faire ?
                            </button>
                        </h3>
                        <div id="collapseTech3" class="accordion-collapse collapse" data-bs-parent="#accordionTechnique">
                            <div class="accordion-body">
                                <p><strong>Solutions :</strong></p>
                                <ul>
                                    <li><strong>Videz le cache de votre navigateur</strong> (Ctrl+F5 sur PC, Cmd+R sur Mac)</li>
                                    <li><strong>Vérifiez votre connexion internet</strong></li>
                                    <li><strong>Essayez un autre navigateur</strong> (Chrome, Firefox, Safari, Edge)</li>
                                    <li><strong>Désactivez temporairement vos extensions</strong> de navigateur</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- FAQ - Utilisation -->
            <div class="content-card slide-up faq-category" data-category="utilisation">
                <h2 class="text-primary mb-4">
                    <i class="fas fa-user"></i> Utilisation de l'outil
                </h2>
                
                <div class="accordion" id="accordionUtilisation">
                    <div class="accordion-item faq-item" data-keywords="easter egg donjon événementiel nowel vulkania">
                        <h3 class="accordion-header" id="headingUse1">
                            <button class="accordion-button collapsed" type="button" 
                                    data-bs-toggle="collapse" data-bs-target="#collapseUse1">
                                <i class="fas fa-calendar-times text-danger me-2"></i>
                                Je ne tombe jamais sur les donjons événementiels, est-ce normal ?
                            </button>
                        </h3>
                        <div id="collapseUse1" class="accordion-collapse collapse" data-bs-parent="#accordionUtilisation">
                            <div class="accordion-body">
                                <p><strong>Oui, c'est tout à fait normal !</strong></p>
                                <p>
                                    Nous avons fait le choix de ne pas intégrer les donjons qui ne sont pas 
                                    accessibles tout au long de l'année à notre base de données. 
                                    Cela inclut par exemple :
                                </p>
                                <ul>
                                    <li>Les donjons de Nowel</li>
                                    <li>Les donjons de Vulkania</li>
                                    <li>Autres événements temporaires</li>
                                </ul>
                                <p class="text-muted">
                                    <strong>Note :</strong> Nous voulons éviter de proposer des donjons 
                                    inaccessibles au moment où vous utilisez l'outil.
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="accordion-item faq-item" data-keywords="recherche livre tri filtre">
                        <h3 class="accordion-header" id="headingUse3">
                            <button class="accordion-button collapsed" type="button" 
                                    data-bs-toggle="collapse" data-bs-target="#collapseUse3">
                                <i class="fas fa-search text-info me-2"></i>
                                Comment utiliser la recherche dans le livre des donjons ?
                            </button>
                        </h3>
                        <div id="collapseUse3" class="accordion-collapse collapse" data-bs-parent="#accordionUtilisation">
                            <div class="accordion-body">
                                <p><strong>La recherche v3 est très puissante !</strong></p>
                                
                                <div class="row">
                                    <div class="col-md-6">
                                        <h6 class="text-primary">Champs de recherche</h6>
                                        <ul class="small">
                                            <li>Nom du donjon</li>
                                            <li>Nom du boss</li>
                                            <li>Zone géographique</li>
                                            <li>Position sur la carte</li>
                                            <li>Type de clef</li>
                                            <li>Succès associés</li>
                                            <li>Niveau</li>
                                        </ul>
                                    </div>
                                    <div class="col-md-6">
                                        <h6 class="text-primary">Exemples de recherche</h6>
                                        <ul class="small">
                                            <li><code>frigost</code> - Tous les donjons de Frigost</li>
                                            <li><code>scarafeuille</code> - Donjon des Scarafeuilles</li>
                                            <li><code>100</code> - Tous les donjons niveau 100</li>
                                            <li><code>blitzkrieg</code> - Donjons avec ce succès</li>
                                        </ul>
                                    </div>
                                </div>
                                
                                <div class="alert alert-info mt-3">
                                    <strong>Astuce :</strong> Utilisez <kbd>Ctrl</kbd> + <kbd>K</kbd> pour accéder 
                                    rapidement au champ de recherche !
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- FAQ - Contribution -->
            <div class="content-card slide-up faq-category" data-category="contribution">
                <h2 class="text-primary mb-4">
                    <i class="fas fa-hands-helping"></i> Contribution et support
                </h2>
                
                <div class="accordion" id="accordionContribution">
                    <div class="accordion-item faq-item" data-keywords="aider projet contribuer développement">
                        <h3 class="accordion-header" id="headingCont1">
                            <button class="accordion-button collapsed" type="button" 
                                    data-bs-toggle="collapse" data-bs-target="#collapseCont1">
                                <i class="fas fa-heart text-danger me-2"></i>
                                Je souhaite aider le projet, comment puis-je le faire ?
                            </button>
                        </h3>
                        <div id="collapseCont1" class="accordion-collapse collapse" data-bs-parent="#accordionContribution">
                            <div class="accordion-body">
                                <p><strong>Il y a différentes façons de nous aider :</strong></p>
                                
                                <div class="row">
                                    <div class="col-md-6 mb-3">
                                        <div class="border rounded p-3 h-100">
                                            <h6 class="text-primary">
                                                <i class="fas fa-share-alt"></i> Partagez !
                                            </h6>
                                            <p class="small mb-0">
                                                Partagez le projet à votre entourage, votre guilde et vos amis ! 
                                                C'est le meilleur moyen de nous aider.
                                            </p>
                                        </div>
                                    </div>
                                    
                                    <div class="col-md-6 mb-3">
                                        <div class="border rounded p-3 h-100">
                                            <h6 class="text-primary">
                                                <i class="fab fa-discord"></i> Rejoignez-nous
                                            </h6>
                                            <p class="small mb-2">
                                                Venez <a href="https://discord.gg/nBuZ9vJ" target="_blank">sur Discord</a> 
                                                discuter avec nous des améliorations et des bogues.
                                            </p>
                                            <a href="https://discord.gg/nBuZ9vJ" target="_blank" class="btn btn-outline-primary btn-sm">
                                                <i class="fab fa-discord"></i> Rejoindre
                                            </a>
                                        </div>
                                    </div>
                                    
                                    <div class="col-md-6 mb-3">
                                        <div class="border rounded p-3 h-100">
                                            <h6 class="text-primary">
                                                <i class="fas fa-code"></i> Développez
                                            </h6>
                                            <p class="small mb-2">
                                                Aidez directement au développement via notre 
                                                <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" target="_blank">Gitea</a>. 
                                                Technologies : HTML, CSS, JavaScript.
                                            </p>
                                            <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" 
                                               target="_blank" class="btn btn-outline-primary btn-sm">
                                                <i class="fab fa-git-alt"></i> Contribuer
                                            </a>
                                        </div>
                                    </div>
                                    
                                    <div class="col-md-6 mb-3">
                                        <div class="border rounded p-3 h-100">
                                            <h6 class="text-primary">
                                                <i class="fas fa-donate"></i> Soutenez
                                            </h6>
                                            <p class="small mb-2">
                                                Soutenez financièrement notre association 
                                                <strong>Camélia Studio</strong> sur Tipeee pour l'hébergement et le développement.
                                            </p>
                                            <a href="/soutenir" class="btn btn-outline-primary btn-sm">
                                                <i class="fas fa-heart"></i> Soutenir
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="accordion-item faq-item" data-keywords="bug problème signaler ticket">
                        <h3 class="accordion-header" id="headingCont2">
                            <button class="accordion-button collapsed" type="button" 
                                    data-bs-toggle="collapse" data-bs-target="#collapseCont2">
                                <i class="fas fa-bug text-warning me-2"></i>
                                Comment signaler un bug ou proposer une amélioration ?
                            </button>
                        </h3>
                        <div id="collapseCont2" class="accordion-collapse collapse" data-bs-parent="#accordionContribution">
                            <div class="accordion-body">
                                <div class="row">
                                    <div class="col-md-6">
                                        <h6 class="text-primary">Discord (Recommandé)</h6>
                                        <p class="small">
                                            Rejoignez notre <a href="https://discord.gg/nBuZ9vJ" target="_blank">Discord</a> 
                                            pour une discussion directe et rapide avec l'équipe.
                                        </p>
                                        <a href="https://discord.gg/nBuZ9vJ" target="_blank" class="btn btn-primary btn-sm">
                                            <i class="fab fa-discord"></i> Discord
                                        </a>
                                    </div>
                                    
                                    <div class="col-md-6">
                                        <h6 class="text-primary">Gitea (Technique)</h6>
                                        <p class="small">
                                            Ouvrez un ticket sur notre 
                                            <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/issues" target="_blank">Gitea</a>
                                            pour les bugs techniques.
                                        </p>
                                        <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/issues" 
                                           target="_blank" class="btn btn-outline-primary btn-sm">
                                            <i class="fas fa-bug"></i> Ticket
                                        </a>
                                    </div>
                                </div>
                                
                                <div class="alert alert-warning mt-3">
                                    <strong>Important :</strong> Avant d'ouvrir un ticket, vérifiez qu'un sujet 
                                    similaire ne soit pas déjà ouvert pour éviter les doublons.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Section d'aide supplémentaire -->
            <div class="content-card slide-up">
                <div class="text-center">
                    <h3 class="text-primary mb-3">
                        <i class="fas fa-question-circle"></i> Votre problème n'est toujours pas résolu ?
                    </h3>
                    <p class="text-muted mb-4">
                        N'hésitez pas à nous contacter directement ! Nous sommes là pour vous aider.
                    </p>
                    
                    <div class="row justify-content-center">
                        <div class="col-md-6">
                            <div class="d-grid gap-2">
                                <a href="https://discord.gg/nBuZ9vJ" 
                                   target="_blank" rel="noopener" 
                                   class="btn btn-primary">
                                    <i class="fab fa-discord"></i> Rejoindre notre Discord
                                </a>
                                <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/issues" 
                                   target="_blank" rel="noopener" 
                                   class="btn btn-outline-primary">
                                    <i class="fas fa-bug"></i> Ouvrir un ticket sur Gitea
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Navigation -->
            <div class="text-center mt-4">
                <div class="btn-group" role="group">
                    <a href="index" class="btn btn-outline-secondary">
                        <i class="fas fa-home"></i> Accueil
                    </a>
                    <a href="roulette" class="btn btn-primary">
                        <i class="fas fa-dice"></i> Essayer la roulette
                    </a>
                    <a href="infos" class="btn btn-outline-primary">
                        <i class="fas fa-info-circle"></i> Plus d'infos
                    </a>
                </div>
            </div>
        </div>
    </div>


    <?php include_once 'partials/footer.php'; ?>

    <?php
    $scripts = ['js/faq.js', 'js/scroll.js'];
    include_once 'partials/scripts.php';
    ?>
</body>

</html>
