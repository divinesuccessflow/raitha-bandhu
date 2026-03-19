// =============================================
//   RAITHA BANDHU — Main Application Script
// =============================================

// ============ PRODUCT DATA ============
const PRODUCTS = [
  // VEGETABLES
  { id: 1, name: 'Organic Spinach', desc: 'Farm-fresh palak grown without pesticides', emoji: '🥬', category: 'vegetables', type: 'farmer', price: 45, unit: '/ 500g', seller: 'Ramesh Gowda', location: 'Mysuru, Karnataka', avatar: 'R', rating: 4.8, badge: 'organic', tag: 'Organic' },
  { id: 2, name: 'Desi Tomatoes', desc: 'Juicy, naturally ripened village tomatoes', emoji: '🍅', category: 'vegetables', type: 'farmer', price: 38, unit: '/ kg', seller: 'Venkata Rao', location: 'Warangal, Telangana', avatar: 'V', rating: 4.6, badge: 'fresh', tag: 'Fresh' },
  { id: 3, name: 'Green Chillies', desc: 'Spicy farm-grown chillies, hand picked', emoji: '🌶️', category: 'vegetables', type: 'farmer', price: 60, unit: '/ 250g', seller: 'Shiva Farm', location: 'Guntur, Andhra', avatar: 'S', rating: 4.9, badge: 'organic', tag: 'Organic' },
  { id: 4, name: 'Drumstick (Moringa)', desc: 'Fresh moringa pods, nutritious & tender', emoji: '🌿', category: 'vegetables', type: 'farmer', price: 55, unit: '/ kg', seller: 'Lakshmi Farms', location: 'Salem, Tamil Nadu', avatar: 'L', rating: 4.7, badge: 'fresh', tag: 'Fresh' },

  // FRUITS
  { id: 5, name: 'Alphonso Mangoes', desc: 'Premium Devgad Alphonso, sweet & aromatic', emoji: '🥭', category: 'fruits', type: 'farmer', price: 480, unit: '/ dozen', seller: 'Devgad Growers', location: 'Devgad, Maharashtra', avatar: 'D', rating: 5.0, badge: 'organic', tag: 'Organic' },
  { id: 6, name: 'Nanjangud Banana', desc: 'Famous GI-tagged banana from Nanjangud', emoji: '🍌', category: 'fruits', type: 'farmer', price: 65, unit: '/ dozen', seller: 'Muniswamy', location: 'Nanjangud, Karnataka', avatar: 'M', rating: 4.8, badge: 'fresh', tag: 'Fresh' },
  { id: 7, name: 'Guava (Amrood)', desc: 'Crunchy pink guavas, naturally sweet', emoji: '🍐', category: 'fruits', type: 'farmer', price: 80, unit: '/ kg', seller: 'Ashok Orchards', location: 'Nashik, Maharashtra', avatar: 'A', rating: 4.5, badge: 'fresh', tag: 'Fresh' },

  // GRAINS
  { id: 8, name: 'Sona Masoori Rice', desc: 'Premium aromatic rice from Andhra paddy fields', emoji: '🌾', category: 'grains', type: 'farmer', price: 95, unit: '/ kg', seller: 'Krishna Farmers', location: 'Krishna, Andhra', avatar: 'K', rating: 4.9, badge: 'organic', tag: 'Organic' },
  { id: 9, name: 'Toor Dal (Arhar)', desc: 'Farm-to-table split pigeon peas', emoji: '🫘', category: 'grains', type: 'farmer', price: 120, unit: '/ kg', seller: 'Yellamma Co-op', location: 'Gulbarga, Karnataka', avatar: 'Y', rating: 4.7, badge: 'organic', tag: 'Organic' },
  { id: 10, name: 'Jowar (Sorghum)', desc: 'Nutritious ancient grain from rainfed farms', emoji: '🌽', category: 'grains', type: 'farmer', price: 55, unit: '/ kg', seller: 'Bijapur Farmers', location: 'Vijayapura, Karnataka', avatar: 'B', rating: 4.6, badge: 'organic', tag: 'Organic' },

  // DAIRY
  { id: 11, name: 'A2 Gir Cow Milk', desc: 'Pure A2 milk from desi Gir cows, daily fresh', emoji: '🥛', category: 'dairy', type: 'farmer', price: 80, unit: '/ litre', seller: 'Giri Gaushala', location: 'Anand, Gujarat', avatar: 'G', rating: 5.0, badge: 'organic', tag: 'Organic' },
  { id: 12, name: 'Homemade Ghee', desc: 'Bilona churned ghee, golden & aromatic', emoji: '🧈', category: 'dairy', type: 'farmer', price: 650, unit: '/ 500ml', seller: 'Savitri Dairy', location: 'Nashik, Maharashtra', avatar: 'S', rating: 4.9, badge: 'organic', tag: 'Organic' },

  // HONEY
  { id: 13, name: 'Wild Forest Honey', desc: 'Raw unfiltered honey from the Nilgiri forests', emoji: '🍯', category: 'honey', type: 'farmer', price: 280, unit: '/ 500g', seller: 'Nilgiri Bees', location: 'Ooty, Tamil Nadu', avatar: 'N', rating: 4.9, badge: 'organic', tag: 'Organic' },
  { id: 14, name: 'Moringa Powder', desc: 'Sun-dried and ground organic moringa leaves', emoji: '🌿', category: 'honey', type: 'farmer', price: 180, unit: '/ 200g', seller: 'Green Earth', location: 'Coimbatore, Tamil Nadu', avatar: 'G', rating: 4.7, badge: 'organic', tag: 'Organic' },

  // SPICES
  { id: 15, name: 'Coorg Black Pepper', desc: 'Estate-grown bold black pepper from Kodagu', emoji: '⚫', category: 'spices', type: 'farmer', price: 220, unit: '/ 100g', seller: 'Kodagu Estates', location: 'Coorg, Karnataka', avatar: 'K', rating: 4.8, badge: 'organic', tag: 'Organic' },
  { id: 16, name: 'Byadgi Chilli Powder', desc: 'GI-tagged bright red chilli, rich colour', emoji: '🌶️', category: 'spices', type: 'farmer', price: 160, unit: '/ 200g', seller: 'Haveri Spices', location: 'Haveri, Karnataka', avatar: 'H', rating: 4.7, badge: 'organic', tag: 'Organic' },

  // HANDICRAFTS
  { id: 17, name: 'Terracotta Planter', desc: 'Hand-thrown clay pot, perfect for succulents', emoji: '🏺', category: 'handicrafts', type: 'artisan', price: 320, unit: 'each', seller: 'Kamala Pottery', location: 'Khurja, UP', avatar: 'K', rating: 4.8, badge: 'artisan', tag: 'Handmade' },
  { id: 18, name: 'Brass Deepam Lamp', desc: 'Traditional puja lamp, hand-crafted brass', emoji: '🪔', category: 'handicrafts', type: 'artisan', price: 750, unit: 'each', seller: 'Mohan Brass Works', location: 'Kumbakonam, TN', avatar: 'M', rating: 4.9, badge: 'artisan', tag: 'Handmade' },
  { id: 19, name: 'Bamboo Basket', desc: 'Handwoven bamboo storage basket, eco-friendly', emoji: '🧺', category: 'handicrafts', type: 'artisan', price: 450, unit: 'each', seller: 'Tripura Bamboo Co.', location: 'Agartala, Tripura', avatar: 'T', rating: 4.6, badge: 'artisan', tag: 'Handmade' },
  { id: 20, name: 'Stone Mortar & Pestle', desc: 'Granite ammikallu, perfect for masalas', emoji: '🪨', category: 'handicrafts', type: 'artisan', price: 1200, unit: 'set', seller: 'Salem Stone Craft', location: 'Salem, Tamil Nadu', avatar: 'S', rating: 4.9, badge: 'artisan', tag: 'Handmade' },

  // TEXTILES
  { id: 21, name: 'Ilkal Saree', desc: 'Authentic GI-tagged cotton-silk handloom', emoji: '🧣', category: 'textiles', type: 'artisan', price: 2800, unit: 'each', seller: 'Ilkal Weavers', location: 'Ilkal, Karnataka', avatar: 'I', rating: 5.0, badge: 'artisan', tag: 'Handloom' },
  { id: 22, name: 'Khadi Kurta', desc: 'Handspun khadi cotton, breathable & earthy', emoji: '👕', category: 'textiles', type: 'artisan', price: 850, unit: 'each', seller: 'Village Khadi', location: 'Wardha, Maharashtra', avatar: 'V', rating: 4.7, badge: 'artisan', tag: 'Handmade' },
  { id: 23, name: 'Block Print Bedsheet', desc: 'Hand block-printed cotton, Rajasthani style', emoji: '🛏️', category: 'textiles', type: 'artisan', price: 1350, unit: 'each', seller: 'Jaipur Prints', location: 'Sanganer, Rajasthan', avatar: 'J', rating: 4.8, badge: 'artisan', tag: 'Handmade' },

  // WOODCRAFT
  { id: 24, name: 'Carved Wooden Ganesha', desc: 'Intricate rosewood carving, heirloom quality', emoji: '🐘', category: 'woodcraft', type: 'artisan', price: 3200, unit: 'each', seller: 'Mysuru Crafts', location: 'Mysuru, Karnataka', avatar: 'M', rating: 5.0, badge: 'artisan', tag: 'Handmade' },
  { id: 25, name: 'Teak Wood Salad Bowl', desc: 'Hand-turned solid teak, polished to perfection', emoji: '🥗', category: 'woodcraft', type: 'artisan', price: 980, unit: 'each', seller: 'Kerala Wood Art', location: 'Thrissur, Kerala', avatar: 'K', rating: 4.8, badge: 'artisan', tag: 'Handmade' },
];

