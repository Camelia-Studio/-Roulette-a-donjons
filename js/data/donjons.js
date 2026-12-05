/**
 * Roulette à donjons v3 - Données unifiées
 * Base de données complète des donjons de Dofus
 * @author : Camélia Studio
 * 
 */

class Dungeon {
    datas = {};
    constructor(game) {
        // Promesse résolue une fois les données chargées : les modules l'attendent avant de s'initialiser.
        this.ready = this.loadDatas(game);
    }

    /**
     * Récupère tous les donjons dans une fourchette de niveaux
     * @param {number} niveauMin - Niveau minimum
     * @param {number} niveauMax - Niveau maximum
     * @returns {Array} Liste des donjons filtrés
     */
    getDonjonsByNiveau(niveauMin, niveauMax) {
        return this.datas.donjons.filter(donjon =>
            donjon.niveau >= niveauMin && donjon.niveau <= niveauMax
        );
    }


    /**
     * Récupère un donjon aléatoire dans une fourchette de niveaux
     * @param {number} niveauMin - Niveau minimum
     * @param {number} niveauMax - Niveau maximum
     * @returns {Object|null} Donjon sélectionné ou null si aucun
     */
    getRandomDonjon(niveauMin, niveauMax) {
        const donjonsFiltres = this.getDonjonsByNiveau(niveauMin, niveauMax);
        if (donjonsFiltres.length === 0) return null;

        const indexAleatoire = Math.floor(Math.random() * donjonsFiltres.length);
        return donjonsFiltres[indexAleatoire];
    }

    /**
     * Récupère un donjon par son ID
     * @param {string} id - ID du donjon
     * @returns {Object|null} Donjon trouvé ou null
     */
    getDonjonById(id) {
        return this.datas.donjons.find(donjon => donjon.id === id) || null;
    }

    /**
     * Récupère tous les donjons d'une zone spécifique
     * @param {string} zone - Nom de la zone
     * @returns {Array} Liste des donjons de la zone
     */
    getDonjonsByZone(zone) {
        return this.datas.donjons.filter(donjon =>
            donjon.zone.toLowerCase().includes(zone.toLowerCase())
        );
    }

    /**
     * Recherche des donjons par nom (donjon ou boss)
     * @param {string} terme - Terme de recherche
     * @returns {Array} Liste des donjons correspondants
     */
    searchDonjons(terme) {
        const termeLower = terme.toLowerCase();
        return this.datas.donjons.filter(donjon =>
            donjon.donjon.toLowerCase().includes(termeLower) ||
            donjon.boss.toLowerCase().includes(termeLower)
        );
    }

    /**
     * Récupère toutes les zones uniques
     * @returns {Array} Liste des zones
     */
    getAllZones() {
        const zones = new Set();
        this.datas.donjons.forEach(donjon => zones.add(donjon.zone));
        return Array.from(zones).sort();
    }

    /**
     * Récupère les niveaux min et max disponibles
     * @returns {Object} {min: number, max: number}
     */
    getNiveauxRange() {
        const niveaux = this.datas.donjons.map(donjon => donjon.niveau);
        return {
            min: Math.min(...niveaux),
            max: Math.max(...niveaux)
        };
    }

    /**
     * Filtre les donjons selon plusieurs critères
     * @param {Object} filtres - Objet contenant les filtres
     * @param {number} filtres.niveauMin - Niveau minimum
     * @param {number} filtres.niveauMax - Niveau maximum
     * @param {string} filtres.zone - Zone (optionnel)
     * @param {string} filtres.recherche - Terme de recherche (optionnel)
     * @returns {Array} Liste des donjons filtrés
     */
    filterDonjons(filtres) {
        let resultat = [...this.datas.donjons];

        // Filtre par niveau
        if (filtres.niveauMin !== undefined && filtres.niveauMax !== undefined) {
            resultat = resultat.filter(donjon =>
                donjon.niveau >= filtres.niveauMin && donjon.niveau <= filtres.niveauMax
            );
        }

        // Filtre par zone
        if (filtres.zone && filtres.zone !== '') {
            resultat = resultat.filter(donjon =>
                donjon.zone.toLowerCase().includes(filtres.zone.toLowerCase())
            );
        }

        // Filtre par recherche textuelle
        if (filtres.recherche && filtres.recherche !== '') {
            const terme = filtres.recherche.toLowerCase();
            resultat = resultat.filter(donjon =>
                donjon.donjon.toLowerCase().includes(terme) ||
                donjon.boss.toLowerCase().includes(terme) ||
                donjon.zone.toLowerCase().includes(terme)
            );
        }

        return resultat;
    }

    /**
     * Trie les donjons selon un critère
     * @param {Array} donjons - Liste des donjons à trier
     * @param {string} critere - Critère de tri ('niveau', 'donjon', 'boss', 'zone')
     * @param {string} ordre - Ordre de tri ('asc' ou 'desc')
     * @returns {Array} Liste triée
     */
    sortDonjons(donjons, critere = 'niveau', ordre = 'asc') {
        const copie = [...donjons];

        copie.sort((a, b) => {
            let valeurA, valeurB;

            switch (critere) {
                case 'niveau':
                    valeurA = a.niveau;
                    valeurB = b.niveau;
                    break;
                case 'donjon':
                    valeurA = a.donjon.toLowerCase();
                    valeurB = b.donjon.toLowerCase();
                    break;
                case 'boss':
                    valeurA = a.boss.toLowerCase();
                    valeurB = b.boss.toLowerCase();
                    break;
                case 'zone':
                    valeurA = a.zone.toLowerCase();
                    valeurB = b.zone.toLowerCase();
                    break;
                default:
                    return 0;
            }

            if (valeurA < valeurB) return ordre === 'asc' ? -1 : 1;
            if (valeurA > valeurB) return ordre === 'asc' ? 1 : -1;
            return 0;
        });

        return copie;
    }

    /**
     * Obtient les statistiques de la base de données
     * @returns {Object} Statistiques
     */
    getStats() {
        const niveauxRange = this.getNiveauxRange();
        const zones = this.getAllZones();

        return {
            totalDonjons: this.datas.donjons.length,
            totalEasterEggs: this.datas.easterEggs.length,
            niveauMin: niveauxRange.min,
            niveauMax: niveauxRange.max,
            totalZones: zones.length,
            zones: zones
        };
    }

    async loadDatas(game) {
        try {
            const dungeonData = await fetch(`datas/${game}.json`)
                .then(resp => resp.json())
            ;


            this.datas = {
                // Configuration générale
                config: dungeonData.config,

                // Easter eggs - Non affichés dans la liste
                easterEggs: dungeonData.easterEggs,

                // Donjons principaux
                donjons: dungeonData.donjons,
            }
        } catch (e) {
            console.error("Une erreur est survenue lors du chargement des données", e)
            this.datas = {
                config: {},
                easterEggs: [],
                donjons: [],
            }
        }
    }
}