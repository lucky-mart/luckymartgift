window.SITE_DATA = {
  brand: {
    name: "Lucky Mart",
    tagline: "Teddy Bears, Toys & Gifts",
    logo: "images/logo.jpg",
    heroBannerImage: "images/featured-teddy.jpg",
    heroTitle: "Happiness Wrapped in Softness & Love",
    heroSubtitle: "Discover adorable giant teddy bears, plush toys, and curated gift boxes delivered straight to your doorstep.",
    phone: "+94 77 733 8379",
    whatsappNumber: "94777338379",
    whatsappMessage: "Hello! I would like to inquire about",
    email: "hello@luckymart.lk",
    address: "No. 45, Main Street, Ratnapura, Sri Lanka",
    currency: "Rs. "
  },
  features: [
    {
      icon: "囹",
      title: "Islandwide Delivery",
      desc: "Fast and safe delivery across Sri Lanka right to your door."
    },
    {
      icon: "跳",
      title: "Cash on Delivery",
      desc: "Pay conveniently when your cute gifts arrive."
    },
    {
      icon: "氏",
      title: "Gift Ready Packaging",
      desc: "Thoughtfully packed for birthdays, surprises, and celebrations."
    },
    {
      icon: "町",
      title: "Easy WhatsApp Orders",
      desc: "Order in one click and chat directly with our team."
    }
  ],
  categories: ["All", "Teddy Bears", "Plush Toys", "Gift Boxes"],
  products: [
    {
      id: "teddy-1",
      name: "Classic Cuddle Teddy Bear",
      category: "Teddy Bears",
      price: 3500,
      oldPrice: 4200,
      badge: "Popular",
      inStock: true,
      image: "images/featured-teddy.jpg",
      description: "Soft, huggable plush teddy bear ideal for birthdays and special surprises."
    },
    {
      id: "gift-1",
      name: "Sweet Surprise Gift Box",
      category: "Gift Boxes",
      price: 3500,
      oldPrice: null,
      badge: "New",
      inStock: true,
      image: "images/3500.jpg",
      description: "Curated gift box with a cute plush companion and festive presentation."
    },
    {
      id: "gift-2",
      name: "Sweet Surprise Gift Box",
      category: "Gift Boxes",
      price: 4000,
      oldPrice: null,
      badge: "New",
      inStock: true,
      image: "images/4000.jpg",
      description: "Curated gift box with a cute plush companion and festive presentation."
    }
  ],
  gallery: [
    {
      title: "Lucky Mart Gallery",
      image: "images/4000.jpg"
    },
    {
      title: "Lucky Mart Gallery",
      image: "images/3500.jpg"
    }
  ]
};
```[cite: 1]

---

### 2. `index.html` (ෆොටෝ ලින්ක් එකත් එක්ක WhatsApp Order + Cart Checkout)

```html
<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title id="page-title">Lucky Mart | Teddy Bears, Toys & Gifts</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <script src="data.js"></script>
  <style>
    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background-color: #FFFDFB;
      color: #1E293B;
    }
    h1, h2, h3, .brand-font {
      font-family: 'Fredoka', sans-serif;
    }
    .soft-shadow {
      box-shadow: 0 12px 32px -8px rgba(236, 72, 153, 0.12), 0 4px 12px -2px rgba(15, 23, 42, 0.04);
    }
    .card-hover {
      transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .card-hover:hover {
      transform: translateY(-6px);
      box-shadow: 0 20px 38px -10px rgba(236, 72, 153, 0.2);
    }
    @keyframes floatSlow {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-8px); }
    }
    .animate-float {
      animation: floatSlow 4s ease-in-out infinite;
    }
  </style>
