import { SearchFilter, CategoryFilter, PriceRangeFilter, SaleFilter } from './filters.js';

/** Превращает состояние формы в список фильтров. */
export function buildFilters({ query, category, min, max, onlySale }) {
  return [
    new SearchFilter(query),
    new CategoryFilter(category),
    new PriceRangeFilter(min, max),
    new SaleFilter(onlySale),
  ];
}
