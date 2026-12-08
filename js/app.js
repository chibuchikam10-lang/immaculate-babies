/* ==========================================================================
   IMMACULATE BABIES - CORE UI & INTERACTIVITY CONTROLLER
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  injectSharedChrome();
  updateHeaderCounters();
  initLiveSearch();
  initScrollFeatures();
  routePageInit();
});

/* 1. Theme Toggle (Light / Dark Mode) */
function initTheme() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(STORAGE_KEYS.THEME, next);
  showToast(`Switched to ${next} mode`);
}

/* 2. Shared Header, Mobile Drawer, Quick View Modal, & Footer */
function injectSharedChrome() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  const headerPlaceholder = document.getElementById("shared-header");
  if (headerPlaceholder) {
    headerPlaceholder.innerHTML = `
      <div class="top-banner">
        Free Nationwide Delivery on Orders Above <span>₦50,000</span> | Use Code <span>IMMACULATE10</span> for 10% Off
      </div>
      <header class="site-header">
        <div class="container nav-wrapper">
          <button class="icon-btn mobile-menu-btn" id="openMobileMenu" aria-label="Open Navigation Menu">☰</button>
          
          <a href="index.html" class="brand-logo">
            <span class="logo-mark">IB</span>
            <span>Immaculate Babies</span>
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            <a href="index.html" class="${currentPage === 'index.html' ? 'active' : ''}">Home</a>
            <a href="shop.html" class="${currentPage === 'shop.html' ? 'active' : ''}">Shop</a>
            <a href="about.html" class="${currentPage === 'about.html' ? 'active' : ''}">About Us</a>
            <a href="contact.html" class="${currentPage === 'contact.html' ? 'active' : ''}">Contact</a>
          </nav>

          <div class="header-search">
            <input type="search" id="globalSearchInput" placeholder="Search baby dress, watch, bag, mat..." aria-label="Search products" autocomplete="off">
            <button type="button" id="globalSearchBtn" aria-label="Submit Search">🔍</button>
            <div class="search-dropdown" id="globalSearchDropdown"></div>
          </div>

          <div class="nav-actions">
            <button class="icon-btn" id="themeToggleBtn" title="Toggle Dark/Light Mode" aria-label="Toggle Theme">🌓</button>
            <a href="wishlist.html" class="icon-btn" title="Wishlist" aria-label="Wishlist">
              ♡ <span class="badge-count js-wishlist-count">0</span>
            </a>
            <a href="cart.html" class="icon-btn" title="Shopping Cart" aria-label="Shopping Cart">
              🛍️ <span class="badge-count js-cart-count">0</span>
            </a>
            <button class="icon-btn" id="accountModalBtn" title="My Account" aria-label="User Account">👤</button>
          </div>
        </div>
      </header>

      <!-- Mobile Navigation Drawer -->
      <div class="mobile-drawer" id="mobileDrawer">
        <div class="mobile-drawer-content">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <strong style="font-family:var(--font-serif); font-size:1.4rem;">Immaculate Babies</strong>
            <button class="icon-btn" id="closeMobileMenu" aria-label="Close Menu">✕</button>
          </div>
          <div class="header-search" style="display:block; max-width:100%;">
            <input type="search" id="mobileSearchInput" placeholder="Search products...">
          </div>
          <ul class="mobile-nav-list">
            <li><a href="index.html">Home</a></li>
            <li><a href="shop.html">Shop All Products</a></li>
            <li><a href="shop.html?category=Baby">Baby Collection</a></li>
            <li><a href="shop.html?category=Fashion">Family Fashion</a></li>
            <li><a href="shop.html?category=Bags">Bags & Backpacks</a></li>
            <li><a href="shop.html?category=Watches">Watches</a></li>
            <li><a href="shop.html?category=Mats">Mats & Rugs</a></li>
            <li><a href="wishlist.html">Wishlist</a></li>
            <li><a href="cart.html">Shopping Cart</a></li>
            <li><a href="about.html">About Us</a></li>
            <li><a href="contact.html">Contact & FAQs</a></li>
          </ul>
        </div>
      </div>

      <!-- Quick View Modal -->
      <div class="modal-backdrop" id="quickViewModal" role="dialog" aria-modal="true">
        <div class="modal-dialog">
          <button class="modal-close" id="closeQuickView" aria-label="Close Modal">✕</button>
          <div id="quickViewBody"></div>
        </div>
      </div>

      <!-- Account Modal -->
      <div class="modal-backdrop" id="accountModal" role="dialog" aria-modal="true">
        <div class="modal-dialog" style="max-width:440px;">
          <button class="modal-close" id="closeAccountModal" aria-label="Close Modal">✕</button>
          <h3 style="font-family:var(--font-serif); font-size:1.85rem; margin-bottom:0.5rem;">Welcome Back</h3>
          <p style="color:var(--text-secondary); font-size:0.9rem; margin-bottom:1.25rem;">Sign in to track your Immaculate Babies orders and saved items.</p>
          <form id="accountLoginForm">
            <div class="form-group">
              <label>Email Address</label>
              <input type="email" required placeholder="parent@example.com">
            </div>
            <div class="form-group">
              <label>Password</label>
              <input type="password" required placeholder="••••••••">
            </div>
            <button type="submit" class="btn btn-primary btn-block">Sign In</button>
          </form>
        </div>
      </div>

      <div class="toast-container" id="toastContainer"></div>
      <button class="back-to-top" id="backToTopBtn" aria-label="Back to Top">↑</button>
    `;

    // Bind Header Events
    document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
    document.getElementById("openMobileMenu").addEventListener("click", () => {
      document.getElementById("mobileDrawer").classList.add("open");
    });
    document.getElementById("closeMobileMenu").addEventListener("click", () => {
      document.getElementById("mobileDrawer").classList.remove("open");
    });
    document.getElementById("mobileDrawer").addEventListener("click", (e) => {
      if (e.target.id === "mobileDrawer") e.target.classList.remove("open");
    });

    // Quick View & Account Modal Closers
    document.getElementById("closeQuickView").addEventListener("click", () => {
      document.getElementById("quickViewModal").classList.remove("open");
    });
    document.getElementById("accountModalBtn").addEventListener("click", () => {
      document.getElementById("accountModal").classList.add("open");
    });
    document.getElementById("closeAccountModal").addEventListener("click", () => {
      document.getElementById("accountModal").classList.remove("open");
    });
    document.getElementById("accountLoginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      document.getElementById("accountModal").classList.remove("open");
      showToast("Signed in to Immaculate Babies!");
    });
  }

  const footerPlaceholder = document.getElementById("shared-footer");
  if (footerPlaceholder) {
    footerPlaceholder.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand-logo" style="color:#FFF; margin-bottom:1rem;">
                <span class="logo-mark">IB</span>
                <span>Immaculate Babies</span>
              </a>
              <p style="font-size:0.9rem; line-height:1.7; max-width:320px;">
                Curating timeless essentials for babies, children, teenagers, and adults. Trusted across Nigeria for quality fabrics, accessories, and family lifestyle pieces.
              </p>
            </div>
            <div>
              <h4 class="footer-heading">Shop Categories</h4>
              <ul class="footer-links">
                <li><a href="shop.html?category=Baby">Baby Collection</a></li>
                <li><a href="shop.html?category=Fashion">Family Fashion</a></li>
                <li><a href="shop.html?category=Bags">School & Travel Bags</a></li>
                <li><a href="shop.html?category=Watches">Luxury & Kids Watches</a></li>
                <li><a href="shop.html?category=Mats">Play Mats & Bedroom Rugs</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">Customer Care</h4>
              <ul class="footer-links">
                <li><a href="about.html">About Immaculate Babies</a></li>
                <li><a href="contact.html">Contact Us & FAQs</a></li>
                <li><a href="cart.html">Shopping Cart</a></li>
                <li><a href="wishlist.html">My Wishlist</a></li>
                <li><a href="checkout.html">Checkout & Delivery</a></li>
              </ul>
            </div>
            <div>
              <h4 class="footer-heading">Visit & Contact</h4>
              <ul class="footer-links">
                <li>📍 14 Admiralty Way, Lekki Phase 1, Lagos</li>
                <li>📞 +234 (0) 800 466 2285</li>
                <li>✉️ hello@immaculatebabies.ng</li>
                <li>🕒 Mon – Sat: 9:00 AM – 7:00 PM</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; ${new Date().getFullYear()} Immaculate Babies Nigeria. All rights reserved.</p>
            <p>Pay on Delivery • Bank Transfer • Card Payments</p>
          </div>
        </div>
      </footer>
    `;
  }
}

/* 3. Live Product Search */
function initLiveSearch() {
  const input = document.getElementById("globalSearchInput");
  const dropdown = document.getElementById("globalSearchDropdown");
  const searchBtn = document.getElementById("globalSearchBtn");
  const mobileInput = document.getElementById("mobileSearchInput");

  if (input && dropdown) {
    input.addEventListener("input", () => {
      const q = input.value.trim().toLowerCase();
      if (!q) {
        dropdown.classList.remove("show");
        return;
      }
      const matches = PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );

      if (matches.length === 0) {
        dropdown.innerHTML = `<div style="padding:1rem; text-align:center; color:var(--text-secondary); font-size:0.9rem;">No products found. Try another search.</div>`;
      } else {
        dropdown.innerHTML = matches.slice(0, 6).map(p => `
          <a href="product.html?id=${p.id}" class="search-item">
            <img src="${p.image}" alt="${p.name}">
            <div>
              <div style="font-weight:600; font-size:0.88rem;">${p.name}</div>
              <div style="font-size:0.8rem; color:var(--accent-rose); font-weight:700;">${formatNaira(p.price)}</div>
            </div>
          </a>
        `).join("");
      }
      dropdown.classList.add("show");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".header-search")) {
        dropdown.classList.remove("show");
      }
    });

    const goToSearchPage = () => {
      const q = input.value.trim();
      if (q) window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
    };

    searchBtn.addEventListener("click", goToSearchPage);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") goToSearchPage();
    });
  }

  if (mobileInput) {
    mobileInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && mobileInput.value.trim()) {
        window.location.href = `shop.html?search=${encodeURIComponent(mobileInput.value.trim())}`;
      }
    });
  }
}

/* 4. Reusable Product Card Renderer */
function createProductCardHTML(product) {
  const discount = getDiscountPercent(product.price, product.oldPrice);
  const wishlisted = StoreState.isWishlisted(product.id);

  return `
    <article class="product-card reveal">
      <div class="product-media">
        <div class="product-badges">
          ${discount > 0 ? `<span class="badge badge-sale">-${discount}% SALE</span>` : ""}
          ${product.isNew ? `<span class="badge badge-new">NEW</span>` : ""}
          ${!product.inStock ? `<span class="badge badge-out">OUT OF STOCK</span>` : ""}
        </div>

        <div class="product-card-actions">
          <button class="card-action-btn ${wishlisted ? 'active' : ''}" onclick="handleWishlistClick(${product.id}, this)" title="Add to Wishlist" aria-label="Wishlist">
            ${wishlisted ? '♥' : '♡'}
          </button>
          <button class="card-action-btn" onclick="openQuickView(${product.id})" title="Quick View" aria-label="Quick View">
            👁️
          </button>
        </div>

        <a href="product.html?id=${product.id}">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </a>
      </div>

      <div class="product-info">
        <span class="product-cat">${product.category} • ${product.subCategory}</span>
        <h3 class="product-title">
          <a href="product.html?id=${product.id}">${product.name}</a>
        </h3>
        <div class="product-rating">
          ★★★★★ <span>(${product.rating} • ${product.reviewsCount})</span>
        </div>
        <div class="product-price-row">
          <span class="price-current">${formatNaira(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old">${formatNaira(product.oldPrice)}</span>` : ""}
        </div>
        <button class="btn btn-primary btn-sm btn-block" onclick="StoreState.addToCart(${product.id})" ${!product.inStock ? 'disabled style="opacity:0.55; cursor:not-allowed;"' : ''}>
          ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </article>
  `;
}

function handleWishlistClick(productId, btn) {
  const added = StoreState.toggleWishlist(productId);
  btn.classList.toggle("active", added);
  btn.textContent = added ? "♥" : "♡";
  if (typeof renderWishlistPage === "function" && document.getElementById("wishlistGrid")) {
    renderWishlistPage();
  }
}

/* 5. Quick View Modal */
function openQuickView(productId) {
  const p = PRODUCTS.find(item => item.id === Number(productId));
  if (!p) return;

  const modal = document.getElementById("quickViewModal");
  const body = document.getElementById("quickViewBody");
  body.innerHTML = `
    <div class="pdp-grid" style="gap:1.75rem;">
      <div class="pdp-main-img">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div>
        <span class="product-cat">${p.category} • ${p.subCategory}</span>
        <h2 style="font-family:var(--font-serif); font-size:1.95rem; margin:0.35rem 0;">${p.name}</h2>
        <div class="product-rating">★★★★★ <span>${p.rating} (${p.reviewsCount} reviews)</span></div>
        <div class="product-price-row" style="margin:1rem 0;">
          <span class="price-current" style="font-size:1.45rem;">${formatNaira(p.price)}</span>
          ${p.oldPrice ? `<span class="price-old">${formatNaira(p.oldPrice)}</span>` : ""}
        </div>
        <p style="color:var(--text-secondary); font-size:0.93rem; margin-bottom:1.25rem;">${p.description}</p>
        <div style="margin-bottom:1rem;">
          <strong>Available Sizes:</strong> <span style="color:var(--text-secondary);">${p.sizes.join(", ")}</span>
        </div>
        <div style="margin-bottom:1.5rem;">
          <strong>Colors:</strong> <span style="color:var(--text-secondary);">${p.colors.join(", ")}</span>
        </div>
        <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="StoreState.addToCart(${p.id}); document.getElementById('quickViewModal').classList.remove('open');">Add to Cart</button>
          <a href="product.html?id=${p.id}" class="btn btn-secondary">Full Product Details</a>
        </div>
      </div>
    </div>
  `;
  modal.classList.add("open");
}

/* 6. Toast Notifications & Scroll Animations */
function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function initScrollFeatures() {
  const backBtn = document.getElementById("backToTopBtn");
  window.addEventListener("scroll", () => {
    if (backBtn) {
      backBtn.classList.toggle("visible", window.scrollY > 400);
    }
    triggerScrollReveal();
  });

  if (backBtn) {
    backBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
  triggerScrollReveal();
}

function triggerScrollReveal() {
  document.querySelectorAll(".reveal").forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 40) {
      el.classList.add("in-view");
    }
  });
}

/* 7. Page Router */
function routePageInit() {
  if (document.getElementById("bestSellersGrid")) initHomePage();
  if (document.getElementById("shopProductsGrid")) initShopPage();
  if (document.getElementById("pdpContainer")) initProductDetailPage();
  if (document.getElementById("cartContainer")) renderCartPage();
  if (document.getElementById("wishlistGrid")) renderWishlistPage();
  if (document.getElementById("faqAccordion")) initContactPage();
}

/* --- HOME PAGE --- */
function initHomePage() {
  const bestSellers = PRODUCTS.filter(p => p.isBestSeller).slice(0, 8);
  const newArrivals = PRODUCTS.filter(p => p.isNew).slice(0, 4);

  document.getElementById("bestSellersGrid").innerHTML = bestSellers.map(createProductCardHTML).join("");
  document.getElementById("newArrivalsGrid").innerHTML = newArrivals.map(createProductCardHTML).join("");

  const newsForm = document.getElementById("newsletterForm");
  if (newsForm) {
    newsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Thank you for subscribing to Immaculate Babies!");
      newsForm.reset();
    });
  }
  triggerScrollReveal();
}

/* --- SHOP PAGE --- */
function initShopPage() {
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category") || "All";
  const initialSearch = params.get("search") || "";

  const searchInput = document.getElementById("shopSearchInput");
  const categoryRadios = document.querySelectorAll('input[name="categoryFilter"]');
  const ageCheckboxes = document.querySelectorAll('input[name="ageFilter"]');
  const sizeSelect = document.getElementById("sizeFilter");
  const colorSelect = document.getElementById("colorFilter");
  const stockCheckbox = document.getElementById("inStockOnly");
  const priceRange = document.getElementById("priceRangeFilter");
  const priceLabel = document.getElementById("priceRangeValue");
  const sortSelect = document.getElementById("sortProductsSelect");
  const resetBtn = document.getElementById("resetFiltersBtn");

  if (initialSearch && searchInput) searchInput.value = initialSearch;
  categoryRadios.forEach(r => {
    if (r.value.toLowerCase() === initialCategory.toLowerCase()) r.checked = true;
  });

  function applyShopFilters() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const selectedCat = document.querySelector('input[name="categoryFilter"]:checked')?.value || "All";
    const selectedAges = Array.from(ageCheckboxes).filter(cb => cb.checked).map(cb => cb.value);
    const selectedSize = sizeSelect?.value || "All";
    const selectedColor = colorSelect?.value || "All";
    const onlyInStock = stockCheckbox?.checked || false;
    const maxPrice = Number(priceRange?.value || 100000);
    const sortBy = sortSelect?.value || "featured";

    if (priceLabel) priceLabel.textContent = formatNaira(maxPrice);

    let filtered = PRODUCTS.filter(p => {
      const matchQuery = !query || p.name.toLowerCase().includes(query) || p.category.toLowerCase().includes(query) || p.subCategory.toLowerCase().includes(query);
      const matchCat = selectedCat === "All" || p.category === selectedCat;
      const matchAge = selectedAges.length === 0 || selectedAges.includes(p.ageGroup);
      const matchSize = selectedSize === "All" || p.sizes.some(s => s.toLowerCase().includes(selectedSize.toLowerCase()));
      const matchColor = selectedColor === "All" || p.colors.some(c => c.toLowerCase().includes(selectedColor.toLowerCase()));
      const matchStock = !onlyInStock || p.inStock;
      const matchPrice = p.price <= maxPrice;
      return matchQuery && matchCat && matchAge && matchSize && matchColor && matchStock && matchPrice;
    });

    // Sorting
    if (sortBy === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") filtered.sort((a, b) => b.price - a.price);
    if (sortBy === "newest") filtered.sort((a, b) => Number(b.isNew) - Number(a.isNew));
    if (sortBy === "popularity") filtered.sort((a, b) => b.reviewsCount - a.reviewsCount);
    if (sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);

    const grid = document.getElementById("shopProductsGrid");
    const countText = document.getElementById("shopResultCount");
    countText.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? '' : 's'}`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <h3>No products found. Try another search.</h3>
          <p style="color:var(--text-secondary); margin-bottom:1.25rem;">Try adjusting your price slider, category, or search keywords.</p>
          <button class="btn btn-primary" onclick="document.getElementById('resetFiltersBtn').click()">Clear All Filters</button>
        </div>
      `;
    } else {
      grid.innerHTML = filtered.map(createProductCardHTML).join("");
    }
    triggerScrollReveal();
  }

  [searchInput, sizeSelect, colorSelect, stockCheckbox, priceRange, sortSelect].forEach(el => {
    if (el) el.addEventListener("input", applyShopFilters);
  });
  categoryRadios.forEach(r => r.addEventListener("change", applyShopFilters));
  ageCheckboxes.forEach(cb => cb.addEventListener("change", applyShopFilters));

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      document.querySelector('input[name="categoryFilter"][value="All"]').checked = true;
      ageCheckboxes.forEach(cb => cb.checked = false);
      sizeSelect.value = "All";
      colorSelect.value = "All";
      stockCheckbox.checked = false;
      priceRange.value = 100000;
      sortSelect.value = "featured";
      applyShopFilters();
    });
  }

  applyShopFilters();
}

/* --- PRODUCT DETAILS PAGE --- */
function initProductDetailPage() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || 1;
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

  StoreState.addRecentlyViewed(product.id);

  let selectedSize = product.sizes[0];
  let selectedColor = product.colors[0];
  let quantity = 1;

  const discount = getDiscountPercent(product.price, product.oldPrice);
  const container = document.getElementById("pdpContainer");

  container.innerHTML = `
    <div class="pdp-grid">
      <div>
        <div class="pdp-main-img">
          <img id="pdpMainImage" src="${product.image}" alt="${product.name}">
        </div>
        <div class="pdp-thumbs">
          ${product.gallery.map((img, i) => `
            <div class="pdp-thumb ${i === 0 ? 'active' : ''}" onclick="document.getElementById('pdpMainImage').src='${img}'; document.querySelectorAll('.pdp-thumb').forEach(t=>t.classList.remove('active')); this.classList.add('active');">
              <img src="${img}" alt="Thumbnail ${i + 1}">
            </div>
          `).join("")}
        </div>
      </div>

      <div>
        <span class="product-cat">${product.category} / ${product.subCategory}</span>
        <h1 style="font-family:var(--font-serif); font-size:2.45rem; line-height:1.15; margin:0.4rem 0;">${product.name}</h1>
        <div class="product-rating" style="font-size:0.95rem;">
          ★★★★★ <span>${product.rating} out of 5 (${product.reviewsCount} verified customer reviews)</span>
        </div>

        <div class="product-price-row" style="margin:1.25rem 0;">
          <span class="price-current" style="font-size:1.75rem;">${formatNaira(product.price)}</span>
          ${product.oldPrice ? `<span class="price-old" style="font-size:1.1rem;">${formatNaira(product.oldPrice)}</span>` : ""}
          ${discount > 0 ? `<span class="badge badge-sale">Save ${discount}%</span>` : ""}
        </div>

        <p style="color:var(--text-secondary); margin-bottom:1.5rem;">${product.description}</p>

        <div style="margin-bottom:1.25rem;">
          <strong>Select Size:</strong>
          <div class="option-pills" id="pdpSizePills">
            ${product.sizes.map((s, idx) => `<button type="button" class="option-pill ${idx === 0 ? 'selected' : ''}" data-val="${s}">${s}</button>`).join("")}
          </div>
        </div>

        <div style="margin-bottom:1.5rem;">
          <strong>Select Color:</strong>
          <div class="option-pills" id="pdpColorPills">
            ${product.colors.map((c, idx) => `<button type="button" class="option-pill ${idx === 0 ? 'selected' : ''}" data-val="${c}">${c}</button>`).join("")}
          </div>
        </div>

        <div style="display:flex; flex-wrap:wrap; align-items:center; gap:1rem; margin-bottom:1.75rem;">
          <div class="qty-control">
            <button type="button" id="pdpQtyMinus">−</button>
            <span id="pdpQtyVal">1</span>
            <button type="button" id="pdpQtyPlus">+</button>
          </div>

          <button type="button" class="btn btn-primary" id="pdpAddToCartBtn" ${!product.inStock ? 'disabled' : ''}>
            ${product.inStock ? 'Add to Cart' : 'Out of Stock'}
          </button>
          <button type="button" class="btn btn-gold" id="pdpBuyNowBtn" ${!product.inStock ? 'disabled' : ''}>
            Buy Now
          </button>
          <button type="button" class="btn btn-secondary" onclick="StoreState.toggleWishlist(${product.id})">
            ♡ Wishlist
          </button>
        </div>

        <div class="card-box" style="padding:1.25rem;">
          <h4 style="margin-bottom:0.75rem;">Product Specifications</h4>
          <ul style="font-size:0.9rem; color:var(--text-secondary); display:grid; gap:0.4rem;">
            ${Object.entries(product.specs).map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`).join("")}
            <li><strong>Availability:</strong> ${product.inStock ? 'In Stock (Ready for dispatch)' : 'Currently Sold Out'}</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Customer Reviews Section -->
    <div style="margin-top:3.5rem;">
      <h3 class="section-title" style="font-size:1.85rem; margin-bottom:1.25rem;">Customer Reviews</h3>
      <div class="testimonial-grid">
        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <p class="testimonial-text">"The finishing and fabric quality exceeded my expectations. Delivered to Lekki the very next day!"</p>
          <div class="testimonial-author">— Chisom O., Lagos</div>
        </div>
        <div class="testimonial-card">
          <div class="testimonial-stars">★★★★★</div>
          <p class="testimonial-text">"Ordered this for my family and everyone loved it. True to size and packaged beautifully."</p>
          <div class="testimonial-author">— Amina B., Abuja</div>
        </div>
      </div>
    </div>
  `;

  // Option Pill Listeners
  document.querySelectorAll("#pdpSizePills .option-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#pdpSizePills .option-pill").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedSize = btn.dataset.val;
    });
  });

  document.querySelectorAll("#pdpColorPills .option-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#pdpColorPills .option-pill").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedColor = btn.dataset.val;
    });
  });

  document.getElementById("pdpQtyMinus").addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;
      document.getElementById("pdpQtyVal").textContent = quantity;
    }
  });
  document.getElementById("pdpQtyPlus").addEventListener("click", () => {
    quantity++;
    document.getElementById("pdpQtyVal").textContent = quantity;
  });

  document.getElementById("pdpAddToCartBtn").addEventListener("click", () => {
    StoreState.addToCart(product.id, quantity, selectedSize, selectedColor);
  });

  document.getElementById("pdpBuyNowBtn").addEventListener("click", () => {
    StoreState.addToCart(product.id, quantity, selectedSize, selectedColor);
    window.location.href = "checkout.html";
  });

  // Related & Recently Viewed Products
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  document.getElementById("relatedProductsGrid").innerHTML = related.map(createProductCardHTML).join("");

  const recent = StoreState.getRecentlyViewed(product.id);
  const recentSection = document.getElementById("recentlyViewedSection");
  if (recent.length > 0 && recentSection) {
    recentSection.style.display = "block";
    document.getElementById("recentlyViewedGrid").innerHTML = recent.map(createProductCardHTML).join("");
  }
  triggerScrollReveal();
}

