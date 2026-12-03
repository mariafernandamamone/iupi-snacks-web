import Cart from './models/Cart.js';
import { initCartDrawer } from './cartDrawer.js';
import { initShop } from './shop.js';

/**
 * Inicializa la navegación principal y los módulos de la aplicación.
 */
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });
  }

  const submenuBtns = document.querySelectorAll('.header__submenu-btn');

  submenuBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const dropdownItem = btn.closest('.header__item--dropdown');
      if (!dropdownItem) return;

      const isOpen = dropdownItem.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', isOpen);
    });
  });

  const cart = new Cart();
  const drawer = initCartDrawer(cart);
  initShop(cart, drawer);
});