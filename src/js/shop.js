import Product from "./models/Product.js";
import { products } from "./products.js";

/**
 * Inicializa la lógica de categorías, productos y modal de la tienda.
 * @param {{ renderCart: () => void, openDrawer: () => void }} cartDrawer - Controles del drawer del carrito.
 * @returns {void}
 */
export function initShop(cartDrawer) {
  const categoriesGrid = document.getElementById("categories-grid");
  if (!categoriesGrid) return;

  const productsView = document.getElementById("products-view");
  const productsGrid = document.getElementById("products-grid");
  const currentCategoryTitle = document.getElementById(
    "current-category-title",
  );
  const backBtn = document.getElementById("back-to-categories");
  const filterBtns = document.querySelectorAll(".filter-btn");

  const catalogo = products.map((item) => new Product(item));

  /**
   * Muestra la grilla principal de categorías y oculta la vista de productos.
   * @returns {void}
   */
  function showCategories() {
    categoriesGrid.classList.remove("is-hidden");
    productsView.classList.add("is-hidden");
    filterBtns.forEach((btn) => btn.classList.remove("is-active"));
  }

  /**
   * Muestra los productos filtrados de una categoría específica.
   * @param {string} categoryName - Nombre de la categoría seleccionada.
   * @returns {void}
   */
  function showCategory(categoryName) {
    categoriesGrid.classList.add("is-hidden");
    productsView.classList.remove("is-hidden");
    currentCategoryTitle.textContent = categoryName;

    filterBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.category === categoryName);
    });
  }

  categoriesGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".category-card");
    if (!card) return;

    showCategory(card.dataset.category);
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => showCategory(btn.dataset.category));
  });

  backBtn.addEventListener("click", showCategories);
}