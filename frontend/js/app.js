// Lumina E-commerce - Client Application Logic
const API_BASE = window.location.origin.includes('localhost') || window.location.origin.includes('127.0.0.1')
  ? '' 
  : 'http://localhost:5000';

// Global App State
const state = {
  cart: JSON.parse(localStorage.getItem('lumina_cart')) || [],
  wishlist: JSON.parse(localStorage.getItem('lumina_wishlist')) || [],
  user: null,
  products: []
};

const fallbackProducts = [
  {
    _id: 'lumina-ceramic-mug',
    title: 'Artisan Ceramic Mug',
    price: 38,
    description: 'A hand-thrown stoneware mug with a speckled bone glaze and calm, tactile finish.',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&q=80',
    images: [
      'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=900&q=80',
      'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=900&q=80'
    ],
    colors: ['Bone White', 'Natural Sand', 'Charcoal'],
    sizes: ['Standard', 'Large'],
    details: ['Capacity: 12 oz', 'Speckled stoneware clay', 'Dishwasher and microwave safe']
  },
  {
    _id: 'lumina-hinoki-candle',
    title: 'Hinoki Wood Candle',
    price: 28,
    description: 'A hand-poured soy candle with Japanese hinoki notes and a minimal frosted vessel.',
    category: 'skincare',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=900&q=80',
    images: ['https://images.unsplash.com/photo-1603006905003-be475563bc59?w=900&q=80'],
    colors: ['Natural Sand'],
    sizes: ['8 oz', '12 oz'],
    details: ['Burn time: 50 hours', 'Natural soy wax', 'Eco-friendly wooden wick']
  },
  {
    _id: 'lumina-ceramic-vase',
    title: 'Komorebi Ceramic Vase',
    price: 85,
    description: 'A matte stoneware vase designed for single stems, quiet shelves, and warm interiors.',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=900&q=80',
    images: ['https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=900&q=80'],
    colors: ['Natural Sand', 'Stone Grey'],
    sizes: ['Standard'],
    details: ['Height: 9.5 inches', 'Matte textured glaze', 'Waterproof interior']
  },
  {
    _id: 'lumina-linen-throw',
    title: 'Dusk Linen Throw',
    price: 120,
    description: 'A softly textured Belgian linen throw, pre-washed for a relaxed and breathable hand.',
    category: 'home',
    image: 'https://images.unsplash.com/photo-1582966772680-860e372bb558?w=900&q=80',
    images: ['https://images.unsplash.com/photo-1582966772680-860e372bb558?w=900&q=80'],
    colors: ['Oatmeal', 'Sage', 'Charcoal'],
    sizes: ['Standard', 'Large'],
    details: ['60 x 80 inches', '100% Belgian linen', 'Fringed hem detail']
  },
  {
    _id: 'lumina-linen-shirt',
    title: 'Everyday Linen Shirt',
    price: 125,
    description: 'A breathable button-down in organic linen, tailored for relaxed daily wear.',
    category: 'apparel',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900&q=80',
    images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=900&q=80'],
    colors: ['Bone White', 'Sage', 'Charcoal'],
    sizes: ['S', 'M', 'L', 'XL'],
    details: ['Organic certified linen', 'Natural shell buttons', 'Pre-shrunk fabric']
  },
  {
    _id: 'lumina-night-oil',
    title: 'Botanical Night Oil',
    price: 68,
    description: 'A restorative night oil blended with rosehip, jojoba, and sandalwood botanicals.',
    category: 'skincare',
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=900&q=80',
    images: ['https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=900&q=80'],
    colors: ['Natural Sand'],
    sizes: ['30ml'],
    details: ['Cold-pressed botanicals', 'No synthetic fragrance', 'Vegan and cruelty-free']
  },
  {
    _id: 'lumina-wool-beanie',
    title: 'Merino Wool Beanie',
    price: 48,
    description: 'A ribbed beanie knit from extrafine merino wool for breathable warmth.',
    category: 'apparel',
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d4aa53e?w=900&q=80',
    images: ['https://images.unsplash.com/photo-1576871337622-98d48d4aa53e?w=900&q=80'],
    colors: ['Charcoal', 'Oatmeal', 'Sage'],
    sizes: ['One Size'],
    details: ['Extrafine merino wool', 'Ribbed knit pattern', 'Made ethically in Italy']
  },
  {
    _id: 'lumina-market-tote',
    title: 'Linen Market Tote',
    price: 58,
    description: 'An oversized linen tote with reinforced straps for errands, markets, and travel.',
    category: 'accessories',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&q=80',
    images: ['https://images.unsplash.com/photo-1544816155-12df9643f363?w=900&q=80'],
    colors: ['Oatmeal', 'Charcoal'],
    sizes: ['Standard'],
    details: ['Heavyweight linen canvas', 'Interior pocket', 'Capacity: up to 35 lbs']
  }
];

function productKey(product) {
  return product.id || product._id;
}

function getProductFromState(productId) {
  return state.products.find(prod => prod.id === productId || prod._id === productId);
}

async function fetchProducts() {
  try {
    const res = await fetch(`${API_BASE}/api/products`);
    if (res.ok) {
      const products = await res.json();
      state.products = products;
      return products;
    }
  } catch (err) {
    console.warn('Using fallback products:', err);
  }

  state.products = fallbackProducts;
  return fallbackProducts;
}

async function fetchProductById(productId) {
  const cached = getProductFromState(productId) || fallbackProducts.find(p => productKey(p) === productId);
  if (cached) return cached;

  try {
    const res = await fetch(`${API_BASE}/api/products/${productId}`);
    if (res.ok) return await res.json();
  } catch (err) {
    console.warn('Product lookup failed:', err);
  }

  return fallbackProducts[0];
}