</head>
<body class="antialiased selection:bg-pink-200 selection:text-pink-900">

  <!-- Top Announcement Bar -->
  <div class="bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 text-white text-xs sm:text-sm py-2 px-4 text-center font-medium">
    ✨ Islandwide Delivery Available | Order Easily via WhatsApp &amp; Cash on Delivery! 🧸🎁
  </div>

  <!-- Navbar -->
  <header class="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-pink-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      <a href="#" class="flex items-center gap-3 group">
        <div class="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl overflow-hidden border-2 border-pink-300 shadow-sm bg-pink-50 flex-shrink-0 group-hover:scale-105 transition">
          <img id="nav-logo" src="images/logo.jpg" alt="Lucky Mart Logo" class="w-full h-full object-cover" />
        </div>
        <div>
          <span id="nav-brand-name" class="brand-font text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-amber-500 bg-clip-text text-transparent">
            Lucky Mart
          </span>
          <p class="text-[11px] sm:text-xs text-slate-500 font-medium -mt-1"> • Toys • Teddy Bears • Gifts • </p>
        </div>
      </a>

      <nav class="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
        <a href="#home" class="hover:text-pink-600 transition">Home</a>
        <a href="#products" class="hover:text-pink-600 transition">Products</a>
        <a href="#gallery" class="hover:text-pink-600 transition">Gallery</a>
        <a href="#contact" class="hover:text-pink-600 transition">Contact</a>
      </nav>

      <div class="flex items-center gap-3">
        <button onclick="openCart()" class="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-pink-50 hover:bg-pink-100 text-pink-700 font-semibold text-sm border border-pink-200 transition">
          <span>🛍️ Cart</span>
          <span id="cart-count" class="inline-flex items-center justify-center w-5 h-5 text-xs font-bold bg-pink-600 text-white rounded-full">0</span>
        </button>
        <a id="header-wa-btn" href="#" target="_blank" class="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm shadow-sm transition">
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  </header>

  <!-- Hero Section (Bright, Light & Joyful) -->
  <section id="home" class="relative overflow-hidden bg-gradient-to-br from-pink-50 via-white to-amber-50/70 pt-10 pb-16 lg:py-20 border-b border-pink-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <!-- Left Text -->
        <div class="lg:col-span-7 space-y-6 text-center lg:text-left">
          <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-pink-200 shadow-sm text-pink-600 text-xs sm:text-sm font-semibold">
            <span>🌈 Welcome to</span>
            <span id="hero-badge-name" class="font-bold">Lucky Mart</span>
          </div>
          <h1 id="hero-title" class="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
            Happiness Wrapped in Softness &amp; Love
          </h1>
          <p id="hero-subtitle" class="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
            Discover adorable giant teddy bears, plush toys, and curated gift boxes delivered straight to your doorstep.
          </p>
          <div class="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
            <a href="#products" class="px-7 py-3.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold text-sm sm:text-base shadow-lg shadow-pink-500/25 transition">
              Explore Collection 🧸
            </a>
            <a id="hero-wa-btn" href="#" target="_blank" class="px-7 py-3.5 rounded-full bg-white hover:bg-emerald-50 text-emerald-700 border-2 border-emerald-500 font-bold text-sm sm:text-base transition flex items-center gap-2">
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <!-- Right Visual Showcase -->
        <div class="lg:col-span-5 flex justify-center">
          <div class="relative w-full max-w-md animate-float">
            <div class="absolute -inset-3 bg-gradient-to-tr from-pink-300 via-purple-200 to-amber-200 rounded-[2rem] blur-xl opacity-60"></div>
            <div class="relative bg-white p-3 rounded-[2rem] border-2 border-pink-200 soft-shadow">
              <img id="hero-image" src="images/logo.jpg" alt="Lucky Mart Featured" class="w-full h-auto rounded-[1.5rem] object-cover" />
            </div>
          </div>
        </div>
      </div>

      <!-- Features Strip -->
      <div id="features-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14"></div>
    </div>
  </section>

  <!-- Products Catalog -->
  <section id="products" class="py-16 sm:py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-10">
        <span class="text-pink-600 font-bold text-xs uppercase tracking-widest">Our Collection</span>
        <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">Cute Teddy Bears &amp; Gifts</h2>
        <p class="text-slate-500 mt-2 text-sm sm:text-base">Pick your favorite gift and order directly via WhatsApp in one click!</p>
      </div>

      <!-- Search & Category Filter -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-pink-50/60 p-4 rounded-2xl border border-pink-100">
        <div id="category-tabs" class="flex flex-wrap items-center justify-center gap-2"></div>
        <div class="w-full md:w-72">
          <input id="search-input" type="text" placeholder="Search teddy, gift box..." oninput="renderProducts()"
            class="w-full px-4 py-2.5 rounded-xl bg-white border border-pink-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400" />
        </div>
      </div>

      <!-- Product Grid -->
      <div id="products-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"></div>
    </div>
  </section>

  <!-- Photo Gallery Section -->
  <section id="gallery" class="py-16 sm:py-20 bg-gradient-to-b from-pink-50/50 to-white border-t border-pink-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-2xl mx-auto mb-12">
        <span class="text-purple-600 font-bold text-xs uppercase tracking-widest">Sweet Moments</span>
        <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 mt-1">Lucky Mart Gallery</h2>
        <p class="text-slate-500 mt-2 text-sm sm:text-base">A glimpse of our adorable plushies and gift creations.</p>
      </div>
      <div id="gallery-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"></div>
    </div>
  </section>

  <!-- Contact & Store Info -->
  <section id="contact" class="py-16 bg-white border-t border-pink-100">
    <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-gradient-to-r from-pink-50 via-purple-50 to-amber-50 rounded-3xl p-8 sm:p-12 border border-pink-200 soft-shadow text-center space-y-6">
        <img id="contact-logo" src="images/logo.jpg" alt="Lucky Mart" class="w-20 h-20 rounded-2xl mx-auto object-cover border-2 border-white shadow-md" />
        <h2 class="text-3xl font-bold text-slate-900">Need a Custom Gift Surprise?</h2>
        <p class="text-slate-600 max-w-xl mx-auto">Message us on WhatsApp for custom teddy sizes, birthday notes, and urgent deliveries.</p>
        <div class="flex flex-wrap justify-center gap-6 text-sm text-slate-700 font-medium">
          <div id="contact-phone">📞 +94 77 733 8379</div>
          <div id="contact-address">📍 No. 45, Main Street, Ratnapura, Sri Lanka</div>
          <div id="contact-email">✉️ hello@luckymart.lk</div>
        </div>
        <div>
          <a id="footer-wa-btn" href="#" target="_blank" class="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-500/25 transition">
            <span>💬 Order Now on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-slate-50 border-t border-slate-200 py-8 text-center text-sm text-slate-500">
    <p>© <span id="year"></span> <strong id="footer-brand" class="text-slate-700">Lucky Mart</strong>. All rights reserved.</p>
  </footer>

  <!-- Floating WhatsApp Button -->
  <a id="floating-wa" href="#" target="_blank" aria-label="Chat on WhatsApp"
    class="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3.5 rounded-full shadow-xl shadow-emerald-600/30 font-bold text-sm transition hover:scale-105">
    <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/></svg>
    <span>WhatsApp</span>
  </a>

  <!-- Cart Drawer Modal -->
  <div id="cart-modal" class="fixed inset-0 z-50 hidden bg-slate-900/40 backdrop-blur-xs flex justify-end">
    <div class="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
      <div class="p-5 border-b border-slate-100 flex items-center justify-between">
        <h3 class="text-xl font-bold text-slate-900">🛍️ Your Gift Cart</h3>
        <button onclick="closeCart()" class="p-2 rounded-lg hover:bg-slate-100 text-slate-500">✕</button>
      </div>
      <div id="cart-items" class="flex-1 overflow-y-auto p-5 space-y-4"></div>
      <div class="p-5 border-t border-slate-100 bg-pink-50/50 space-y-4">
        <div class="flex justify-between text-base font-bold text-slate-900">
          <span>Total Amount</span>
          <span id="cart-total">Rs. 0</span>
        </div>
        <button onclick="checkoutWhatsApp()" class="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold shadow-md transition">
          Send Order via WhatsApp 🚀
        </button>
      </div>
    </div>
  </div>

  <script>
    let selectedCategory = "All";
    let cart = JSON.parse(localStorage.getItem("luckymart_cart") || "[]");

    function getFullImageUrl(imgPath) {
      if (!imgPath) return "";
      if (/^https?:\/\//i.test(imgPath)) return imgPath;
      try {
        return new URL(imgPath, window.location.href).href;
      } catch (e) {
        return imgPath;
      }
    }

    function initSite() {
      const data = window.SITE_DATA;
      if (!data) return;

      document.getElementById("year").textContent = new Date().getFullYear();
      document.title = `${data.brand.name} | ${data.brand.tagline}`;
      document.getElementById("nav-brand-name").textContent = data.brand.name;
      document.getElementById("hero-badge-name").textContent = data.brand.name;
      document.getElementById("footer-brand").textContent = data.brand.name;
      document.getElementById("hero-title").textContent = data.brand.heroTitle;
      document.getElementById("hero-subtitle").textContent = data.brand.heroSubtitle;

      document.getElementById("nav-logo").src = data.brand.logo;
      document.getElementById("contact-logo").src = data.brand.logo;
      document.getElementById("hero-image").src = data.brand.heroBannerImage || data.brand.logo;

      document.getElementById("contact-phone").textContent = "📞 " + data.brand.phone;
      document.getElementById("contact-address").textContent = "📍 " + data.brand.address;
      document.getElementById("contact-email").textContent = "✉️ " + data.brand.email;

      const baseWa = `https://wa.me/${data.brand.whatsappNumber}?text=${encodeURIComponent(data.brand.whatsappMessage + " " + data.brand.name)}`;
      ["header-wa-btn", "hero-wa-btn", "footer-wa-btn", "floating-wa"].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.href = baseWa;
      });

      // Features
      const featGrid = document.getElementById("features-grid");
      featGrid.innerHTML = (data.features || []).map(f => `
        <div class="bg-white/90 p-5 rounded-2xl border border-pink-100 soft-shadow flex items-start gap-4">
          <div class="text-3xl bg-pink-50 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">${f.icon}</div>
          <div>
            <h3 class="font-bold text-slate-900 text-base">${f.title}</h3>
            <p class="text-xs sm:text-sm text-slate-500 mt-1">${f.desc}</p>
          </div>
        </div>
      `).join("");

      renderCategories();
      renderProducts();
      renderGallery();
      updateCartUI();
    }

    function renderCategories() {
      const data = window.SITE_DATA;
      const catTabs = document.getElementById("category-tabs");
      catTabs.innerHTML = (data.categories || ["All"]).map(cat => `
        <button onclick="selectCategory('${cat}')"
          class="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${selectedCategory === cat ? 'bg-pink-600 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-pink-100'}">
          ${cat}
        </button>
      `).join("");
    }

    function selectCategory(cat) {
      selectedCategory = cat;
      renderCategories();
      renderProducts();
    }

    function renderProducts() {
      const data = window.SITE_DATA;
      const query = (document.getElementById("search-input").value || "").toLowerCase();
      const grid = document.getElementById("products-grid");

      const filtered = (data.products || []).filter(p => {
        const matchCat = selectedCategory === "All" || p.category === selectedCategory;
        const matchText = p.name.toLowerCase().includes(query) || (p.description || "").toLowerCase().includes(query);
        return matchCat && matchText;
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-slate-400">No items found matching your search.</div>`;
        return;
      }

      grid.innerHTML = filtered.map(p => {
        const imgUrl = getFullImageUrl(p.image);
        const waText = encodeURIComponent(
          `${data.brand.whatsappMessage} ${p.name} (${data.brand.currency}${Number(p.price).toLocaleString()})\nPhoto: ${imgUrl}`
        );
        const waLink = `https://wa.me/${data.brand.whatsappNumber}?text=${waText}`;
        return `
          <div class="bg-white rounded-3xl border border-pink-100 overflow-hidden soft-shadow card-hover flex flex-col">
            <div class="relative h-64 bg-pink-50 overflow-hidden">
              <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" />
              ${p.badge ? `<span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-pink-600 font-bold text-xs shadow-sm">${p.badge}</span>` : ''}
              ${!p.inStock ? `<span class="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-800 text-white font-bold text-xs">Out of Stock</span>` : ''}
            </div>
            <div class="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span class="text-xs font-semibold text-purple-600">${p.category}</span>
                <h3 class="text-lg font-bold text-slate-900 mt-1">${p.name}</h3>
                <p class="text-sm text-slate-500 mt-1.5 line-clamp-2">${p.description || ''}</p>
              </div>
              <div class="pt-2 border-t border-slate-100">
                <div class="flex items-baseline gap-2 mb-4">
                  <span class="text-xl font-extrabold text-pink-600">${data.brand.currency}${Number(p.price).toLocaleString()}</span>
                  ${p.oldPrice ? `<span class="text-sm text-slate-400 line-through">${data.brand.currency}${Number(p.oldPrice).toLocaleString()}</span>` : ''}
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <button onclick="addToCart('${p.id}')" class="py-2.5 px-3 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700 font-bold text-xs sm:text-sm transition">
                    + Add to Cart
                  </button>
                  <a href="${waLink}" target="_blank" class="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm text-center transition">
                    WhatsApp Order
                  </a>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    function renderGallery() {
      const data = window.SITE_DATA;
      const grid = document.getElementById("gallery-grid");
      grid.innerHTML = (data.gallery || []).map(g => `
        <div class="group relative rounded-2xl overflow-hidden bg-white border border-pink-100 soft-shadow aspect-square">
          <img src="${g.image}" alt="${g.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent p-4">
            <p class="text-white font-semibold text-sm">${g.title}</p>
          </div>
        </div>
      `).join("");
    }

    function addToCart(id) {
      const existing = cart.find(i => i.id === id);
      if (existing) existing.qty += 1;
      else cart.push({ id, qty: 1 });
      localStorage.setItem("luckymart_cart", JSON.stringify(cart));
      updateCartUI();
      openCart();
    }

    function changeQty(id, delta) {
      const idx = cart.findIndex(i => i.id === id);
      if (idx === -1) return;
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      localStorage.setItem("luckymart_cart", JSON.stringify(cart));
      updateCartUI();
    }

    function updateCartUI() {
      const data = window.SITE_DATA;
      const totalCount = cart.reduce((s, i) => s + i.qty, 0);
      document.getElementById("cart-count").textContent = totalCount;

      const itemsEl = document.getElementById("cart-items");
      let totalAmount = 0;

      if (!cart.length) {
        itemsEl.innerHTML = `<p class="text-center text-slate-400 py-10">Your cart is empty. Add some cute gifts!</p>`;
        document.getElementById("cart-total").textContent = data.brand.currency + "0";
        return;
      }

      itemsEl.innerHTML = cart.map(item => {
        const prod = data.products.find(p => p.id === item.id);
        if (!prod) return "";
        const sub = prod.price * item.qty;
        totalAmount += sub;
        return `
          <div class="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <img src="${prod.image}" class="w-16 h-16 rounded-xl object-cover" />
            <div class="flex-1">
              <h4 class="font-bold text-sm text-slate-800">${prod.name}</h4>
              <p class="text-xs text-pink-600 font-semibold">${data.brand.currency}${prod.price.toLocaleString()} x ${item.qty}</p>
            </div>
            <div class="flex items-center gap-1.5">
              <button onclick="changeQty('${prod.id}', -1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold">-</button>
              <span class="text-sm font-bold w-5 text-center">${item.qty}</span>
              <button onclick="changeQty('${prod.id}', 1)" class="w-7 h-7 rounded-lg bg-white border border-slate-200 font-bold">+</button>
            </div>
          </div>
        `;
      }).join("");

      document.getElementById("cart-total").textContent = `${data.brand.currency}${totalAmount.toLocaleString()}`;
    }

    function openCart() { document.getElementById("cart-modal").classList.remove("hidden"); }
    function closeCart() { document.getElementById("cart-modal").classList.add("hidden"); }

    function checkoutWhatsApp() {
      const data = window.SITE_DATA;
      if (!cart.length) return;
      let lines = [`*New Order - ${data.brand.name}* 🧸🎁`, ""];
      let total = 0;
      cart.forEach((item, i) => {
        const p = data.products.find(x => x.id === item.id);
        if (p) {
          const sub = p.price * item.qty;
          total += sub;
          const imgUrl = getFullImageUrl(p.image);
          lines.push(`${i + 1}. ${p.name} x ${item.qty} = ${data.brand.currency}${sub.toLocaleString()}`);
          if (imgUrl) lines.push(`   Photo: ${imgUrl}`);
        }
      });
      lines.push("", `*Total: ${data.brand.currency}${total.toLocaleString()}*`);
      const url = `https://wa.me/${data.brand.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(url, "_blank");
    }

    window.addEventListener("DOMContentLoaded", initSite);
  </script>
</body>
</html>
```[cite: 2]

මතක තියාගන්න: මේ `Photo:` ලින්ක් එක WhatsApp එකේ preview/open වෙන්න නම් සයිට් එක live `https://` හෝස්ටින් එකක තියෙන්න ඕනේ (`file://` වලින් වැඩ කරන්නේ නෑ).
