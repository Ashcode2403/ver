/**
 * H&H Boutique — Product Details Page Controller
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    window.HHUI.renderChrome({ isHome: false, activePage: 'shop' });

    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    const product = window.HHData.getProductById(productId);

    let selectedSize = product.sizes[0] || 'M';
    let selectedColor = (product.colors[0] && product.colors[0].name) || 'Warm Ivory';
    let quantity = 1;

    document.title = `${product.name} — H&H Boutique`;

    // Populate Info
    document.getElementById('pdp-breadcrumb-name').textContent = product.name;
    document.getElementById('pdp-category').textContent = product.categoryLabel;
    document.getElementById('pdp-title').textContent = product.name;
    document.getElementById('pdp-price').textContent = window.HHData.formatINR(product.price);
    document.getElementById('pdp-description').textContent = product.description;
    document.getElementById('pdp-delivery').textContent = product.delivery;
    document.getElementById('pdp-care').textContent = product.care;

    if (product.originalPrice && product.originalPrice > product.price) {
      const origEl = document.getElementById('pdp-original-price');
      const discEl = document.getElementById('pdp-discount-pill');
      const pct = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
      origEl.textContent = window.HHData.formatINR(product.originalPrice);
      origEl.classList.remove('hidden');
      discEl.textContent = `Save ${pct}%`;
      discEl.classList.remove('hidden');
    }

    if (product.badge) {
      const badgeEl = document.getElementById('pdp-badge');
      badgeEl.textContent = product.badge;
      badgeEl.classList.remove('hidden');
    }

    const detailsList = document.getElementById('pdp-details-list');
    detailsList.innerHTML = product.details.map((d) => `<li>${d}</li>`).join('');

    // Gallery & Thumbnails
    const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];
    const mainImg = document.getElementById('pdp-main-image');
    const thumbsEl = document.getElementById('pdp-thumbnails');

    function setActiveImage(idx) {
      mainImg.src = gallery[idx];
      mainImg.alt = `${product.name} view ${idx + 1}`;
      thumbsEl.querySelectorAll('[data-thumb-idx]').forEach((btn, i) => {
        btn.classList.toggle('border-gold', i === idx);
        btn.classList.toggle('ring-2', i === idx);
        btn.classList.toggle('ring-[#B88A52]/30', i === idx);
        btn.classList.toggle('border-espresso/10', i !== idx);
      });
    }

    thumbsEl.innerHTML = gallery
      .map(
        (src, idx) => `
        <button
          type="button"
          data-thumb-idx="${idx}"
          class="rounded-[14px] overflow-hidden aspect-[3/4] border transition-all bg-cream"
          aria-label="View image ${idx + 1}"
        >
          <img src="${src}" alt="${product.name} thumbnail ${idx + 1}" class="w-full h-full object-cover object-top" />
        </button>
      `
      )
      .join('');

    thumbsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-thumb-idx]');
      if (btn) setActiveImage(parseInt(btn.getAttribute('data-thumb-idx'), 10));
    });
    setActiveImage(0);

    // Colors
    const colorsEl = document.getElementById('pdp-colors');
    const colorLabel = document.getElementById('pdp-selected-color-label');

    function renderColors() {
      colorLabel.textContent = selectedColor;
      colorsEl.innerHTML = product.colors
        .map((c) => {
          const active = c.name === selectedColor;
          return `
            <button
              type="button"
              data-color-name="${c.name}"
              class="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-[14px] border text-xs font-medium transition-all ${
                active
                  ? 'border-espresso bg-white shadow-sm text-espresso'
                  : 'border-espresso/15 bg-white/70 text-taupe hover:border-gold'
              }"
            >
              <span class="w-4 h-4 rounded-full border border-espresso/20 shrink-0" style="background-color: ${c.hex};"></span>
              <span>${c.name}</span>
            </button>
          `;
        })
        .join('');
    }
    colorsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-color-name]');
      if (btn) {
        selectedColor = btn.getAttribute('data-color-name');
        renderColors();
      }
    });
    renderColors();

    // Sizes
    const sizesEl = document.getElementById('pdp-sizes');
    const sizeLabel = document.getElementById('pdp-selected-size-label');

    function renderSizes() {
      sizeLabel.textContent = selectedSize;
      sizesEl.innerHTML = product.sizes
        .map((sz) => {
          const active = sz === selectedSize;
          return `
            <button
              type="button"
              data-size-val="${sz}"
              class="min-w-[52px] h-11 px-4 rounded-[14px] border text-xs uppercase tracking-[0.12em] font-medium transition-all ${
                active
                  ? 'bg-espresso text-ivory border-espresso'
                  : 'bg-white text-espresso border-espresso/15 hover:border-gold'
              }"
            >
              ${sz}
            </button>
          `;
        })
        .join('');
    }
    sizesEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-size-val]');
      if (btn) {
        selectedSize = btn.getAttribute('data-size-val');
        renderSizes();
      }
    });
    renderSizes();

    // Quantity
    const qtyVal = document.getElementById('pdp-qty-val');
    document.getElementById('pdp-qty-dec').addEventListener('click', () => {
      quantity = Math.max(1, quantity - 1);
      qtyVal.textContent = String(quantity);
    });
    document.getElementById('pdp-qty-inc').addEventListener('click', () => {
      quantity = Math.min(10, quantity + 1);
      qtyVal.textContent = String(quantity);
    });

    // Add to Cart & Buy Now
    document.getElementById('pdp-add-to-cart').addEventListener('click', () => {
      window.HHStore.addToCart(product.id, {
        size: selectedSize,
        color: selectedColor,
        qty: quantity
      });
      window.HHUI.showToast(`${product.name} (${selectedSize}) added to bag`);
      window.HHUI.openCartDrawer();
    });

    document.getElementById('pdp-buy-now').addEventListener('click', () => {
      window.HHStore.addToCart(product.id, {
        size: selectedSize,
        color: selectedColor,
        qty: quantity
      });
      window.location.href = 'checkout.html';
    });

    // Wishlist button on PDP
    const pdpWishBtn = document.getElementById('pdp-wishlist-btn');
    pdpWishBtn.setAttribute('data-wishlist-toggle', product.id);
    if (window.HHStore.isWishlisted(product.id)) {
      pdpWishBtn.classList.add('is-wishlisted');
    }

    // Related Products
    const relatedGrid = document.getElementById('pdp-related-grid');
    const related = window.HHData.PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
    relatedGrid.innerHTML = related.map((p) => window.HHUI.renderProductCard(p)).join('');

    window.HHUI.refreshIcons();
    window.HHUI.hidePreloader();
  });
})();
