/**
 * Бизнес-логика каталога: загрузка, подсчёт категорий, поиск.
 * Зависит от абстракции репозитория (нужен метод getAll), а не от конкретного источника.
 */
export class CatalogService {
  #repository;
  #sorters;
  #products = [];

  constructor(repository, sorters) {
    this.#repository = repository;
    this.#sorters = sorters;
  }

  async load() {
    this.#products = await this.#repository.getAll();
  }

  get total() {
    return this.#products.length;
  }

  /** Map «категория → количество товаров», по алфавиту. */
  categoryCounts() {
    const counts = new Map();
    for (const product of this.#products) {
      for (const category of product.categories) {
        counts.set(category, (counts.get(category) ?? 0) + 1);
      }
    }
    return new Map([...counts].sort(([a], [b]) => a.localeCompare(b, 'ru')));
  }

  find(filters, sortKey) {
    const { compare } = this.#sorters[sortKey] ?? Object.values(this.#sorters)[0];
    return this.#products.filter((p) => filters.every((f) => f.matches(p))).sort(compare);
  }
}
