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
<?php include "partials/menu.php"; ?>

<main id="contenu" class="page">
    <!-- En-tête -->
    <section class="hero hero--compact">
        <div>
            <p class="eyebrow">Base de données</p>
            <h1>Livre <em>des donjons</em></h1>
            <p class="lead">Tous les donjons du jeu, avec leur boss, leur zone, leur clef et leurs succès. Cherchez par nom, boss, zone ou même succès.</p>
        </div>
    </section>

    <!-- Recherche et tri -->
    <section class="toolbar" aria-label="Recherche et tri">
        <label class="search">
            <svg class="icon" aria-hidden="true"><use href="#i-search"/></svg>
            <span class="sr-only">Rechercher un donjon</span>
            <input type="search" id="query" placeholder="Donjon, boss, zone, succès…" autocomplete="off">
        </label>

        <select id="sort-select" class="select" aria-label="Trier les donjons">
            <option value="niveau">Niveau croissant</option>
            <option value="-niveau">Niveau décroissant</option>
            <option value="donjon">Nom du donjon</option>
            <option value="boss">Nom du boss</option>
            <option value="zone">Zone</option>
        </select>

        <select id="game" class="select" aria-label="Jeu"></select>

        <button type="button" class="btn btn--ghost" data-action="export" title="Exporter les donjons affichés au format JSON">
            <svg class="icon" aria-hidden="true"><use href="#i-download"/></svg>Exporter
        </button>
    </section>

    <p class="counter" id="counter-text" aria-live="polite"></p>

    <!-- Liste des donjons -->
    <ul class="dungeons" id="notebook_ul">
        <li class="empty">Chargement des donjons…</li>
    </ul>

    <img src="img/ui/aisling.png" alt="" class="mascot">
</main>

<?php include 'partials/footer.php'; ?>

<?php
$scripts = ['js/game.js', 'js/data/donjons.js', 'js/modules/common.js', 'js/modules/livre.js', 'js/livre.js'];
include 'partials/scripts.php';
?>
</body>
</html>