/* --- CART PAGE --- */
let appliedPromoDiscount = 0;

function renderCartPage() {
  const container = document.getElementById("cartContainer");
  const cart = StoreState.getCart();

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Your shopping cart is empty</h3>
        <p style="color:var(--text-secondary); margin-bottom:1.5rem;">Explore our curated collection for babies, kids, teenagers, and adults.</p>
        <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
      </div>
    `;
    return;
  }

  const { subtotal, discount, deliveryFee, total } = StoreState.getCartTotals(appliedPromoDiscount);

  container.innerHTML = `
    <div class="cart-layout">
      <div class="card-box">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
          <h3>Cart Items (${cart.reduce((s, i) => s + i.qty, 0)})</h3>
          <button class="btn btn-secondary btn-sm" onclick="StoreState.clearCart(); renderCartPage();">Clear Cart</button>
        </div>

        ${cart.map((item, idx) => `
          <div class="cart-item-row">
            <img src="${item.image}" alt="${item.name}">
            <div>
              <h4 style="font-size:1.02rem; margin-bottom:0.2rem;">${item.name}</h4>
              <p style="font-size:0.84rem; color:var(--text-secondary);">Size: ${item.size} • Color: ${item.color}</p>
              <p style="font-weight:700; color:var(--accent-rose); margin-top:0.35rem;">${formatNaira(item.price)}</p>
            </div>
            <div style="display:flex; align-items:center; gap:0.75rem;">
              <div class="qty-control">
                <button onclick="StoreState.updateCartQty(${idx}, -1); renderCartPage();">−</button>
                <span>${item.qty}</span>
                <button onclick="StoreState.updateCartQty(${idx}, 1); renderCartPage();">+</button>
              </div>
              <button class="icon-btn" onclick="StoreState.removeFromCart(${idx}); renderCartPage();" title="Remove">🗑️</button>
            </div>
          </div>
        `).join("")}

        <div style="margin-top:1.5rem;">
          <a href="shop.html" class="btn btn-secondary">← Continue Shopping</a>
        </div>
      </div>

      <div class="card-box">
        <h3 style="margin-bottom:1.25rem;">Order Summary</h3>
        <div class="summary-line"><span>Subtotal</span><strong>${formatNaira(subtotal)}</strong></div>
        ${discount > 0 ? `<div class="summary-line" style="color:var(--accent-success);"><span>Promo Discount (10%)</span><strong>-${formatNaira(discount)}</strong></div>` : ""}
        <div class="summary-line">
          <span>Delivery Fee</span>
          <strong>${deliveryFee === 0 ? 'FREE' : formatNaira(deliveryFee)}</strong>
        </div>

        <div style="display:flex; gap:0.5rem; margin:1.1rem 0;">
          <input type="text" id="promoCodeInput" class="form-control" placeholder="Promo code (IMMACULATE10)" style="flex:1;">
          <button type="button" class="btn btn-secondary btn-sm" onclick="applyPromoCode()">Apply</button>
        </div>

        <div class="summary-total">
          <span>Total</span>
          <span>${formatNaira(total)}</span>
        </div>

        <a href="checkout.html" class="btn btn-primary btn-block" style="margin-top:1.25rem;">Proceed to Checkout</a>
      </div>
    </div>
  `;
}

function applyPromoCode() {
  const code = (document.getElementById("promoCodeInput")?.value || "").trim().toUpperCase();
  if (code === "IMMACULATE10") {
    appliedPromoDiscount = 0.10;
    showToast("Promo code IMMACULATE10 applied (10% off)!");
    renderCartPage();
  } else {
    showToast("Invalid promo code. Try IMMACULATE10.");
  }
}

/* --- WISHLIST PAGE --- */
function renderWishlistPage() {
  const grid = document.getElementById("wishlistGrid");
  const wishIds = StoreState.getWishlist();
  const items = wishIds.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);

  if (items.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <h3>Your wishlist is currently empty</h3>
        <p style="color:var(--text-secondary); margin-bottom:1.5rem;">Tap the heart icon on any item to save it for later.</p>
        <a href="shop.html" class="btn btn-primary">Explore Store</a>
      </div>
    `;
    return;
  }

  grid.innerHTML = items.map(p => `
    <article class="product-card">
      <div class="product-media">
        <a href="product.html?id=${p.id}"><img src="${p.image}" alt="${p.name}"></a>
      </div>
      <div class="product-info">
        <span class="product-cat">${p.category}</span>
        <h3 class="product-title"><a href="product.html?id=${p.id}">${p.name}</a></h3>
        <div class="product-price-row">
          <span class="price-current">${formatNaira(p.price)}</span>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button class="btn btn-primary btn-sm" style="flex:1;" onclick="moveWishlistToCart(${p.id})">Move to Cart</button>
          <button class="btn btn-secondary btn-sm" onclick="StoreState.toggleWishlist(${p.id}); renderWishlistPage();">Remove</button>
        </div>
      </div>
    </article>
  `).join("");
}

function moveWishlistToCart(productId) {
  StoreState.addToCart(productId);
  StoreState.toggleWishlist(productId);
  renderWishlistPage();
}

/* --- CONTACT PAGE --- */
function initContactPage() {
  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("open");
    });
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Message sent! Our Lagos support team will reply within 24 hours.");
      contactForm.reset();
    });
  }
}