function productSummary(product) {
  if (product.details && product.details.length) return product.details[0];
  return `${product.category.charAt(0).toUpperCase()}${product.category.slice(1)} essential`;
}

function isWishlisted(productId) {
  return state.wishlist.includes(productId);
}

function persistWishlist() {
  localStorage.setItem('lumina_wishlist', JSON.stringify(state.wishlist));
}

function renderProductCard(product, options = {}) {
  const id = productKey(product);
  const imageRatio = options.imageRatio || 'aspect-[4/5]';
  const align = options.align || 'left';
  const stagger = options.stagger || '';
  const offset = options.offset || '';
  const lovedClass = isWishlisted(id) ? 'is-loved' : '';
  const titleAlign = align === 'center' ? 'text-center' : 'text-left';

  return `
    <article class="premium-product-card group relative flex flex-col overflow-hidden rounded-xl bg-surface-container-lowest dark:bg-[#313030] ${offset} ${stagger}">
      <div class="premium-product-media ${imageRatio} bg-surface-container-low dark:bg-[#4a4743]">
        <a href="product.html?id=${id}" class="block w-full h-full" aria-label="View ${product.title}">
          <img src="${product.image}" alt="${product.title}" class="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.055] sepia-[0.05] contrast-[0.98]">
        </a>
        <div class="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/22 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <button type="button" onclick="toggleWishlist('${id}', this)" class="wishlist-button ${lovedClass} absolute top-4 right-4 opacity-100 md:opacity-0 md:group-hover:opacity-100" aria-label="Save ${product.title}">
          <span class="material-symbols-outlined text-[21px]">favorite</span>
        </button>
        <button type="button" onclick="addToCart('${id}')" class="quick-action absolute bottom-4 right-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 translate-y-0 md:translate-y-2 md:group-hover:translate-y-0" aria-label="Quick add ${product.title}">
          <span class="material-symbols-outlined text-[21px]">shopping_bag</span>
        </button>
      </div>
      <div class="flex flex-col flex-grow gap-2 p-4 ${titleAlign}">
        <div class="flex ${align === 'center' ? 'flex-col items-center gap-1' : 'items-start justify-between gap-4'}">
          <h3 class="font-headline-sm text-lg text-on-surface dark:text-inverse-on-surface leading-snug">
            <a href="product.html?id=${id}" class="transition-colors hover:text-primary dark:hover:text-inverse-primary">${product.title}</a>
          </h3>
          <span class="font-label-md text-primary dark:text-inverse-primary whitespace-nowrap">$${product.price.toFixed(2)}</span>
        </div>
        <p class="font-body-md text-sm text-on-surface-variant/75 dark:text-inverse-on-surface/68 line-clamp-2">${productSummary(product)}</p>
        <div class="${align === 'center' ? 'mt-1' : 'mt-auto pt-2'}">
          <span class="product-category-pill inline-block px-3 py-1 rounded-full font-label-sm text-[10px] uppercase tracking-wider">${product.category}</span>
        </div>
      </div>
    </article>
  `;
}

window.toggleWishlist = function(productId, button) {
  const existing = state.wishlist.indexOf(productId);
  if (existing >= 0) {
    state.wishlist.splice(existing, 1);
    button?.classList.remove('is-loved');
    showToast('Removed from wishlist');
  } else {
    state.wishlist.push(productId);
    button?.classList.add('is-loved');
    showToast('Saved to wishlist');
  }
  persistWishlist();
};

// Check if user is logged in
function checkAuth() {
  const token = localStorage.getItem('lumina_token');
  const userStr = localStorage.getItem('lumina_user');
  if (token && userStr) {
    state.user = JSON.parse(userStr);
  } else {
    state.user = null;
  }
  updateAuthUI();
}

// Global UI Updates
function updateAuthUI() {
  const authBtns = document.querySelectorAll('.auth-btn-icon');
  authBtns.forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      if (state.user) {
        window.location.href = 'account.html';
      } else {
        window.location.href = 'login.html';
      }
    };
  });
}

