/*  INICIO menu_accessibility.js */
/*  Mejoras de accesibilidad para navegación por teclado del menú principal */

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        
        const menuItems = document.querySelectorAll(
            '#portal-navbar .has_subtree, #portal-navbar-mobile .has_subtree'
        );
        
        menuItems.forEach(function(menuItem) {
            const link = menuItem.querySelector('a.nav-link');
            const checkbox = menuItem.querySelector('input.opener');
            const label = menuItem.querySelector('label');
            const dropdown = menuItem.querySelector('ul');
            
            if (!link || !checkbox || !label || !dropdown) {
                return;
            }
            
            // Add ARIA attributes
            link.setAttribute('aria-haspopup', 'true');
            link.setAttribute('aria-expanded', 'false');
            dropdown.setAttribute('role', 'menu');
            dropdown.setAttribute('aria-label', link.textContent.trim());
            
            // Make dropdown links have proper role
            const dropdownLinks = dropdown.querySelectorAll('a.nav-link');
            dropdownLinks.forEach(function(dropdownLink) {
                dropdownLink.setAttribute('role', 'menuitem');
            });
            
            // Make label focusable
            label.setAttribute('tabindex', '0');
            label.setAttribute('role', 'button');
            
            // Function to check if menu is open
            function isOpen() {
                return checkbox.checked;
            }
            
            // Function to open menu
            function openMenu() {
                if (!isOpen()) {
                    checkbox.checked = true;
                    link.setAttribute('aria-expanded', 'true');
                    menuItem.classList.add('keyboard-open');
                    
                    // Focus first item in dropdown
                    setTimeout(function() {
                        const firstItem = dropdown.querySelector('a.nav-link');
                        if (firstItem) {
                            firstItem.focus();
                        }
                    }, 100);
                }
            }
            
            // Function to close menu
            function closeMenu() {
                if (isOpen()) {
                    checkbox.checked = false;
                    link.setAttribute('aria-expanded', 'false');
                    menuItem.classList.remove('keyboard-open');
                }
            }
            
            // Function to toggle menu
            function toggleMenu() {
                if (isOpen()) {
                    closeMenu();
                } else {
                    openMenu();
                }
            }
            
            // Handle keyboard on label (arrow icon)
            label.addEventListener('keydown', function(e) {
                switch(e.key) {
                    case 'Enter':
                    case ' ':
                        e.preventDefault();
                        toggleMenu();
                        break;
                    case 'Escape':
                        e.preventDefault();
                        closeMenu();
                        link.focus();
                        break;
                    case 'ArrowDown':
                        e.preventDefault();
                        openMenu();
                        break;
                }
            });
            
            // Handle keyboard on link
            link.addEventListener('keydown', function(e) {
                switch(e.key) {
                    case 'Enter':
                        // Let Enter navigate to the link
                        // But if Shift+Enter, toggle menu instead
                        if (e.shiftKey) {
                            e.preventDefault();
                            toggleMenu();
                        }
                        // Otherwise let default behavior (navigate)
                        break;
                    case ' ':
                        e.preventDefault();
                        toggleMenu();
                        break;
                    case 'Escape':
                        e.preventDefault();
                        closeMenu();
                        break;
                    case 'ArrowDown':
                        e.preventDefault();
                        openMenu();
                        break;
                    case 'ArrowRight':
                        // Move focus to the toggle button (label)
                        e.preventDefault();
                        label.focus();
                        break;
                }
            });
            
            // Handle keyboard navigation within dropdown
            dropdownLinks.forEach(function(dropdownLink, index) {
                dropdownLink.addEventListener('keydown', function(e) {
                    switch(e.key) {
                        case 'Escape':
                            e.preventDefault();
                            closeMenu();
                            label.focus();
                            break;
                        case 'ArrowDown':
                            e.preventDefault();
                            if (index < dropdownLinks.length - 1) {
                                dropdownLinks[index + 1].focus();
                            }
                            break;
                        case 'ArrowUp':
                            e.preventDefault();
                            if (index > 0) {
                                dropdownLinks[index - 1].focus();
                            } else {
                                label.focus();
                            }
                            break;
                        case 'Tab':
                            // Allow natural tab, but close menu
                            closeMenu();
                            break;
                    }
                });
            });
            
            // Close menu when focus leaves the menu item entirely
            menuItem.addEventListener('focusout', function(e) {
                setTimeout(function() {
                    if (!menuItem.contains(document.activeElement)) {
                        closeMenu();
                    }
                }, 100);
            });
            
            // Update aria-expanded when checkbox changes (from any source)
            checkbox.addEventListener('change', function() {
                link.setAttribute('aria-expanded', isOpen() ? 'true' : 'false');
                if (isOpen()) {
                    menuItem.classList.add('keyboard-open');
                } else {
                    menuItem.classList.remove('keyboard-open');
                }
            });
        });
        
        // Selector d'idioma: botó que obre i tanca una llista d'enllaços (patró
        // disclosure, no menú ARIA). Intro i Espai ja fan clic en un <button>.
        const langSelector = document.querySelector('#portal-navbar .nav-lang.has_subtree');
        if (langSelector) {
            const langLink = langSelector.querySelector(':scope > button.nav-link');
            const langDropdown = langSelector.querySelector('ul.dropdown');

            if (langLink && langDropdown) {
                langLink.setAttribute('aria-expanded', 'false');

                let langOpen = false;
                
                function openLangMenu() {
                    if (!langOpen) {
                        langSelector.classList.add('keyboard-open');
                        langLink.setAttribute('aria-expanded', 'true');
                        langOpen = true;
                    }
                }
                
                function closeLangMenu() {
                    if (langOpen) {
                        langSelector.classList.remove('keyboard-open');
                        langLink.setAttribute('aria-expanded', 'false');
                        langOpen = false;
                    }
                }
                
                // Clic, Intro o Espai: obre o tanca la llista.
                langLink.addEventListener('click', function() {
                    if (langOpen) {
                        closeLangMenu();
                    } else {
                        openLangMenu();
                    }
                });

                langLink.addEventListener('keydown', function(e) {
                    if (e.key === 'ArrowDown' && !langOpen) {
                        e.preventDefault();
                        openLangMenu();
                    }
                });

                // Escape des del botó o des d'un idioma: tanca i torna al botó.
                langSelector.addEventListener('keydown', function(e) {
                    if (e.key === 'Escape' && langOpen) {
                        e.preventDefault();
                        closeLangMenu();
                        langLink.focus();
                    }
                });
                
                langSelector.addEventListener('focusout', function(e) {
                    setTimeout(function() {
                        if (!langSelector.contains(document.activeElement)) {
                            closeLangMenu();
                        }
                    }, 100);
                });
                
                langSelector.addEventListener('mouseleave', function() {
                    closeLangMenu();
                });
            }
        }
    });
})();

/*  FIN menu_accessibility.js */
