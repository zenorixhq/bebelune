const Store = window.BebeluneStore;
const products = Store.getProducts();
const settings = Store.getSettings();

// Apply storefront settings saved from Admin Panel
const annEl = document.querySelector('.announcement-bar');
if (annEl && settings.announcementText) annEl.textContent = settings.announcementText;
const heroH1 = document.querySelector('.hero-slide-1 h1');
const heroP1 = document.querySelector('.hero-slide-1 p');
const heroH2 = document.querySelector('.hero-slide-2 h2');
const heroP2 = document.querySelector('.hero-slide-2 p');
if (heroH1 && settings.heroTitle1) heroH1.textContent = settings.heroTitle1;
if (heroP1 && settings.heroSubtitle1) heroP1.textContent = settings.heroSubtitle1;
if (heroH2 && settings.heroTitle2) heroH2.textContent = settings.heroTitle2;
if (heroP2 && settings.heroSubtitle2) heroP2.textContent = settings.heroSubtitle2;

let activeFilter = 'all';
let searchQuery = '';

const formatPrice = Store.formatPrice;

const productGrid = document.getElementById('productGrid');
const filterPills = document.getElementById('filterPills');
const ageCards = document.querySelectorAll('.age-card');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartSubtotalEl = document.getElementById('cartSubtotal');
const toastEl = document.getElementById('toast');

function renderProducts() {
  const filtered = products.filter((p) => {
    const matchesCategory = activeFilter === 'all' || p.category === activeFilter;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.ageLabel || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML =
      '<p style="grid-column: 1/-1; text-align:center; color: var(--taupe); padding: 2rem 0;">No pieces match your search.</p>';
    return;
  }

  const visibleProducts = filtered.slice(0, 6);

  productGrid.innerHTML = visibleProducts
    .map((p) => {
      const img = (p.images && p.images[0]) || p.image || '';
      const isOOS = p.inStock === false || Number(p.stockCount) <= 0;
      const disc = Store.getDiscountPercent(p.price, p.compareAtPrice);
      return `
      <article class="product-card">
        <a href="product.html?slug=${encodeURIComponent(p.slug)}" style="display:block;">
          <div class="product-img">
            <img src="${img}" alt="${p.name}" loading="lazy" />
            ${
              isOOS
                ? '<span class="product-tag" style="background:#6B5E53;color:#FAF3E6;">Out of Stock</span>'
                : disc > 0
                ? `<span class="product-tag" style="background:#543D29;color:#FAF3E6;">Save ${disc}%</span>`
                : p.tag
                ? `<span class="product-tag">${p.tag}</span>`
                : ''
            }
          </div>
        </a>
        <div class="product-body">
          <a href="product.html?slug=${encodeURIComponent(p.slug)}">
            <h3 class="product-title">${p.name}</h3>
          </a>
          <p class="product-meta">${p.ageLabel}</p>
          <div class="product-footer">
            <span class="product-price">${formatPrice(p.price)}</span>
            <button class="add-btn" onclick="addToCart(${p.id})" ${isOOS ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
              ${isOOS ? 'Sold Out' : 'Add to Bag'}
            </button>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('.pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  renderProducts();
}

if (filterPills) {
  filterPills.addEventListener('click', (e) => {
    const btn = e.target.closest('.pill');
    if (!btn) return;
    setFilter(btn.dataset.filter);
  });
}

ageCards.forEach((card) => {
  card.addEventListener('click', () => {
    window.location.href = `products.html?category=${encodeURIComponent(card.dataset.filter)}`;
  });
});

// Cart logic (shared across all pages via BebeluneStore)
function addToCart(productId) {
  const product = products.find((p) => Number(p.id) === Number(productId));
  if (!product) return;
  Store.addToCart(product, 1);
  updateCartUI();
  showToast(`Added "${product.name}" to your bag`);
}

function updateQty(key, delta) {
  Store.updateCartQty(key, delta);
  updateCartUI();
}

function removeFromCart(key) {
  Store.removeCartItem(key);
  updateCartUI();
}

function updateCartUI() {
  const cart = Store.getCart();
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartCountEl.textContent = totalCount;
  cartSubtotalEl.textContent = formatPrice(subtotal);

  if (cart.length === 0) {
    cartItemsEl.innerHTML = '<p class="cart-empty">Your bag is currently empty.</p>';
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p class="cart-item-meta">${item.size ? item.size + ' · ' : ''}${formatPrice(item.price)}</p>
          <div class="cart-item-controls">
            <div class="qty-box">
              <button onclick="updateQty('${item.key}', -1)" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button onclick="updateQty('${item.key}', 1)" aria-label="Increase quantity">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart('${item.key}')">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

function openCart() {
  cartDrawer.classList.add('open');
  cartBackdrop.classList.add('open');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartBackdrop.classList.remove('open');
}

document.getElementById('openCartBtn').addEventListener('click', openCart);
document.getElementById('closeCartBtn').addEventListener('click', closeCart);
cartBackdrop.addEventListener('click', closeCart);

document.getElementById('checkoutBtn').addEventListener('click', () => {
  const cart = Store.getCart();
  if (cart.length === 0) {
    showToast('Your bag is empty');
    return;
  }
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  Store.addOrder({
    customer: 'Guest Customer',
    email: 'guest@example.com',
    phone: '—',
    items: cart.map((i) => ({ name: i.name, size: i.size, qty: i.qty, price: i.price })),
    total
  });
  Store.clearCart();
  updateCartUI();
  closeCart();
  showToast('Order placed! View it inside Admin → Orders');
});

// Search
const searchDrawer = document.getElementById('searchDrawer');
const searchInput = document.getElementById('searchInput');

document.getElementById('searchToggleBtn').addEventListener('click', () => {
  searchDrawer.classList.toggle('open');
  if (searchDrawer.classList.contains('open')) searchInput.focus();
});

document.getElementById('closeSearchBtn').addEventListener('click', () => {
  searchDrawer.classList.remove('open');
  searchQuery = '';
  searchInput.value = '';
  renderProducts();
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

// Mobile Menu
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
  document.getElementById('mainNav').classList.toggle('open');
});

// Newsletter
document.getElementById('newsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('newsletterMsg').textContent =
    'Welcome to bebelune! Check your inbox for your 10% code.';
  e.target.reset();
});

// Toast
let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

// Init
renderProducts();
updateCartUI();

// Transparent navbar -> reveal on scroll
const siteHeader = document.querySelector('.site-header');
function handleHeaderScroll() {
  if (!siteHeader) return;
  siteHeader.classList.toggle('scrolled', window.scrollY > 40);
}
window.addEventListener('scroll', handleHeaderScroll, { passive: true });
handleHeaderScroll();

// Hero 2-image horizontal scroll & dot sync
const heroTrack = document.getElementById('heroTrack');
const heroDots = document.querySelectorAll('.hero-dot');

if (heroTrack && heroDots.length) {
  heroTrack.addEventListener(
    'scroll',
    () => {
      const slideIndex = Math.round(heroTrack.scrollLeft / heroTrack.clientWidth);
      heroDots.forEach((dot, idx) => dot.classList.toggle('active', idx === slideIndex));
    },
    { passive: true }
  );

  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide);
      heroTrack.scrollTo({ left: idx * heroTrack.clientWidth, behavior: 'smooth' });
    });
  });
}
