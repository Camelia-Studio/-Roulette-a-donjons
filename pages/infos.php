<!DOCTYPE html>
<html lang="fr">
<?php
$pageName = 'Informations';
$description = "Informations sur le projet Roulette à donjons : équipe de développement, versions et liens utiles.";
$keywords = "camélia studio, cila, développement, dofus, open source";
include "partials/head.php";
?>
<body data-page="infos">
<?php include "partials/menu.php"; ?>

<main id="contenu" class="page">
    <!-- En-tête -->
    <section class="hero hero--compact">
        <div>
            <p class="eyebrow">Le projet</p>
            <h1>Informations <em>générales</em></h1>
            <p class="lead">D'où vient la Roulette à donjons, qui la fait vivre et comment nous joindre.</p>
        </div>
    </section>

    <!-- Origine -->
    <section class="section card reveal">
        <div class="split">
            <div class="prose">
                <p class="eyebrow">Origine du projet</p>
                <h2 class="title">Né dans une guilde</h2>
                <p>Cet outil a été réalisé à l'origine pour <a href="https://camelia-studio.org/sufokia/" target="_blank" rel="noopener">La Compagnie de Sufokia</a>, guilde du serveur <strong>Orukam</strong>, gérée par <strong>Caramel-Myrtilles</strong>.</p>
                <p>Il a été développé par la branche <strong>CILA</strong> de l'association <strong>Camélia Studio</strong>, la guilde dépendant de la branche <strong>Alt Tab</strong> de cette même association.</p>
                <p>Face à son succès au sein de la guilde, nous l'avons rendu public pour que toute la communauté <span class="games-to-show"></span> puisse en profiter !</p>
            </div>
            <div class="split-aside">
                <img src="img/ui/logo-sufokia.png" alt="La Compagnie de Sufokia" loading="lazy">
            </div>
        </div>
    </section>

    <!-- Équipe -->
    <section class="section reveal">
        <div class="section-head">
            <p class="eyebrow">Équipe</p>
            <h2>Qui fait tourner la roulette ?</h2>
        </div>
        <div class="grid grid--3">
            <article class="card org">
                <img src="img/ui/logo_camelia.png" alt="" loading="lazy">
                <h3>Camélia Studio</h3>
                <p>Association française dédiée à la promotion de la culture et de l'art en France.</p>
                <a href="https://camelia-studio.org" target="_blank" rel="noopener" class="btn btn--ghost btn--sm"><svg class="icon" aria-hidden="true"><use href="#i-globe"/></svg>Site web</a>
            </article>
            <article class="card org">
                <img src="img/ui/logo_cila.png" alt="" loading="lazy">
                <h3>CILA</h3>
                <p>Branche développement de Camélia Studio, spécialisée dans les outils web et les applications.</p>
                <a href="https://cila.camelia-studio.org" target="_blank" rel="noopener" class="btn btn--ghost btn--sm"><svg class="icon" aria-hidden="true"><use href="#i-code"/></svg>Projets</a>
            </article>
            <article class="card org">
                <img src="img/ui/logo_zaap.png" alt="" loading="lazy">
                <h3>Alt Tab</h3>
                <p>Branche jeux en ligne de Camélia Studio, qui regroupe guildes et communautés de jeux coopératifs.</p>
                <a href="https://camelia-studio.org/alt-tab/" target="_blank" rel="noopener" class="btn btn--ghost btn--sm"><svg class="icon" aria-hidden="true"><use href="#i-gamepad"/></svg>Communautés</a>
            </article>
        </div>
    </section>

    <!-- Sources et remerciements -->
    <section class="section reveal">
        <div class="section-head">
            <p class="eyebrow">Sources et remerciements</p>
            <h2>Merci à ceux qui partagent leurs données</h2>
            <p class="lead">La roulette s'appuie sur le travail de projets communautaires qui rendent leurs données disponibles. Sans eux, pas de tirage !</p>
        </div>
        <div class="grid grid--3">
            <article class="card feature">
                <span class="card-icon"><svg class="icon" aria-hidden="true"><use href="#i-book"/></svg></span>
                <h3>DofusDB</h3>
                <p>Encyclopédie de Dofus : son API fournit les donjons, boss, clefs, positions et succès de la partie Dofus.</p>
                <p><strong>Données issues de DofusDB. Utilisation soumise à la <a href="https://api.dofusdb.fr/" target="_blank" rel="noopener">LPNC-IA 1.0</a>.</strong></p>
                <div class="card-actions">
                    <a href="https://dofusdb.fr" target="_blank" rel="noopener" class="btn btn--ghost btn--sm"><svg class="icon" aria-hidden="true"><use href="#i-globe"/></svg>dofusdb.fr</a>
                </div>
            </article>
            <article class="card feature">
                <span class="card-icon card-icon--gold"><svg class="icon" aria-hidden="true"><use href="#i-gift"/></svg></span>
                <h3>wakassets</h3>
                <p>Données et ressources de Wakfu partagées par Vertylo : noms, niveaux et illustrations des boss de la partie Wakfu.</p>
                <div class="card-actions">
                    <a href="https://github.com/Vertylo/wakassets" target="_blank" rel="noopener" class="btn btn--ghost btn--sm"><svg class="icon" aria-hidden="true"><use href="#i-git"/></svg>GitHub</a>
                </div>
            </article>
            <article class="card feature">
                <span class="card-icon card-icon--ink"><svg class="icon" aria-hidden="true"><use href="#i-gamepad"/></svg></span>
                <h3>Ankama Games</h3>
                <p>Créateur de Dofus et de Wakfu. Les noms et illustrations des jeux lui appartiennent ; la Roulette à donjons est un projet de fans non officiel.</p>
                <div class="card-actions">
                    <a href="https://www.ankama.com" target="_blank" rel="noopener" class="btn btn--ghost btn--sm"><svg class="icon" aria-hidden="true"><use href="#i-globe"/></svg>ankama.com</a>
                </div>
            </article>
        </div>
    </section>

    <!-- Versions -->
    <section class="section reveal">
        <div class="notice notice--ok">
            <svg class="icon" aria-hidden="true"><use href="#i-clock"/></svg>
            <p><strong>Mise à jour du contenu :</strong> projet à jour avec <span class="games-with-version"></span>. Les données sont régulièrement mises à jour pour inclure les nouveaux donjons et modifications apportées par <span class="editors-list"></span>.</p>
        </div>
    </section>

    <!-- Liens & contact -->
    <section class="section grid grid--2 reveal">
        <article class="card">
            <p class="eyebrow">Liens utiles</p>
            <div class="grid grid--2 links-grid">
                <div>
                    <h3>Projet</h3>
                    <ul class="links">
                        <li><a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-git"/></svg>Code source</a></li>
                        <li><a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/activity" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-clock"/></svg>Activité</a></li>
                        <li><a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/issues" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-bug"/></svg>Signaler un problème</a></li>
                    </ul>
                </div>
                <div>
                    <h3>Communauté</h3>
                    <ul class="links">
                        <li><a href="https://discord.gg/nBuZ9vJ" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-discord"/></svg>Discord</a></li>
                        <li><a href="https://camelia-studio.org" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-globe"/></svg>L'association</a></li>
                        <li><a href="https://cila.camelia-studio.org" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-code"/></svg>Projets de la CILA</a></li>
                    </ul>
                </div>
            </div>
        </article>

        <article class="card prose">
            <p class="eyebrow">Support et contact</p>
            <p>Un souci avec l'outil ou une amélioration à proposer ? Contactez-nous de préférence <a href="https://discord.gg/nBuZ9vJ" target="_blank" rel="noopener">sur le Discord de Camélia Studio</a>.</p>
            <p>Vous pouvez aussi ouvrir un ticket sur <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/issues" target="_blank" rel="noopener">notre Gitea</a> (vérifiez d'abord qu'un sujet similaire n'existe pas déjà).</p>
            <div class="notice">
                <svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg>
                <p><strong>Projet bénévole :</strong> le temps de réponse peut varier, mais nous faisons de notre mieux pour répondre vite !</p>
            </div>
        </article>
    </section>
</main>

<?php include 'partials/footer.php'; ?>

<?php
$scripts = ['js/game.js'];
include 'partials/scripts.php';
?>
</body>
</html>
