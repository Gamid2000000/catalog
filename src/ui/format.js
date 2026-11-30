export function formatPrice(value) {
  return `${value.toLocaleString('ru-RU')}\u00a0₽`;
}

export function pluralizeProducts(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod100 > 10 && mod100 < 15) return 'товаров';
  if (mod10 === 1) return 'товар';
  if (mod10 > 1 && mod10 < 5) return 'товара';
  return 'товаров';
}
