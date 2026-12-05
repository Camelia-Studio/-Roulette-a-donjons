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
     * Vérifie que les données du jeu sont chargées
     */
    init() {
        if (typeof dungeon.datas === 'undefined' || !Array.isArray(dungeon.datas.donjons)) {
            console.error('Données des donjons introuvables. Assurez-vous que donjons.js est chargé avant ce script.');
            return false;
        }
        return true;
    },

    /**
     * Utilitaires DOM simplifiés
     */
    dom: {
        $(selector) {
            return document.querySelector(selector);
        },

        $$(selector) {
            return document.querySelectorAll(selector);
        },

        on(element, event, callback) {
            if (element) {
                element.addEventListener(event, callback);
            }
        },

        /**
         * Échappe une chaîne avant de l'insérer dans du HTML
         * @param {*} value - Valeur à échapper
         * @returns {string}
         */
        escape(value) {
            return String(value ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        },

        /**
         * Icône du sprite SVG
         * @param {string} name - Nom de l'icône (sans le préfixe i-)
         * @returns {string}
         */
        icon(name) {
            return `<svg class="icon" aria-hidden="true"><use href="#i-${name}"/></svg>`;
        },

        /** Vrai si la touche vient d'un champ de saisie (où elle doit garder son effet). */
        isTyping(event) {
            const target = event.target;
            return Boolean(target?.closest?.('input, textarea, select, [contenteditable="true"]'));
        }
    },

    /**
     * Utilitaires de validation
     */
    validation: {
        /**
         * Vérifie si une fourchette de niveaux est valide
         * @returns {Object} {valid: boolean, message: string}
         */
        validateNiveauRange(min, max) {
            if (isNaN(min) || isNaN(max)) {
                return { valid: false, message: "Les niveaux doivent être des nombres valides." };
            }

            if (min > max) {
                return { valid: false, message: "Le niveau minimum ne peut pas être supérieur au niveau maximum." };
            }

            if (max - min < 10) {
                return { valid: false, message: "La fourchette doit être d'au moins 10 niveaux." };
            }

            const config = dungeon.datas.config;
            if (min < config.niveauMin || max > config.niveauMax) {
                return {
                    valid: false,
                    message: `Les niveaux doivent être entre ${config.niveauMin} et ${config.niveauMax}.`
                };
            }

            return { valid: true, message: "Fourchette valide." };
        }
    },

    /**
     * Utilitaires d'affichage
     */
    display: {
        showError(message, container) {
            if (!container) return;

            container.innerHTML = `
                <div class="notice notice--error" role="alert">
                    ${Common.dom.icon('alert')}
                    <p><strong>Oups :</strong> ${Common.dom.escape(message)}</p>
                </div>
            `;
        },

        showInfo(message, container) {
            if (!container) return;

            container.innerHTML = `
                <div class="notice" role="status">
                    ${Common.dom.icon('info')}
                    <p>${message}</p>
                </div>
            `;
        },

        clear(container) {
            if (container) {
                container.innerHTML = '';
            }
        }
    },

    /**
     * Petit message éphémère en bas de l'écran (« Copié ! »), lu par les lecteurs d'écran.
     */
    toast: {
        element: null,
        timer: null,

        show(message) {
            if (!this.element) {
                this.element = document.createElement('p');
                this.element.className = 'toast';
                this.element.setAttribute('role', 'status');
                document.body.appendChild(this.element);
            }

            this.element.textContent = message;
            this.element.classList.add('is-visible');
            clearTimeout(this.timer);
            this.timer = setTimeout(() => this.element.classList.remove('is-visible'), 2200);
        }
    },

    /**
     * Presse-papiers, avec repli pour les navigateurs sans API Clipboard (ou hors HTTPS)
     */
    clipboard: {
        async copy(text, successMessage = 'Copié dans le presse-papiers') {
            let ok = false;
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(text);
                    ok = true;
                }
            } catch (e) {
                // API refusée (permission, cadre intégré…) : repli ci-dessous.
            }

            if (!ok) ok = this.copyWithSelection(text);

            Common.toast.show(ok ? successMessage : `Copie impossible : ${text}`);
            return ok;
        },

        /** Ancienne méthode : sélection d'un champ caché puis commande « copier ». */
        copyWithSelection(text) {
            const area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.opacity = '0';
            // Dans une fiche ouverte (couche supérieure), le champ doit y être pour être sélectionnable.
            (document.querySelector('dialog[open]') || document.body).appendChild(area);
            area.select();
            try {
                return document.execCommand('copy');
            } catch (e) {
                return false;
            } finally {
                area.remove();
            }
        },

        /** Copie la commande /travel d'un donjon. */
        travel(donjon) {
            const command = RouletteCore.travelCommand(donjon?.position);
            if (command) {
                Common.clipboard.copy(command, `${command} copié : collez-le dans le chat du jeu`);
            }
        }
    },

    /**
     * Donjons marqués comme faits (stockés par jeu)
     */
    done: {
        has(id) {
            return Store.getDone(game).includes(id);
        },

        toggle(id) {
            const ids = RouletteCore.toggleId(Store.getDone(game), id);
            Store.setDone(game, ids);
            return ids.includes(id);
        }
    },

    /**
     * Utilitaires de formatage
     */
    format: {
        formatSucces(succes) {
            if (!Array.isArray(succes) || succes.length === 0) {
                return 'Aucun succès spécifique';
            }
            return succes.join(', ');
        },

        cleanText(text) {
            return RouletteCore.cleanText(text);
        }
    },

    /**
     * Fiche détaillée d'un donjon, dans un <dialog> natif
     */
    details: {
        dialog: null,
        donjon: null,

        show(donjon) {
            if (!donjon) return;

            const { escape, icon } = Common.dom;
            const clean = Common.format.cleanText;
            const rows = [
                ['Boss', clean(donjon.boss)],
                ['Niveau', donjon.niveau],
                ['Zone', clean(donjon.zone)],
                ['Position', donjon.position],
                ['Clef', clean(donjon.clef)],
                ['Succès', Common.format.formatSucces(donjon.succes)],
            ];

            this.donjon = donjon;

            if (!this.dialog) {
                this.dialog = document.createElement('dialog');
                this.dialog.className = 'dialog';
                this.dialog.setAttribute('aria-labelledby', 'donjonDialogTitle');
                // Un clic sur le fond (hors de la boîte) ferme la fiche.
                this.dialog.addEventListener('click', (event) => {
                    if (event.target === this.dialog || event.target.closest('[data-close-dialog]')) {
                        this.dialog.close();
                        return;
                    }

                    const action = event.target.closest('[data-action]')?.dataset.action;
                    if (action === 'travel') {
                        Common.clipboard.travel(this.donjon);
                    } else if (action === 'done') {
                        Common.done.toggle(this.donjon.id);
                        this.renderDoneButton();
                    }
                });
                document.body.appendChild(this.dialog);
            }

            const travel = RouletteCore.travelCommand(donjon.position);

            this.dialog.innerHTML = `
                <header class="dialog-head">
                    <span class="dungeon-img">
                        <img src="${escape(donjon.imageSource)}" alt="" onerror="this.remove()">
                    </span>
                    <div>
                        <p class="eyebrow">Niveau ${escape(donjon.niveau)}</p>
                        <h2 id="donjonDialogTitle">${escape(clean(donjon.donjon))}</h2>
                    </div>
                    <button type="button" class="dialog-close" data-close-dialog aria-label="Fermer">${icon('close')}</button>
                </header>
                <div class="dialog-body">
                    <dl class="details">
                        ${rows.map(([label, value]) => `
                            <div>
                                <dt>${label}</dt>
                                <dd>${escape(value || '—')}</dd>
                            </div>
                        `).join('')}
                    </dl>
                    <div class="dialog-actions">
                        ${travel ? `<button type="button" class="btn btn--dark btn--sm" data-action="travel">${icon('pin')}Copier <code>${escape(travel)}</code></button>` : ''}
                        <button type="button" class="btn btn--ghost btn--sm" data-action="done" aria-pressed="false"></button>
                    </div>
                </div>
            `;

            this.renderDoneButton();
            this.dialog.showModal();
        },

        renderDoneButton() {
            const button = this.dialog?.querySelector('[data-action="done"]');
            if (!button || !this.donjon) return;

            const isDone = Common.done.has(this.donjon.id);
            button.setAttribute('aria-pressed', String(isDone));
            button.classList.toggle('is-done', isDone);
            button.innerHTML = isDone
                ? `${Common.dom.icon('check')}Fait`
                : `${Common.dom.icon('check')}Marquer comme fait`;
        }
    },

    /**
     * Animations simples
     */
    animation: {
        /**
         * Affiche un élément masqué par l'attribut hidden, en rejouant son animation d'entrée
         */
        fadeIn(element) {
            if (!element) return;

            element.hidden = false;
            element.style.animation = 'none';
            void element.offsetWidth;
            element.style.animation = '';
        },

        shake(element) {
            if (!element) return;

            element.classList.remove('shake');
            void element.offsetWidth;
            element.classList.add('shake');
        }
    }
};

// Export pour utilisation dans d'autres modules
if (typeof window !== 'undefined') {
    window.Common = Common;
}
