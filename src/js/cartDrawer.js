/**
 * Inicializa el panel lateral del carrito, sus eventos y el envío por WhatsApp.
 * @param {import('./models/Cart.js').default} cart - Instancia del carrito de compras.
 * @returns {{ renderCart: () => void, openDrawer: () => void } | undefined}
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

  const baseUrl = import.meta.env.BASE_URL;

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
   * Renderiza los ítems del carrito, los totales y el contador del header.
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
        const imgSrc = `${baseUrl}${item.imagen.replace(/^\//, "")}`;
        const varianteHTML = item.etiqueta
          ? `<span class="cart-item__variant">${item.etiqueta}</span>`
          : "";

        return `
          <article class="cart-item" data-key="${item.key}">
            <img src="${imgSrc}" alt="${item.nombre}" class="cart-item__img" />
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

  // Delegación de eventos para modificar cantidades o eliminar ítems
  cartItems.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;

    const itemEl = btn.closest(".cart-item");
    if (!itemEl) return;

    const key = itemEl.dataset.key;
    const action = btn.dataset.action;

    const item = cart.items.find((i) => i.key === key);
    if (!item) return;

    switch (action) {
      case "increase":
        cart.actualizarCantidad(key, item.cantidad + 1);
        break;

      case "decrease":
        cart.actualizarCantidad(key, item.cantidad - 1);
        break;

      case "remove":
        cart.eliminar(key);
        break;
    }

    renderCart();
  });

  whatsappBtn.addEventListener("click", () => {
    if (cart.items.length === 0) return;
    window.open(cart.generarEnlaceWhatsApp(), "_blank", "noopener,noreferrer");
  });

  cartToggle?.addEventListener("click", openDrawer);
  cartClose?.addEventListener("click", closeDrawer);
  cartOverlay?.addEventListener("click", closeDrawer);

  renderCart();

  return { renderCart, openDrawer };
}