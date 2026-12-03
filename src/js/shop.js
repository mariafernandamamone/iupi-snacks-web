import Product from "./models/Product.js";
import { products } from "./products.js";

// ==========================================
// FUNCIONES AUXILIARES (HELPERS)
// ==========================================

/**
 * Genera el marcado HTML de una tarjeta de producto.
 * @param {import('./models/Product.js').default} product - Instancia del producto.
 * @returns {string} HTML de la tarjeta.
 */
function createProductCardHTML(product) {
  const sinStock = !product.tieneStock();
  const baseUrl = import.meta.env.BASE_URL;
  const imgSrc = `${baseUrl}${product.imagen.replace(/^\//, "")}`;

  const extracto =
    product.descripcion.length > 90
      ? `${product.descripcion.slice(0, 90)}...`
      : product.descripcion;

  const opcionesHTML = product.esVariable()
    ? `<div class="product-card__options">
        ${product.opciones
          .map(
            (opcion, index) => `
          <label class="product-card__option">
            <input type="radio" name="option-${product.id}" value="${opcion.id}" ${index === 0 ? "checked" : ""} ${opcion.stock <= 0 ? "disabled" : ""} />
            <span>${opcion.etiqueta}</span>
          </label>
        `,
          )
          .join("")}
      </div>`
    : "";

  const precioInicial = product.esVariable()
    ? `$${product.opciones[0].precio.toLocaleString("es-AR")}`
    : product.obtenerTextoPrecio();

  return `
    <article class="product-card ${sinStock ? "is-out-of-stock" : ""}" data-product-id="${product.id}">
      <div class="product-card__img-wrap">
        <img src="${imgSrc}" alt="${product.nombre}" loading="lazy" />
        <span class="product-card__badge">${product.categoria}</span>
        ${sinStock ? '<span class="product-card__stock-tag">Sin stock</span>' : ""}
      </div>
      <div class="product-card__body">
        <h3 class="product-card__title">${product.nombre}</h3>
        <p class="product-card__excerpt">${extracto}</p>
        <button type="button" class="product-card__details-btn" data-action="details">
          Ver más
        </button>
        ${opcionesHTML}
        <div class="product-card__footer">
          <span class="product-card__price">${precioInicial}</span>
          <button type="button" class="btn btn--primary product-card__add-btn" data-action="add" ${sinStock ? "disabled" : ""}>
            ${sinStock ? "Sin stock" : "Agregar"}
          </button>
        </div>
      </div>
    </article>
  `;
}

/**
 * Renderiza una lista de productos dentro del contenedor especificado.
 * @param {import('./models/Product.js').default[]} productsList - Lista de productos a mostrar.
 * @param {HTMLElement} container - Elemento contenedor de la grilla.
 * @returns {void}
 */
function renderProducts(productsList, container) {
  container.innerHTML = productsList.map(createProductCardHTML).join("");
}

/**
 * Genera el HTML de los radio buttons para las opciones dentro del modal.
 * @param {import('./models/Product.js').default} product - Instancia del producto.
 * @returns {string} HTML de las opciones o cadena vacía si no es variable.
 */
function createModalOptionsHTML(product) {
  if (!product.esVariable()) return "";

  return product.opciones
    .map(
      (opcion, index) => `
      <label class="product-card__option">
        <input type="radio" name="modal-option" value="${opcion.id}" ${index === 0 ? "checked" : ""} ${opcion.stock <= 0 ? "disabled" : ""} />
        <span>${opcion.etiqueta}</span>
      </label>
    `
    )
    .join("");
}

// ==========================================
// INICIALIZACIÓN DE LA TIENDA
// ==========================================

/**
 * Inicializa la lógica de categorías, productos y modal de la tienda.
 * @param {import('./models/Cart.js').default} cart - Instancia del carrito.
 * @param {{ renderCart: () => void, openDrawer: () => void }} cartDrawer - Controles del drawer del carrito.
 * @returns {void}
 */