// Toast Notifications Helper
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast-msg`;
  
  const icon = type === 'success' ? 'check_circle' : 'error';
  const iconColor = type === 'success' ? 'text-secondary' : 'text-error';
  
  toast.innerHTML = `
    <span class="material-symbols-outlined ${iconColor}">${icon}</span>
    <span class="font-body-md text-sm">${message}</span>
  `;

  container.appendChild(toast);
  
  // Animate in
  setTimeout(() => {
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
  }, 50);

  // Remove after 3s
  setTimeout(() => {
    toast.style.transform = 'translateY(20px)';
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// Dark Mode Toggle
function initDarkMode() {
  const toggleBtn = document.getElementById('dark-mode-toggle');
  
  // Set initial state from localStorage or system preference
  const isDark = localStorage.getItem('lumina_dark') === 'true' || 
                 (!('lumina_dark' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
                 
  if (isDark) {
    document.documentElement.classList.add('dark');
    document.body.classList.add('dark');
    toggleBtn?.classList.add('is-dark');
  } else {
    document.documentElement.classList.remove('dark');
    document.body.classList.remove('dark');
    toggleBtn?.classList.remove('is-dark');
  }

  if (toggleBtn) {
    const iconSpan = toggleBtn.querySelector('span') || toggleBtn;
    iconSpan.textContent = isDark ? 'light_mode' : 'dark_mode';
    toggleBtn.addEventListener('click', () => {
      const currentlyDark = document.documentElement.classList.contains('dark');
      if (currentlyDark) {
        document.documentElement.classList.remove('dark');
        document.body.classList.remove('dark');
        toggleBtn.classList.remove('is-dark');
        localStorage.setItem('lumina_dark', 'false');
        iconSpan.textContent = 'dark_mode';
        showToast('Light mode enabled', 'success');
      } else {
        document.documentElement.classList.add('dark');
        document.body.classList.add('dark');
        toggleBtn.classList.add('is-dark');
        localStorage.setItem('lumina_dark', 'true');
        iconSpan.textContent = 'light_mode';
        showToast('Dark mode enabled', 'success');
      }
    });
  }
}

// --- Cart Operations ---
function updateCartBadge() {
  const badges = document.querySelectorAll('.cart-count-badge');
  const totalQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  badges.forEach(badge => {
    badge.textContent = totalQty;
    if (totalQty === 0) {
      badge.classList.add('hidden');
    } else {
      badge.classList.remove('hidden');
    }
  });
}

async function syncCartWithBackend() {
  if (!state.user) return;
  const token = localStorage.getItem('lumina_token');
  try {
    await fetch(`${API_BASE}/api/cart`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ items: state.cart })
    });
  } catch (err) {
    console.error('Failed to sync cart:', err);
  }
}

async function loadCartFromBackend() {
  if (!state.user) return;
  const token = localStorage.getItem('lumina_token');
  try {
    const res = await fetch(`${API_BASE}/api/cart`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (res.ok) {
      const data = await res.json();
      if (data.items) {
        state.cart = data.items;
        localStorage.setItem('lumina_cart', JSON.stringify(state.cart));
        updateCartBadge();
        renderCartDrawer();
      }
    }
  } catch (err) {
    console.error('Failed to load cart:', err);
  }
}

function addToCart(productId, quantity = 1, variant = null) {
  const existingIndex = state.cart.findIndex(item => 
    item.productId === productId && 
    (!variant || (item.variant && item.variant.color === variant.color && item.variant.size === variant.size))
  );

  if (existingIndex > -1) {
    state.cart[existingIndex].quantity += quantity;
  } else {
    state.cart.push({ productId, quantity, variant });
  }

  localStorage.setItem('lumina_cart', JSON.stringify(state.cart));
  updateCartBadge();
  renderCartDrawer();
  syncCartWithBackend();
  showToast('Added item to cart');
  
  // Automatically open the cart drawer for feedback
  openCartDrawer();
}

function updateCartQuantity(productId, change, variant = null) {
  const index = state.cart.findIndex(item => 
    item.productId === productId && 
    (!variant || (item.variant && item.variant.color === variant.color && item.variant.size === variant.size))
  );

  if (index > -1) {
    state.cart[index].quantity += change;
    if (state.cart[index].quantity <= 0) {
      state.cart.splice(index, 1);
    }
    localStorage.setItem('lumina_cart', JSON.stringify(state.cart));
    updateCartBadge();
    renderCartDrawer();
    syncCartWithBackend();
    
    // Update main cart page if on it
    if (window.location.pathname.includes('cart.html')) {
      renderCartPage();
    }
  }
}

function removeFromCart(productId, variant = null) {
  state.cart = state.cart.filter(item => 
    !(item.productId === productId && 
      (!variant || (item.variant && item.variant.color === variant.color && item.variant.size === variant.size)))
  );
  localStorage.setItem('lumina_cart', JSON.stringify(state.cart));
  updateCartBadge();
  renderCartDrawer();
  syncCartWithBackend();
  showToast('Removed item from cart');
  
  if (window.location.pathname.includes('cart.html')) {
    renderCartPage();
  }
}

// Drawer Interactions
function initCartDrawer() {
  const cartToggle = document.getElementById('cart-toggle');
  const closeDrawer = document.getElementById('close-drawer');
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');

  if (cartToggle && drawer && overlay && closeDrawer) {
    cartToggle.addEventListener('click', (e) => {
      e.preventDefault();
      openCartDrawer();
    });
    closeDrawer.addEventListener('click', closeCartDrawer);
    overlay.addEventListener('click', closeCartDrawer);
  }
}

function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  if (drawer && overlay) {
    drawer.classList.remove('translate-x-full');
    overlay.classList.remove('opacity-0', 'pointer-events-none');
    document.body.classList.add('cart-drawer-open');
    document.body.style.overflow = 'hidden';
    renderCartDrawer();
  }
}

function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  if (drawer && overlay) {
    drawer.classList.add('translate-x-full');
    overlay.classList.add('opacity-0', 'pointer-events-none');
    document.body.classList.remove('cart-drawer-open');
    document.body.style.overflow = '';
  }
}

async function renderCartDrawer() {
  const itemsContainer = document.getElementById('drawer-items');
  const subtotalEl = document.getElementById('drawer-subtotal');
  
  if (!itemsContainer) return;

  if (state.cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="flex flex-col items-center justify-center min-h-[260px] text-center text-on-surface-variant/70 dark:text-inverse-on-surface/58 px-6">
        <span class="material-symbols-outlined text-[48px] mb-3 text-primary dark:text-inverse-primary">shopping_bag</span>
        <h3 class="font-headline-sm text-xl text-on-surface dark:text-inverse-on-surface mb-2">Your cart is empty.</h3>
        <p class="font-body-md">Add a few warm essentials and they will appear here.</p>
        <a href="shop.html" class="mt-5 border border-on-surface/70 dark:border-inverse-on-surface/50 px-6 py-2.5 rounded-full font-label-md hover:bg-on-surface hover:text-white dark:hover:bg-inverse-on-surface dark:hover:text-inverse-surface transition-all text-xs btn-press">Explore Shop</a>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = '$0.00';
    return;
  }

  // Fetch product info if missing
  let html = '';
  let subtotal = 0;

  for (const item of state.cart) {
    let p = getProductFromState(item.productId) || await fetchProductById(item.productId);

    if (p) {
      const itemSubtotal = p.price * item.quantity;
      subtotal += itemSubtotal;
      
      const variantText = item.variant 
        ? `${item.variant.color || ''} ${item.variant.size ? '| ' + item.variant.size : ''}`
        : '';
        
      html += `
        <div class="drawer-line-item flex space-x-4 p-3 -mx-3 border-b border-outline-variant/20 dark:border-outline/20">
          <img src="${p.image}" alt="${p.title}" class="w-20 h-20 object-cover rounded-lg bg-surface-container dark:bg-[#4a4743] ambient-shadow-lvl1">
          <div class="flex-grow flex flex-col justify-between">
            <div class="flex justify-between items-start">
              <div>
                <h4 class="font-label-md text-on-surface dark:text-inverse-on-surface text-sm line-clamp-1">${p.title}</h4>
                <p class="text-xs text-on-surface-variant/70 dark:text-inverse-on-surface/60 mt-0.5">${variantText}</p>
              </div>
              <button onclick="removeFromCart('${p.id || p._id}', ${JSON.stringify(item.variant).replace(/"/g, '&quot;')})" class="text-on-surface-variant/60 dark:text-inverse-on-surface/60 hover:text-error transition-colors p-1 rounded-full hover:bg-error/5" aria-label="Remove ${p.title}">
                <span class="material-symbols-outlined text-[18px]">delete</span>
              </button>
            </div>
            <div class="flex justify-between items-center mt-2">
              <div class="flex items-center border border-outline-variant dark:border-outline/30 rounded-full overflow-hidden scale-90 origin-left">
                <button onclick="updateCartQuantity('${p.id || p._id}', -1, ${JSON.stringify(item.variant).replace(/"/g, '&quot;')})" class="px-2 py-0.5 hover:bg-surface-container dark:hover:bg-[#4a4743] text-on-surface-variant dark:text-inverse-on-surface/80 transition-colors" aria-label="Decrease quantity">-</button>
                <span class="w-6 text-center text-xs font-medium dark:text-inverse-on-surface">${item.quantity}</span>
                <button onclick="updateCartQuantity('${p.id || p._id}', 1, ${JSON.stringify(item.variant).replace(/"/g, '&quot;')})" class="px-2 py-0.5 hover:bg-surface-container dark:hover:bg-[#4a4743] text-on-surface-variant dark:text-inverse-on-surface/80 transition-colors" aria-label="Increase quantity">+</button>
              </div>
              <span class="font-label-md text-sm text-on-surface dark:text-inverse-on-surface">$${itemSubtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      `;
    }
  }

  itemsContainer.innerHTML = html;
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
}

// --- Page Initializations ---

// 1. Home Page Initialization
async function initHome() {
  const featuredGrid = document.getElementById('featured-grid');
  if (!featuredGrid) return;
  
  const products = await fetchProducts();
  const bestSellers = products.slice(0, 4);
  featuredGrid.innerHTML = bestSellers.map((p, idx) => {
    const offsetClass = idx % 2 === 1 ? 'lg:mt-8' : '';
    return renderProductCard(p, {
      imageRatio: 'aspect-[3/4]',
      align: 'center',
      offset: offsetClass,
      stagger: `reveal-item delay-${idx > 2 ? 300 : idx * 100}`
    });
  }).join('');
}

// 2. Shop Page Initialization
let shopFilters = {
  category: 'all',
  priceRange: [],
  search: '',
  sort: 'Featured'
};

async function initShop() {
  const grid = document.getElementById('shop-grid');
  if (!grid) return;

  // Set event listeners for sorting
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      shopFilters.sort = e.target.value;
      renderShopGrid();
    });
  }

  // Set event listeners for search
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      shopFilters.search = e.target.value;
      renderShopGrid();
    });
  }

  // Set event listeners for price range checkboxes
  const priceCheckboxes = document.querySelectorAll('input[name="price-filter"]');
  priceCheckboxes.forEach(cb => {
    cb.addEventListener('change', () => {
      shopFilters.priceRange = Array.from(priceCheckboxes)
        .filter(c => c.checked)
        .map(c => c.value);
      renderShopGrid();
    });
  });

  // Set event listeners for categories in sidebar
  const categoryLinks = document.querySelectorAll('.category-link');
  categoryLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      categoryLinks.forEach(l => {
        l.classList.remove('text-primary', 'font-medium');
        l.classList.add('text-on-surface-variant', 'dark:text-inverse-on-surface/80');
      });
      link.classList.add('text-primary', 'font-medium');
      link.classList.remove('text-on-surface-variant', 'dark:text-inverse-on-surface/80');
      shopFilters.category = link.dataset.category;
      
      // Update URL search parameters without reloading
      const newUrl = new URL(window.location.href);
      if (shopFilters.category === 'all') {
        newUrl.searchParams.delete('category');
      } else {
        newUrl.searchParams.set('category', shopFilters.category);
      }
      window.history.pushState({}, '', newUrl);
      
      highlightNavbar();
      renderShopGrid();
    });
  });

  // Category Filter Redirection from URL query
  const urlParams = new URLSearchParams(window.location.search);
  const categoryParam = urlParams.get('category');
  if (categoryParam) {
    shopFilters.category = categoryParam;
    categoryLinks.forEach(link => {
      if (link.dataset.category === categoryParam) {
        link.classList.add('text-primary', 'font-medium');
        link.classList.remove('text-on-surface-variant', 'dark:text-inverse-on-surface/80');
      } else {
        link.classList.remove('text-primary', 'font-medium');
        link.classList.add('text-on-surface-variant', 'dark:text-inverse-on-surface/80');
      }
    });
  }

  // Fetch and show products
  await fetchProducts();
  renderShopGrid();
}

function renderShopGrid() {
  const grid = document.getElementById('shop-grid');
  if (!grid) return;

  // Filter products
  let filtered = [...state.products];

  // Category Filter
  if (shopFilters.category !== 'all') {
    filtered = filtered.filter(p => p.category.toLowerCase() === shopFilters.category.toLowerCase());
  }

  // Search Filter
  if (shopFilters.search) {
    const q = shopFilters.search.toLowerCase();
    filtered = filtered.filter(p => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
  }

  // Price Filter
  if (shopFilters.priceRange.length > 0) {
    filtered = filtered.filter(p => {
      return shopFilters.priceRange.some(range => {
        if (range === 'under-50') return p.price < 50;
        if (range === '50-150') return p.price >= 50 && p.price <= 150;
        if (range === 'over-150') return p.price > 150;
        return true;
      });
    });
  }

  // Sort Filter
  if (shopFilters.sort === 'Price: Low to High') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (shopFilters.sort === 'Price: High to Low') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (shopFilters.sort === 'Newest Arrivals') {
    filtered.sort((a, b) => b.id - a.id); // Simulated newest
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full py-16 text-center text-on-surface-variant/60 dark:text-inverse-on-surface/50">
        <span class="material-symbols-outlined text-[48px] mb-2">inventory_2</span>
        <p class="font-body-md">No products found matching your criteria.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(p => renderProductCard(p)).join('');
}

// 3. Product Page Initialization
let currentSelectedProduct = null;
let productSelection = {
  color: '',
  size: ''
};

async function initProduct() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  if (!productId) {
    window.location.href = 'shop.html';
    return;
  }

  try {
    const p = await fetchProductById(productId);
    if (!p) throw new Error();
    currentSelectedProduct = p;

    // Render Product Details
    document.title = `Lumina - ${p.title}`;
    
    // Images
    const mainImg = document.getElementById('prod-main-img');
    const thumbContainer = document.getElementById('prod-thumbs');
    if (mainImg) mainImg.src = p.image;
    
    if (thumbContainer && p.images && p.images.length > 0) {
      let thumbsHtml = '';
      p.images.forEach((img, idx) => {
        const activeClass = idx === 0 ? 'border border-primary' : 'opacity-60';
        thumbsHtml += `
          <button onclick="changeMainImage('${img}', this)" class="w-full aspect-[3/4] rounded-DEFAULT overflow-hidden transition-opacity ${activeClass}">
            <img src="${img}" class="w-full h-full object-cover">
          </button>
        `;
      });
      thumbContainer.innerHTML = thumbsHtml;
    }

    // Title, Price, Description
    document.getElementById('prod-title').textContent = p.title;
    document.getElementById('prod-price').textContent = `$${p.price.toFixed(2)}`;
    document.getElementById('prod-desc').textContent = p.description;

    // Color Variants
    const colorsDiv = document.getElementById('prod-colors');
    if (colorsDiv && p.colors && p.colors.length > 0) {
      productSelection.color = p.colors[0];
      let colorsHtml = '';
      p.colors.forEach((c, idx) => {
        const borderClass = idx === 0 ? 'border-2 border-primary' : 'border border-outline-variant';
        colorsHtml += `
          <button onclick="selectColor('${c}', this)" class="w-8 h-8 rounded-full ${borderClass} focus:outline-none" style="background-color: ${getColorHex(c)}" title="${c}"></button>
        `;
      });
      colorsDiv.innerHTML = colorsHtml;
    }

    // Size Variants
    const sizesDiv = document.getElementById('prod-sizes');
    if (sizesDiv && p.sizes && p.sizes.length > 0) {
      productSelection.size = p.sizes[0];
      let sizesHtml = '';
      p.sizes.forEach((s, idx) => {
        const activeClass = idx === 0 
          ? 'border-2 border-primary bg-surface-container-lowest dark:bg-[#4a4743] text-on-surface dark:text-inverse-on-surface' 
          : 'border border-outline-variant text-on-surface-variant dark:text-inverse-on-surface/80 hover:border-outline';
        sizesHtml += `
          <button onclick="selectSize('${s}', this)" class="px-6 py-2 rounded-DEFAULT font-label-md text-sm transition-colors ${activeClass}">${s}</button>
        `;
      });
      sizesDiv.innerHTML = sizesHtml;
    }

    // Spec Details
    const specList = document.getElementById('prod-specs');
    if (specList && p.details) {
      specList.innerHTML = p.details.map(d => `<li>${d}</li>`).join('');
    }

    // Add to Cart Button Action
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
      addToCartBtn.onclick = () => {
        addToCart(p.id || p._id, 1, { ...productSelection });
      };
    }

    const wishlistBtn = document.getElementById('product-wishlist-btn');
    if (wishlistBtn) {
      const id = productKey(p);
      wishlistBtn.classList.toggle('is-loved', isWishlisted(id));
      wishlistBtn.onclick = () => toggleWishlist(id, wishlistBtn);
    }
  } catch (err) {
    console.error('Failed to load product details:', err);
    showToast('Failed to load product details', 'error');
  }
}

window.changeMainImage = function(src, button) {
  const mainImg = document.getElementById('prod-main-img');
  if (mainImg) mainImg.src = src;
  
  // Update border styles
  const buttons = button.parentElement.querySelectorAll('button');
  buttons.forEach(btn => btn.className = 'w-full aspect-[3/4] rounded-DEFAULT overflow-hidden opacity-60 hover:opacity-100 transition-opacity');
  button.className = 'w-full aspect-[3/4] rounded-DEFAULT overflow-hidden border border-primary';
};

window.selectColor = function(color, button) {
  productSelection.color = color;
  const buttons = button.parentElement.querySelectorAll('button');
  buttons.forEach(btn => {
    btn.className = btn.className.replace('border-2 border-primary', 'border border-outline-variant');
  });
  button.className = button.className.replace('border border-outline-variant', 'border-2 border-primary');
};

window.selectSize = function(size, button) {
  productSelection.size = size;
  const buttons = button.parentElement.querySelectorAll('button');
  buttons.forEach(btn => {
    btn.className = 'px-6 py-2 border border-outline-variant rounded-DEFAULT font-label-md text-sm text-on-surface-variant dark:text-inverse-on-surface/80 hover:border-outline transition-colors';
  });
  button.className = 'px-6 py-2 border-2 border-primary bg-surface-container-lowest dark:bg-[#4a4743] rounded-DEFAULT font-label-md text-sm text-on-surface dark:text-inverse-on-surface';
};

function getColorHex(colorName) {
  const colors = {
    'Bone White': '#fcfcfc',
    'Natural Sand': '#E8E2D9',
    'Stone Grey': '#B5AFA4',
    'Charcoal': '#4A4743',
    'Sage': '#8A9A8A',
    'Oatmeal': '#E5D3C3',
    'Terracotta': '#c85a3c'
  };
  return colors[colorName] || colorName;
}

// 4. Cart Page Initialization
async function initCartPage() {
  const pageContainer = document.getElementById('cart-page-content');
  if (!pageContainer) return;
  renderCartPage();
}

async function renderCartPage() {
  const itemsContainer = document.getElementById('cart-items-list');
  const summarySubtotal = document.getElementById('summary-subtotal');
  const summaryTotal = document.getElementById('summary-total');
  
  if (!itemsContainer) return;

  if (state.cart.length === 0) {
    itemsContainer.innerHTML = `
      <div class="flex flex-col items-center justify-center py-20 text-center text-on-surface-variant/60 dark:text-inverse-on-surface/50">
        <span class="material-symbols-outlined text-[64px] mb-4">shopping_bag</span>
        <h2 class="font-headline-sm text-2xl mb-2 text-on-surface dark:text-inverse-on-surface">Your cart is empty.</h2>
        <p class="font-body-md max-w-sm mb-8 text-on-surface-variant dark:text-inverse-on-surface/80">Add beautiful, hand-crafted essentials to bring calm to your everyday.</p>
        <a href="shop.html" class="bg-primary text-on-primary px-8 py-3 rounded-full font-label-md uppercase tracking-wider hover:bg-surface-tint transition-all">Go Shopping</a>
      </div>
    `;
    if (summarySubtotal) summarySubtotal.textContent = '$0.00';
    if (summaryTotal) summaryTotal.textContent = '$0.00';
    return;
  }

  let html = '';
  let subtotal = 0;

  for (const item of state.cart) {
    let p = getProductFromState(item.productId) || await fetchProductById(item.productId);

    if (p) {
      const itemSubtotal = p.price * item.quantity;
      subtotal += itemSubtotal;
      
      const variantText = item.variant 
        ? `Color: ${item.variant.color || ''} ${item.variant.size ? '| Size: ' + item.variant.size : ''}`
        : '';

      html += `
        <div class="flex items-start md:items-center space-x-6 py-6 border-b border-outline-variant/30 dark:border-outline/20">
          <img src="${p.image}" alt="${p.title}" class="w-24 h-24 md:w-32 md:h-32 object-cover rounded-lg ambient-shadow-lvl1">
          <div class="flex-grow flex flex-col md:flex-row md:items-center justify-between">
            <div class="flex flex-col space-y-2">
              <h3 class="font-label-md text-base text-on-surface dark:text-inverse-on-surface">${p.title}</h3>
              <p class="font-body-md text-on-surface-variant/70 dark:text-inverse-on-surface/60 text-sm">${variantText}</p>
              <span class="font-label-md text-on-surface dark:text-inverse-on-surface">$${p.price.toFixed(2)}</span>
            </div>
            <div class="flex items-center space-x-6 mt-4 md:mt-0">
              <div class="flex items-center border border-outline-variant dark:border-outline/30 rounded-full overflow-hidden">
                <button onclick="updateCartQuantity('${p.id || p._id}', -1, ${JSON.stringify(item.variant).replace(/"/g, '&quot;')})" class="px-3 py-1 text-on-surface-variant dark:text-inverse-on-surface/80 hover:bg-surface-container dark:hover:bg-[#4a4743] transition-colors">-</button>
                <span class="font-body-md text-on-surface dark:text-inverse-on-surface w-8 text-center">${item.quantity}</span>
                <button onclick="updateCartQuantity('${p.id || p._id}', 1, ${JSON.stringify(item.variant).replace(/"/g, '&quot;')})" class="px-3 py-1 text-on-surface-variant dark:text-inverse-on-surface/80 hover:bg-surface-container dark:hover:bg-[#4a4743] transition-colors">+</button>
              </div>
              <button onclick="removeFromCart('${p.id || p._id}', ${JSON.stringify(item.variant).replace(/"/g, '&quot;')})" class="text-on-surface-variant dark:text-inverse-on-surface/60 hover:text-error transition-colors p-2 rounded-full">
                <span class="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }
  }

  itemsContainer.innerHTML = html;
  
  const tax = subtotal * 0.07;
  const shipping = subtotal > 150 ? 0 : 8.00;
  const total = subtotal + tax + shipping;

  if (summarySubtotal) summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
  if (summaryTotal) summaryTotal.textContent = `$${total.toFixed(2)}`;
  
  // If there's tax & shipping elements, update them
  const taxEl = document.getElementById('summary-tax');
  const shippingEl = document.getElementById('summary-shipping');
  if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
  if (shippingEl) shippingEl.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
}

