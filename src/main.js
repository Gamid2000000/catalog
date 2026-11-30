import { ProductRepository } from './data/ProductRepository.js';
import { CatalogService } from './domain/CatalogService.js';
import { SORTERS } from './domain/sorters.js';
import { buildFilters } from './domain/buildFilters.js';
import { FiltersPanel } from './ui/FiltersPanel.js';
import { CatalogView } from './ui/CatalogView.js';

/** Composition root: единственное место, где части приложения собираются вместе. */
const $ = (id) => document.getElementById(id);

const service = new CatalogService(new ProductRepository('data/products.json'), SORTERS);
const view = new CatalogView({ grid: $('grid'), count: $('count'), more: $('more') });
const panel = new FiltersPanel(
  { query: $('q'), category: $('cat'), min: $('min'), max: $('max'), sort: $('sort'), sale: $('sale'), reset: $('reset') },
  update,
);

function update() {
  const { sort, ...filterState } = panel.state;
  view.render(service.find(buildFilters(filterState), sort));
}

try {
  await service.load();
  panel.fillSorters(SORTERS);
  panel.fillCategories(service.categoryCounts(), service.total);
  update();
} catch (error) {
  view.showError(error.message);
}
