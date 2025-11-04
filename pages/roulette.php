<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Roulette à donjons - Tirage aléatoire</title>
    
    <!-- Meta tags -->
    <meta name="description" content="Tirez au sort un donjon de Dofus selon votre fourchette de niveaux. Laissez Écaflip décider de votre prochaine aventure !">
    <meta name="keywords" content="dofus, donjon, roulette, tirage, hasard, écaflip, aléatoire">
    
    <!-- Open Graph -->
    <meta property="og:title" content="Roulette à donjons - Tirage aléatoire">
    <meta property="og:description" content="Tirez au sort un donjon de Dofus selon votre fourchette de niveaux. Laissez Écaflip décider !">
    <meta property="og:image" content="img/ui/logo_ecaflip.png">
    
    <!-- Favicon -->
    <link rel="icon" href="favicon.ico" type="image/x-icon">
    
    <!-- Styles -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>

<body data-page="roulette">
    <!-- Menu de navigation -->
    <?php include "partials/menu.php"; ?>
    
    <!-- Contenu principal -->
    <div class="main-container">
        <div class="container">
            <div class="roulette-container">
                <!-- En-tête -->
                <div class="content-card text-center fade-in">
                    <h1 class="text-primary mb-3">
                        <i class="fas fa-dice"></i> Roulette à donjons
                    </h1>
                    <p class="lead text-muted mb-4">
                        Vous ne savez pas quel donjon faire en guilde ?<br>
                        Laissez <strong>Écaflip</strong> vous guider dans votre choix !
                    </p>
                    <img src="img/ui/logo_ecaflip.png" alt="Dé d'Écaflip" class="hero-logo" style="max-width: 120px;">
                </div>

                <div class="level-selection text-center slide-up">
                    <h3>
                        <i class="fas fa-sliders-h"></i>
                        Choisissez le jeu pour lequel vous voulez un donjon
                    </h3>
                    <div>
                        <select id="game" class="sort-select form-select" aria-label="Jeux">
                        </select>
                    </div>
                </div>
                
                <!-- Sélection des niveaux -->
                <div class="level-selection slide-up">
                    <h3>
                        <i class="fas fa-sliders-h"></i> 
                        Choisissez votre fourchette de niveaux
                    </h3>
                    <p class="text-muted mb-4">
                        <i class="fas fa-info-circle"></i> 
                        Sélectionnez une fourchette d'au moins <strong>10 niveaux</strong> 
                        pour obtenir un choix varié de donjons.
                    </p>
                    
                    <form id="roulette-form" novalidate>
                        <div class="row">
                            <div class="col-md-6">
                                <div class="range-group">
                                    <label for="min" class="range-label">
                                        <i class="fas fa-arrow-down text-success"></i>
                                        Niveau minimum : 
                                        <span id="min-value" class="range-value">1</span>
                                    </label>
                                    <input type="range" 
                                           name="min" 
                                           id="min" 
                                           value="1" 
                                           min="1" 
                                           max="189" 
                                           class="form-range" 
                                           aria-label="Niveau minimum">
                                </div>
                            </div>
                            
                            <div class="col-md-6">
                                <div class="range-group">
                                    <label for="max" class="range-label">
                                        <i class="fas fa-arrow-up text-danger"></i>
                                        Niveau maximum : 
                                        <span id="max-value" class="range-value">200</span>
                                    </label>
                                    <input type="range" 
                                           name="max" 
                                           id="max" 
                                           value="200" 
                                           min="11" 
                                           max="200" 
                                           class="form-range" 
                                           aria-label="Niveau maximum">
                                </div>
                            </div>
                        </div>
                        
                        <!-- Indicateur visuel de la fourchette -->
                        <div class="mt-4 p-3 bg-light rounded">
                            <div class="d-flex justify-content-between align-items-center">
                                <div class="text-center">
                                    <div class="h4 text-success mb-1" id="range-min">1</div>
                                    <small class="text-muted">Minimum</small>
                                </div>
                                <div class="text-center">
                                    <i class="fas fa-arrows-alt-h text-primary fa-2x"></i>
                                    <div class="mt-2">
                                        <span class="badge bg-primary" id="range-gap">199</span>
                                        <br><small class="text-muted">niveaux d'écart</small>
                                    </div>
                                </div>
                                <div class="text-center">
                                    <div class="h4 text-danger mb-1" id="range-max">200</div>
                                    <small class="text-muted">Maximum</small>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Bouton de tirage -->
                        <div class="text-center mt-4">
                            <button type="submit" 
                                    id="quoteButton" 
                                    class="roulette-button"
                                    aria-label="Lancer la roulette pour obtenir un donjon aléatoire">
                                <i class="fas fa-dice"></i> 
                                M'en remettre à Écaflip
                            </button>
                        </div>
                    </form>
                </div>
                
                <!-- Zone de résultat -->
                <div id="quoteContainer" class="result-container slide-up" style="display: none;">
                    <div class="result-content">
                        <div id="quoteGenius"></div>
                    </div>
                </div>
                
                <!-- Boutons d'action -->
                <div id="buttonContainer" class="action-buttons text-center"></div>
                
                <!-- Aide et conseils -->
                <div class="content-card slide-up mt-4">
                    <h4 class="text-primary mb-3">
                        <i class="fas fa-lightbulb"></i> Conseils d'utilisation
                    </h4>
                    <div class="row">
                        <div class="col-md-4 mb-3">
                            <div class="d-flex align-items-start">
                                <div class="flex-shrink-0 me-3">
                                    <i class="fas fa-users text-primary fa-2x"></i>
                                </div>
                                <div>
                                    <h6>Pour la guilde</h6>
                                    <small class="text-muted">
                                        Parfait pour choisir un donjon quand personne 
                                        n'arrive à se décider en équipe.
                                    </small>
                                </div>
                            </div>
                        </div>
                        
                        <div class="col-md-4 mb-3">
                            <div class="d-flex align-items-start">
                                <div class="flex-shrink-0 me-3">
                                    <i class="fas fa-star text-primary fa-2x"></i>
                                </div>
                                <div>
                                    <h6>Easter eggs</h6>
                                    <small class="text-muted">
                                        Écaflip vous réserve parfois des surprises ! 
                                        Il arrive qu'il vous conseille de faire autre chose...
                                    </small>
                                </div>
                            </div>
                        </div>
                        
                        <div class="col-md-4 mb-3">
                            <div class="d-flex align-items-start">
                                <div class="flex-shrink-0 me-3">
                                    <i class="fas fa-info-circle text-primary fa-2x"></i>
                                </div>
                                <div>
                                    <h6>Détails complets</h6>
                                    <small class="text-muted">
                                        Cliquez sur "Détails" pour voir les informations 
                                        complètes du donjon sélectionné.
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Liens rapides -->
                <div class="text-center mt-4">
                    <a href="livre" class="btn btn-outline-primary me-3">
                        <i class="fas fa-book"></i> Voir tous les donjons
                    </a>
                    <a href="home" class="btn btn-outline-secondary">
                        <i class="fas fa-home"></i> Retour à l'accueil
                    </a>
                </div>
            </div>
        </div>
    </div>

    <?php include_once 'partials/footer.php'; ?>


    <?php
    $scripts = ['js/game.js', 'js/data/donjons.js', 'js/modules/common.js', 'js/modules/roulette.js', 'js/roulette.js', 'js/scroll.js'];
    include_once 'partials/scripts.php';
    ?>
</body>

</html>
