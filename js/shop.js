/**
 * H&H Boutique — Shop Page Filtering & Sorting
 */
(function () {
  'use strict';

  let activeFilter = 'all';
  let activeSort = 'featured';

  document.addEventListener('DOMContentLoaded', () => {
    window.HHUI.renderChrome({ isHome: false, activePage: 'shop' });

    const params = new URLSearchParams(window.location.search);
    const catParam = params.get('category');
    const filterParam = params.get('filter');
    if (catParam) activeFilter = catParam;
    else if (filterParam) activeFilter = filterParam;

    renderFilterPills();
    renderProducts();

    const sortEl = document.getElementById('shop-sort');
    if (sortEl) {
      sortEl.addEventListener('change', (e) => {
        activeSort = e.target.value;
        renderProducts();
      });
    }

    window.HHUI.refreshIcons();
    window.HHUI.hidePreloader();
  });

  function renderFilterPills() {
    const container = document.getElementById('shop-filter-pills');
    if (!container) return;

    const filters = [
      { id: 'all', label: 'All Pieces' },
      { id: 'new-arrivals', label: 'New Arrivals' },
      { id: 'best-sellers', label: 'Best Sellers' },
      ...window.HHData.CATEGORIES.map((c) => ({ id: c.id, label: c.name }))
    ];

    container.innerHTML = filters
      .map((f) => {
        const selected = activeFilter === f.id;
        return `
          <button
            type="button"
            data-filter-id="${f.id}"
            class="px-4 py-2 rounded-[14px] text-xs uppercase tracking-[0.14em] font-medium transition-colors border ${
              selected
                ? 'bg-espresso text-ivory border-espresso'
                : 'bg-white text-espresso border-espresso/15 hover:border-gold'
            }"
          >
            ${f.label}
          </button>
        `;
      })
      .join('');

    container.querySelectorAll('[data-filter-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter-id');
        renderFilterPills();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const grid = document.getElementById('shop-products-grid');
    const heading = document.getElementById('shop-heading');
    const subheading = document.getElementById('shop-subheading');
    const countEl = document.getElementById('shop-count');
    if (!grid) return;

    let list = [...window.HHData.PRODUCTS];
    let title = 'All Collections';
    let desc = 'Refined silhouettes crafted in handwoven silks, luminous satins, and artisanal Chanderi.';

    if (activeFilter === 'new-arrivals') {
      list = list.filter((p) => p.isNewArrival);
      title = 'New Arrivals';
      desc = 'Fresh from the atelier — our newest silhouettes in warm ivory, champagne, and espresso gold.';
    } else if (activeFilter === 'best-sellers') {
      list = list.filter((p) => p.isBestSeller);
      title = 'Best Sellers';
      desc = 'Signature H&H Boutique favourites cherished across weddings, soirées, and everyday elegance.';
    } else if (activeFilter !== 'all') {
      const cat = window.HHData.CATEGORIES.find((c) => c.id === activeFilter);
      list = list.filter((p) => p.category === activeFilter);
      if (cat) {
        title = cat.name;
        desc = cat.subtitle;
      }
    }

    if (activeSort === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (activeSort === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    }

    if (heading) heading.textContent = title;
    if (subheading) subheading.textContent = desc;
    if (countEl) countEl.textContent = `${list.length} ${list.length === 1 ? 'Piece' : 'Pieces'}`;

    grid.innerHTML = list.map((p) => window.HHUI.renderProductCard(p)).join('');
    window.HHUI.refreshIcons();
  }
})();