export function initShop(cart, cartDrawer) {
  const categoriesGrid = document.getElementById("categories-grid");
  if (!categoriesGrid) return;

  const productsView = document.getElementById("products-view");
  const productsGrid = document.getElementById("products-grid");
  const currentCategoryTitle = document.getElementById(
    "current-category-title",
  );
  const backBtn = document.getElementById("back-to-categories");
  const filterBtns = document.querySelectorAll(".filter-btn");

  const modal = document.getElementById("product-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalOptions = document.getElementById("modal-options");
  const modalPrice = document.getElementById("modal-price");
  const modalAddBtn = document.getElementById("modal-add-btn");
  const baseUrl = import.meta.env.BASE_URL;

  let currentModalProduct = null;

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
    const filtrados = catalogo.filter((item) => item.categoria === categoryName);
    renderProducts(filtrados, productsGrid);

    categoriesGrid.classList.add("is-hidden");
    productsView.classList.remove("is-hidden");
    currentCategoryTitle.textContent = categoryName;

    filterBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.category === categoryName);
    });
  }

  /** Abre el modal con los detalles del producto seleccionado. 
   * @param {import('./models/Product.js').default} product */
  function openProductModal(product) {
    currentModalProduct = product;
    modalImg.src = `${baseUrl}${product.imagen.replace(/^\//, "")}`;
    modalImg.alt = product.nombre;
    modalCategory.textContent = product.categoria;
    modalTitle.textContent = product.nombre;
    modalDesc.textContent = product.descripcion;
    modalOptions.innerHTML = createModalOptionsHTML(product);
    modalPrice.textContent = product.esVariable() ? `$${product.opciones[0].precio.toLocaleString("es-AR")}` : product.obtenerTextoPrecio();
    const sinStock = !product.tieneStock();
    modalAddBtn.disabled = sinStock;
    modalAddBtn.textContent = sinStock ? "Sin stock" : "Agregar al pedido";

    modal.showModal();
  }

  // ==========================================
  // EVENTOS DE LA TIENDA Y MODAL
  // ==========================================

  categoriesGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".category-card");
    if (!card) return;

    showCategory(card.dataset.category);
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => showCategory(btn.dataset.category));
  });

  backBtn.addEventListener("click", showCategories);

  productsGrid.addEventListener("change", (e) => {
    if (!e.target.matches('input[type="radio"]')) return;

    const card = e.target.closest(".product-card");
    if (!card) return;

    const product = catalogo.find((item) => item.id === Number(card.dataset.productId));

    const opcion = product.opciones.find(op => op.id === Number(e.target.value));

    card.querySelector(".product-card__price").textContent = `$${opcion.precio.toLocaleString("es-AR")}`;
  });

  productsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const card = e.target.closest(".product-card");
    if (!card) return;

    const product = catalogo.find(
      (item) => item.id === Number(card.dataset.productId),
    );
    if (!product) return;

    if (btn.dataset.action === "add") {
      let opcion = null;

      if (product.esVariable()) {
        const radioChecked = card.querySelector('input[type="radio"]:checked');
        opcion = product.opciones.find(
          (op) => op.id === Number(radioChecked.value),
        );
      }

      cart.agregar(product, opcion, 1);
      cartDrawer.renderCart();
      cartDrawer.openDrawer();
    }

    if (btn.dataset.action === "details") {
      openProductModal(product);
    }

  });

  modalOptions.addEventListener('change', (e) => {
    if (!e.target.matches('input[type="radio"]')) return;
    if (!currentModalProduct) return;

    const opcion = currentModalProduct.opciones.find((op) => op.id === Number(e.target.value));
    if (opcion) {
      modalPrice.textContent = `$${opcion.precio.toLocaleString("es-AR")}`;
    }
  });

  modalAddBtn.addEventListener("click", () => {
    if (!currentModalProduct) return;

    let opcion = null;
    if (currentModalProduct.esVariable()) {
      const radioChecked = modalOptions.querySelector('input[type="radio"]:checked');
      opcion = currentModalProduct.opciones.find(
        (op) => op.id === Number(radioChecked.value),
      );
    }

    cart.agregar(currentModalProduct, opcion, 1);
    modal.close();
    cartDrawer.renderCart();
    cartDrawer.openDrawer();
  });

  modalClose.addEventListener("click", () => modal.close());

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });

  const params = new URLSearchParams(window.location.search);
  const categoriaInicial = params.get("categoria");

  if (categoriaInicial && catalogo.some((item) => item.categoria === categoriaInicial)) {
    showCategory(categoriaInicial);
  }
}
