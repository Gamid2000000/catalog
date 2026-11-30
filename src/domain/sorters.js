/** Способы сортировки. Чтобы добавить новый, достаточно дописать запись. */
export const SORTERS = Object.freeze({
  asc: { label: 'Сначала дешёвые', compare: (a, b) => a.price - b.price },
  desc: { label: 'Сначала дорогие', compare: (a, b) => b.price - a.price },
  name: { label: 'По названию', compare: (a, b) => a.name.localeCompare(b.name, 'ru') },
});
