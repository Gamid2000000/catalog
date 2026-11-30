/**
 * Фильтры. Каждый отвечает за одно условие и имеет общий метод matches(product).
 * Новое условие = новый класс, остальной код менять не нужно.
 */
export class Filter {
  matches(_product) {
    throw new Error('Метод matches должен быть реализован');
  }
}

export class SearchFilter extends Filter {
  constructor(text) {
    super();
    this.text = text.trim().toLowerCase();
  }
  matches(product) {
    return !this.text || product.name.toLowerCase().includes(this.text);
  }
}

export class CategoryFilter extends Filter {
  constructor(category) {
    super();
    this.category = category;
  }
  matches(product) {
    return !this.category || product.categories.includes(this.category);
  }
}

export class PriceRangeFilter extends Filter {
  constructor(min, max) {
    super();
    this.min = Number.isFinite(min) ? min : 0;
    this.max = Number.isFinite(max) ? max : Infinity;
  }
  matches(product) {
    return product.price >= this.min && product.price <= this.max;
  }
}

export class SaleFilter extends Filter {
  constructor(onlySale) {
    super();
    this.onlySale = onlySale;
  }
  matches(product) {
    return !this.onlySale || product.isOnSale;
  }
}
