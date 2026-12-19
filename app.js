const products = [
  {
    id: 1,
    name: 'Lune Ribbed Knit Romper',
    category: 'newborn',
    ageLabel: 'Newborn · 0–3M',
    price: 1299,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 2,
    name: 'Caramel Waffle Co-ord Set',
    category: '0-2y',
    ageLabel: '0–2 Years',
    price: 1499,
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 3,
    name: 'Oatmeal Linen Smock Dress',
    category: '2-5y',
    ageLabel: '2–5 Years',
    price: 1699,
    tag: 'Limited',
    image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 4,
    name: 'Cloud Soft Knit Booties',
    category: 'accessories',
    ageLabel: '0–18 Months',
    price: 799,
    tag: 'Organic',
    image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 5,
    name: 'Espresso Pointelle Cardigan',
    category: '0-2y',
    ageLabel: '0–2 Years',
    price: 1399,
    tag: '',
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 6,
    name: 'Heirloom Muslin Swaddle',
    category: 'newborn',
    ageLabel: 'Newborn',
    price: 999,
    tag: 'Giftable',
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 7,
    name: 'Suede Pre-Walker Mary Janes',
    category: 'accessories',
    ageLabel: '6–24 Months',
    price: 1199,
    tag: 'Bestseller',
    image: 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=700&q=80'
  },
  {
    id: 8,
    name: 'Warm Sand Overall Set',
    category: '2-5y',
    ageLabel: '2–5 Years',
    price: 1799,
    tag: 'New',
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80'
  }
];

let activeFilter = 'all';
let searchQuery = '';
let showAll = false;
let cart = [];

const formatPrice = (amount) => `Rs. ${amount.toLocaleString('en-IN')}`;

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
      p.ageLabel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML =
      '<p style="grid-column: 1/-1; text-align:center; color: var(--taupe); padding: 2rem 0;">No pieces match your search.</p>';
    return;
  }

  const catalogActions = document.getElementById('catalogActions');
  const shouldLimit = !showAll && activeFilter === 'all' && searchQuery.trim() === '';
  const visibleProducts = shouldLimit ? filtered.slice(0, 6) : filtered;

  if (catalogActions) {
    catalogActions.style.display = shouldLimit && filtered.length > 6 ? 'block' : 'none';
  }

  productGrid.innerHTML = visibleProducts
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-img">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ''}
        </div>
        <div class="product-body">
          <h3 class="product-title">${p.name}</h3>
          <p class="product-meta">${p.ageLabel}</p>
          <div class="product-footer">
            <span class="product-price">${formatPrice(p.price)}</span>
            <button class="add-btn" onclick="addToCart(${p.id})">Add to Bag</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

function setFilter(filter) {
  activeFilter = filter;
  document.querySelectorAll('.pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  renderProducts();
}

filterPills.addEventListener('click', (e) => {
  const btn = e.target.closest('.pill');
  if (!btn) return;
  setFilter(btn.dataset.filter);
});

ageCards.forEach((card) => {
  card.addEventListener('click', () => {
    setFilter(card.dataset.filter);
    document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
  });
});

// Cart logic
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`Added "${product.name}" to your bag`);
}

function updateQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter((i) => i.id !== productId);
  updateCartUI();
}

function updateCartUI() {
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
          <p class="cart-item-meta">${item.ageLabel} · ${formatPrice(item.price)}</p>
          <div class="cart-item-controls">
            <div class="qty-box">
              <button onclick="updateQty(${item.id}, -1)" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button onclick="updateQty(${item.id}, 1)" aria-label="Increase quantity">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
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
  if (cart.length === 0) {
    showToast('Your bag is empty');
    return;
  }
  showToast('Thank you! Proceeding to checkout...');
  cart = [];
  updateCartUI();
  closeCart();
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

// Shop All button
const shopAllBtn = document.getElementById('shopAllBtn');
if (shopAllBtn) {
  shopAllBtn.addEventListener('click', () => {
    showAll = true;
    renderProducts();
  });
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
