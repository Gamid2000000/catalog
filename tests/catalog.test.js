import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Product } from '../src/models/Product.js';
import { CatalogService } from '../src/domain/CatalogService.js';
import { SORTERS } from '../src/domain/sorters.js';
import { buildFilters } from '../src/domain/buildFilters.js';
import { ProductRepository } from '../src/data/ProductRepository.js';

const rows = [
  { id: 1, name: 'Кухня «Монако»', categories: ['Кухни', 'Прямые'], price: 187700, url: 'u1' },
  { id: 2, name: 'Кухня «Гарвард»', categories: ['Кухни', 'Прямые'], price: 70000, oldPrice: 84000, url: 'u2' },
  { id: 3, name: 'Кушетка «Рио»', categories: ['Банкетки, кушетки'], price: 40000, oldPrice: 45000, url: 'u3' },
];

// Фейковый репозиторий: сервису важен только метод getAll()
const fakeRepo = { getAll: async () => rows.map((r) => new Product(r)) };
const noFilters = { query: '', category: '', min: NaN, max: NaN, onlySale: false };

async function makeService() {
  const service = new CatalogService(fakeRepo, SORTERS);
  await service.load();
  return service;
}

test('скидка считается в процентах', () => {
  assert.equal(new Product(rows[1]).discountPercent, 17);
  assert.equal(new Product(rows[0]).isOnSale, false);
});

test('без фильтров возвращает всё, дешёвые первыми', async () => {
  const result = (await makeService()).find(buildFilters(noFilters), 'asc');
  assert.deepEqual(result.map((p) => p.id), [3, 2, 1]);
});

test('фильтр по категории и цене', async () => {
  const service = await makeService();
  const result = service.find(buildFilters({ ...noFilters, category: 'Кухни', max: 100000 }), 'asc');
  assert.deepEqual(result.map((p) => p.id), [2]);
});

test('поиск не зависит от регистра', async () => {
  const result = (await makeService()).find(buildFilters({ ...noFilters, query: 'РИО' }), 'asc');
  assert.deepEqual(result.map((p) => p.id), [3]);
});

test('только со скидкой', async () => {
  const result = (await makeService()).find(buildFilters({ ...noFilters, onlySale: true }), 'desc');
  assert.deepEqual(result.map((p) => p.id), [2, 3]);
});

test('счётчики категорий', async () => {
  const counts = (await makeService()).categoryCounts();
  assert.equal(counts.get('Кухни'), 2);
  assert.equal(counts.get('Прямые'), 2);
});

test('репозиторий сообщает об ошибке загрузки', async () => {
  const repo = new ProductRepository('x', async () => ({ ok: false, status: 404 }));
  await assert.rejects(() => repo.getAll(), /404/);
});
