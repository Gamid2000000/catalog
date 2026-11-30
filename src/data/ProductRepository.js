import { Product } from '../models/Product.js';

/**
 * Единственная задача — достать товары из источника и превратить их в Product.
 * Источник (fetch) передаётся снаружи, поэтому в тестах его легко подменить.
 */
export class ProductRepository {
  #url;
  #fetch;
  #cache = null;

  constructor(url, fetchFn = (u) => fetch(u)) {
    this.#url = url;
    this.#fetch = fetchFn;
  }

  async getAll() {
    if (!this.#cache) {
      const response = await this.#fetch(this.#url);
      if (!response.ok) throw new Error(`Не удалось загрузить товары (код ${response.status})`);
      const rows = await response.json();
      this.#cache = rows.map((row) => new Product(row));
    }
    return this.#cache;
  }
}