// ============ SELLERS DATA ============
const SELLERS = [
  { name: 'Ramesh Gowda', type: 'Organic Farmer', location: '📍 Mysuru, Karnataka', avatar: '👨‍🌾', products: 12, sales: 840, rating: 4.8 },
  { name: 'Kamala Pottery', type: 'Pottery Artisan', location: '📍 Khurja, Uttar Pradesh', avatar: '👩‍🎨', products: 28, sales: 1240, rating: 4.9 },
  { name: 'Venkata Rao', type: 'Vegetable Farmer', location: '📍 Warangal, Telangana', avatar: '🧑‍🌾', products: 8, sales: 620, rating: 4.6 },
  { name: 'Ilkal Weavers', type: 'Handloom Artisan', location: '📍 Ilkal, Karnataka', avatar: '👘', products: 34, sales: 2100, rating: 5.0 },
  { name: 'Nilgiri Bees', type: 'Honey Producer', location: '📍 Ooty, Tamil Nadu', avatar: '🍯', products: 6, sales: 980, rating: 4.9 },
  { name: 'Mysuru Crafts', type: 'Wood Carver', location: '📍 Mysuru, Karnataka', avatar: '🪵', products: 18, sales: 550, rating: 5.0 },
  { name: 'Devgad Growers', type: 'Fruit Farmer', location: '📍 Devgad, Maharashtra', avatar: '🥭', products: 4, sales: 760, rating: 5.0 },
  { name: 'Jaipur Prints', type: 'Block Print Artisan', location: '📍 Sanganer, Rajasthan', avatar: '🖨️', products: 22, sales: 1680, rating: 4.8 },
];

