<!DOCTYPE html>
<html lang="fr">
<?php
$pageName = 'Page introuvable';
include "partials/head.php";
?>
<body data-page="404">
<?php include "partials/menu.php"; ?>

<main id="contenu" class="page lost">
    <div class="medallion medallion--sm">
        <div class="medallion-inner">
            <img src="img/ui/logo_ecaflip.png" alt="" width="120" height="120">
        </div>
    </div>
    <p class="eyebrow">Erreur 404</p>
    <h1>Perdu à la <em>roulette</em></h1>
    <p class="lead">Écaflip a lancé les dés… et cette page a disparu dans les limbes du hasard.</p>
    <div class="card-actions card-actions--center">
        <a href="home" class="btn btn--rose btn--lg">
            <svg class="icon" aria-hidden="true"><use href="#i-dice"/></svg>Rejouer
        </a>
        <a href="livre" class="btn btn--ghost btn--lg">
            <svg class="icon" aria-hidden="true"><use href="#i-book"/></svg>Tous les donjons
        </a>
    </div>
</main>

<?php include 'partials/footer.php'; ?>

<?php include 'partials/scripts.php'; ?>
</body>
</html>
