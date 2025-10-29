/**
 * Menu Loader - Utilitaire pour charger le menu sur toutes les pages
 * Roulette à donjons v3
 */

class MenuLoader {
    static async loadMenu() {
        try {
            const response = await fetch('menu.html');
            if (!response.ok) {
                throw new Error('Impossible de charger le menu');
            }
            
            const menuHTML = await response.text();
            const menuContainer = document.getElementById('menu-container');
            
            if (menuContainer) {
                menuContainer.innerHTML = menuHTML;
                
                // Marquer la page active après le chargement
                setTimeout(() => {
                    const currentPage = document.body.getAttribute('data-page');
                    if (currentPage) {
                        const activeLink = document.querySelector(`[data-page="${currentPage}"]`);
                        if (activeLink) {
                            activeLink.classList.add('active');
                        }
                    }
                }, 100);
            }
        } catch (error) {
            console.error('Erreur lors du chargement du menu:', error);
            // Fallback en cas d'erreur
            this.createFallbackMenu();
        }
    }
    
    static createFallbackMenu() {
        const menuContainer = document.getElementById('menu-container');
        if (!menuContainer) return;
        
        const currentPage = document.body.getAttribute('data-page');
        
        const fallbackMenu = `
            <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
                <div class="container-fluid">
                    <a class="navbar-brand" href="index.html">Roulette à donjons</a>
                    <div class="navbar-nav">
                        <a class="nav-link ${currentPage === 'index' ? 'active' : ''}" href="index.html">Accueil</a>
                        <a class="nav-link ${currentPage === 'roulette' ? 'active' : ''}" href="roulette.html">Roulette</a>
                        <a class="nav-link ${currentPage === 'livre' ? 'active' : ''}" href="livre.html">Donjons</a>
                        <a class="nav-link ${currentPage === 'infos' ? 'active' : ''}" href="infos.html">Infos</a>
                        <a class="nav-link ${currentPage === 'faq' ? 'active' : ''}" href="faq.html">FAQ</a>
                        <a class="nav-link ${currentPage === 'soutenir' ? 'active' : ''}" href="soutenir.html">Soutenir</a>
                    </div>
                </div>
            </nav>
        `;
        
        menuContainer.innerHTML = fallbackMenu;
    }
}

// Auto-chargement du menu
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => MenuLoader.loadMenu());
} else {
    MenuLoader.loadMenu();
}

// Export pour utilisation globale
if (typeof window !== 'undefined') {
    window.MenuLoader = MenuLoader;
}
