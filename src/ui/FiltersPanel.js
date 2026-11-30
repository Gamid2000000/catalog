/** Панель фильтров: читает форму и сообщает об изменениях. Про данные ничего не знает. */
export class FiltersPanel {
  #els;

  constructor(els, onChange) {
    this.#els = els;
    const { query, min, max, category, sort, sale, reset } = els;
    [query, min, max].forEach((el) => el.addEventListener('input', onChange));
    [category, sort, sale].forEach((el) => el.addEventListener('change', onChange));
    reset.addEventListener('click', () => {
      this.reset();
      onChange();
    });
  }

  fillCategories(counts, total) {
    const options = [new Option(`Все категории (${total})`, '')];
    for (const [name, count] of counts) options.push(new Option(`${name} (${count})`, name));
    this.#els.category.replaceChildren(...options);
  }

  fillSorters(sorters) {
    const options = Object.entries(sorters).map(([key, s]) => new Option(s.label, key));
    this.#els.sort.replaceChildren(...options);
  }

  get state() {
    const { query, min, max, category, sort, sale } = this.#els;
    return {
      query: query.value,
      category: category.value,
      min: parseFloat(min.value),
      max: parseFloat(max.value),
      onlySale: sale.checked,
      sort: sort.value,
    };
  }

  reset() {
    const { query, min, max, category, sort, sale } = this.#els;
    query.value = min.value = max.value = '';
    category.selectedIndex = 0;
    sort.selectedIndex = 0;
    sale.checked = false;
  }
}
