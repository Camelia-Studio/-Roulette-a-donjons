<!DOCTYPE html>
<html lang="fr">
<?php
$pageName = 'Livre des donjons';
$description = "Base de données des donjons de Dofus et de Wakfu. Recherchez, triez et consultez les détails de plus de 220 donjons.";
$keywords = "dofus, wakfu, donjons, base de données, recherche, boss, niveaux, zones";
$title = "Livre des donjons - Base de données Dofus et Wakfu";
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
            <p class="lead">Tous les donjons du jeu, avec leur boss, leur zone, leur clef et leurs succès. Cherchez par nom, boss, zone ou même succès, et cochez ceux que vous avez déjà faits.</p>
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

        <fieldset class="level-filter">
            <legend class="sr-only">Niveaux</legend>
            <span aria-hidden="true">Niv.</span>
            <input type="number" id="level-min" min="1" max="200" inputmode="numeric" placeholder="1" aria-label="Niveau minimum">
            <span aria-hidden="true">à</span>
            <input type="number" id="level-max" min="1" max="200" inputmode="numeric" placeholder="200" aria-label="Niveau maximum">
        </fieldset>

        <select id="status-select" class="select" aria-label="Filtrer par progression">
            <option value="all">Tous</option>
            <option value="todo">À faire</option>
            <option value="done">Faits</option>
        </select>

        <select id="game" class="select" aria-label="Jeu"></select>

        <button type="button" class="btn btn--ghost" data-action="export" title="Exporter les donjons affichés au format JSON">
            <svg class="icon" aria-hidden="true"><use href="#i-download"/></svg>Exporter
        </button>
    </section>

    <p class="counter" id="counter-text" aria-live="polite"></p>

    <!-- Liste des donjons, regroupée par tranche de niveaux ou par zone selon le tri -->
    <div id="notebook" class="notebook">
        <p class="empty">Chargement des donjons…</p>
    </div>

    <img src="img/ui/aisling.png" alt="" class="mascot">
</main>

<?php include 'partials/footer.php'; ?>

<?php
$scripts = ['js/game.js', 'js/data/donjons.js', 'js/modules/core.js', 'js/modules/store.js', 'js/modules/common.js', 'js/modules/livre.js', 'js/livre.js'];
include 'partials/scripts.php';
?>
</body>
</html>
