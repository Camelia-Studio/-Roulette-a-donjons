<?php
$pageName = $pageName ?? 'Accueil';
$description = $description ?? 'Outil pour tirer au sort un donjon du jeu Dofus dans la fourchette de niveaux sélectionnée. Créé par Camélia Studio pour la guilde La Compagnie de Sufokia.';
$keywords = $keywords ?? 'dofus, donjon, roulette, écaflip, hasard, guilde, mmorpg';
$author = $author ?? 'Camélia Studio - CILA';
$url = ($_SERVER['REQUEST_SCHEME'] ?? 'https') . '://' . ($_SERVER['HTTP_HOST'] ?? '') . ($_SERVER['REQUEST_URI'] ?? '');
$title = $title ?? 'Roulette à donjons - Laissez Écaflip vous guider !';
?>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="theme-color" content="#fbf3ea">
    <title>Roulette à donjons · <?= htmlspecialchars($pageName) ?></title>

    <!-- Meta tags pour SEO et réseaux sociaux -->
    <meta name="description" content="<?= htmlspecialchars($description) ?>">
    <meta name="keywords" content="<?= htmlspecialchars($keywords) ?>">
    <meta name="author" content="<?= htmlspecialchars($author) ?>">

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Camélia Studio">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:url" content="<?= htmlspecialchars($url) ?>">
    <meta property="og:title" content="<?= htmlspecialchars($title) ?>">
    <meta property="og:description" content="<?= htmlspecialchars($description) ?>">
    <meta property="og:image" content="img/ui/logo_ecaflip.png">

    <!-- Twitter -->
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="<?= htmlspecialchars($title) ?>">
    <meta name="twitter:description" content="<?= htmlspecialchars($description) ?>">
    <meta name="twitter:image" content="img/ui/logo_ecaflip.png">

    <!-- Favicon -->
    <link rel="icon" href="favicon.ico" type="image/x-icon">

    <!-- Thème posé avant le premier rendu : localStorage -> préférence navigateur -> clair. -->
    <script>
        (function () {
            var root = document.documentElement;
            var theme;
            try { theme = localStorage.getItem('rd-theme'); } catch (e) {}
            if (theme !== 'light' && theme !== 'dark') {
                theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            }
            root.setAttribute('data-theme', theme);
            root.classList.add('js');
        }());
    </script>

    <!-- Polices de la charte Camélia Studio -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400..900&family=Fraunces:opsz,wght@9..144,600..800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
