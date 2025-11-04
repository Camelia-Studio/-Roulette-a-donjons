<?php
// On récupère l'url complète
$uri = $_SERVER['REQUEST_URI'];
$uri = explode('/', $uri);
$last = array_pop($uri);
$url = $last !== "" ? $last : 'home';
?>

<!-- Menu principal réutilisable -->
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container-fluid">
        <a class="navbar-brand d-flex align-items-center" href="home">
            <img src="img/ui/logo_ecaflip.png" alt="Écaflip" width="32" height="32" class="me-2" onerror="this.style.display='none'">
            Roulette à donjons
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                <li class="nav-item">
                    <a class="nav-link <?= $url === 'home' ? 'active': '' ?>" href="home">
                        <i class="fas fa-home"></i> Accueil
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link <?= $url === 'roulette' ? 'active': '' ?>" href="roulette">
                        <i class="fas fa-dice"></i> Roulette
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link <?= $url === 'livre' ? 'active': '' ?>" href="livre">
                        <i class="fas fa-book"></i> Tous les donjons
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link <?= $url === 'infos' ? 'active': '' ?>" href="infos">
                        <i class="fas fa-info-circle"></i> Informations
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link <?= $url === 'faq' ? 'active': '' ?>" href="faq">
                        <i class="fas fa-question-circle"></i> FAQ
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link <?= $url === 'soutenir' ? 'active': '' ?>" href="soutenir">
                        <i class="fas fa-heart"></i> Soutenir
                    </a>
                </li>
                <li class="nav-item">
                    <a class="nav-link" href="https://git.crystalyx.net/camelia-studio/Roulette-a-donjons" target="_blank">
                        <i class="fas fa-code-branch"></i> Contribuer <i class="fas fa-external-link-alt"></i>
                    </a>
                </li>
            </ul>
            <div class="navbar-text d-none d-lg-block">
                <small class="text-light">Camélia Studio</small>
            </div>
        </div>
    </div>
</nav>

