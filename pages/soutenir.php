<!DOCTYPE html>
<html lang="fr">
<?php
$pageName = 'Soutenir le projet';
$description = "Soutenez le développement de la Roulette à donjons et les projets de Camélia Studio. Découvrez comment nous aider.";
$keywords = "soutenir, don, camélia studio, bénévole, gratuit, open source";
include "partials/head.php";
?>
<body data-page="soutenir">
<?php include "partials/menu.php"; ?>

<main id="contenu" class="page">
    <!-- En-tête -->
    <section class="hero hero--compact">
        <div>
            <p class="eyebrow">Projet bénévole</p>
            <h1>Soutenir <em>le projet</em></h1>
            <p class="lead">La Roulette à donjons est libre, gratuite et sans publicité. Voici comment nous aider à la faire vivre.</p>
            <div class="hero-actions">
                <a href="https://fr.tipeee.com/asso-camelia" target="_blank" rel="noopener" class="btn btn--rose btn--lg">
                    <svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg>Faire un don sur Tipeee
                </a>
            </div>
        </div>
        <div class="hero-art">
            <div class="medallion medallion--sm">
                <div class="medallion-inner">
                    <img src="img/ui/lingot.png" alt="" width="120" height="120">
                </div>
            </div>
        </div>
    </section>

    <!-- Chiffres -->
    <section class="section stats reveal" aria-label="La roulette en chiffres">
        <div class="stat"><b>100 %</b><span>Gratuit</span></div>
        <div class="stat"><b>24/7</b><span>Disponible</span></div>
        <div class="stat"><b>0</b><span>Publicité</span></div>
        <div class="stat"><b>∞</b><span>Améliorations</span></div>
    </section>

    <!-- Philosophie -->
    <section class="section card reveal">
        <div class="split">
            <div class="prose">
                <p class="eyebrow">Notre philosophie</p>
                <h2 class="title">Un projet libre et gratuit</h2>
                <p>Cet outil est développé <strong>bénévolement</strong> par les membres de la branche <strong>CILA</strong> de l'association <strong>Camélia Studio</strong>. Fidèle à ses principes, l'association a choisi de le laisser <strong>libre, ouvert et entièrement gratuit</strong>.</p>
                <p>Nous ne vendons rien et ne mettons aucune publicité sur nos sites ou services : l'association vit uniquement grâce aux dons de la communauté et à la passion de ses bénévoles.</p>
                <div class="notice">
                    <svg class="icon" aria-hidden="true"><use href="#i-code"/></svg>
                    <p><strong>100 % transparent :</strong> nos projets sont open source. <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" target="_blank" rel="noopener">Voir le code</a></p>
                </div>
            </div>
            <div class="split-aside">
                <img src="img/ui/logo_camelia.png" alt="Camélia Studio" loading="lazy">
            </div>
        </div>
    </section>

    <!-- Comment soutenir -->
    <section class="section reveal">
        <div class="section-head">
            <p class="eyebrow">Comment nous aider</p>
            <h2>Chaque coup de pouce compte</h2>
        </div>
        <div class="grid grid--2">
            <article class="card feature">
                <span class="card-icon"><svg class="icon" aria-hidden="true"><use href="#i-gift"/></svg></span>
                <h3>Don financier</h3>
                <p>Soutenez l'association Camélia Studio via Tipeee, plateforme française sécurisée de financement participatif. Vos dons couvrent l'hébergement et le développement.</p>
                <div class="card-actions">
                    <a href="https://fr.tipeee.com/asso-camelia" target="_blank" rel="noopener" class="btn btn--rose btn--sm"><svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg>Faire un don</a>
                </div>
            </article>
            <article class="card feature">
                <span class="card-icon card-icon--gold"><svg class="icon" aria-hidden="true"><use href="#i-share"/></svg></span>
                <h3>Partage et promotion</h3>
                <p>Faites connaître l'outil autour de vous, à votre guilde et à vos amis. C'est gratuit et très efficace !</p>
                <div class="card-actions">
                    <button type="button" class="btn btn--dark btn--sm" onclick="shareProject()"><svg class="icon" aria-hidden="true"><use href="#i-share"/></svg>Partager l'outil</button>
                    <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" target="_blank" rel="noopener" class="btn btn--ghost btn--sm"><svg class="icon" aria-hidden="true"><use href="#i-star"/></svg>Star sur Gitea</a>
                </div>
            </article>
        </div>

        <div class="grid grid--3 section-inner">
            <article class="card feature">
                <span class="card-icon card-icon--ink"><svg class="icon" aria-hidden="true"><use href="#i-code"/></svg></span>
                <h3>Contribuer au code</h3>
                <p>Développeuses et développeurs, aidez-nous à améliorer l'outil.</p>
                <div class="card-actions"><a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" target="_blank" rel="noopener" class="btn btn--ghost btn--sm">Contribuer</a></div>
            </article>
            <article class="card feature">
                <span class="card-icon card-icon--gold"><svg class="icon" aria-hidden="true"><use href="#i-bug"/></svg></span>
                <h3>Signaler des bugs</h3>
                <p>Aidez-nous à améliorer la qualité de l'outil.</p>
                <div class="card-actions"><a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/issues" target="_blank" rel="noopener" class="btn btn--ghost btn--sm">Signaler</a></div>
            </article>
            <article class="card feature">
                <span class="card-icon card-icon--leaf"><svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg></span>
                <h3>Retours et idées</h3>
                <p>Partagez vos idées d'amélioration avec nous.</p>
                <div class="card-actions"><a href="https://discord.gg/nBuZ9vJ" target="_blank" rel="noopener" class="btn btn--ghost btn--sm">Discuter</a></div>
            </article>
        </div>
    </section>

    <!-- Remerciements -->
    <section class="section cta reveal">
        <p class="eyebrow">Merci à nos soutiens</p>
        <h2>Un grand merci à toutes et à tous</h2>
        <p>Pour votre bienveillance et votre générosité : c'est grâce à vous que l'outil reste gratuit et sans publicité.</p>
        <div class="card-actions card-actions--center">
            <a href="https://fr.tipeee.com/asso-camelia" target="_blank" rel="noopener" class="btn btn--rose">
                <svg class="icon" aria-hidden="true"><use href="#i-heart"/></svg>Nous soutenir
            </a>
            <a href="roulette" class="btn btn--ghost">
                <svg class="icon" aria-hidden="true"><use href="#i-dice"/></svg>Utiliser l'outil
            </a>
        </div>
    </section>
</main>

<?php include 'partials/footer.php'; ?>

<?php
$scripts = ['js/soutenir.js'];
include 'partials/scripts.php';
?>
</body>
</html>
