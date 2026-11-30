/** Товар каталога. Неизменяемый объект: хранит данные и знает только про себя. */
export class Product {
  constructor({ id, name, categories, price, oldPrice = null, dimensions = null, hasVariants = false, url }) {
    this.id = id;
    this.name = name;
    this.categories = categories;
    this.price = price;
    this.oldPrice = oldPrice;
    this.dimensions = dimensions;
    this.hasVariants = hasVariants;
    this.url = url;
    Object.freeze(this);
  }

  get isOnSale() {
    return this.oldPrice !== null && this.oldPrice > this.price;
  }

  get discountPercent() {
    return this.isOnSale ? Math.round((1 - this.price / this.oldPrice) * 100) : 0;
  }
}
