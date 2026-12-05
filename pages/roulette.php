<!DOCTYPE html>
<html lang="fr">
<?php
$pageName = 'Tirage aléatoire';
$description = "Tirez au sort un donjon de Dofus selon votre fourchette de niveaux. Laissez Écaflip décider de votre prochaine aventure !";
$keywords = "dofus, donjon, roulette, tirage, hasard, écaflip, aléatoire";
$title = "Roulette à donjons - Tirage aléatoire";
include "partials/head.php";
?>
<body data-page="roulette">
<?php include "partials/menu.php"; ?>

<main id="contenu" class="page page--narrow">
    <!-- En-tête -->
    <section class="hero hero--compact">
        <div>
            <p class="eyebrow">Tirage aléatoire</p>
            <h1>M'en remettre <em>à Écaflip</em></h1>
            <p class="lead">Choisissez le jeu et la fourchette de niveaux de votre groupe, puis laissez le dieu de la chance désigner votre prochain donjon.</p>
        </div>
        <div class="hero-art">
            <div class="medallion medallion--sm">
                <div class="medallion-inner">
                    <img src="img/ui/logo_ecaflip.png" alt="" width="120" height="120">
                </div>
            </div>
        </div>
    </section>

    <!-- Réglages du tirage -->
    <form id="roulette-form" class="section card roller" novalidate>
        <div class="roller-head">
            <div>
                <p class="eyebrow">Réglages</p>
                <h2>Votre fourchette de niveaux</h2>
            </div>
            <label class="field">
                <span class="field-label">Jeu</span>
                <select id="game" class="select" aria-label="Jeu"></select>
            </label>
        </div>

        <div class="ranges">
            <div class="range-row">
                <label for="min">
                    <span class="field-label">Niveau minimum</span>
                    <span id="min-value" class="range-value">1</span>
                </label>
                <input type="range" name="min" id="min" class="range" value="1" min="1" max="189">
            </div>
            <div class="range-row">
                <label for="max">
                    <span class="field-label">Niveau maximum</span>
                    <span id="max-value" class="range-value">200</span>
                </label>
                <input type="range" name="max" id="max" class="range" value="200" min="11" max="200">
            </div>
        </div>

        <div class="span-summary" aria-live="polite">
            <div>
                <b id="range-min">1</b>
                <small>Minimum</small>
            </div>
            <div class="span-gap">
                <span class="chip chip--ok" id="range-gap">199</span>
                <small>niveaux d'écart</small>
            </div>
            <div>
                <b id="range-max">200</b>
                <small>Maximum</small>
            </div>
        </div>

        <div class="notice">
            <svg class="icon" aria-hidden="true"><use href="#i-info"/></svg>
            <p>Gardez au moins <strong>10 niveaux</strong> d'écart pour qu'Écaflip ait de quoi choisir.</p>
        </div>

        <button type="submit" id="quoteButton" class="btn btn--rose btn--lg roller-submit">
            <svg class="icon" aria-hidden="true"><use href="#i-dice"/></svg>M'en remettre à Écaflip
        </button>
    </form>

    <!-- Résultat -->
    <section id="quoteContainer" class="result" aria-live="polite" hidden>
        <div class="result-card">
            <div id="quoteGenius"></div>
            <div id="buttonContainer" class="result-actions"></div>
        </div>
    </section>

    <!-- Conseils -->
    <section class="section reveal">
        <div class="section-head">
            <p class="eyebrow">Conseils</p>
            <h2>Bien utiliser la roulette</h2>
        </div>
        <div class="tips">
            <div class="card tip">
                <span class="card-icon"><svg class="icon" aria-hidden="true"><use href="#i-users"/></svg></span>
                <div>
                    <h3>Pour la guilde</h3>
                    <p>Idéal quand personne n'arrive à se décider en équipe.</p>
                </div>
            </div>
            <div class="card tip">
                <span class="card-icon card-icon--gold"><svg class="icon" aria-hidden="true"><use href="#i-sparkle"/></svg></span>
                <div>
                    <h3>Surprises</h3>
                    <p>Écaflip est joueur : il lui arrive de vous conseiller tout autre chose…</p>
                </div>
            </div>
            <div class="card tip">
                <span class="card-icon card-icon--leaf"><svg class="icon" aria-hidden="true"><use href="#i-info"/></svg></span>
                <div>
                    <h3>Tous les détails</h3>
                    <p>Ouvrez « Détails » pour voir la zone, la position, la clef et les succès.</p>
                </div>
            </div>
        </div>
    </section>
</main>

<?php include 'partials/footer.php'; ?>

<?php
$scripts = ['js/game.js', 'js/data/donjons.js', 'js/modules/common.js', 'js/modules/roulette.js', 'js/roulette.js'];
include 'partials/scripts.php';
?>
</body>
</html>