// ============ CART STATE ============
let cart = [];
let activeCategory = 'all';
let activeSeller = 'all';
let wishlist = new Set();

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(PRODUCTS);
  renderSellers();
});

// ============ RENDER PRODUCTS ============
function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  if (!products.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1">
      <div class="empty-icon">🔍</div>
      <h3>No products found</h3>
      <p>Try adjusting your filters or search terms</p>
    </div>`;
    return;
  }

  grid.innerHTML = products.map(p => `
    <div class="product-card" onclick="viewProduct(${p.id})">
      <div class="product-badge badge-${p.badge}">${p.tag}</div>
      <button class="wishlist-btn ${wishlist.has(p.id) ? 'active' : ''}"
        onclick="event.stopPropagation(); toggleWishlist(${p.id}, this)">
        ${wishlist.has(p.id) ? '❤️' : '🤍'}
      </button>
      <div class="product-img">${p.emoji}</div>
      <div class="product-info">
        <div class="product-category">${p.category.toUpperCase()}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-seller">
          <div class="seller-avatar">${p.avatar}</div>
          <div class="seller-info">
            <div class="seller-name">${p.seller}</div>
            <div class="seller-location">📍 ${p.location}</div>
          </div>
          <div class="seller-rating">⭐ ${p.rating}</div>
        </div>
        <div class="product-footer">
          <div class="product-price">
            <span class="price-current">₹${p.price.toLocaleString('en-IN')}</span>
            <span class="price-unit">${p.unit}</span>
          </div>
          <button class="add-to-cart" id="btn-${p.id}"
            onclick="event.stopPropagation(); addToCart(${p.id})">
            🛒 Add
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ============ RENDER SELLERS ============
function renderSellers() {
  const grid = document.getElementById('sellersGrid');
  grid.innerHTML = SELLERS.map(s => `
    <div class="seller-card">
      <div class="seller-card-avatar">${s.avatar}</div>
      <h3>${s.name}</h3>
      <div class="seller-card-type">${s.type}</div>
      <div class="seller-card-location">${s.location}</div>
      <div class="seller-card-stats">
        <div class="seller-stat">
          <span>${s.products}</span>
          <span>Products</span>
        </div>
        <div class="seller-stat">
          <span>${s.sales.toLocaleString('en-IN')}</span>
          <span>Sales</span>
        </div>
        <div class="seller-stat">
          <span>⭐ ${s.rating}</span>
          <span>Rating</span>
        </div>
      </div>
      <button class="btn btn-outline" style="width:100%;justify-content:center" onclick="showToast('🔍 Opening ${s.name}\'s store...')">View Store</button>
    </div>
  `).join('');
}

// ============ FILTERS ============
function filterCategory(cat, el) {
  document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  activeCategory = cat;
  applyFilters();

  const titles = {
    all: ['🛒 All Products', 'Fresh produce and handcrafted goods from 2,400+ rural sellers'],
    vegetables: ['🥦 Fresh Vegetables', 'Farm-grown seasonal vegetables'],
    fruits: ['🍎 Seasonal Fruits', 'Sweet fruits from orchards across India'],
    grains: ['🌾 Grains & Pulses', 'Staple grains from paddy and dryland farms'],
    dairy: ['🥛 Dairy Products', 'Pure milk, ghee and more from desi cows'],
    honey: ['🍯 Honey & Herbs', 'Raw honey and medicinal herbs'],
    handicrafts: ['🏺 Handicrafts', 'Handcrafted pottery, brass and bamboo goods'],
    textiles: ['🧵 Handloom Textiles', 'Woven and printed fabrics from village looms'],
    spices: ['🌶️ Spices & Masalas', 'Pure spices from source — no blends or fillers'],
    woodcraft: ['🪵 Woodcraft', 'Hand-carved and turned wooden goods'],
  };

  const [title, subtitle] = titles[cat] || titles['all'];
  document.getElementById('marketplaceTitle').textContent = title;
  document.getElementById('marketplaceSubtitle').textContent = subtitle;

  document.getElementById('section-marketplace').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function filterSeller(type, el) {
  document.querySelectorAll('.seller-toggle button').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  activeSeller = type;
  applyFilters();
}

function filterSort(val) { applyFilters(val); }
function filterLocation(val) { applyFilters(null, val); }
function filterPrice(val) { applyFilters(null, null, val); }

let currentSort = '', currentLocation = '', currentPrice = '';

function applyFilters(sort, location, price) {
  if (sort !== undefined && sort !== null) currentSort = sort;
  if (location !== undefined && location !== null) currentLocation = location;
  if (price !== undefined && price !== null) currentPrice = price;

  let results = [...PRODUCTS];

  if (activeCategory !== 'all') results = results.filter(p => p.category === activeCategory);
  if (activeSeller !== 'all') results = results.filter(p => p.type === activeSeller);

  if (currentLocation) {
    const locMap = { karnataka: 'Karnataka', telangana: 'Telangana', andhra: 'Andhra', maharashtra: 'Maharashtra', tamilnadu: 'Tamil Nadu' };
    results = results.filter(p => p.location.includes(locMap[currentLocation] || ''));
  }

  if (currentPrice) {
    if (currentPrice === '0-100') results = results.filter(p => p.price < 100);
    else if (currentPrice === '100-500') results = results.filter(p => p.price >= 100 && p.price <= 500);
    else if (currentPrice === '500-2000') results = results.filter(p => p.price >= 500 && p.price <= 2000);
    else if (currentPrice === '2000+') results = results.filter(p => p.price > 2000);
  }

  if (currentSort === 'price-low') results.sort((a, b) => a.price - b.price);
  else if (currentSort === 'price-high') results.sort((a, b) => b.price - a.price);
  else if (currentSort === 'rating') results.sort((a, b) => b.rating - a.rating);

  renderProducts(results);
}

// ============ SEARCH ============
function handleSearch() {
  const q = document.getElementById('searchInput').value.toLowerCase().trim();
  if (!q) { renderProducts(PRODUCTS); return; }
  const results = PRODUCTS.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.seller.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.location.toLowerCase().includes(q) ||
    p.desc.toLowerCase().includes(q)
  );
  renderProducts(results);
}

// ============ CART ============
function addToCart(id) {
  const product = PRODUCTS.find(p => p.id === id);
  const existing = cart.find(i => i.id === id);

  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCart();
  const btn = document.getElementById(`btn-${id}`);
  if (btn) {
    btn.textContent = '✓ Added';
    btn.classList.add('added');
    setTimeout(() => {
      btn.textContent = '🛒 Add';
      btn.classList.remove('added');
    }, 1500);
  }
  showToast(`🛒 ${product.name} added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  updateCart();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  updateCart();
}

function updateCart() {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const count = cart.reduce((sum, i) => sum + i.qty, 0);

  document.getElementById('cartBadge').textContent = count;
  document.getElementById('cartTotal').textContent = `₹${total.toLocaleString('en-IN')}`;

  const footer = document.getElementById('cartFooter');
  footer.style.display = cart.length ? 'block' : 'none';

  const itemsEl = document.getElementById('cartItems');
  if (!cart.length) {
    itemsEl.innerHTML = `<div class="empty-state">
      <div class="empty-icon">🛒</div>
      <h3>Your cart is empty</h3>
      <p>Add some fresh produce or artisan goods!</p>
    </div>`;
    return;
  }

  itemsEl.innerHTML = cart.map(i => `
    <div class="cart-item">
      <div class="cart-item-img">${i.emoji}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${i.name}</div>
        <div class="cart-item-price">₹${(i.price * i.qty).toLocaleString('en-IN')}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${i.id}, -1)">−</button>
          <span>${i.qty}</span>
          <button class="qty-btn" onclick="changeQty(${i.id}, 1)">+</button>
          <button class="cart-item-remove" onclick="removeFromCart(${i.id})">🗑️</button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleCart() {
  document.getElementById('cartOverlay').classList.toggle('open');
  document.getElementById('cartSidebar').classList.toggle('open');
}

function checkout() {
  if (!cart.length) return;
  toggleCart();
  showModal('login');
  showToast('🔐 Please sign in to complete your order!');
}

// ============ WISHLIST ============
function toggleWishlist(id, btn) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    btn.textContent = '🤍';
    btn.classList.remove('active');
    showToast('Removed from wishlist');
  } else {
    wishlist.add(id);
    btn.textContent = '❤️';
    btn.classList.add('active');
    showToast('❤️ Added to wishlist!');
  }
}

