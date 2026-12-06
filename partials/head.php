<?php
$pageName = $pageName ?? 'Accueil';
$description = $description ?? 'Outil pour tirer au sort un donjon du jeu Dofus dans la fourchette de niveaux sélectionnée. Créé par Camélia Studio pour la guilde La Compagnie de Sufokia.';
$keywords = $keywords ?? 'dofus, donjon, roulette, écaflip, hasard, guilde, mmorpg';
$author = $author ?? 'Camélia Studio - CILA';
$title = $title ?? 'Roulette à donjons - Laissez Écaflip vous guider !';

// Adresse publique du site : URL canonique et images des aperçus de partage doivent être absolues.
$siteUrl = 'https://cila.camelia-studio.org/roulette-donjons/';
$slug = trim(preg_replace('#[^a-zA-Z0-9/\-_]#', '', $_GET['p'] ?? ''), '/');
$isHome = $slug === '' || $slug === 'home';
$isNotFound = http_response_code() === 404;
$canonical = $siteUrl . ($isHome ? '' : $slug);
$shareUrl = $canonical;
$shareImage = $siteUrl . 'icons/icon-512.png';
$shareImageSize = [512, 512];
$shareImageAlt = 'Écaflip, le dieu de la chance';

// Lien de tirage partagé (roulette?donjon=…) : l'aperçu (Discord, réseaux…) montre le donjon tiré.
$shared = null;
if ($slug === 'roulette' && is_string($_GET['donjon'] ?? null)) {
    $sharedGame = preg_replace('/[^a-z0-9_-]/', '', strtolower(is_string($_GET['game'] ?? null) ? $_GET['game'] : '')) ?: 'dofus';
    $dataFile = __DIR__ . '/../datas/' . $sharedGame . '.json';
    $gameData = is_file($dataFile) ? json_decode(file_get_contents($dataFile), true) : null;
    foreach ($gameData['donjons'] ?? [] as $candidate) {
        if ((string) ($candidate['id'] ?? '') === $_GET['donjon']) {
            $shared = $candidate;
            break;
        }
    }
}

if ($shared) {
    $title = 'Écaflip a choisi : ' . $shared['donjon'];
    $gameName = $gameData['config']['displayName'] ?? 'Dofus';
    $description = 'Niveau ' . $shared['niveau']
        . (!empty($shared['boss']) ? ' · Boss : ' . $shared['boss'] : '')
        . (!empty($shared['zone']) ? ' · ' . $shared['zone'] : '')
        . '. Laissez Écaflip tirer au sort votre prochain donjon de ' . $gameName . '.';
    $shareUrl = $canonical . '?' . http_build_query(array_intersect_key($_GET, array_flip(['game', 'min', 'max', 'donjon'])));
    $shareImageAlt = !empty($shared['boss']) ? $shared['boss'] : $shared['donjon'];

    $imageFile = __DIR__ . '/../' . ($shared['imageSource'] ?? '');
    if (!empty($shared['imageSource']) && is_file($imageFile)) {
        $shareImage = $siteUrl . $shared['imageSource'];
        $shareImageSize = array_slice(getimagesize($imageFile) ?: [512, 512], 0, 2);
    }
}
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
<?php if ($isNotFound): ?>
    <meta name="robots" content="noindex">
<?php else: ?>
    <link rel="canonical" href="<?= htmlspecialchars($canonical) ?>">
<?php endif; ?>

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Camélia Studio">
    <meta property="og:locale" content="fr_FR">
    <meta property="og:url" content="<?= htmlspecialchars($shareUrl) ?>">
    <meta property="og:title" content="<?= htmlspecialchars($title) ?>">
    <meta property="og:description" content="<?= htmlspecialchars($description) ?>">
    <meta property="og:image" content="<?= htmlspecialchars($shareImage) ?>">
    <meta property="og:image:width" content="<?= (int) $shareImageSize[0] ?>">
    <meta property="og:image:height" content="<?= (int) $shareImageSize[1] ?>">
    <meta property="og:image:alt" content="<?= htmlspecialchars($shareImageAlt) ?>">

    <!-- Twitter -->
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="<?= htmlspecialchars($title) ?>">
    <meta name="twitter:description" content="<?= htmlspecialchars($description) ?>">
    <meta name="twitter:image" content="<?= htmlspecialchars($shareImage) ?>">

<?php if ($isHome): ?>
    <!-- Données structurées : l'outil vu par les moteurs de recherche -->
    <script type="application/ld+json">
    <?= json_encode([
        '@context' => 'https://schema.org',
        '@type' => 'WebApplication',
        'name' => 'Roulette à donjons',
        'url' => $siteUrl,
        'description' => $description,
        'applicationCategory' => 'GameApplication',
        'operatingSystem' => 'Tous',
        'inLanguage' => 'fr',
        'isAccessibleForFree' => true,
        'image' => $shareImage,
        'offers' => ['@type' => 'Offer', 'price' => '0', 'priceCurrency' => 'EUR'],
        'publisher' => ['@type' => 'Organization', 'name' => 'Camélia Studio'],
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT) ?>

    </script>
<?php endif; ?>

    <!-- Favicon et installation (PWA) -->
    <link rel="icon" href="favicon.ico" type="image/x-icon">
    <link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
    <link rel="manifest" href="manifest.webmanifest">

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

    <!-- Polices de la charte Camélia Studio, servies par le site (voir scripts/fonts.mjs) -->
    <link rel="preload" href="fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="css/style.css">
</head>
