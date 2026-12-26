# 🎲 Roulette à donjons

Salutations aventuriers du Monde des Douze !

Ne vous est-il jamais arrivé ce grand questionnement lors d'une conversation en guilde ?

- Hey on bouge faire un donjon ? 
- Ouais bonne idée mais lequel ? 
- Bah je sais pas, qu'est-ce que tu proposes ? 
- Je n'en ai aucune idée !

Mais n'ayez crainte ! Avec nos contacts hauts placés au sein de l'Inglorium, nous avez réussis à obtenir la grâce d'Écaflip afin de vous proposer cet exceptionnel outil, sobrement nommé La roulette à donjons !

Grâce à lui, fini les débats sans fin où vous vous battiez contre vos amis. Désormais, l'avis impartial d'Écaflip sera là pour vous départager.

---

## 🌐 Aperçu

👉 [Accéder à la version en ligne](https://cila.camelia-studio.org/roulette-donjons/)

Un outil web permettant de **tirer au sort un donjon des jeux Dofus et Wakfu** selon une fourchette de niveaux sélectionnée.  
Développé par **Camélia Studio (CILA)** pour la guilde *La Compagnie de Sufokia*.

Ce site propose :
- Un **tirage aléatoire** de donjon dans Dofus  
- Une **base complète** des donjons (boss, succès, clefs, etc.)  
- Une interface **100% responsive**, utilisable sur mobile et PC
- Un site **installable et utilisable hors ligne** (PWA)

### Petits plus

- Fourchette de niveaux retenue d'une visite à l'autre, nombre de donjons possibles affiché en direct
- Historique des derniers tirages, sans retomber sur le même donjon
- Commande `/travel x,y` copiée en un clic, lien de partage du tirage, touche <kbd>R</kbd> pour relancer
- Donjons marqués comme faits (gardés dans le navigateur), écartables du tirage
- Livre : recherche sans accents, filtre par niveaux et par progression, groupes repliables, filtres gardés dans l'URL

## 🛠️ Développement

Le site est en PHP (routage par `index.php` et `.htaccess`), HTML, CSS et JavaScript natif, sans dépendance. Les polices (DM Sans, Fraunces) sont servies par le site depuis `fonts/`.

```bash
php -S localhost:8000 router.php   # avec un petit routeur qui imite le .htaccess (voir ci-dessous)
npm test                           # tests, avec le lanceur intégré à Node (22 ou plus)
npm run fonts                      # met à jour les polices dans fonts/ depuis Google Fonts
npm run build                      # site prêt pour le FTP dans dist/roulette-donjons/
npm run sync -- "/chemin/vers/Dofus-dofus3" # met à jour les données depuis le client Dofus local
npm run sync:wakfu                 # génère datas/wakfu.json et img/boss/wakfu/ (wakassets + scripts/wakfu-manuel.json)
```

Routeur de développement pour `php -S` (à garder hors du dépôt) :

```php
<?php
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if ($path !== '/' && is_file(getcwd() . $path)) return false;
$_GET['p'] = ltrim($path, '/');
require getcwd() . '/index.php';
```

### Organisation

```
index.php, .htaccess     routage des pages (roulette → pages/roulette.php)
pages/, partials/        pages et morceaux communs (head, menu, pied de page)
js/modules/core.js       calculs purs (tirage, filtres, tri, groupes, /travel), testés par Node
js/modules/store.js      préférences et progression dans localStorage (clés « rd-… »)
js/modules/common.js     utilitaires DOM, fiche d'un donjon, presse-papiers, donjons faits
js/modules/roulette.js   page roulette
js/modules/livre.js      page livre des donjons
js/offline.js, sw.js     mode hors ligne (service worker)
scripts/                 polices, build, synchronisation des données
tests/                   tests (npm test)
```

Les clés `rd-…` de localStorage portent la progression des joueurs (donjons faits) : ne pas les renommer.

### Données Dofus

Les fiches sont générées depuis le client Dofus Unity d’Ankama avec PyDofus3. Le site utilise ensuite les fichiers du dépôt. [Dépôt PyDofus3](https://github.com/PyDofus/pydofus3)

Le workflow Gitea `sync-dofus` tourne chaque mercredi à 05 h 15 UTC et peut aussi être lancé depuis l’onglet Actions. Il télécharge les fichiers nécessaires du client Linux depuis le CDN d’Ankama via `cytrus-v6`, exécute la synchronisation et lance les tests. Sur `master`, il ouvre une pull request brouillon ou met sa branche à jour si les fiches ou les portraits ont changé. [Workflow Dofus](.gitea/workflows/sync-dofus.yml)

Pour lancer la synchronisation en local, installez la CLI externe avec `uv` et Python 3.14, puis indiquez le dossier d’installation du jeu ouvert depuis l’Ankama Launcher. Ce dossier contient `Dofus_Data` ou, sur macOS, `DofusContent` et `Dofus.app`.

```bash
uv tool install --python 3.14 'git+https://github.com/PyDofus/pydofus3.git@1cfce8ab9073d9ab7c16be714a0f26062678b931'
npm run sync -- "/chemin/vers/Dofus-dofus3"
npm run sync:check -- "/chemin/vers/Dofus-dofus3"
```

`DOFUS_PATH` peut aussi fournir le chemin. `sync:check` vérifie les fiches et les portraits sans modifier le dépôt. La synchronisation utilise l’identifiant du donjon dans le client (`dungeonId`) tout en conservant l’identifiant des liens et de la progression (`id`). Les portraits manquants des fiches synchronisées sont extraits du client. Les données et illustrations du jeu appartiennent à Ankama.

La synchronisation conserve les fiches historiques saisies à la main et applique les libellés définis par le projet. [Libellés Dofus](scripts/dofus-manuel.json)

### Donjons d'events

Un donjon qui porte un champ `event` (ex. `"event": "Noël"`) n'est tiré par la roulette que si cet event est coché dans ses réglages ; une case apparaît par event présent dans les données, aucune n'est cochée par défaut. Pour Dofus, l'ajouter dans `scripts/dofus-manuel.json` sous l'identifiant du donjon dans le client (`dungeonId`) : la synchronisation garde alors ce donjon même s'il n'est pas proposé dans le lobby, comme les donjons de Nowel, d'Halouine et de Pwâk (un donjon permanent hors lobby, comme la Tempête de l'Eliocalypse, y figure sans `event`) ; pour Wakfu, dans `complements` de `scripts/wakfu-manuel.json`.

Le Cratère Minus de Vulkania n'est pas dans la table des donjons du client : ses quatre difficultés sont saisies à la main dans `datas/dofus.json`, sans `dungeonId`, et la synchronisation les conserve.

### Données Wakfu

`npm run sync:wakfu` génère `datas/wakfu.json` et `img/boss/wakfu/`. Le workflow `sync-wakfu` (chaque lundi, ou lancé à la main) ouvre une pull request quand ils changent. Tant qu'ils manquent, le site ne propose que Dofus.

- Les donjons, leurs noms, niveaux et illustrations viennent de [wakassets](https://github.com/Vertylo/wakassets) (`jsons/dungeons.json`, `bossIllustrations/<id>.png`), fourni pour des projets communautaires non commerciaux. L'`id` d'un donjon est celui de wakassets.
- La version du jeu vient du CDN d'Ankama (`gamedata/config.json`).
- Le reste est saisi à la main dans [`scripts/wakfu-manuel.json`](scripts/wakfu-manuel.json), aucune source réutilisable ne le donnant :
  - `complements` : boss et zone (région : Astrub, Amakna, Sufokia…) de chaque donjon, vides tant que personne ne les a remplis (le site masque alors ces champs), et `event` pour un donjon d'event ;
  - `exclus` : donjons que la roulette ne propose pas (boss ultimes, combats spéciaux). Les versions « Néo- » et les brèches dimensionnelles sont écartées d'office.
- Un nouveau donjon de wakassets est ajouté au site et signalé dans le journal de la pull request de synchro (« à classer ») : l'ajouter à `complements` ou à `exclus`.

## 🚀 Mise en ligne

- **À chaque push sur `master`**, le workflow `roulette` envoie le dépôt sur le FTP.
- **Pour une version**, mettre le numéro à jour dans `package.json` et `partials/footer.php` (un test vérifie qu'ils concordent), puis pousser un tag `X.Y.Z` depuis `master` : le workflow `release` crée la release avec les notes tirées des commits ([Conventional Commits](https://www.conventionalcommits.org/fr/)), lance les tests, puis attache `roulette-donjons-X.Y.Z.zip`, le site prêt à déposer.
