import { getProducts, getProductById } from './api.js';
import { prepareProductCard, prepareProductDetails } from './format.js';
import {
  showLoading,
  clearStatus,
  showError,
  renderProductsList,
  renderProductDetails,
  openDetailsView,
  openListView
} from './render.js';

const gridEl = document.getElementById('products-grid');
const backBtn = document.getElementById('back-btn');

async function loadInitialProducts() {
  showLoading('Загружаем список товаров...');
  try {
    const rawList = await getProducts(30);
    const prepared = rawList.map(prepareProductCard);
    renderProductsList(prepared);
    clearStatus();
  } catch (err) {
    showError('Ошибка при загрузке списка товаров. Проверьте подключение к сети.');
    console.error(err);
  }
}

async function handleCardClick(event) {
  const card = event.target.closest('.card');
  if (!card) return;

  const productId = card.dataset.id;
  if (!productId) return;

  openDetailsView();
  showLoading('Загружаем информацию о товаре...');

  try {
    const rawProduct = await getProductById(productId);
    const prepared = prepareProductDetails(rawProduct);
    renderProductDetails(prepared);
    clearStatus();
  } catch (err) {
    showError('Не удалось загрузить подробности о товаре.');
    console.error(err);
  }
}

backBtn.addEventListener('click', () => {
  clearStatus();
  openListView();
});

gridEl.addEventListener('click', handleCardClick);

loadInitialProducts();
