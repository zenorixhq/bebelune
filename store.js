/* Shared client-side store for bebelune (persisted in localStorage) */
(function () {
  const STORAGE_KEYS = {
    products: 'bebelune_products_v1',
    categories: 'bebelune_categories_v1',
    orders: 'bebelune_orders_v1',
    cart: 'bebelune_cart_v1',
    wishlist: 'bebelune_wishlist_v1',
    settings: 'bebelune_settings_v1'
  };

  const DEFAULT_CATEGORIES = [
    {
      id: 'cat-newborn',
      slug: 'newborn',
      name: 'Newborn',
      subtitle: '0 – 3 Months',
      description: 'Ultra-soft organic essentials crafted for the very first weeks.',
      image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'cat-0-2y',
      slug: '0-2y',
      name: 'Baby',
      subtitle: '0 – 2 Years',
      description: 'Breathable rompers, waffle co-ords, and cozy knit layers for little explorers.',
      image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'cat-2-5y',
      slug: '2-5y',
      name: 'Toddler',
      subtitle: '2 – 5 Years',
      description: 'Play-ready linen dresses, overalls, and heirloom everyday silhouettes.',
      image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'cat-accessories',
      slug: 'accessories',
      name: 'Footwear & Knits',
      subtitle: 'Booties, Bonnets & Swaddles',
      description: 'Gentle finishing touches designed to gift, keep, and pass down.',
      image: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=700&q=80'
    }
  ];

  const DEFAULT_PRODUCTS = [
    {
      id: 1,
      slug: 'lune-ribbed-knit-romper',
      name: 'Lune Ribbed Knit Romper',
      category: 'newborn',
      ageLabel: 'Newborn · 0–3M',
      price: 1299,
      compareAtPrice: 1599,
      tag: 'Bestseller',
      rating: 4.9,
      reviewsCount: 42,
      inStock: true,
      stockCount: 18,
      featured: true,
      isBestSeller: true,
      isNewArrival: true,
      sizes: ['0–3M', '3–6M', '6–9M'],
      description:
        'Spun from GOTS-certified organic cotton in a gentle ribbed weave that stretches naturally as baby moves. Features nickel-free coconut buttons along the front and inner leg for effortless diaper changes.',
      fabric: '100% GOTS-Certified Organic Cotton · 220 GSM soft rib',
      care: 'Machine wash cold on gentle cycle with mild detergent. Lay flat to dry in shade. Warm iron inside out if needed.',
      images: [
        'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 2,
      slug: 'caramel-waffle-co-ord-set',
      name: 'Caramel Waffle Co-ord Set',
      category: '0-2y',
      ageLabel: '0–2 Years',
      price: 1499,
      compareAtPrice: 1799,
      tag: 'New',
      rating: 4.8,
      reviewsCount: 31,
      inStock: true,
      stockCount: 14,
      featured: true,
      isBestSeller: false,
      isNewArrival: true,
      sizes: ['0–6M', '6–12M', '12–18M', '18–24M'],
      description:
        'A breathable two-piece waffle knit set in our signature warm caramel tone. Relaxed drop-shoulder top paired with soft elasticated drawstring bottoms for all-day comfort.',
      fabric: '100% Organic Cotton Waffle Knit · Pre-washed for softness',
      care: 'Cold gentle wash with like colors. Tumble dry low or air dry flat. Do not bleach.',
      images: [
        'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 3,
      slug: 'oatmeal-linen-smock-dress',
      name: 'Oatmeal Linen Smock Dress',
      category: '2-5y',
      ageLabel: '2–5 Years',
      price: 1699,
      compareAtPrice: 2099,
      tag: 'Limited',
      rating: 5.0,
      reviewsCount: 19,
      inStock: true,
      stockCount: 9,
      featured: true,
      isBestSeller: true,
      isNewArrival: false,
      sizes: ['2–3Y', '3–4Y', '4–5Y'],
      description:
        'An heirloom smocked dress tailored from airy cotton-linen in soft oatmeal. Delicate gathers give plenty of room to twirl, while mother-of-pearl back buttons make dressing simple.',
      fabric: '55% European Linen, 45% Organic Cotton · Soft muslin lining',
      care: 'Hand wash or gentle machine wash cold. Line dry and steam lightly for a relaxed drape.',
      images: [
        'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 4,
      slug: 'cloud-soft-knit-booties',
      name: 'Cloud Soft Knit Booties',
      category: 'accessories',
      ageLabel: '0–18 Months',
      price: 799,
      compareAtPrice: 999,
      tag: 'Organic',
      rating: 4.9,
      reviewsCount: 54,
      inStock: true,
      stockCount: 26,
      featured: true,
      isBestSeller: true,
      isNewArrival: false,
      sizes: ['0–6M', '6–12M', '12–18M'],
      description:
        'Tiny hand-linked knit booties designed to keep little toes snug without slipping off. Finished with a soft folded cuff and gentle ankle ties.',
      fabric: '100% Combed Organic Cotton Yarn',
      care: 'Hand wash cold and reshape while damp. Dry flat away from direct heat.',
      images: [
        'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 5,
      slug: 'espresso-pointelle-cardigan',
      name: 'Espresso Pointelle Cardigan',
      category: '0-2y',
      ageLabel: '0–2 Years',
      price: 1399,
      compareAtPrice: 0,
      tag: '',
      rating: 4.7,
      reviewsCount: 23,
      inStock: true,
      stockCount: 12,
      featured: false,
      isBestSeller: false,
      isNewArrival: true,
      sizes: ['0–6M', '6–12M', '12–18M', '18–24M'],
      description:
        'A lightweight layering cardigan knitted in an airy pointelle stitch in deep espresso brown. Easy to throw over rompers, dresses, or tees across seasons.',
      fabric: '100% Organic Cotton Pointelle Knit',
      care: 'Machine wash cold in a mesh laundry bag. Dry flat to keep its shape.',
      images: [
        'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 6,
      slug: 'heirloom-muslin-swaddle',
      name: 'Heirloom Muslin Swaddle',
      category: 'newborn',
      ageLabel: 'Newborn',
      price: 999,
      compareAtPrice: 1299,
      tag: 'Giftable',
      rating: 4.9,
      reviewsCount: 68,
      inStock: true,
      stockCount: 30,
      featured: true,
      isBestSeller: true,
      isNewArrival: false,
      sizes: ['120 × 120 cm'],
      description:
        'Generously sized double-gauze muslin swaddle that gets softer with every wash. Ideal for swaddling, stroller shade, tummy time, or a thoughtful newborn gift.',
      fabric: '100% Organic Double-Gauze Cotton Muslin',
      care: 'Machine wash warm on gentle cycle. Line dry or tumble dry low.',
      images: [
        'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 7,
      slug: 'suede-pre-walker-mary-janes',
      name: 'Suede Pre-Walker Mary Janes',
      category: 'accessories',
      ageLabel: '6–24 Months',
      price: 1199,
      compareAtPrice: 1499,
      tag: 'Bestseller',
      rating: 4.8,
      reviewsCount: 27,
      inStock: true,
      stockCount: 7,
      featured: false,
      isBestSeller: false,
      isNewArrival: false,
      sizes: ['6–12M', '12–18M', '18–24M'],
      description:
        'Flexible soft-sole Mary Janes designed to support natural foot development for cruisers and early walkers. Easy hook-and-loop strap keeps them secure.',
      fabric: 'Soft brushed vegan suede upper · Breathable cotton lining',
      care: 'Wipe gently with a soft dry or slightly damp cloth. Air dry.',
      images: [
        'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=900&q=80'
      ]
    },
    {
      id: 8,
      slug: 'warm-sand-overall-set',
      name: 'Warm Sand Overall Set',
      category: '2-5y',
      ageLabel: '2–5 Years',
      price: 1799,
      compareAtPrice: 0,
      tag: 'New',
      rating: 4.9,
      reviewsCount: 15,
      inStock: true,
      stockCount: 11,
      featured: true,
      isBestSeller: false,
      isNewArrival: true,
      sizes: ['2–3Y', '3–4Y', '4–5Y'],
      description:
        'Playful adjustable-strap overalls in warm sand twill paired with a cream long-sleeve organic tee. Built with reinforced seams for everyday adventures.',
      fabric: '100% Organic Cotton Twill & Jersey Tee',
      care: 'Machine wash cold with similar colors. Warm iron if desired.',
      images: [
        'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=900&q=80'
      ]
    }
  ];

  const DEFAULT_ORDERS = [
    {
      id: 'BL-1048',
      customer: 'Ananya Nair',
      email: 'ananya.nair@example.com',
      phone: '+91 98470 11223',
      date: '2026-12-19',
      items: [
        { name: 'Lune Ribbed Knit Romper', size: '0–3M', qty: 1, price: 1299 },
        { name: 'Heirloom Muslin Swaddle', size: '120 × 120 cm', qty: 1, price: 999 }
      ],
      total: 2298,
      status: 'Shipped'
    },
    {
      id: 'BL-1047',
      customer: 'Meera Menon',
      email: 'meera.m@example.com',
      phone: '+91 98950 44556',
      date: '2026-12-18',
      items: [
        { name: 'Oatmeal Linen Smock Dress', size: '2–3Y', qty: 1, price: 1699 }
      ],
      total: 1699,
      status: 'Processing'
    },
    {
      id: 'BL-1046',
      customer: 'Riya Sharma',
      email: 'riya.s@example.com',
      phone: '+91 97450 77889',
      date: '2026-12-16',
      items: [
        { name: 'Caramel Waffle Co-ord Set', size: '6–12M', qty: 1, price: 1499 },
        { name: 'Cloud Soft Knit Booties', size: '6–12M', qty: 2, price: 799 }
      ],
      total: 3097,
      status: 'Delivered'
    }
  ];

  const DEFAULT_SETTINGS = {
    announcementText: 'Complimentary shipping on orders over Rs. 2,500 · Small-batch organic babywear',
    heroTitle1: 'Softness woven for their earliest days.',
    heroSubtitle1:
      'Thoughtfully crafted baby & toddler essentials in breathable organic cotton—made for little moments.',
    heroTitle2: 'Heirloom knits & gentle silhouettes.',
    heroSubtitle2:
      'Explore our small-batch collections in warm cream, caramel, and espresso tones.'
  };

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return structuredClone(fallback);
      const parsed = JSON.parse(raw);
      return parsed ?? structuredClone(fallback);
    } catch {
      return structuredClone(fallback);
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn('Could not persist to localStorage', e);
    }
  }

  function slugify(str) {
    return String(str || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function formatPrice(amount) {
    return `Rs. ${Number(amount || 0).toLocaleString('en-IN')}`;
  }

  function getDiscountPercent(price, compareAtPrice) {
    if (!compareAtPrice || compareAtPrice <= price) return 0;
    return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
  }

  window.BebeluneStore = {
    formatPrice,
    slugify,
    getDiscountPercent,

    getProducts() {
      const list = readJSON(STORAGE_KEYS.products, DEFAULT_PRODUCTS);
      return Array.isArray(list) && list.length ? list : structuredClone(DEFAULT_PRODUCTS);
    },
    saveProducts(products) {
      writeJSON(STORAGE_KEYS.products, products);
    },
    addProduct(data) {
      const products = this.getProducts();
      const nextId = products.reduce((max, p) => Math.max(max, Number(p.id) || 0), 0) + 1;
      const newProduct = {
        ...data,
        id: nextId,
        slug: data.slug || slugify(data.name) || `piece-${nextId}`,
        rating: Number(data.rating) || 4.8,
        reviewsCount: Number(data.reviewsCount) || 0,
        images: Array.isArray(data.images) && data.images.length
          ? data.images
          : ['https://images.unsplash.com/photo-1522771930-78848d9293e8?auto=format&fit=crop&w=900&q=80']
      };
      products.unshift(newProduct);
      this.saveProducts(products);
      return newProduct;
    },
    updateProduct(id, patch) {
      const products = this.getProducts().map((p) =>
        Number(p.id) === Number(id) ? { ...p, ...patch } : p
      );
      this.saveProducts(products);
      return products.find((p) => Number(p.id) === Number(id));
    },
    deleteProduct(id) {
      const products = this.getProducts().filter((p) => Number(p.id) !== Number(id));
      this.saveProducts(products);
    },
    getProductBySlug(slug) {
      return this.getProducts().find((p) => p.slug === slug);
    },

    getCategories() {
      const list = readJSON(STORAGE_KEYS.categories, DEFAULT_CATEGORIES);
      return Array.isArray(list) && list.length ? list : structuredClone(DEFAULT_CATEGORIES);
    },
    saveCategories(categories) {
      writeJSON(STORAGE_KEYS.categories, categories);
    },

    getOrders() {
      return readJSON(STORAGE_KEYS.orders, DEFAULT_ORDERS);
    },
    saveOrders(orders) {
      writeJSON(STORAGE_KEYS.orders, orders);
    },
    addOrder(order) {
      const orders = this.getOrders();
      const num = 1049 + orders.length;
      const entry = {
        id: `BL-${num}`,
        date: new Date().toISOString().slice(0, 10),
        status: 'Pending',
        ...order
      };
      orders.unshift(entry);
      this.saveOrders(orders);
      return entry;
    },
    updateOrderStatus(orderId, status) {
      const orders = this.getOrders().map((o) =>
        o.id === orderId ? { ...o, status } : o
      );
      this.saveOrders(orders);
    },

    getCart() {
      return readJSON(STORAGE_KEYS.cart, []);
    },
    saveCart(cart) {
      writeJSON(STORAGE_KEYS.cart, cart);
    },
    addToCart(product, qty = 1, size = '') {
      const cart = this.getCart();
      const chosenSize = size || (product.sizes && product.sizes[0]) || '';
      const key = `${product.id}__${chosenSize}`;
      const existing = cart.find((i) => i.key === key);
      if (existing) {
        existing.qty += qty;
      } else {
        cart.push({
          key,
          id: product.id,
          slug: product.slug,
          name: product.name,
          ageLabel: product.ageLabel,
          size: chosenSize,
          price: product.price,
          image: (product.images && product.images[0]) || product.image || '',
          qty
        });
      }
      this.saveCart(cart);
      return cart;
    },
    updateCartQty(key, delta) {
      let cart = this.getCart();
      const item = cart.find((i) => i.key === key);
      if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
          cart = cart.filter((i) => i.key !== key);
        }
      }
      this.saveCart(cart);
      return cart;
    },
    removeCartItem(key) {
      const cart = this.getCart().filter((i) => i.key !== key);
      this.saveCart(cart);
      return cart;
    },
    clearCart() {
      this.saveCart([]);
      return [];
    },

    getWishlist() {
      return readJSON(STORAGE_KEYS.wishlist, []);
    },
    toggleWishlist(productId) {
      let list = this.getWishlist();
      const id = Number(productId);
      if (list.includes(id)) {
        list = list.filter((x) => x !== id);
      } else {
        list.push(id);
      }
      writeJSON(STORAGE_KEYS.wishlist, list);
      return list;
    },

    getSettings() {
      return { ...DEFAULT_SETTINGS, ...readJSON(STORAGE_KEYS.settings, DEFAULT_SETTINGS) };
    },
    saveSettings(settings) {
      writeJSON(STORAGE_KEYS.settings, { ...this.getSettings(), ...settings });
    },
    resetAllDemoData() {
      Object.values(STORAGE_KEYS).forEach((k) => localStorage.removeItem(k));
    }
  };
})();
