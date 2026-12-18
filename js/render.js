const statusEl = document.getElementById('status');
const listScreen = document.getElementById('list-screen');
const detailsScreen = document.getElementById('details-screen');
const gridEl = document.getElementById('products-grid');
const detailsEl = document.getElementById('product-details');

export function showLoading(text = 'Загрузка...') {
  statusEl.textContent = text;
  statusEl.className = 'status-msg';
}

export function clearStatus() {
  statusEl.textContent = '';
  statusEl.className = 'status-msg';
}

export function showError(message) {
  statusEl.textContent = message;
  statusEl.className = 'status-msg error';
}

export function renderProductsList(items) {
  gridEl.innerHTML = '';

  items.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.dataset.id = product.id;

    const img = document.createElement('img');
    img.src = product.thumbnail;
    img.alt = product.title;

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = product.title;

    const meta = document.createElement('div');
    meta.className = 'card-meta';

    const price = document.createElement('span');
    price.className = 'card-price';
    price.textContent = product.price;

    const rating = document.createElement('span');
    rating.textContent = product.rating;

    meta.append(price, rating);
    card.append(img, title, meta);
    gridEl.append(card);
  });
}

export function renderProductDetails(product) {
  detailsEl.innerHTML = '';

  const wrapper = document.createElement('div');
  wrapper.className = 'details-top';

  const img = document.createElement('img');
  img.src = product.image;
  img.alt = product.title;

  const info = document.createElement('div');
  info.className = 'details-info';

  const title = document.createElement('h2');
  title.textContent = product.title;

  const price = document.createElement('p');
  price.innerHTML = '<strong>Цена:</strong> ';
  price.append(document.createTextNode(product.price));

  const brand = document.createElement('p');
  brand.innerHTML = '<strong>Бренд:</strong> ';
  brand.append(document.createTextNode(product.brand));

  const category = document.createElement('p');
  category.innerHTML = '<strong>Категория:</strong> ';
  category.append(document.createTextNode(product.category));

  const stock = document.createElement('p');
  stock.innerHTML = '<strong>Остаток:</strong> ';
  stock.append(document.createTextNode(product.stock));

  const desc = document.createElement('p');
  desc.className = 'details-desc';
  desc.textContent = product.description;

  info.append(title, price, brand, category, stock, desc);
  wrapper.append(img, info);
  detailsEl.append(wrapper);
}

export function openDetailsView() {
  listScreen.classList.add('hidden');
  detailsScreen.classList.remove('hidden');
}

export function openListView() {
  detailsScreen.classList.add('hidden');
  listScreen.classList.remove('hidden');
}
