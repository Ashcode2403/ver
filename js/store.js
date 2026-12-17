/**
 * H&H Boutique — Persistent Frontend Store (Cart & Wishlist via localStorage)
 */
(function (global) {
  'use strict';

  const CART_KEY = 'hh_boutique_cart_v1';
  const WISHLIST_KEY = 'hh_boutique_wishlist_v1';

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // Ignore storage quota errors in private browsing
    }
  }

  const listeners = new Set();

  function notify() {
    const state = {
      cart: getCart(),
      wishlist: getWishlist(),
      cartCount: getCartCount(),
      subtotal: getSubtotal()
    };
    listeners.forEach((fn) => {
      try { fn(state); } catch (_) {}
    });
  }

  function getCart() {
    return readJSON(CART_KEY, []);
  }

  function saveCart(cart) {
    writeJSON(CART_KEY, cart);
    notify();
  }

  function getWishlist() {
    return readJSON(WISHLIST_KEY, []);
  }

  function saveWishlist(list) {
    writeJSON(WISHLIST_KEY, list);
    notify();
  }

  function addToCart(productId, options) {
    const product = global.HHData.getProductById(productId);
    if (!product) return;

    const size = (options && options.size) || product.sizes[0] || 'M';
    const color = (options && options.color) || (product.colors[0] && product.colors[0].name) || 'Ivory';
    const qty = Math.max(1, parseInt((options && options.qty) || 1, 10));

    const cart = getCart();
    const existing = cart.find(
      (item) => item.id === product.id && item.size === size && item.color === color
    );

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        size,
        color,
        qty
      });
    }
    saveCart(cart);
    return cart;
  }

  function updateQuantity(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart(cart);
  }

  function removeCartItem(index) {
    const cart = getCart();
    if (!cart[index]) return;
    cart.splice(index, 1);
    saveCart(cart);
  }

  function clearCart() {
    saveCart([]);
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.qty, 0);
  }

  function getSubtotal() {
    return getCart().reduce((sum, item) => sum + item.price * item.qty, 0);
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const idx = list.indexOf(productId);
    let added = false;
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      list.push(productId);
      added = true;
    }
    saveWishlist(list);
    return added;
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  global.HHStore = {
    getCart,
    addToCart,
    updateQuantity,
    removeCartItem,
    clearCart,
    getCartCount,
    getSubtotal,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    subscribe
  };
})(window);
