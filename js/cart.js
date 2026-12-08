/* ==========================================================================
   IMMACULATE BABIES - CART, WISHLIST & LOCALSTORAGE STATE MANAGER
   ========================================================================== */

const STORAGE_KEYS = {
  CART: "ib_cart_v1",
  WISHLIST: "ib_wishlist_v1",
  RECENT: "ib_recent_v1",
  THEME: "ib_theme_v1"
};

const StoreState = {
  getCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
    } catch {
      return [];
    }
  },

  saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    updateHeaderCounters();
  },

  addToCart(productId, qty = 1, size = null, color = null) {
    const product = PRODUCTS.find(p => p.id === Number(productId));
    if (!product) return;

    if (!product.inStock) {
      showToast("Sorry, this item is currently out of stock.");
      return;
    }

    const selectedSize = size || product.sizes[0];
    const selectedColor = color || product.colors[0];
    const cart = this.getCart();

    const existingIndex = cart.findIndex(
      item => item.id === product.id && item.size === selectedSize && item.color === selectedColor
    );

    if (existingIndex > -1) {
      cart[existingIndex].qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        size: selectedSize,
        color: selectedColor,
        qty: qty
      });
    }

    this.saveCart(cart);
    showToast(`Added "${product.name}" to your cart!`);
  },

  updateCartQty(index, delta) {
    const cart = this.getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    this.saveCart(cart);
  },

  removeFromCart(index) {
    const cart = this.getCart();
    cart.splice(index, 1);
    this.saveCart(cart);
    showToast("Item removed from cart.");
  },

  clearCart() {
    localStorage.removeItem(STORAGE_KEYS.CART);
    updateHeaderCounters();
  },

  getCartTotals(discountRate = 0) {
    const cart = this.getCart();
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = Math.round(subtotal * discountRate);
    // Free delivery on orders above ₦50,000
    const deliveryFee = subtotal === 0 ? 0 : (subtotal >= 50000 ? 0 : 3500);
    const total = Math.max(0, subtotal - discount + deliveryFee);
    return { subtotal, discount, deliveryFee, total };
  },

  // --- WISHLIST ---
  getWishlist() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST)) || [];
    } catch {
      return [];
    }
  },

  toggleWishlist(productId) {
    const id = Number(productId);
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;

    let wishlist = this.getWishlist();
    if (wishlist.includes(id)) {
      wishlist = wishlist.filter(item => item !== id);
      showToast(`Removed "${product.name}" from wishlist.`);
    } else {
      wishlist.push(id);
      showToast(`Saved "${product.name}" to wishlist!`);
    }

    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
    updateHeaderCounters();
    return wishlist.includes(id);
  },

  isWishlisted(productId) {
    return this.getWishlist().includes(Number(productId));
  },

  // --- RECENTLY VIEWED ---
  addRecentlyViewed(productId) {
    const id = Number(productId);
    let recent = [];
    try {
      recent = JSON.parse(localStorage.getItem(STORAGE_KEYS.RECENT)) || [];
    } catch {
      recent = [];
    }
    recent = [id, ...recent.filter(item => item !== id)].slice(0, 4);
    localStorage.setItem(STORAGE_KEYS.RECENT, JSON.stringify(recent));
  },

  getRecentlyViewed(excludeId = null) {
    try {
      const ids = JSON.parse(localStorage.getItem(STORAGE_KEYS.RECENT)) || [];
      return ids
        .filter(id => id !== Number(excludeId))
        .map(id => PRODUCTS.find(p => p.id === id))
        .filter(Boolean);
    } catch {
      return [];
    }
  }
};

function updateHeaderCounters() {
  const cartCount = StoreState.getCart().reduce((sum, item) => sum + item.qty, 0);
  const wishCount = StoreState.getWishlist().length;

  document.querySelectorAll(".js-cart-count").forEach(el => {
    el.textContent = cartCount;
  });
  document.querySelectorAll(".js-wishlist-count").forEach(el => {
    el.textContent = wishCount;
  });
}