<!DOCTYPE html>
<html lang="fr">
<?php
$pageName = 'FAQ';
$description = "Foire aux questions de la Roulette à donjons : solutions aux problèmes courants, aide à l'utilisation et support.";
$keywords = "faq, aide, support, problèmes, javascript, mobile, responsive";
include "partials/head.php";
?>
<body data-page="faq">
<?php include "partials/menu.php"; ?>

<main id="contenu" class="page page--narrow">
    <!-- En-tête -->
    <section class="hero hero--compact">
        <div>
            <p class="eyebrow">Aide</p>
            <h1>Foire <em>aux questions</em></h1>
            <p class="lead">Les réponses aux questions les plus fréquentes et les solutions aux petits soucis techniques.</p>
        </div>
    </section>

    <!-- Recherche dans la FAQ -->
    <section class="toolbar" aria-label="Recherche dans la FAQ">
        <label class="search">
            <svg class="icon" aria-hidden="true"><use href="#i-search"/></svg>
            <span class="sr-only">Rechercher dans la FAQ</span>
            <input type="search" id="faq-search" placeholder="Rechercher dans la FAQ…" autocomplete="off">
        </label>
    </section>

    <div id="faq-results">
        <!-- Problèmes techniques -->
        <section class="faq-category" data-category="technique">
            <h2><span class="card-icon"><svg class="icon" aria-hidden="true"><use href="#i-cog"/></svg></span>Problèmes techniques</h2>
            <div class="faq-list">
                <details class="faq-item" data-keywords="bouton donjon affichage javascript">
                    <summary>J'ai cliqué sur le bouton, mais aucun donjon ne s'affiche, pourquoi ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer">
                        <div class="grid grid--2">
                            <div class="prose">
                                <h4>1. Fourchette de niveaux trop petite</h4>
                                <p>Aucun donjon n'est peut-être contenu dans l'intervalle choisi. <strong>Solution :</strong> élargissez votre fourchette à au moins 10 niveaux.</p>
                            </div>
                            <div class="prose">
                                <h4>2. JavaScript désactivé</h4>
                                <p>Le site a besoin de JavaScript. Vérifiez que votre navigateur l'autorise et que votre bloqueur de publicités ne bloque pas les scripts (il n'y a aucune publicité chez nous !).</p>
                            </div>
                        </div>
                        <div class="notice">
                            <svg class="icon" aria-hidden="true"><use href="#i-info"/></svg>
                            <p><strong>Bon à savoir :</strong> l'outil n'utilise plus de bibliothèque externe, ce qui limite fortement les problèmes de compatibilité.</p>
                        </div>
                    </div>
                </details>

                <details class="faq-item" data-keywords="mobile tablette affichage responsive design">
                    <summary>L'outil fonctionne-t-il sur mobile et tablette ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer">
                        <div class="notice notice--ok">
                            <svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>
                            <p><strong>Bonne nouvelle !</strong> L'outil est entièrement pensé pour les smartphones, tablettes et ordinateurs : l'interface s'adapte automatiquement à votre écran.</p>
                        </div>
                    </div>
                </details>

                <details class="faq-item" data-keywords="lent chargement performance">
                    <summary>Le site est lent à charger, que faire ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer prose">
                        <ul class="bullets">
                            <li><strong>Videz le cache de votre navigateur</strong> (Ctrl+F5 sur PC, Cmd+Maj+R sur Mac)</li>
                            <li><strong>Vérifiez votre connexion internet</strong></li>
                            <li><strong>Essayez un autre navigateur</strong> (Firefox, Chrome, Safari, Edge)</li>
                            <li><strong>Désactivez temporairement vos extensions</strong> de navigateur</li>
                        </ul>
                    </div>
                </details>

                <details class="faq-item" data-keywords="thème sombre clair nuit couleur">
                    <summary>Comment passer en thème sombre ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer prose">
                        <p>Le site suit par défaut le réglage de votre appareil. Le bouton rond en haut à droite (soleil / lune) permet de basculer entre thème clair et thème sombre ; votre choix est mémorisé.</p>
                    </div>
                </details>
            </div>
        </section>

        <!-- Utilisation -->
        <section class="faq-category" data-category="utilisation">
            <h2><span class="card-icon card-icon--gold"><svg class="icon" aria-hidden="true"><use href="#i-dice"/></svg></span>Utilisation de l'outil</h2>
            <div class="faq-list">
                <details class="faq-item" data-keywords="easter egg donjon événementiel nowel vulkania">
                    <summary>Je ne tombe jamais sur les donjons événementiels, est-ce normal ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer prose">
                        <p><strong>Oui, c'est tout à fait normal !</strong> Nous avons choisi de ne pas intégrer les donjons qui ne sont pas accessibles toute l'année, par exemple :</p>
                        <ul class="bullets">
                            <li>les donjons de Nowel ;</li>
                            <li>les donjons de Vulkania ;</li>
                            <li>les autres événements temporaires.</li>
                        </ul>
                        <p>Cela évite de vous proposer un donjon inaccessible au moment où vous utilisez l'outil.</p>
                    </div>
                </details>

                <details class="faq-item" data-keywords="recherche livre tri filtre">
                    <summary>Comment utiliser la recherche dans le livre des donjons ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer">
                        <div class="grid grid--2">
                            <div class="prose">
                                <h4>Champs de recherche</h4>
                                <ul class="bullets">
                                    <li>Nom du donjon et du boss</li>
                                    <li>Zone et position sur la carte</li>
                                    <li>Type de clef</li>
                                    <li>Succès associés</li>
                                    <li>Niveau</li>
                                </ul>
                            </div>
                            <div class="prose">
                                <h4>Exemples</h4>
                                <ul class="bullets">
                                    <li><code>frigost</code> : les donjons de Frigost</li>
                                    <li><code>scarafeuille</code> : le donjon des Scarafeuilles</li>
                                    <li><code>100</code> : les donjons de niveau 100</li>
                                    <li><code>blitzkrieg</code> : les donjons avec ce succès</li>
                                </ul>
                            </div>
                        </div>
                        <div class="notice">
                            <svg class="icon" aria-hidden="true"><use href="#i-bulb"/></svg>
                            <p><strong>Astuce :</strong> <kbd>Ctrl</kbd> + <kbd>K</kbd> place directement le curseur dans le champ de recherche.</p>
                        </div>
                    </div>
                </details>
            </div>
        </section>

        <!-- Contribution -->
        <section class="faq-category" data-category="contribution">
            <h2><span class="card-icon card-icon--leaf"><svg class="icon" aria-hidden="true"><use href="#i-users"/></svg></span>Contribution et support</h2>
            <div class="faq-list">
                <details class="faq-item" data-keywords="aider projet contribuer développement">
                    <summary>Je souhaite aider le projet, comment faire ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer">
                        <div class="grid grid--2">
                            <div class="card card--soft prose">
                                <h4>Partagez</h4>
                                <p>Parlez du projet à votre guilde et à vos amis : c'est le meilleur moyen de nous aider.</p>
                            </div>
                            <div class="card card--soft prose">
                                <h4>Rejoignez-nous</h4>
                                <p>Venez discuter des améliorations et des bogues <a href="https://discord.gg/nBuZ9vJ" target="_blank" rel="noopener">sur Discord</a>.</p>
                            </div>
                            <div class="card card--soft prose">
                                <h4>Développez</h4>
                                <p>Participez au code sur <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" target="_blank" rel="noopener">notre Gitea</a> : HTML, CSS, JavaScript et PHP.</p>
                            </div>
                            <div class="card card--soft prose">
                                <h4>Soutenez</h4>
                                <p>Aidez l'association <strong>Camélia Studio</strong> à couvrir l'hébergement : <a href="soutenir">voir comment</a>.</p>
                            </div>
                        </div>
                    </div>
                </details>

                <details class="faq-item" data-keywords="bug problème signaler ticket">
                    <summary>Comment signaler un bug ou proposer une amélioration ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer">
                        <div class="grid grid--2">
                            <div class="prose">
                                <h4>Discord (recommandé)</h4>
                                <p>Pour une discussion directe et rapide avec l'équipe.</p>
                                <div class="card-actions"><a href="https://discord.gg/nBuZ9vJ" target="_blank" rel="noopener" class="btn btn--dark btn--sm"><svg class="icon" aria-hidden="true"><use href="#i-discord"/></svg>Discord</a></div>
                            </div>
                            <div class="prose">
                                <h4>Gitea (technique)</h4>
                                <p>Pour les bugs techniques, ouvrez un ticket.</p>
                                <div class="card-actions"><a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/issues" target="_blank" rel="noopener" class="btn btn--ghost btn--sm"><svg class="icon" aria-hidden="true"><use href="#i-bug"/></svg>Ouvrir un ticket</a></div>
                            </div>
                        </div>
                        <div class="notice notice--warn">
                            <svg class="icon" aria-hidden="true"><use href="#i-alert"/></svg>
                            <p><strong>Important :</strong> avant d'ouvrir un ticket, vérifiez qu'un sujet similaire n'existe pas déjà.</p>
                        </div>
                    </div>
                </details>
            </div>
        </section>
    </div>

    <div id="no-results-message" class="empty" hidden>
        <p><strong>Aucun résultat pour « <span data-ref="term"></span> ».</strong></p>
        <p>Essayez d'autres mots-clés ou <a href="https://discord.gg/nBuZ9vJ" target="_blank" rel="noopener">posez-nous la question sur Discord</a>.</p>
    </div>

    <!-- Contact -->
    <section class="section cta reveal">
        <p class="eyebrow">Toujours bloqué ?</p>
        <h2>On est là pour vous aider</h2>
        <p>N'hésitez pas à nous contacter directement : nous sommes bénévoles, mais nous répondons dès que possible.</p>
        <div class="card-actions card-actions--center">
            <a href="https://discord.gg/nBuZ9vJ" target="_blank" rel="noopener" class="btn btn--rose">
                <svg class="icon" aria-hidden="true"><use href="#i-discord"/></svg>Rejoindre le Discord
            </a>
            <a href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons/issues" target="_blank" rel="noopener" class="btn btn--ghost">
                <svg class="icon" aria-hidden="true"><use href="#i-bug"/></svg>Ouvrir un ticket
            </a>
        </div>
    </section>
</main>

<?php include 'partials/footer.php'; ?>

<?php
$scripts = ['js/faq.js'];
include 'partials/scripts.php';
?>
</body>
</html>
