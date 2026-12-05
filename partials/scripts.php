<?php
$scripts = $scripts ?? [];
?>
<script src="js/theme.js"></script>
<script src="js/scroll.js"></script>
<script src="js/offline.js"></script>
<?php foreach ($scripts as $script): ?>
    <script src="<?= $script ?>"></script>
<?php endforeach; ?>
