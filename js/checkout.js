/**
 * H&H Boutique — Checkout Summary & Simulated Order Placement
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    window.HHUI.renderChrome({ isHome: false, activePage: 'shop' });
    renderSummary();
    bindForm();
    window.HHUI.refreshIcons();
    window.HHUI.hidePreloader();
  });

  function renderSummary() {
    const cart = window.HHStore.getCart();
    const emptyEl = document.getElementById('checkout-empty');
    const gridEl = document.getElementById('checkout-grid');
    const itemsEl = document.getElementById('checkout-items');
    const subEl = document.getElementById('checkout-subtotal');
    const delEl = document.getElementById('checkout-delivery');
    const totEl = document.getElementById('checkout-total');

    if (cart.length === 0) {
      if (emptyEl) emptyEl.classList.remove('hidden');
      if (gridEl) gridEl.classList.add('hidden');
      window.HHUI.refreshIcons();
      return;
    }

    if (emptyEl) emptyEl.classList.add('hidden');
    if (gridEl) gridEl.classList.remove('hidden');

    itemsEl.innerHTML = cart
      .map(
        (item) => `
        <div class="flex items-center gap-3.5 p-3 rounded-[16px] bg-white border border-espresso/8">
          <img src="${item.image}" alt="${item.name}" class="w-16 h-20 rounded-[10px] object-cover object-top shrink-0 bg-cream" />
          <div class="flex-1 min-w-0">
            <p class="font-serif text-base font-semibold text-espresso truncate">${item.name}</p>
            <p class="text-xs text-taupe">Size: ${item.size} · ${item.color} · Qty ${item.qty}</p>
          </div>
          <span class="text-sm font-semibold text-espresso shrink-0">${window.HHData.formatINR(item.price * item.qty)}</span>
        </div>
      `
      )
      .join('');

    const subtotal = window.HHStore.getSubtotal();
    const delivery = subtotal >= 7500 ? 0 : 250;
    const total = subtotal + delivery;

    subEl.textContent = window.HHData.formatINR(subtotal);
    delEl.textContent = delivery === 0 ? 'Complimentary' : window.HHData.formatINR(delivery);
    totEl.textContent = window.HHData.formatINR(total);
  }

  function bindForm() {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('fullName') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const address = (data.get('address') || '').toString().trim();
      const city = (data.get('city') || '').toString().trim();
      const state = (data.get('state') || '').toString().trim();
      const pin = (data.get('pincode') || '').toString().trim();
      const subtotal = window.HHStore.getSubtotal();
      const delivery = subtotal >= 7500 ? 0 : 250;
      const total = subtotal + delivery;
      const cart = window.HHStore.getCart();
      const productLines = cart.map((item) =>
        `• ${item.name}\n  Size: ${item.size} | Colour: ${item.color} | Qty: ${item.qty} | ${window.HHData.formatINR(item.price * item.qty)}`
      );
      const message = [
        'Hello H&H Boutique, I would like to place an order.',
        '',
        'ORDER DETAILS',
        ...productLines,
        '',
        `Subtotal: ${window.HHData.formatINR(subtotal)}`,
        `Delivery: ${delivery === 0 ? 'Complimentary' : window.HHData.formatINR(delivery)}`,
        `Total: ${window.HHData.formatINR(total)}`,
        '',
        'CUSTOMER DETAILS',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        '',
        'DELIVERY ADDRESS',
        address,
        `${city}, ${state} - ${pin}`
      ].join('\n');

      window.location.href = `https://wa.me/917560863932?text=${encodeURIComponent(message)}`;
    });
  }
})();
