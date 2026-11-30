import Cart from './models/Cart.js';
import { initCartDrawer } from './cartDrawer.js';

/**
 * Inicializa la navegación principal y los controles globales del sitio.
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

  const cart = new Cart();
  initCartDrawer(cart);
});