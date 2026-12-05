<?php
// Page courante, pour marquer le lien actif
$current = trim(preg_replace('#[^a-zA-Z0-9/\-_]#', '', $_GET['p'] ?? ''), '/');
$current = $current !== '' ? $current : 'home';

$navLinks = [
    'roulette' => ['icon' => 'dice', 'label' => 'Roulette'],
    'livre' => ['icon' => 'book', 'label' => 'Donjons'],
    'infos' => ['icon' => 'info', 'label' => 'Infos'],
    'faq' => ['icon' => 'help', 'label' => 'FAQ'],
    'soutenir' => ['icon' => 'heart', 'label' => 'Soutenir'],
];

include __DIR__ . '/icons.php';
?>
<a class="skip-link" href="#contenu">Aller au contenu</a>

<!-- Navigation -->
<header class="nav">
    <a class="brand glass" href="home" aria-label="Roulette à donjons, accueil"<?= $current === 'home' ? ' aria-current="page"' : '' ?>>
        <img src="img/ui/logo_ecaflip.png" alt="" width="40" height="40">
        <span>Roulette à donjons</span>
    </a>

    <nav class="nav-end glass" aria-label="Navigation principale">
        <?php foreach ($navLinks as $slug => $link): ?>
            <a class="nav-link" href="<?= $slug ?>" title="<?= $link['label'] ?>" aria-label="<?= $link['label'] ?>"<?= $current === $slug ? ' aria-current="page"' : '' ?>>
                <svg class="icon" aria-hidden="true"><use href="#i-<?= $link['icon'] ?>"/></svg>
                <span class="nav-link-label"><?= $link['label'] ?></span>
            </a>
        <?php endforeach; ?>
        <button type="button" class="theme-toggle" data-theme-toggle data-label-light="Passer en thème sombre" data-label-dark="Passer en thème clair" aria-label="Changer de thème">
            <svg class="theme-icon theme-icon-sun" aria-hidden="true"><use href="#i-sun"/></svg>
            <svg class="theme-icon theme-icon-moon" aria-hidden="true"><use href="#i-moon"/></svg>
        </button>
    </nav>
</header>
