/** Clave utilizada para persistir el carrito en localStorage */
const STORAGE_KEY = "iupi_cart";

/**
 * Administra el estado y la persistencia del carrito de compras.
 */
export default class Cart {
  /**
   * Inicializa el carrito cargando los ítems guardados previamente.
   */
  constructor() {
    /** @type {Array<Object>} */
    this.items = this.cargarDesdeStorage();
  }

  /**
   * Recupera los ítems del carrito desde localStorage.
   * @returns {Array<Object>} Lista de ítems guardados o un array vacío si no hay datos.
   */
  cargarDesdeStorage() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  /**
   * Guarda el estado actual del carrito en localStorage.
   * @returns {void}
   */
  guardarEnStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
  }

  /**
   * Agrega un producto (simple o con variante) al carrito o incrementa su cantidad
   * sin superar el stock disponible.
   * @param {import('./Product.js').default} product - Instancia del producto a agregar.
   * @param {import('./Product.js').ProductOption|null} [opcion=null] - Variante elegida si el producto es variable.
   * @param {number} [cantidad=1] - Cantidad de unidades a sumar.
   * @returns {void}
   */
  agregar(product, opcion = null, cantidad = 1) {
    const key = `${product.id}-${opcion ? opcion.id : "base"}`;
    const precio = opcion ? opcion.precio : product.precio;
    const stockMaximo = opcion ? opcion.stock : product.stock;
    const etiqueta = opcion ? opcion.etiqueta : null;

    const itemExistente = this.items.find((item) => item.key === key);
    if (itemExistente) {
      itemExistente.cantidad = Math.min(
        itemExistente.cantidad + cantidad,
        stockMaximo,
      );
    } else {
      this.items.push({
        key,
        productId: product.id,
        nombre: product.nombre,
        etiqueta,
        precio,
        stock: stockMaximo,
        imagen: product.imagen,
        cantidad: Math.min(cantidad, stockMaximo),
      });
    }

    this.guardarEnStorage();
  }

  /**
   * Elimina un ítem específico del carrito según su clave única.
   * @param {string} key - Clave única del ítem (ej. "571-1488").
   * @returns {void}
   */
  eliminar(key) {
    this.items = this.items.filter((item) => item.key !== key);
    this.guardarEnStorage();
  }

  /**
   * Actualiza la cantidad de un ítem en el carrito o lo elimina si llega a 0.
   * @param {string} key - Clave única del ítem (ej. "571-1488").
   * @param {number} nuevaCantidad - Nueva cantidad deseada.
   * @returns {void}
   */
  actualizarCantidad(key, nuevaCantidad) {
    const itemExistente = this.items.find((item) => item.key === key);
    if (!itemExistente) return;

    if (nuevaCantidad <= 0) {
      this.eliminar(key);
      return;
    }

    itemExistente.cantidad = Math.min(nuevaCantidad, itemExistente.stock);
    this.guardarEnStorage();
  }

  /**
   * Vacía por completo el carrito y actualiza el almacenamiento local.
   * @returns {void}
   */
  vaciar() {
    this.items = [];
    this.guardarEnStorage();
  }

  /**
   * Calcula el monto total a pagar sumando todos los ítems del carrito.
   * @returns {number} Importe total en pesos.
   */
  obtenerTotal() {
    return this.items.reduce(
      (acc, item) => acc + item.precio * item.cantidad,
      0,
    );
  }

  /**
   * Calcula la cantidad total de unidades en el carrito para el contador del header.
   * @returns {number} Suma total de unidades de todos los ítems.
   */
  obtenerCantidadTotal() {
    return this.items.reduce((acc, item) => acc + item.cantidad, 0);
  }

  /**
   * Genera la URL oficial de WhatsApp (wa.me) con el detalle completo del pedido codificado.
   * @param {string} [telefono=import.meta.env.VITE_WHATSAPP_PHONE] - Número de WhatsApp de Iupi desde variables de entorno.
   * @returns {string} Enlace listo para abrir WhatsApp con el mensaje prearmado.
   */
  generarEnlaceWhatsApp(telefono = import.meta.env.VITE_WHATSAPP_PHONE) {
    const lineas = this.items
      .map((item) => {
        const subtotal = (item.precio * item.cantidad).toLocaleString("es-AR");
        const variante = item.etiqueta ? ` (${item.etiqueta})` : "";
        return `- ${item.cantidad}x ${item.nombre}${variante}: $${subtotal}`;
      })
      .join("\n");

    const total = this.obtenerTotal().toLocaleString("es-AR");
    const mensaje = `¡Hola Iupi! Quiero hacer el siguiente pedido:\n\n${lineas}\n\n*Total estimado: $${total}*`;

    return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  }
}
