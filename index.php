<?php
// Config
define('BASE_DIR', __DIR__ . '/pages/');

// Déterminer dynamiquement la base du site
function baseUrl() {
    return rtrim(dirname($_SERVER['SCRIPT_NAME']), '/');
}

// Sécurité - On nettoie le chemin
$page = $_GET['p'] ?? '';
$page = preg_replace('#[^a-zA-Z0-9/\-_]#', '', $page);

// Normalisation du chemin
$page = trim($page, '/');
if (empty($page)) {
    $page = 'home.php';
} else {
    $page .= '.php';
}

// Chemin complet
$pagePath = BASE_DIR . $page;

// Sécurité - Vérification que le fichier existe
// et qu'il est bien dans le dossier pages
if (file_exists($pagePath) && is_file($pagePath) &&
    str_starts_with(realpath($pagePath), BASE_DIR)) {

    require $pagePath;
} else {
    http_response_code(404);
    require BASE_DIR . '404.php';
}
?>