<!DOCTYPE html>
<html lang="fr" style="height: 100vh;">

<?php
include "partials/head.php";
?>

<body style="height: 100%;" class="d-flex flex-column">
<?php include "partials/menu.php"; ?>
<section style="flex: 1;" class="d-flex flex-column justify-content-center align-items-center pt-5">
        <h1 class="hero-title fade-in">404 - Roulette du hasard</h1>
        <p>Vous avez perdu à la roulette d'Écaflip... Cette page a disparu dans les limbes du hasard.</p>

        <div class="fade-in">
            <img src="img/ui/logo_ecaflip.png" alt="Dé d'Écaflip" class="hero-logo">
        </div>

        <div class="fade-in">
            <a href="home" class="cta-button">
                <i class="fas fa-dice"></i> Rejouer
            </a>
        </div>
</section>

<?php include_once 'partials/footer.php'; ?>

<?php
$scripts = ['js/infos.js'];
include_once 'partials/scripts.php';
?>
</body>
</html>
