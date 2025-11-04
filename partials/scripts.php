<?php
$scripts = $scripts ?? [];
?>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
<?php foreach ($scripts as $script): ?>
    <script src="<?= $script ?>"></script>
<?php endforeach; ?>