// ============ PRODUCT VIEW ============
function viewProduct(id) {
  const p = PRODUCTS.find(pr => pr.id === id);
  showToast(`🔍 Opening ${p.name}...`);
}

// ============ MODAL ============
function showModal(type) {
  const overlay = document.getElementById('modalOverlay');
  const tabs = document.getElementById('modalTabs');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const sellForm = document.getElementById('sellForm');

  loginForm.style.display = 'none';
  registerForm.style.display = 'none';
  sellForm.style.display = 'none';
  tabs.style.display = 'flex';

  if (type === 'sell') {
    tabs.style.display = 'none';
    sellForm.style.display = 'block';
  } else if (type === 'login') {
    loginForm.style.display = 'block';
    document.querySelectorAll('.modal-tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  } else if (type === 'register') {
    registerForm.style.display = 'block';
    document.querySelectorAll('.modal-tab').forEach((t, i) => t.classList.toggle('active', i === 1));
  }

  overlay.classList.add('open');
}

function switchTab(tab) {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  const sellForm = document.getElementById('sellForm');
  const tabs = document.querySelectorAll('.modal-tab');

  loginForm.style.display = 'none';
  registerForm.style.display = 'none';
  sellForm.style.display = 'none';

  if (tab === 'login') {
    loginForm.style.display = 'block';
    tabs[0].classList.add('active');
    tabs[1].classList.remove('active');
  } else {
    registerForm.style.display = 'block';
    tabs[1].classList.add('active');
    tabs[0].classList.remove('active');
  }
}

function closeModal(event) {
  document.getElementById('modalOverlay').classList.remove('open');
}

function closeAllModals() {
  document.getElementById('modalOverlay').classList.remove('open');
}

// ============ SECTIONS ============
function showSection(section) {
  const map = {
    home: 'section-home',
    marketplace: 'section-marketplace',
    farmers: 'section-farmers',
    artisans: 'section-artisans',
  };

  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById(`nav-${section}`);
  if (navEl) navEl.classList.add('active');

  const target = document.getElementById(map[section]);
  if (target) target.scrollIntoView({ behavior: 'smooth' });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============ TOAST ============
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}
