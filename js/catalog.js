const products = [
  { id: 1, title: 'Рюкзак для учёбы', category: 'accessories', price: 2200, rating: 4.8, image: 'images/backpack.svg' },
  { id: 2, title: 'Тетрадь в клетку', category: 'office', price: 180, rating: 4.6, image: 'images/notebook.svg' },
  { id: 3, title: 'Набор ручек', category: 'office', price: 450, rating: 4.9, image: 'images/pen.svg' },
  { id: 4, title: 'Пенал для канцелярии', category: 'accessories', price: 900, rating: 4.4, image: 'images/pen.svg' },
  { id: 5, title: 'Блокнот для конспектов', category: 'office', price: 650, rating: 4.7, image: 'images/notebook.svg' },
  { id: 6, title: 'Сумка для ноутбука', category: 'accessories', price: 2800, rating: 4.5, image: 'images/backpack.svg' },
  { id: 7, title: 'Папка для документов', category: 'office', price: 320, rating: 4.3, image: 'images/notebook.svg' },
  { id: 8, title: 'Текстовыделители', category: 'office', price: 390, rating: 4.8, image: 'images/pen.svg' },
  { id: 9, title: 'Органайзер для стола', category: 'accessories', price: 1100, rating: 4.6, image: 'images/pen.svg' },
  { id: 10, title: 'Ежедневник студента', category: 'office', price: 720, rating: 4.7, image: 'images/notebook.svg' },
  { id: 11, title: 'Чехол для планшета', category: 'accessories', price: 1300, rating: 4.2, image: 'images/backpack.svg' },
  { id: 12, title: 'Набор цветных карандашей', category: 'office', price: 540, rating: 4.9, image: 'images/pen.svg' }
];

const storageKey = 'shop-project-cart';
const elements = {
  form: document.querySelector('#filters-form'), search: document.querySelector('#search'), sort: document.querySelector('#sort'),
  products: document.querySelector('#products'), count: document.querySelector('#results-count'), empty: document.querySelector('#empty-results'),
  cart: document.querySelector('#cart'), cartToggle: document.querySelector('#cart-toggle'), cartClose: document.querySelector('#cart-close'),
  cartCount: document.querySelector('#cart-count'), cartItems: document.querySelector('#cart-items'), cartTotal: document.querySelector('#cart-total'), cartClear: document.querySelector('#cart-clear')
};

let cart = JSON.parse(localStorage.getItem(storageKey) || '[]');
const formatPrice = (price) => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);

function getFilteredProducts() {
  const data = new FormData(elements.form);
  const query = String(data.get('search') || '').trim().toLowerCase();
  const category = data.get('category');
  const from = Number(data.get('price-from')) || 0;
  const to = Number(data.get('price-to')) || Infinity;
  const filtered = products.filter((product) => {
    const matchesText = product.title.toLowerCase().includes(query) || product.category.includes(query);
    return matchesText && (category === 'all' || product.category === category) && product.price >= from && product.price <= to;
  });
  const sort = elements.sort.value;
  if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'rating-desc') filtered.sort((a, b) => b.rating - a.rating);
  return filtered;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  elements.products.innerHTML = filtered.map((product) => `<article class="product-card"><img class="product-card__image" src="${product.image}" alt="${product.title}" width="640" height="420"><h3 class="product-card__title">${product.title}</h3><p class="product-card__description">${product.category === 'office' ? 'Товар для учёбы' : 'Полезный аксессуар'}</p><p class="product-card__price">${formatPrice(product.price)}</p><p>Рейтинг: ${product.rating}</p><button class="button button--primary product-card__button" type="button" data-add="${product.id}">В корзину</button></article>`).join('');
  elements.count.textContent = `Найдено товаров: ${filtered.length}`;
  elements.empty.hidden = filtered.length !== 0;
}

function saveCart() { localStorage.setItem(storageKey, JSON.stringify(cart)); }
function renderCart() {
  const cartProducts = cart.map((item) => ({ ...products.find((product) => product.id === item.id), quantity: item.quantity }));
  const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cartProducts.reduce((sum, item) => sum + item.price * item.quantity, 0);
  elements.cartCount.textContent = quantity;
  elements.cartItems.innerHTML = cartProducts.length ? cartProducts.map((item) => `<li><span>${item.title} × ${item.quantity}</span><button class="cart__remove" type="button" data-remove="${item.id}" aria-label="Удалить ${item.title}">×</button></li>`).join('') : '<li>Корзина пока пуста.</li>';
  elements.cartTotal.textContent = formatPrice(total);
}
function addToCart(id) { const item = cart.find((cartItem) => cartItem.id === id); if (item) item.quantity += 1; else cart.push({ id, quantity: 1 }); saveCart(); renderCart(); }
function removeFromCart(id) { cart = cart.filter((item) => item.id !== id); saveCart(); renderCart(); }
function setCartVisible(visible) { elements.cart.hidden = !visible; elements.cartToggle.setAttribute('aria-expanded', String(visible)); }

elements.form.addEventListener('submit', (event) => { event.preventDefault(); renderProducts(); });
elements.form.addEventListener('input', renderProducts);
elements.form.addEventListener('reset', () => setTimeout(renderProducts));
elements.sort.addEventListener('change', renderProducts);
elements.products.addEventListener('click', (event) => { const id = Number(event.target.dataset.add); if (id) addToCart(id); });
elements.cartItems.addEventListener('click', (event) => { const id = Number(event.target.dataset.remove); if (id) removeFromCart(id); });
elements.cartToggle.addEventListener('click', () => setCartVisible(elements.cart.hidden));
elements.cartClose.addEventListener('click', () => setCartVisible(false));
elements.cartClear.addEventListener('click', () => { cart = []; saveCart(); renderCart(); });

renderProducts();
renderCart();
