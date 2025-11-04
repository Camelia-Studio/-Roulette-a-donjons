/**
 * Module Common - Fonctions utilitaires partagées
 * Roulette à donjons v3
 * @author : Camélia Studio
 */

let parameters = new URLSearchParams(window.location.search);
const game = parameters.get("game") ?? 'dofus';
const dungeon = new Dungeon(game);

const Common = {
    /**
     * Initialise les dépendances communes
     */
    init() {
        // Vérifier que DONJONS_DATA est disponible
        if (typeof dungeon.datas === 'undefined') {
            console.error('DONJONS_DATA non trouvé. Assurez-vous que donjons.js est chargé avant ce script.');
            return false;
        }
        return true;
    },

    /**
     * Utilitaires DOM simplifiés
     */
    dom: {
        /**
         * Sélecteur simplifié
         * @param {string} selector - Sélecteur CSS
         * @returns {Element|null}
         */
        $(selector) {
            return document.querySelector(selector);
        },

        /**
         * Sélecteur multiple simplifié
         * @param {string} selector - Sélecteur CSS
         * @returns {NodeList}
         */
        $$(selector) {
            return document.querySelectorAll(selector);
        },

        /**
         * Ajoute un événement
         * @param {Element} element - Élément DOM
         * @param {string} event - Type d'événement
         * @param {Function} callback - Fonction de rappel
         */
        on(element, event, callback) {
            if (element) {
                element.addEventListener(event, callback);
            }
        },

        /**
         * Crée un élément HTML
         * @param {string} tag - Tag HTML
         * @param {Object} attributes - Attributs
         * @param {string} content - Contenu
         * @returns {Element}
         */
        create(tag, attributes = {}, content = '') {
            const element = document.createElement(tag);
            
            Object.keys(attributes).forEach(key => {
                if (key === 'className') {
                    element.className = attributes[key];
                } else {
                    element.setAttribute(key, attributes[key]);
                }
            });
            
            if (content) {
                element.innerHTML = content;
            }
            
            return element;
        }
    },

    /**
     * Utilitaires de validation
     */
    validation: {
        /**
         * Vérifie si une fourchette de niveaux est valide
         * @param {number} min - Niveau minimum
         * @param {number} max - Niveau maximum
         * @returns {Object} {valid: boolean, message: string}
         */
        validateNiveauRange(min, max) {
            if (isNaN(min) || isNaN(max)) {
                return {
                    valid: false,
                    message: "Les niveaux doivent être des nombres valides."
                };
            }

            if (min > max) {
                return {
                    valid: false,
                    message: "Le niveau minimum ne peut pas être supérieur au niveau maximum."
                };
            }

            if (max - min < 10) {
                return {
                    valid: false,
                    message: "La fourchette doit être d'au moins 10 niveaux."
                };
            }

            const config = dungeon.datas.config;
            if (min < config.niveauMin || max > config.niveauMax) {
                return {
                    valid: false,
                    message: `Les niveaux doivent être entre ${config.niveauMin} et ${config.niveauMax}.`
                };
            }

            return {
                valid: true,
                message: "Fourchette valide."
            };
        }
    },

    /**
     * Utilitaires d'affichage
     */
    display: {
        /**
         * Affiche un message d'erreur
         * @param {string} message - Message d'erreur
         * @param {Element} container - Conteneur pour l'affichage
         */
        showError(message, container) {
            if (!container) return;
            
            container.innerHTML = `
                <div class="alert alert-danger" role="alert">
                    <strong>Erreur :</strong> ${message}
                </div>
            `;
        },

        /**
         * Affiche un message d'information
         * @param {string} message - Message d'information
         * @param {Element} container - Conteneur pour l'affichage
         */
        showInfo(message, container) {
            if (!container) return;
            
            container.innerHTML = `
                <div class="alert alert-info" role="alert">
                    ${message}
                </div>
            `;
        },

        /**
         * Vide le contenu d'un conteneur
         * @param {Element} container - Conteneur à vider
         */
        clear(container) {
            if (container) {
                container.innerHTML = '';
            }
        }
    },

    /**
     * Utilitaires de formatage
     */
    format: {
        /**
         * Formate la liste des succès
         * @param {Array} succes - Tableau des succès
         * @returns {string}
         */
        formatSucces(succes) {
            if (!Array.isArray(succes) || succes.length === 0) {
                return 'Aucun succès spécifique';
            }
            return succes.join(', ');
        },

        /**
         * Nettoie le texte des caractères spéciaux d'encodage
         * @param {string} text - Texte à nettoyer
         * @returns {string}
         */
        cleanText(text) {
            return text
                .replace(/Ã‰/g, 'É')
                .replace(/Ã /g, 'à')
                .replace(/Ã©/g, 'é')
                .replace(/Ã¨/g, 'è')
                .replace(/Ã´/g, 'ô')
                .replace(/Ã®/g, 'î')
                .replace(/Ã»/g, 'û')
                .replace(/Ãª/g, 'ê')
                .replace(/Ã§/g, 'ç');
        }
    },

    /**
     * Animation simple pour les transitions
     */
    animation: {
        /**
         * Fait apparaître un élément avec une animation simple
         * @param {Element} element - Élément à animer
         */
        fadeIn(element) {
            if (!element) return;
            
            element.style.opacity = '0';
            element.style.display = 'block';
            
            let opacity = 0;
            const timer = setInterval(() => {
                if (opacity >= 1) {
                    clearInterval(timer);
                }
                element.style.opacity = opacity;
                opacity += 0.05;
            }, 10);
        },

        /**
         * Animation de "shake" pour les erreurs
         * @param {Element} element - Élément à animer
         */
        shake(element) {
            if (!element) return;
            
            element.style.animation = 'shake 0.5s';
            setTimeout(() => {
                element.style.animation = '';
            }, 500);
        }
    }
};

// CSS pour les animations (ajouté dynamiquement)
if (!document.querySelector('#common-animations')) {
    const style = document.createElement('style');
    style.id = 'common-animations';
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
            20%, 40%, 60%, 80% { transform: translateX(2px); }
        }
        
        .fade-in {
            animation: fadeIn 0.3s ease-in;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
}

// Export pour utilisation dans d'autres modules
if (typeof window !== 'undefined') {
    window.Common = Common;
}
