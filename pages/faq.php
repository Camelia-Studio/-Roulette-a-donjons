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
                <details class="faq-item" data-keywords="bouton donjon affichage javascript faits écartés">
                    <summary>J'ai cliqué sur le bouton, mais aucun donjon ne s'affiche, pourquoi ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer">
                        <div class="grid grid--2">
                            <div class="prose">
                                <h4>1. Fourchette de niveaux trop petite</h4>
                                <p>Aucun donjon n'est peut-être contenu dans l'intervalle choisi : le nombre de donjons possibles s'affiche sous les curseurs. <strong>Solution :</strong> élargissez votre fourchette.</p>
                            </div>
                            <div class="prose">
                                <h4>2. Tous les donjons sont déjà faits</h4>
                                <p>Si « Écarter les donjons déjà faits » est cochée et que vous avez fait tous ceux de la fourchette, il ne reste rien à tirer. <strong>Solution :</strong> décochez l'option ou élargissez la fourchette.</p>
                            </div>
                            <div class="prose">
                                <h4>3. JavaScript désactivé</h4>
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

                <details class="faq-item" data-keywords="installer application pwa hors ligne connexion écran d'accueil">
                    <summary>Peut-on installer le site comme une application, et l'utiliser hors ligne ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer prose">
                        <p><strong>Oui.</strong> Le site s'installe comme une application :</p>
                        <ul class="bullets">
                            <li><strong>Sur ordinateur</strong> (Chrome, Edge) : icône d'installation au bout de la barre d'adresse ;</li>
                            <li><strong>Sur Android</strong> : menu du navigateur, puis « Installer l'application » ou « Ajouter à l'écran d'accueil » ;</li>
                            <li><strong>Sur iPhone et iPad</strong> (Safari) : bouton Partager, puis « Sur l'écran d'accueil ».</li>
                        </ul>
                        <p>Après une première visite, la roulette et le livre des donjons fonctionnent aussi sans connexion, images des boss comprises.</p>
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
                        <p>Après la première visite, les pages, les données et les images sont gardées par votre navigateur : les visites suivantes sont bien plus rapides.</p>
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
                        <p><strong>Oui, c'est tout à fait normal !</strong> Par défaut, la roulette écarte les donjons qui ne sont pas accessibles toute l'année, par exemple :</p>
                        <ul class="bullets">
                            <li>les donjons de Nowel ;</li>
                            <li>les donjons de Vulkania ;</li>
                            <li>les autres événements temporaires.</li>
                        </ul>
                        <p>Cela évite de vous proposer un donjon inaccessible au moment où vous utilisez l'outil. Quand un event est en cours, cochez-le dans les réglages de la roulette pour que ses donjons puissent être tirés.</p>
                    </div>
                </details>

                <details class="faq-item" data-keywords="travel position aller partager lien relancer raccourci clavier touche historique">
                    <summary>Comment me rendre au donjon tiré, ou le partager avec ma guilde ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer prose">
                        <ul class="bullets">
                            <li><strong>Copier /travel</strong> copie la commande de voyage (par exemple <code>/travel 29,9</code>) : collez-la dans le chat du jeu pour y aller.</li>
                            <li><strong>Partager</strong> copie un lien vers ce tirage (ou ouvre le partage de votre téléphone). Collé sur Discord, il affiche le donjon et son boss ; l'ouvrir montre le même résultat.</li>
                            <li><strong>Relancer</strong>, ou la touche <kbd>R</kbd> sur ordinateur : Écaflip évite de vous proposer deux fois de suite le même donjon.</li>
                            <li>Les <strong>derniers tirages</strong> restent affichés sous le résultat pour y revenir.</li>
                        </ul>
                    </div>
                </details>

                <details class="faq-item" data-keywords="fait faits progression cocher écarter exclure sauvegarde réglages mémorisés retenus appareil">
                    <summary>Comment marquer les donjons déjà faits, et où sont-ils gardés ?<svg class="icon" aria-hidden="true"><use href="#i-chevron"/></svg></summary>
                    <div class="faq-answer prose">
                        <p>Après un tirage, cliquez sur <strong>Marquer fait</strong> ; dans le livre, cochez le bouton <strong>✓</strong> d'une carte ou de sa fiche. Sur la roulette, l'option <strong>« Écarter les donjons déjà faits »</strong> les retire du tirage, et le livre peut n'afficher que ceux à faire.</p>
                        <p>Vos donjons faits, votre fourchette de niveaux et vos derniers tirages sont <strong>gardés dans votre navigateur</strong>, sans compte ni envoi à un serveur.</p>
                        <div class="notice notice--warn">
                            <svg class="icon" aria-hidden="true"><use href="#i-alert"/></svg>
                            <p>Ils ne passent donc pas d'un appareil ou d'un navigateur à l'autre, et effacer les données du site les supprime.</p>
                        </div>
                    </div>
                </details>

                <details class="faq-item" data-keywords="recherche livre tri filtre niveaux accents groupes replier">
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
                        <div class="prose">
                            <p>Les accents et les majuscules ne comptent pas : <code>ecaflip</code> trouve « Écaflip ». À côté de la recherche, vous pouvez aussi limiter les niveaux et n'afficher que les donjons faits ou à faire. Triés par niveau ou par zone, les donjons sont regroupés en blocs que vous pouvez replier. Recherche et filtres restent dans l'adresse de la page : copiez-la pour retrouver ou partager le même affichage.</p>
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
