# Каталог мебели

Статический каталог с поиском и фильтрами. Без сборки и зависимостей.

## Структура

```
index.html              страница
styles/main.css         оформление
data/products.json      товары (единственный файл, который меняется при обновлении цен)
src/
  main.js               сборка приложения (composition root)
  models/Product.js     модель товара
  data/                 загрузка данных (ProductRepository)
  domain/               логика: фильтры, сортировки, CatalogService
  ui/                   отображение: карточки, панель фильтров, форматирование
tests/catalog.test.js   тесты логики
```

## Принципы

- Одна задача на модуль: данные, логика и отображение разделены.
- Новый фильтр: новый класс в `domain/filters.js` и строка в `domain/buildFilters.js`. Новая сортировка: запись в `domain/sorters.js`.
- `CatalogService` зависит только от метода `getAll()`, источник данных можно заменить (в тестах так и сделано).

## Запуск

Модули браузер не загружает с `file://`, поэтому нужен сервер:

```
npm start        # или: python3 -m http.server 8000
```

Открыть http://localhost:8000. Тесты: `npm test` (нужен Node 18+).

## GitHub Pages

Залить всё содержимое папки в репозиторий → Settings → Pages → ветка main, папка / (root).

## Обновление цен

Заменить `data/products.json`. Формат записи:
`id, name, categories[], price, oldPrice (или null), dimensions (или null), hasVariants, url`.
