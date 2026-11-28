/**
 * Inicializa la navegación principal y los controles globales del sitio.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Menú hamburguesa en dispositivos móviles
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  // Submenú desplegable de categorías en móvil
  const dropdownItem = document.querySelector('.header__item--dropdown');
  const submenuBtn = document.querySelector('.header__submenu-btn');

  if (dropdownItem && submenuBtn) {
    submenuBtn.addEventListener('click', () => {
      const isExpanded = dropdownItem.classList.toggle('is-open');
      submenuBtn.setAttribute('aria-expanded', isExpanded);
    });
  }
});