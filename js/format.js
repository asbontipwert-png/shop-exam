const FALLBACK_IMG = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="160" viewBox="0 0 200 160"><rect width="200" height="160" fill="%23eeeeee"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%23888888" font-family="sans-serif" font-size="14">Нет фото</text></svg>';

export function prepareProductCard(item) {
  return {
    id: item.id,
    title: item.title || 'Без названия',
    price: item.price != null ? `${item.price} $` : 'Цена не указана',
    rating: item.rating != null ? `★ ${item.rating}` : 'Нет оценки',
    thumbnail: item.thumbnail || FALLBACK_IMG
  };
}

export function prepareProductDetails(item) {
  return {
    id: item.id,
    title: item.title || 'Без названия',
    price: item.price != null ? `${item.price} $` : 'Цена не указана',
    rating: item.rating != null ? `${item.rating} / 5` : 'Нет оценки',
    description: item.description || 'Описание отсутствует',
    brand: item.brand || 'Не указан',
    category: item.category || 'Без категории',
    stock: item.stock != null ? `${item.stock} шт.` : 'Нет данных',
    image: (item.images && item.images[0]) || item.thumbnail || FALLBACK_IMG
  };
}
