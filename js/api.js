const BASE_URL = 'https://dummyjson.com/products';

export async function getProducts(limit = 30) {
  const response = await fetch(`${BASE_URL}?limit=${limit}`);
  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }
  const data = await response.json();
  return data.products || [];
}

export async function getProductById(id) {
  const response = await fetch(`${BASE_URL}/${id}`);
  if (!response.ok) {
    throw new Error(`Не удалось загрузить товар (${response.status})`);
  }
  return await response.json();
}
