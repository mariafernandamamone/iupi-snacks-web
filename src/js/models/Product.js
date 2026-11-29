/**
 * @typedef {Object} ProductOption
 * @property {number} id - Identificador único de la variante
 * @property {string} etiqueta - Nombre de la presentación (ej. "x12", "16 unidades")
 * @property {number} precio - Precio de esta variante
 * @property {number} stock - Cantidad disponible de esta variante
 */

/**
 * Representa un producto del catálogo de Iupi (simple o con variantes).
 */
export default class Product {
  /**
   * Crea una instancia de Product.
   * @param {Object} datos - Objeto crudo proveniente de products.js
   * @param {number} datos.id - ID único del producto
   * @param {string} datos.nombre - Nombre del producto
   * @param {string} datos.categoria - Categoría a la que pertenece
   * @param {string} datos.imagen - Ruta relativa de la imagen WebP
   * @param {string} datos.descripcion - Descripción e ingredientes
   * @param {number} [datos.precio=0] - Precio unitario (solo productos simples)
   * @param {number} [datos.stock=0] - Stock disponible (solo productos simples)
   * @param {ProductOption[]} [datos.opciones=[]] - Lista de variantes (solo productos variables)
   */
  constructor({ id, nombre, categoria, imagen, descripcion, precio = 0, stock = 0, opciones = [] }) {
    this.id = id;
    this.nombre = nombre;
    this.categoria = categoria;
    this.imagen = imagen;
    this.descripcion = descripcion;
    this.precio = precio;
    this.stock = stock;
    this.opciones = opciones;
  }

  /**
   * Indica si el producto tiene múltiples presentaciones/variantes.
   * @returns {boolean} True si tiene opciones, false si es un producto simple.
   */
  esVariable() {
    return this.opciones.length > 0;
  }

 /**
   * Devuelve el precio o rango de precios formateado para mostrar en pantalla.
   * @returns {string} Precio formateado (ej. "$13.000" o "$31.000 - $41.500").
   */
  obtenerTextoPrecio() {
    if (!this.esVariable()) {
      return `$${this.precio.toLocaleString('es-AR')}`;
    }

    const precios = this.opciones.map(op => op.precio);
    const precioMin = Math.min(...precios);
    const precioMax = Math.max(...precios);

    return `$${precioMin.toLocaleString('es-AR')} - $${precioMax.toLocaleString('es-AR')}`;
  }

  /**
   * Verifica si el producto cuenta con unidades disponibles para la venta.
   * @returns {boolean} True si hay stock en el producto simple o en alguna variante.
   */
  tieneStock() {
    if (!this.esVariable()) {
      return this.stock > 0;
    }

    return this.opciones.some(op => op.stock > 0);
  }
}