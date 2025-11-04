<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Soutenir le projet - Roulette à donjons</title>
    
    <!-- Meta tags -->
    <meta name="description" content="Soutenez le développement de la Roulette à donjons et les projets de Camélia Studio. Découvrez comment nous aider.">
    <meta name="keywords" content="soutenir, don, camélia studio, bénévole, gratuit, open source">
    
    <!-- Favicon -->
    <link rel="icon" href="favicon.ico" type="image/x-icon">
    
    <!-- Styles -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>

<body data-page="soutenir">
    <!-- Menu de navigation -->
    <?php include 'partials/menu.php' ?>
    
    <!-- Contenu principal -->
    <div class="main-container">
        <div class="container">
            <!-- En-tête -->
            <div class="content-card text-center fade-in">
                <h1 class="text-primary mb-3">
                    <i class="fas fa-heart"></i> Soutenir le projet
                </h1>
                <p class="lead text-muted">
                    Aidez-nous à maintenir et améliorer la Roulette à donjons
                </p>
                <div class="mt-3">
                    <img src="img/ui/lingot.png" alt="Lingot Dofus" class="img-fluid" style="max-width: 100px;"
                         onerror="this.style.display='none'">
                </div>
            </div>
            
            <!-- Philosophie du projet -->
            <div class="content-card slide-up">
                <div class="row align-items-center">
                    <div class="col-lg-8">
                        <h2 class="text-primary mb-4">
                            <i class="fas fa-gift"></i> Un projet libre et gratuit
                        </h2>
                        <p class="mb-3">
                            Cet outil est développé <strong>bénévolement</strong> par les membres de la branche 
                            <strong>CILA</strong> de l'association <strong>Camélia Studio</strong>. 
                            Pour suivre nos principes, l'association a décidé de laisser ce projet 
                            <strong>libre, ouvert et entièrement gratuit</strong>.
                        </p>
                        <p class="mb-3">
                            Nous ne vendons rien et ne mettons aucune publicité sur nos sites ou services. 
                            L'association vit uniquement grâce aux dons de la communauté et à la passion 
                            de ses bénévoles.
                        </p>
                        <div class="alert alert-info">
                            <i class="fas fa-info-circle me-2"></i>
                            <strong>100% transparent :</strong> Tous nos projets sont open source et nos comptes 
                            sont transparents. Nous croyons en la philosophie du libre !
                        </div>
                    </div>
                    <div class="col-lg-4 text-center">
                        <div class="bg-light p-4 rounded">
                            <i class="fas fa-code-branch text-primary fa-3x mb-3"></i>
                            <h5>Open Source</h5>
                            <p class="small text-muted mb-3">
                                Code source entièrement libre et accessible à tous
                            </p>
                            <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" 
                               target="_blank" rel="noopener" 
                               class="btn btn-outline-primary btn-sm">
                                <i class="fab fa-git-alt"></i> Voir le code
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Comment soutenir -->
            <div class="content-card slide-up">
                <h2 class="text-primary mb-4">
                    <i class="fas fa-hands-helping"></i> Comment nous soutenir ?
                </h2>
                
                <div class="row">
                    <div class="col-lg-6 mb-4">
                        <div class="bg-light p-4 rounded h-100">
                            <div class="text-center mb-3">
                                <i class="fas fa-euro-sign text-success fa-3x"></i>
                            </div>
                            <h5 class="text-center text-success mb-3">Don financier</h5>
                            <p class="text-center text-muted mb-4">
                                Soutenez financièrement l'association Camélia Studio 
                                via notre page Tipeee sécurisée.
                            </p>
                            
                            <div class="text-center mb-3">
                                <a href="https://fr.tipeee.com/asso-camelia" 
                                   target="_blank" rel="noopener" 
                                   class="btn btn-success btn-lg">
                                    <i class="fas fa-heart"></i> Faire un don sur Tipeee
                                </a>
                            </div>
                            
                            <div class="alert alert-success">
                                <small>
                                    <i class="fas fa-shield-alt me-1"></i>
                                    <strong>Sécurisé :</strong> Tipeee est une plateforme française 
                                    sécurisée et reconnue pour le financement participatif.
                                </small>
                            </div>
                        </div>
                    </div>
                    
                    <div class="col-lg-6 mb-4">
                        <div class="bg-light p-4 rounded h-100">
                            <div class="text-center mb-3">
                                <i class="fas fa-share-alt text-primary fa-3x"></i>
                            </div>
                            <h5 class="text-center text-primary mb-3">Partage & Promotion</h5>
                            <p class="text-center text-muted mb-4">
                                Aidez-nous en faisant connaître l'outil ! 
                                C'est gratuit et très efficace.
                            </p>
                            
                            <div class="d-grid gap-2">
                                <button class="btn btn-outline-primary" onclick="shareProject()">
                                    <i class="fas fa-share"></i> Partager l'outil
                                </button>
                                <a href="https://discord.gg/nBuZ9vJ" target="_blank" rel="noopener" class="btn btn-outline-primary">
                                    <i class="fab fa-discord"></i> Rejoindre Discord
                                </a>
                                <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" target="_blank" rel="noopener" class="btn btn-outline-primary">
                                    <i class="fas fa-star"></i> Star sur Gitea
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Autres moyens d'aide -->
                <div class="row mt-4">
                    <div class="col-md-4 mb-3">
                        <div class="text-center p-3 border rounded h-100">
                            <i class="fas fa-code text-info fa-2x mb-2"></i>
                            <h6 class="text-info">Contribuer au code</h6>
                            <p class="small text-muted mb-3">
                                Développeurs, aidez-nous à améliorer l'outil !
                            </p>
                            <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" 
                               target="_blank" rel="noopener" 
                               class="btn btn-outline-info btn-sm">
                                <i class="fab fa-git-alt"></i> Contribuer
                            </a>
                        </div>
                    </div>
                    
                    <div class="col-md-4 mb-3">
                        <div class="text-center p-3 border rounded h-100">
                            <i class="fas fa-bug text-warning fa-2x mb-2"></i>
                            <h6 class="text-warning">Signaler des bugs</h6>
                            <p class="small text-muted mb-3">
                                Aidez-nous à améliorer la qualité de l'outil.
                            </p>
                            <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/issues" 
                               target="_blank" rel="noopener" 
                               class="btn btn-outline-warning btn-sm">
                                <i class="fas fa-bug"></i> Signaler
                            </a>
                        </div>
                    </div>
                    
                    <div class="col-md-4 mb-3">
                        <div class="text-center p-3 border rounded h-100">
                            <i class="fas fa-comments text-success fa-2x mb-2"></i>
                            <h6 class="text-success">Feedback & Idées</h6>
                            <p class="small text-muted mb-3">
                                Partagez vos idées d'amélioration avec nous.
                            </p>
                            <a href="https://discord.gg/nBuZ9vJ" 
                               target="_blank" rel="noopener" 
                               class="btn btn-outline-success btn-sm">
                                <i class="fab fa-discord"></i> Discuter
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Remerciements -->
            <div class="content-card slide-up">
                <div class="text-center">
                    <h2 class="text-primary mb-4">
                        <i class="fas fa-heart"></i> Merci à nos soutiens !
                    </h2>
                    <p class="lead text-muted mb-4">
                        Un grand merci à toutes & tous pour votre bienveillance et votre générosité.
                    </p>
                    
                    <div class="row justify-content-center">
                        <div class="col-md-8">
                            <div class="bg-light p-4 rounded">
                                <p class="mb-3">
                                    <strong>Grâce à vous :</strong>
                                </p>
                                <div class="row text-center">
                                    <div class="col-6 col-md-3 mb-2">
                                        <div class="h5 text-primary">100%</div>
                                        <small class="text-muted">Gratuit</small>
                                    </div>
                                    <div class="col-6 col-md-3 mb-2">
                                        <div class="h5 text-success">24/7</div>
                                        <small class="text-muted">Disponible</small>
                                    </div>
                                    <div class="col-6 col-md-3 mb-2">
                                        <div class="h5 text-info">0</div>
                                        <small class="text-muted">Publicité</small>
                                    </div>
                                    <div class="col-6 col-md-3 mb-2">
                                        <div class="h5 text-warning">∞</div>
                                        <small class="text-muted">Améliorations</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="mt-4">
                        <a href="https://fr.tipeee.com/asso-camelia" 
                           target="_blank" rel="noopener" 
                           class="btn btn-success btn-lg me-3">
                            <i class="fas fa-heart"></i> Nous soutenir
                        </a>
                        <a href="roulette" class="btn btn-primary btn-lg">
                            <i class="fas fa-dice"></i> Utiliser l'outil
                        </a>
                    </div>
                </div>
            </div>
            
            <!-- Navigation -->
            <div class="text-center mt-4">
                <div class="btn-group" role="group">
                    <a href="home" class="btn btn-outline-secondary">
                        <i class="fas fa-home"></i> Accueil
                    </a>
                    <a href="infos" class="btn btn-outline-primary">
                        <i class="fas fa-info-circle"></i> Plus d'infos
                    </a>
                    <a href="faq" class="btn btn-outline-primary">
                        <i class="fas fa-question-circle"></i> FAQ
                    </a>
                </div>
            </div>
        </div>
    </div>

    <?php include_once 'partials/footer.php'; ?>

    <?php
    $scripts = ['js/soutenir.js', 'js/scroll.js'];
    include_once 'partials/scripts.php';
    ?>
</body>

</html>
