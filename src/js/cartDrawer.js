/**
 * Inicializa el panel lateral del carrito (apertura y cierre).
 * @param {import('./Cart.js').default} cart - Instancia del carrito de compras.
 * @returns {void}
 */
export function initCartDrawer(cart) {
  const cartToggle = document.getElementById("cart-toggle");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartOverlay = document.getElementById("cart-overlay");
  const cartClose = document.getElementById("cart-close");
  const cartCount = document.getElementById("cart-count");
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const whatsappBtn = document.getElementById("whatsapp-order-btn");

  if (!cartDrawer) return;

  /**
   * Abre el panel lateral del carrito.
   * @returns {void}
   */
  function openDrawer() {
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }

  /**
   * Cierra el panel lateral del carrito.
   * @returns {void}
   */
  function closeDrawer() {
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }

  /**
   * Renderiza el contenido del carrito, los totales y el contador del header.
   * @returns {void}
   */
  function renderCart() {
    cartCount.textContent = cart.obtenerCantidadTotal();
    cartTotal.textContent = `$${cart.obtenerTotal().toLocaleString("es-AR")}`;

    if (cart.items.length === 0) {
      cartItems.innerHTML =
        '<p class="cart-drawer__empty">Tu carrito está vacío. ¡Sumá tus snacks favoritos!</p>';
      whatsappBtn.disabled = true;
      return;
    }

    whatsappBtn.disabled = false;

    cartItems.innerHTML = cart.items
      .map((item) => {
        const subtotal = (item.precio * item.cantidad).toLocaleString("es-AR");
        const varianteHTML = item.etiqueta
          ? `<span class="cart-item__variant">${item.etiqueta}</span>`
          : "";

        return `
            <article class="cart-item" data-key="${item.key}">
            <img src="${item.imagen}" alt="${item.nombre}" class="cart-item__img" />
            <div class="cart-item__info">
                <h3 class="cart-item__title">${item.nombre}</h3>
                ${varianteHTML}
                <p class="cart-item__price">$${subtotal}</p>
                <div class="cart-item__controls">
                <button type="button" class="cart-item__qty-btn" data-action="decrease" aria-label="Restar unidad">-</button>
                <span class="cart-item__qty">${item.cantidad}</span>
                <button type="button" class="cart-item__qty-btn" data-action="increase" aria-label="Sumar unidad" ${item.cantidad >= item.stock ? "disabled" : ""}>+</button>
                </div>
            </div>
            <button type="button" class="cart-item__remove" data-action="remove" aria-label="Eliminar producto">&times;</button>
            </article>
        `;
      })
    .join("");
  }

  cartToggle?.addEventListener("click", openDrawer);
  cartClose?.addEventListener("click", closeDrawer);
  cartOverlay?.addEventListener("click", closeDrawer);
}