// 5. Checkout Flow Initialization
function initCheckout() {
  const form = document.getElementById('checkout-form');
  const summaryContainer = document.getElementById('checkout-summary-items');
  const totalEl = document.getElementById('checkout-total');
  
  if (summaryContainer) {
    let subtotal = 0;
    let itemsHtml = '';
    
    state.cart.forEach(item => {
      const p = state.products.find(prod => prod.id === item.productId || prod._id === item.productId);
      if (p) {
        const itemSubtotal = p.price * item.quantity;
        subtotal += itemSubtotal;
        itemsHtml += `
          <div class="flex gap-4">
            <div class="relative w-16 h-20 rounded-lg overflow-hidden bg-surface-container dark:bg-[#4a4743] shrink-0">
              <img src="${p.image}" alt="${p.title}" class="object-cover w-full h-full">
              <span class="absolute -top-2 -right-2 bg-secondary text-on-secondary w-6 h-6 rounded-full flex items-center justify-center font-label-sm text-[10px] shadow-sm">${item.quantity}</span>
            </div>
            <div class="flex flex-col justify-center">
              <h4 class="font-label-md text-sm text-on-surface dark:text-inverse-on-surface">${p.title}</h4>
              <p class="font-label-sm text-xs text-on-surface-variant/70 dark:text-inverse-on-surface/60 mt-1">${item.variant ? item.variant.color : ''}</p>
              <p class="font-label-md text-xs text-on-surface dark:text-inverse-on-surface mt-1">$${p.price.toFixed(2)}</p>
            </div>
          </div>
        `;
      }
    });

    summaryContainer.innerHTML = itemsHtml;
    
    const tax = subtotal * 0.07;
    const shipping = subtotal > 150 ? 0 : 8.00;
    const total = subtotal + tax + shipping;

    if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    
    const subEl = document.getElementById('checkout-subtotal');
    const taxEl = document.getElementById('checkout-tax');
    const shipEl = document.getElementById('checkout-shipping');
    if (subEl) subEl.textContent = `$${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `$${tax.toFixed(2)}`;
    if (shipEl) shipEl.textContent = shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`;
  }

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="material-symbols-outlined animate-spin-custom text-[20px]">progress_activity</span> Processing...`;
      }

      // Collect data
      const token = localStorage.getItem('lumina_token');
      const formData = new FormData(form);
      const orderData = {
        items: state.cart,
        address: {
          name: formData.get('name'),
          street: formData.get('address'),
          city: formData.get('city'),
          zip: formData.get('zip'),
          country: formData.get('country') || 'United States'
        },
        payment: {
          method: formData.get('payment_method'),
          cardNumber: formData.get('cardNumber') || 'fake_card'
        }
      };

      try {
        const res = await fetch(`${API_BASE}/api/orders`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(orderData)
        });

        if (res.ok) {
          // Clear cart
          state.cart = [];
          localStorage.removeItem('lumina_cart');
          updateCartBadge();
          showToast('Order placed successfully!');
          
          // Redirect to success page
          window.location.href = 'account.html?success=true';
        } else {
          const errData = await res.json();
          showToast(errData.message || 'Payment failed', 'error');
        }
      } catch (err) {
        showToast('Connection error', 'error');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Complete Order';
        }
      }
    });
  }
}

// 6. User Account Initialization
async function initAccount() {
  const token = localStorage.getItem('lumina_token');
  if (!token) {
    window.location.href = 'login.html';
    return;
  }

  // Display success banner if redirected from checkout
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('success') === 'true') {
    const banner = document.getElementById('success-banner');
    if (banner) banner.classList.remove('hidden');
    // Remove query param
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  // Set Profile Name
  const welcomeEl = document.getElementById('welcome-name');
  if (welcomeEl && state.user) {
    welcomeEl.textContent = `Welcome back, ${state.user.name}`;
  }

  // Set Logout Trigger
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      localStorage.removeItem('lumina_token');
      localStorage.removeItem('lumina_user');
      state.user = null;
      showToast('Logged out successfully');
      window.location.href = 'index.html';
    });
  }

  // Fetch Order History
  const ordersContainer = document.getElementById('account-orders-list');
  if (ordersContainer) {
    try {
      const res = await fetch(`${API_BASE}/api/orders`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        const orders = await res.json();
        
        if (orders.length === 0) {
          ordersContainer.innerHTML = `
            <div class="py-12 text-center text-on-surface-variant/60 dark:text-inverse-on-surface/50">
              <p>You have not placed any orders yet.</p>
              <a href="shop.html" class="mt-4 inline-block text-primary dark:text-inverse-primary border-b border-primary hover:text-surface-tint">Explore our catalog</a>
            </div>
          `;
          return;
        }

        let ordersHtml = '';
        orders.forEach(order => {
          // Flatten items to display titles
          const itemsText = order.items.map(item => {
            const p = state.products.find(prod => prod.id === item.productId || prod._id === item.productId);
            return `${p ? p.title : 'Curated Object'} (x${item.quantity})`;
          }).join(', ');

          const firstItem = order.items[0];
          const firstProduct = state.products.find(prod => prod.id === firstItem.productId || prod._id === firstItem.productId);
          const imgUrl = firstProduct ? firstProduct.image : 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=150';

          ordersHtml += `
            <div class="bg-white dark:bg-[#313030] rounded-xl card-shadow p-6 flex flex-col md:flex-row gap-6 items-start md:items-center border border-outline-variant/10 dark:border-outline/20">
              <img src="${imgUrl}" alt="Order product thumbnail" class="w-16 h-16 object-cover rounded-lg bg-surface-container dark:bg-[#4a4743] shrink-0">
              <div class="flex-grow space-y-2">
                <div class="flex justify-between items-start">
                  <div>
                    <h3 class="font-label-md text-sm text-on-surface dark:text-inverse-on-surface">${itemsText}</h3>
                    <p class="text-xs text-on-surface-variant dark:text-inverse-on-surface/70 mt-1">Order #${order.orderId || order.id || 'LM-' + order.id}</p>
                  </div>
                  <span class="inline-block px-3 py-1 bg-secondary-fixed/50 dark:bg-secondary/20 text-on-secondary-fixed dark:text-inverse-primary font-label-sm text-xs rounded-full capitalize">${order.status || 'Paid'}</span>
                </div>
                <div class="flex justify-between items-center text-xs text-on-surface-variant dark:text-inverse-on-surface/60">
                  <span>Placed on: ${new Date(order.createdAt).toLocaleDateString()}</span>
                  <span class="font-label-md text-sm text-on-surface dark:text-inverse-on-surface">$${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          `;
        });
        ordersContainer.innerHTML = ordersHtml;
      }
    } catch (err) {
      ordersContainer.innerHTML = `<p class="text-error text-center py-6">Could not load orders.</p>`;
    }
  }
}

// 7. Login Page Initialization
function initLogin() {
  const loginForm = document.getElementById('login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('#login-email').value;
      const password = loginForm.querySelector('#login-password').value;

      try {
        const res = await fetch(`${API_BASE}/api/users/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });

        if (res.ok) {
          const data = await res.json();
          localStorage.setItem('lumina_token', data.token);
          localStorage.setItem('lumina_user', JSON.stringify(data.user));
          state.user = data.user;
          showToast('Logged in successfully!');
          
          // Load cart from backend and redirect
          await loadCartFromBackend();
          window.location.href = 'account.html';
        } else {
          const data = await res.json();
          showToast(data.message || 'Invalid login details', 'error');
        }
      } catch (err) {
        showToast('Connection error', 'error');
      }
    });
  }
}

