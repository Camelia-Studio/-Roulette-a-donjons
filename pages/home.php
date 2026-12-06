<!DOCTYPE html>
<html lang="fr">
<?php include "partials/head.php"; ?>
<body data-page="home">
<?php include "partials/menu.php"; ?>

<main id="contenu" class="page">
    <!-- En-tête -->
    <section class="hero">
        <div>
            <p class="eyebrow">Dofus · Wakfu · Tirage de donjons</p>
            <h1>Roulette <em>à donjons</em></h1>
            <p class="lead">Toute la guilde veut faire un donjon, mais personne n'arrive à choisir lequel ? Laissez Écaflip trancher : il tire au sort votre prochaine aventure dans la fourchette de niveaux de votre groupe.</p>
            <div class="hero-actions">
                <a href="roulette" class="btn btn--rose btn--lg">
                    <svg class="icon" aria-hidden="true"><use href="#i-dice"/></svg>Lancer la roulette
                </a>
                <a href="livre" class="btn btn--ghost btn--lg">
                    <svg class="icon" aria-hidden="true"><use href="#i-book"/></svg>Tous les donjons
                </a>
            </div>
        </div>
        <div class="hero-art">
            <div class="medallion">
                <div class="medallion-inner">
                    <img src="img/ui/logo_ecaflip.png" alt="Le dé d'Écaflip" width="160" height="160">
                </div>
            </div>
        </div>
    </section>

    <!-- Fonctionnalités -->
    <section class="section grid grid--3">
        <article class="card feature reveal">
            <span class="card-icon"><svg class="icon" aria-hidden="true"><use href="#i-dice"/></svg></span>
            <h3>Tirage aléatoire</h3>
            <p>Réglez la fourchette de niveaux de votre équipe : Écaflip choisit un donjon adapté, avec son boss et sa clef.</p>
            <div class="card-actions">
                <a href="roulette" class="btn btn--dark btn--sm">Essayer maintenant</a>
            </div>
        </article>
        <article class="card feature reveal">
            <span class="card-icon card-icon--gold"><svg class="icon" aria-hidden="true"><use href="#i-book"/></svg></span>
            <h3>Base complète</h3>
            <p>Plus de 220 donjons de Dofus et de Wakfu répertoriés : boss, zone, clefs, succès… Recherchez et triez comme bon vous semble.</p>
            <div class="card-actions">
                <a href="livre" class="btn btn--ghost btn--sm">Explorer le livre</a>
            </div>
        </article>
        <article class="card feature reveal">
            <span class="card-icon card-icon--leaf"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg></span>
            <h3>Partout avec vous</h3>
            <p>Ordinateur, tablette ou téléphone : l'outil s'adapte à votre écran, en thème clair comme en thème sombre.</p>
        </article>
    </section>

    <!-- Origine -->
    <section class="section card reveal">
        <div class="split">
            <div class="prose">
                <p class="eyebrow">La légende</p>
                <h2 class="title">Ne savez-vous jamais quel donjon faire ?</h2>
                <p>Vous êtes en guilde, tout le monde a envie de faire un donjon, mais personne n'arrive à se décider. Les débats s'éternisent, les idées fusent dans tous les sens…</p>
                <p><strong>Mais n'ayez crainte !</strong> Grâce à nos contacts privilégiés au sein de l'Inglorium, nous avons obtenu la bénédiction d'<strong>Écaflip</strong> pour vous proposer cet outil. Désormais, l'avis impartial du dieu de la chance sera là pour vous départager.</p>
            </div>
            <div class="split-aside">
                <img src="img/ui/eca.png" alt="" loading="lazy">
            </div>
        </div>
    </section>

    <!-- Communauté : retours des joueurs (datas/temoignages.json), les entrées sans message sont ignorées -->
    <?php
    $temoignages = json_decode(@file_get_contents(__DIR__ . '/../datas/temoignages.json') ?: '{}', true)['temoignages'] ?? [];
    $temoignages = array_values(array_filter($temoignages, fn($t) => trim($t['message'] ?? '') !== ''));
    ?>
    <?php if ($temoignages): ?>
    <?php
    // Une série d'au moins 6 cartes, affichée deux fois : la seconde prend le relais de la première
    // et le défilement boucle sans à-coup quelle que soit la largeur de l'écran.
    $serie = $temoignages;
    while (count($serie) < 6) {
        $serie = array_merge($serie, $temoignages);
    }
    ?>
    <section class="section reveal">
        <div class="section-head">
            <p class="eyebrow">Communauté</p>
            <h2>Ils ont laissé faire le hasard</h2>
            <p>Quelques retours envoyés par les joueuses et joueurs. Les vôtres sont précieux !</p>
        </div>
        <div class="marquee" style="--marquee-duration: <?= count($serie) * 7 ?>s">
            <?php foreach ([0, 1] as $copie): ?>
                <ul class="marquee-group"<?= $copie ? ' aria-hidden="true"' : '' ?>>
                    <?php foreach ($serie as $i => $temoignage): ?>
                        <?php // Les lecteurs d'écran ne lisent chaque retour qu'une fois. ?>
                        <li<?= !$copie && $i >= count($temoignages) ? ' aria-hidden="true"' : '' ?>>
                            <figure class="quote">
                                <blockquote><?= htmlspecialchars(trim($temoignage['message'])) ?></blockquote>
                                <figcaption><?= htmlspecialchars($temoignage['auteur'] ?? 'Anonyme') ?></figcaption>
                            </figure>
                        </li>
                    <?php endforeach; ?>
                </ul>
            <?php endforeach; ?>
        </div>
    </section>
    <?php endif; ?>

    <!-- À propos -->
    <section class="section card reveal">
        <div class="split">
            <div class="prose">
                <p class="eyebrow">À propos du projet</p>
                <p>Cet outil a été créé à l'origine pour <a href="https://camelia-studio.org/sufokia/" target="_blank" rel="noopener">La Compagnie de Sufokia</a>, guilde du serveur <strong>Orukam</strong>.</p>
                <p>Il est développé bénévolement par la branche <strong>CILA</strong> de l'association <strong>Camélia Studio</strong>. Nous croyons aux valeurs du libre : l'outil est entièrement gratuit et son code source est public.</p>
                <p>Projet à jour avec <span class="games-with-version"></span>.</p>
            </div>
            <div class="split-aside">
                <a href="https://camelia-studio.org" target="_blank" rel="noopener" aria-label="Site de Camélia Studio">
                    <img src="img/ui/logo_camelia.png" alt="Camélia Studio" loading="lazy">
                </a>
            </div>
        </div>
    </section>

    <!-- Appel -->
    <section class="section cta reveal">
        <p class="eyebrow">Projet bénévole</p>
        <h2>Un coup de pouce pour Écaflip ?</h2>
        <p>Une question, un souci ou l'envie de soutenir Camélia Studio : on vous attend sur Discord.</p>
        <div class="card-actions card-actions--center">
            <a href="soutenir" class="btn btn--rose">
                <svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg>Soutenir le projet
            </a>
            <a href="faq" class="btn btn--ghost">
                <svg class="icon" aria-hidden="true"><use href="#i-help"/></svg>FAQ
            </a>
            <a href="https://discord.gg/nBuZ9vJ" target="_blank" rel="noopener" class="btn btn--ghost">
                <svg class="icon" aria-hidden="true"><use href="#i-discord"/></svg>Discord
            </a>
        </div>
    </section>
</main>

<?php include 'partials/footer.php'; ?>

<?php
$scripts = ['js/game.js'];
include 'partials/scripts.php';
?>
</body>
</html>
