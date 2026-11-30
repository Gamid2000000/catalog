import { formatPrice, pluralizeProducts } from './format.js';

/** Отрисовка списка карточек. Только DOM: фильтровать и считать не умеет. */
export class CatalogView {
  #els;
  #pageSize;
  #products = [];
  #shown = 0;

  constructor({ grid, count, more }, pageSize = 48) {
    this.#els = { grid, count, more };
    this.#pageSize = pageSize;
    more.addEventListener('click', () => this.#showMore());
  }

  render(products) {
    this.#products = products;
    this.#shown = 0;
    this.#els.grid.replaceChildren();
    this.#els.count.replaceChildren(this.#countLabel(products.length));
    if (products.length === 0) {
      this.#els.grid.append(this.#el('div', 'empty', 'Ничего не найдено. Измените цену или категорию.'));
      this.#els.more.hidden = true;
      return;
    }
    this.#showMore();
  }

  showError(text) {
    this.#els.grid.replaceChildren(this.#el('div', 'empty', text));
    this.#els.more.hidden = true;
  }

  #showMore() {
    const next = this.#products.slice(this.#shown, this.#shown + this.#pageSize);
    this.#els.grid.append(...next.map((p) => this.#card(p)));
    this.#shown += next.length;
    this.#els.more.hidden = this.#shown >= this.#products.length;
  }

  #countLabel(n) {
    const fragment = document.createDocumentFragment();
    fragment.append(this.#el('b', '', String(n)), ` ${pluralizeProducts(n)}`);
    return fragment;
  }

  #el(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  #card(p) {
    const card = this.#el('div', 'card');
    card.append(this.#el('div', 'cat', p.categories.join(' / ')), this.#el('h2', 'name', p.name));
    if (p.dimensions) card.append(this.#el('div', 'dim', p.dimensions));

    const price = this.#el('div', 'price');
    price.append(this.#el('b', '', (p.hasVariants ? 'от ' : '') + formatPrice(p.price)));
    if (p.isOnSale) {
      price.append(this.#el('s', '', formatPrice(p.oldPrice)), this.#el('i', '', `−${p.discountPercent}%`));
    }

    const link = this.#el('a', '', 'Открыть на сайте');
    link.href = p.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    card.append(price, link);
    return card;
  }
}