// 7b. Register Page Initialization
function initRegister() {
  const registerForm = document.getElementById('register-form');
  if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = registerForm.querySelector('#register-name').value;
      const email = registerForm.querySelector('#register-email').value;
      const password = registerForm.querySelector('#register-password').value;

      try {
        const res = await fetch(`${API_BASE}/api/users/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password })
        });

        if (res.ok) {
          const data = await res.json();
          localStorage.setItem('lumina_token', data.token);
          localStorage.setItem('lumina_user', JSON.stringify(data.user));
          state.user = data.user;
          showToast('Account created successfully!');
          
          await syncCartWithBackend();
          window.location.href = 'account.html';
        } else {
          const data = await res.json();
          showToast(data.message || 'Failed to register', 'error');
        }
      } catch (err) {
        showToast('Connection error', 'error');
      }
    });
  }
}

// Highlight active navbar category link
function highlightNavbar() {
  const navLinks = document.querySelectorAll('header nav a');
  if (!navLinks.length) return;

  const currentUrl = new URL(window.location.href);
  const currentPath = currentUrl.pathname.split('/').pop() || 'index.html';
  const categoryParam = currentUrl.searchParams.get('category');

  navLinks.forEach(link => {
    // Reset all nav links to inactive style
    link.className = 'font-label-md text-label-md text-on-surface-variant dark:text-inverse-on-surface/80 hover:text-primary transition-colors';
    
    const hrefAttr = link.getAttribute('href');
    if (!hrefAttr) return;

    let isMatch = false;

    if (hrefAttr.includes('?category=')) {
      const linkCat = hrefAttr.split('?category=').pop();
      if ((currentPath.includes('shop.html') || currentPath === '' || currentPath === '/') && categoryParam === linkCat) {
        isMatch = true;
      }
    } else if (hrefAttr === 'shop.html') {
      if (currentPath.includes('shop.html') && !categoryParam) {
        isMatch = true;
      }
    }

    if (isMatch) {
      link.className = 'font-label-md text-label-md text-primary dark:text-inverse-primary border-b-2 border-primary pb-1';
    }
  });
}

// Global Routing
document.addEventListener('DOMContentLoaded', async () => {
  initDarkMode();
  checkAuth();
  highlightNavbar();
  initCartDrawer();
  updateCartBadge();

  // Prefetch products into state.products for cart mapping in drawer
  await fetchProducts();

  // Render initial drawer contents
  renderCartDrawer();
  
  // Page routing
  const path = window.location.pathname;
  if (path.includes('index.html') || path === '/' || path.endsWith('/')) {
    initHome();
  } else if (path.includes('shop.html')) {
    initShop();
  } else if (path.includes('product.html')) {
    initProduct();
  } else if (path.includes('cart.html')) {
    initCartPage();
  } else if (path.includes('checkout.html')) {
    initCheckout();
  } else if (path.includes('account.html')) {
    initAccount();
  } else if (path.includes('login.html')) {
    initLogin();
  } else if (path.includes('register.html')) {
    initRegister();
  }
});
