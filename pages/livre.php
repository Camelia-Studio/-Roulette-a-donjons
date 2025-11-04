<!DOCTYPE html>
<html lang="fr">

<?php
$pageName = 'Livre des donjons';
$description = "Base de données complète des donjons de Dofus. Recherchez, triez et consultez les détails de plus de 120 donjons.";
$keywords = "dofus, donjons, base de données, recherche, boss, niveaux, zones";
$title = "Livre des donjons - Base de données Dofus";
include "partials/head.php";
?>

<body data-page="livre">
    <!-- Menu de navigation -->
    <?php include "partials/menu.php"; ?>
    
    <!-- Contenu principal -->
    <div class="main-container">
        <div class="livre-container">
            <!-- En-tête -->
            <div class="livre-header fade-in">
                <h1 class="livre-title">
                    <i class="fas fa-book"></i> Livre des donjons
                </h1>
                <p class="lead text-muted mb-0">
                    Base de données complète des donjons de Dofus
                </p>
                <small class="text-muted">
                    <i class="fas fa-info-circle"></i>
                    Recherchez par nom, boss, zone ou même type de succès !
                </small>
            </div>
            
            <!-- Contrôles de recherche et tri -->
            <div class="livre-controls slide-up">
                <div class="d-flex flex-wrap gap-3 align-items-center">
                    <div class="flex-grow-1">
                        <div class="input-group">
                            <span class="input-group-text">
                                <i class="fas fa-search"></i>
                            </span>
                            <input type="text" 
                                   id="query" 
                                   class="search-input form-control" 
                                   placeholder="Rechercher un donjon, boss, zone, succès..."
                                   aria-label="Recherche dans les donjons">
                        </div>
                    </div>
                    
                    <div>
                        <select id="sort-select" class="sort-select form-select" aria-label="Tri des résultats">
                            <option value="niveau">
                                <i class="fas fa-sort-numeric-up"></i> Niveau croissant
                            </option>
                            <option value="-niveau">
                                <i class="fas fa-sort-numeric-down"></i> Niveau décroissant
                            </option>
                            <option value="donjon">
                                <i class="fas fa-sort-alpha-up"></i> Nom du donjon
                            </option>
                            <option value="boss">
                                <i class="fas fa-crown"></i> Nom du boss
                            </option>
                            <option value="zone">
                                <i class="fas fa-map"></i> Zone
                            </option>
                        </select>
                    </div>

                    <div>
                        <select id="game" class="sort-select form-select" aria-label="Jeux">
                        </select>
                    </div>
                    
                    <div>
                        <button class="btn btn-outline-secondary" 
                                onclick="Livre.clearSearch()" 
                                title="Effacer la recherche"
                                aria-label="Effacer la recherche">
                            <i class="fas fa-eraser"></i>
                        </button>
                    </div>
                </div>
            </div>
            
            <!-- Liste des donjons -->
            <div class="donjons-list slide-up">
                <div class="donjons-grid" id="notebook_ul">
                    <!-- Loading state -->
                    <div class="text-center py-5">
                        <div class="spinner mb-3"></div>
                        <p class="text-muted">Chargement des donjons...</p>
                    </div>
                </div>
            
            <!-- Actions rapides -->
            <div class="text-center mt-4">
                <div class="btn-group" role="group" aria-label="Actions rapides">
                    <button type="button" 
                            class="btn btn-outline-primary" 
                            onclick="Livre.exportData()"
                            title="Exporter les données filtrées au format JSON">
                        <i class="fas fa-download"></i> Exporter
                    </button>
                    <a href="roulette" class="btn btn-primary">
                        <i class="fas fa-dice"></i> Tirage aléatoire
                    </a>
                    <a href="faq" class="btn btn-outline-secondary">
                        <i class="fas fa-question-circle"></i> Aide
                    </a>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Image Aisling (mascotte) -->
    <div class="position-fixed" style="bottom: 20px; right: 20px; z-index: 100;">
        <img src="img/ui/aisling.png"
             alt="Aisling - Mascotte" 
             class="img-fluid d-none d-lg-block" 
             style="max-width: 100px; opacity: 0.7; transition: opacity 0.3s ease;"
             onmouseover="this.style.opacity='1'"
             onmouseout="this.style.opacity='0.7'"
             onerror="this.style.display='none'">
    </div>
    </div>

        <?php include_once 'partials/footer.php'; ?>

        <?php
        $scripts = ['js/game.js', 'js/data/donjons.js', 'js/modules/common.js', 'js/modules/livre.js', 'js/livre.js', 'js/scroll.js'];
        include_once 'partials/scripts.php';
        ?>
</body>

</html>
