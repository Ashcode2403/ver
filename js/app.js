/**
 * H&H Boutique — Shared UI Components, Navigation, Cart/Wishlist Drawers, Search & GSAP Motion
 */
(function (global) {
  'use strict';

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
   * Brand Logo
   * ------------------------------------------------------------------------ */
  function getLogoSVG(className = 'h-9 sm:h-11 w-auto') {
    return `<img src="assets/images/hh-boutique-golden-emblem.png" alt="H&amp;H Boutique" class="${className} object-contain" />`;
  }

  const SOCIAL_SVG = {
    instagram: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
    facebook: `<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`
  };

  /* ------------------------------------------------------------------------
   * Toast Notification
   * ------------------------------------------------------------------------ */
  function showToast(message) {
    let container = document.getElementById('hh-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'hh-toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = 'toast-item';
    toast.innerHTML = `
      <span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#B88A52]/20 text-[#E8D2B5]">
        <i data-lucide="check" class="w-3.5 h-3.5"></i>
      </span>
      <span>${message}</span>
    `;
    container.appendChild(toast);
    refreshIcons();
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 250ms ease';
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  function refreshIcons() {
    if (global.lucide && typeof global.lucide.createIcons === 'function') {
      global.lucide.createIcons();
    }
  }

  /* ------------------------------------------------------------------------
   * Shared Header, Mobile Menu, Drawers, Search & Footer Injection
   * ------------------------------------------------------------------------ */
  function renderChrome(options = {}) {
    const isHome = Boolean(options.isHome);
    const activePage = options.activePage || 'home';

    // Announcement Bar
    const announcementMount = document.getElementById('hh-announcement');
    if (announcementMount) {
      announcementMount.innerHTML = `
        <div class="announcement-bar" role="region" aria-label="Boutique announcement">
          <div class="announcement-track">
            <span>DISCOVER ELEGANCE — THE NEW COLLECTION IS HERE</span>
            <span class="hidden md:inline text-[#B88A52]">•</span>
            <span class="hidden md:inline">COMPLIMENTARY INSURED DELIVERY ON ORDERS ABOVE ₹7,500</span>
          </div>
        </div>
      `;
    }

    // Header
    const headerMount = document.getElementById('hh-header');
    if (headerMount) {
      const headerClass = isHome
        ? 'site-header site-header--transparent'
        : 'site-header site-header--static-solid';

      const navLinks = [
        { label: 'Home', href: 'index.html', key: 'home' },
        { label: 'Shop', href: 'shop.html', key: 'shop' },
        { label: 'New Arrivals', href: isHome ? '#new-arrivals' : 'index.html#new-arrivals', key: 'new-arrivals' },
        { label: 'Collections', href: isHome ? '#collections' : 'index.html#collections', key: 'collections' },
        { label: 'About Us', href: isHome ? '#about-us' : 'index.html#about-us', key: 'about' },
        { label: 'Contact', href: '#contact-footer', key: 'contact' }
      ];

      headerMount.innerHTML = `
        <header id="site-header" class="${headerClass}">
          <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-10 h-[70px] sm:h-[74px] flex items-center justify-between gap-2 sm:gap-4">
            <!-- Left: Mobile Hamburger + Desktop Brand -->
            <div class="flex items-center gap-2 sm:gap-3 lg:gap-0 min-w-0">
              <button
                id="mobile-menu-trigger"
                type="button"
                class="hamburger-btn lg:hidden shrink-0"
                aria-label="Open navigation menu"
                aria-expanded="false"
                aria-controls="mobile-menu-panel"
              >
                <span class="hamburger-lines" aria-hidden="true">
                  <span class="hamburger-line hamburger-line--top"></span>
                  <span class="hamburger-line hamburger-line--mid"></span>
                  <span class="hamburger-line hamburger-line--bot"></span>
                </span>
              </button>

              <a href="index.html" class="inline-flex items-center focus:outline-none shrink-0" aria-label="H&H Boutique Home">
                ${getLogoSVG('h-14 sm:h-16 w-auto')}
              </a>
            </div>

            <!-- Center: Desktop Navigation -->
            <nav class="hidden lg:flex items-center gap-7 xl:gap-9" aria-label="Primary Navigation">
              ${navLinks
                .map(
                  (item) => `
                  <a href="${item.href}" class="nav-link ${activePage === item.key ? 'is-active' : ''}">
                    ${item.label}
                  </a>`
                )
                .join('')}
            </nav>

            <!-- Right: Search, Wishlist, Cart -->
            <div class="flex items-center gap-1 sm:gap-2 shrink-0">
              <button
                id="open-search-btn"
                type="button"
                class="w-9 h-9 sm:w-10 sm:h-10 rounded-[14px] inline-flex items-center justify-center hover:bg-[#B88A52]/15 transition-colors"
                aria-label="Search boutique catalog"
              >
                <i data-lucide="search" class="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]"></i>
              </button>

              <button
                id="open-wishlist-btn"
                type="button"
                class="relative w-9 h-9 sm:w-10 sm:h-10 rounded-[14px] inline-flex items-center justify-center hover:bg-[#B88A52]/15 transition-colors"
                aria-label="Open wishlist"
              >
                <i data-lucide="heart" class="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]"></i>
                <span
                  id="header-wishlist-count"
                  class="hidden absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#B88A52] text-white text-[10px] font-semibold flex items-center justify-center"
                >0</span>
              </button>

              <button
                id="open-cart-btn"
                type="button"
                class="relative h-9 sm:h-10 px-2 sm:px-3 rounded-[14px] inline-flex items-center gap-1.5 sm:gap-2 hover:bg-[#B88A52]/15 transition-colors"
                aria-label="Open shopping bag"
              >
                <i data-lucide="shopping-bag" class="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px]"></i>
                <span
                  id="header-cart-count"
                  class="min-w-[19px] h-[19px] px-1.5 rounded-full bg-[#B88A52] text-white text-[11px] font-semibold inline-flex items-center justify-center"
                >0</span>
              </button>
            </div>
          </div>
        </header>

        <!-- Mobile Slide-In Navigation Overlay -->
        <div id="mobile-menu-backdrop" class="mobile-menu-backdrop" aria-hidden="true"></div>
        <aside
          id="mobile-menu-panel"
          class="mobile-menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          aria-hidden="true"
        >
          <div>
            <div class="flex items-center justify-between pb-5 border-b border-[#211B19]/10">
              <a href="index.html" class="inline-flex items-center text-[#211B19]" aria-label="H&H Boutique Home">
                ${getLogoSVG('h-16 w-auto')}
              </a>
              <button
                id="mobile-menu-close"
                type="button"
                class="w-10 h-10 rounded-[14px] bg-[#F1EADF] text-[#211B19] inline-flex items-center justify-center hover:bg-[#E8D2B5] transition-colors"
                aria-label="Close navigation menu"
              >
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
            </div>

            <nav class="mt-6 flex flex-col" aria-label="Mobile Navigation Links">
              ${navLinks
                .map(
                  (item, idx) => `
                  <a href="${item.href}" class="mobile-menu-link" data-mobile-nav-link>
                    <span>${item.label}</span>
                    <span class="text-xs font-sans tracking-[0.2em] text-[#8C8176]">0${idx + 1}</span>
                  </a>`
                )
                .join('')}
            </nav>
          </div>

          <div class="pt-6 border-t border-[#211B19]/10 space-y-4">
            <div class="text-xs uppercase tracking-[0.2em] text-[#8C8176]">Atelier &amp; Client Care</div>
            <div class="text-sm text-[#211B19]/85 space-y-1">
              <p>concierge@hhboutique.example</p>
              <p>+91 22 4092 8810 · Kala Ghoda, Mumbai</p>
            </div>
            <div class="flex items-center gap-3 pt-1">
              <a href="#contact-footer" data-mobile-nav-link class="w-9 h-9 rounded-[10px] bg-[#F1EADF] flex items-center justify-center text-[#211B19] hover:bg-[#B88A52] hover:text-white transition-colors" aria-label="Instagram">
                ${SOCIAL_SVG.instagram}
              </a>
              <a href="#contact-footer" data-mobile-nav-link class="w-9 h-9 rounded-[10px] bg-[#F1EADF] flex items-center justify-center text-[#211B19] hover:bg-[#B88A52] hover:text-white transition-colors" aria-label="Facebook">
                ${SOCIAL_SVG.facebook}
              </a>
              <a href="#contact-footer" data-mobile-nav-link class="w-9 h-9 rounded-[10px] bg-[#F1EADF] flex items-center justify-center text-[#211B19] hover:bg-[#B88A52] hover:text-white transition-colors" aria-label="Mail">
                <i data-lucide="mail" class="w-4 h-4"></i>
              </a>
            </div>
          </div>
        </aside>
      `;
    }

    // Drawers & Search Modal
    const overlaysMount = document.getElementById('hh-overlays');
    if (overlaysMount) {
      overlaysMount.innerHTML = `
        <!-- Cart Drawer -->
        <div id="cart-backdrop" class="drawer-backdrop" aria-hidden="true"></div>
        <aside id="cart-drawer" class="drawer-panel" role="dialog" aria-modal="true" aria-label="Shopping Bag" aria-hidden="true">
          <div class="px-6 py-5 border-b border-[#211B19]/10 flex items-center justify-between">
            <div>
              <p class="text-[11px] uppercase tracking-[0.22em] text-[#B88A52] font-medium">Your Selection</p>
              <h2 class="font-serif-luxury text-2xl font-semibold text-[#211B19]">Shopping Bag</h2>
            </div>
            <button id="close-cart-btn" type="button" class="w-10 h-10 rounded-[14px] bg-[#F1EADF] text-[#211B19] inline-flex items-center justify-center hover:bg-[#E8D2B5] transition-colors" aria-label="Close shopping bag">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <div id="cart-items-container" class="flex-1 overflow-y-auto px-6 py-5 space-y-4"></div>

          <div id="cart-drawer-footer" class="px-6 py-5 border-t border-[#211B19]/10 bg-[#F1EADF]/55 rounded-b-[26px] space-y-4"></div>
        </aside>

        <!-- Wishlist Drawer -->
        <div id="wishlist-backdrop" class="drawer-backdrop" aria-hidden="true"></div>
        <aside id="wishlist-drawer" class="drawer-panel" role="dialog" aria-modal="true" aria-label="Saved Wishlist" aria-hidden="true">
          <div class="px-6 py-5 border-b border-[#211B19]/10 flex items-center justify-between">
            <div>
              <p class="text-[11px] uppercase tracking-[0.22em] text-[#B88A52] font-medium">Curated Pieces</p>
              <h2 class="font-serif-luxury text-2xl font-semibold text-[#211B19]">Wishlist</h2>
            </div>
            <button id="close-wishlist-btn" type="button" class="w-10 h-10 rounded-[14px] bg-[#F1EADF] text-[#211B19] inline-flex items-center justify-center hover:bg-[#E8D2B5] transition-colors" aria-label="Close wishlist">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>
          <div id="wishlist-items-container" class="flex-1 overflow-y-auto px-6 py-5 space-y-4"></div>
        </aside>

        <!-- Search Modal -->
        <div id="search-modal" class="search-modal" role="dialog" aria-modal="true" aria-label="Search Catalog" aria-hidden="true">
          <div class="search-modal-card">
            <div class="p-4 sm:p-5 border-b border-[#211B19]/10 flex items-center gap-3">
              <i data-lucide="search" class="w-5 h-5 text-[#8C8176] shrink-0"></i>
              <input
                id="search-modal-input"
                type="search"
                placeholder="Search silk anarkalis, satin dresses, chanderi kurtis..."
                class="w-full bg-transparent text-[#211B19] placeholder-[#8C8176] text-base focus:outline-none"
                aria-label="Search products"
              />
              <button id="close-search-btn" type="button" class="w-9 h-9 rounded-[10px] bg-[#F1EADF] text-[#211B19] inline-flex items-center justify-center hover:bg-[#E8D2B5] transition-colors" aria-label="Close search">
                <i data-lucide="x" class="w-4 h-4"></i>
              </button>
            </div>
            <div id="search-results-container" class="p-4 sm:p-5 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh]"></div>
          </div>
        </div>
      `;
    }

    // Footer
    const footerMount = document.getElementById('hh-footer');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer id="contact-footer" class="bg-[#211B19] text-[#FAF7F1] pt-16 pb-10 border-t border-[#B88A52]/20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#FAF7F1]/10">
              <!-- Brand -->
              <div class="lg:col-span-4 space-y-5">
                <a href="index.html" class="inline-flex items-center text-[#FAF7F1]" aria-label="H&H Boutique">
                  ${getLogoSVG('h-16 w-auto')}
                </a>
                <p class="text-sm text-[#E8D2B5]/80 leading-relaxed max-w-sm">
                  A contemporary luxury fashion house celebrating artisanal Indian craft, fluid tailoring, and timeless silhouettes curated for modern elegance.
                </p>
                <div class="flex items-center gap-3 pt-1">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-[14px] border border-[#FAF7F1]/15 flex items-center justify-center text-[#E8D2B5] hover:border-[#B88A52] hover:bg-[#B88A52] hover:text-white transition-colors" aria-label="Instagram">
                    ${SOCIAL_SVG.instagram}
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" class="w-10 h-10 rounded-[14px] border border-[#FAF7F1]/15 flex items-center justify-center text-[#E8D2B5] hover:border-[#B88A52] hover:bg-[#B88A52] hover:text-white transition-colors" aria-label="Facebook">
                    ${SOCIAL_SVG.facebook}
                  </a>
                  <a href="mailto:concierge@hhboutique.example" class="w-10 h-10 rounded-[14px] border border-[#FAF7F1]/15 flex items-center justify-center text-[#E8D2B5] hover:border-[#B88A52] hover:bg-[#B88A52] hover:text-white transition-colors" aria-label="Email">
                    <i data-lucide="mail" class="w-4 h-4"></i>
                  </a>
                </div>
              </div>

              <!-- Quick Links -->
              <div class="lg:col-span-2 space-y-4">
                <h3 class="text-xs font-sans uppercase tracking-[0.22em] text-[#B88A52]">Explore</h3>
                <ul class="space-y-2.5 text-sm text-[#FAF7F1]/80">
                  <li><a href="index.html" class="hover:text-[#E8D2B5] transition-colors">Home</a></li>
                  <li><a href="shop.html" class="hover:text-[#E8D2B5] transition-colors">Shop All</a></li>
                  <li><a href="index.html#new-arrivals" class="hover:text-[#E8D2B5] transition-colors">New Arrivals</a></li>
                  <li><a href="index.html#collections" class="hover:text-[#E8D2B5] transition-colors">Collections</a></li>
                  <li><a href="index.html#about-us" class="hover:text-[#E8D2B5] transition-colors">About Us</a></li>
                </ul>
              </div>

              <!-- Shopping Categories -->
              <div class="lg:col-span-3 space-y-4">
                <h3 class="text-xs font-sans uppercase tracking-[0.22em] text-[#B88A52]">Categories</h3>
                <ul class="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#FAF7F1]/80">
                  <li><a href="shop.html?category=ethnic-wear" class="hover:text-[#E8D2B5] transition-colors">Ethnic Wear</a></li>
                  <li><a href="shop.html?category=western-wear" class="hover:text-[#E8D2B5] transition-colors">Western Wear</a></li>
                  <li><a href="shop.html?category=dresses" class="hover:text-[#E8D2B5] transition-colors">Dresses</a></li>
                  <li><a href="shop.html?category=kurtis" class="hover:text-[#E8D2B5] transition-colors">Kurtis</a></li>
                  <li><a href="shop.html?category=party-wear" class="hover:text-[#E8D2B5] transition-colors">Party Wear</a></li>
                  <li><a href="shop.html?category=accessories" class="hover:text-[#E8D2B5] transition-colors">Accessories</a></li>
                </ul>
              </div>

              <!-- Client Care & Contact -->
              <div class="lg:col-span-3 space-y-4">
                <h3 class="text-xs font-sans uppercase tracking-[0.22em] text-[#B88A52]">Boutique Concierge</h3>
                <div class="space-y-2.5 text-sm text-[#FAF7F1]/80">
                  <p class="flex items-start gap-2.5">
                    <i data-lucide="map-pin" class="w-4 h-4 text-[#B88A52] shrink-0 mt-0.5"></i>
                    <span>14 Rampart Row, Kala Ghoda, Mumbai 400001</span>
                  </p>
                  <a href="https://wa.me/917560863932" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2.5 hover:text-[#E8D2B5] transition-colors">
                    <i data-lucide="message-circle" class="w-4 h-4 text-[#B88A52] shrink-0"></i>
                    <span>WhatsApp: +91 75608 63932</span>
                  </a>
                  <p class="flex items-center gap-2.5">
                    <i data-lucide="mail" class="w-4 h-4 text-[#B88A52] shrink-0"></i>
                    <span>concierge@hhboutique.example</span>
                  </p>
                  <p class="text-xs text-[#8C8176] pt-1">Mon – Sat · 10:30 AM – 8:00 PM IST</p>
                </div>
              </div>
            </div>

            <div class="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C8176]">
              <p>&copy; ${new Date().getFullYear()} H&amp;H Boutique. All rights reserved. Client Showcase Demonstration.</p>
              <div class="flex items-center gap-5">
                <a href="shop.html" class="hover:text-[#E8D2B5] transition-colors">Care Guide</a>
                <a href="checkout.html" class="hover:text-[#E8D2B5] transition-colors">Shipping &amp; Returns</a>
                <a href="#contact-footer" class="hover:text-[#E8D2B5] transition-colors">Privacy</a>
              </div>
            </div>
          </div>
        </footer>
      `;
    }

    refreshIcons();
    bindChromeEvents(isHome);
    syncStoreUI();
  }

  /* ------------------------------------------------------------------------
   * Product Card Renderer (Strictly non-overlapping Quick Add below text)
   * ------------------------------------------------------------------------ */
  function renderProductCard(product) {
    const wishlisted = global.HHStore.isWishlisted(product.id);
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;
    const badgeColor =
      product.badge === 'Best Seller'
        ? 'bg-[#211B19] text-[#FAF7F1]'
        : product.badge === 'Limited'
        ? 'bg-[#B88A52] text-white'
        : 'bg-[#FAF7F1]/92 text-[#211B19] border border-[#211B19]/10';

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-media-wrap">
          <a href="product.html?id=${encodeURIComponent(product.id)}" class="block w-full h-full" aria-label="View ${product.name}">
            <img
              src="${product.image}"
              alt="${product.name}"
              decoding="async"
              class="product-img-primary"
            />
            ${
              product.hoverImage
                ? `<img src="${product.hoverImage}" alt="${product.name} alternate view" decoding="async" class="product-img-secondary" />`
                : ''
            }
          </a>

          ${
            product.badge
              ? `<span class="badge-luxury ${badgeColor} absolute top-2 left-2 sm:top-3 sm:left-3 max-w-[calc(100%-3.25rem)] truncate text-[9px] sm:text-[0.65rem] px-2 py-1 sm:px-2.5 sm:py-1.5 pointer-events-none">${product.badge}</span>`
              : ''
          }

          <button
            type="button"
            class="wishlist-btn ${wishlisted ? 'is-wishlisted' : ''} absolute top-2 right-2 sm:top-3 sm:right-3"
            data-wishlist-toggle="${product.id}"
            aria-label="${wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}"
            aria-pressed="${wishlisted ? 'true' : 'false'}"
          >
            <i data-lucide="heart" class="w-3.5 h-3.5 sm:w-4 sm:h-4 ${wishlisted ? 'fill-current' : ''}"></i>
          </button>
        </div>

        <div class="product-body">
          <div class="space-y-1">
            <p class="text-[11px] uppercase tracking-[0.18em] text-[#8C8176]">${product.categoryLabel}</p>
            <a href="product.html?id=${encodeURIComponent(product.id)}" class="block font-serif-luxury text-lg sm:text-[1.18rem] leading-snug font-semibold text-[#211B19] hover:text-[#B88A52] transition-colors">
              ${product.name}
            </a>
            <div class="flex items-baseline gap-2.5 pt-0.5">
              <span class="text-sm sm:text-[0.95rem] font-semibold text-[#211B19]">${global.HHData.formatINR(product.price)}</span>
              ${
                hasDiscount
                  ? `<span class="text-xs text-[#8C8176] line-through">${global.HHData.formatINR(product.originalPrice)}</span>`
                  : ''
              }
            </div>
          </div>

          <button
            type="button"
            class="quick-add-btn"
            data-quick-add="${product.id}"
          >
            <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
            <span>Quick Add</span>
          </button>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
   * Mobile Menu, Cart Drawer, Wishlist Drawer, Search Modal State & Controls
   * ------------------------------------------------------------------------ */
  let isMenuOpen = false;
  let isCartOpen = false;
  let isWishlistOpen = false;
  let isSearchOpen = false;

  function openMobileMenu() {
    if (isMenuOpen) return;
    isMenuOpen = true;
    const trigger = document.getElementById('mobile-menu-trigger');
    const backdrop = document.getElementById('mobile-menu-backdrop');
    const panel = document.getElementById('mobile-menu-panel');
    const links = panel ? panel.querySelectorAll('[data-mobile-nav-link]') : [];

    if (trigger) trigger.setAttribute('aria-expanded', 'true');
    if (backdrop) backdrop.setAttribute('aria-hidden', 'false');
    if (panel) panel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');

    if (global.gsap && !prefersReducedMotion()) {
      gsap.set(backdrop, { visibility: 'visible', pointerEvents: 'auto' });
      gsap.set(panel, { visibility: 'visible' });
      gsap.to(backdrop, { opacity: 1, duration: 0.32, ease: 'power2.out' });
      gsap.to(panel, { x: 0, duration: 0.48, ease: 'power3.out' });
      gsap.fromTo(
        links,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.055, delay: 0.14, ease: 'power3.out' }
      );
    } else {
      if (backdrop) {
        backdrop.style.visibility = 'visible';
        backdrop.style.opacity = '1';
        backdrop.style.pointerEvents = 'auto';
      }
      if (panel) {
        panel.style.visibility = 'visible';
        panel.style.transform = 'translateX(0)';
      }
    }
  }

  function closeMobileMenu() {
    if (!isMenuOpen) return;
    isMenuOpen = false;
    const trigger = document.getElementById('mobile-menu-trigger');
    const backdrop = document.getElementById('mobile-menu-backdrop');
    const panel = document.getElementById('mobile-menu-panel');

    if (trigger) trigger.setAttribute('aria-expanded', 'false');
    if (backdrop) backdrop.setAttribute('aria-hidden', 'true');
    if (panel) panel.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');

    if (global.gsap && !prefersReducedMotion()) {
      gsap.to(panel, {
        x: '-110%',
        duration: 0.36,
        ease: 'power3.in',
        onComplete: () => {
          if (panel) panel.style.visibility = 'hidden';
        }
      });
      gsap.to(backdrop, {
        opacity: 0,
        duration: 0.28,
        onComplete: () => {
          if (backdrop) {
            backdrop.style.visibility = 'hidden';
            backdrop.style.pointerEvents = 'none';
          }
        }
      });
    } else {
      if (panel) {
        panel.style.transform = 'translateX(-110%)';
        panel.style.visibility = 'hidden';
      }
      if (backdrop) {
        backdrop.style.opacity = '0';
        backdrop.style.visibility = 'hidden';
        backdrop.style.pointerEvents = 'none';
      }
    }
  }

  function openCartDrawer() {
    closeWishlistDrawer();
    closeSearchModal();
    isCartOpen = true;
    const backdrop = document.getElementById('cart-backdrop');
    const drawer = document.getElementById('cart-drawer');
    if (backdrop) {
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('no-scroll');
    renderCartContents();
  }

  function closeCartDrawer() {
    if (!isCartOpen) return;
    isCartOpen = false;
    const backdrop = document.getElementById('cart-backdrop');
    const drawer = document.getElementById('cart-drawer');
    if (backdrop) {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (!isMenuOpen && !isWishlistOpen && !isSearchOpen) {
      document.body.classList.remove('no-scroll');
    }
  }

  function openWishlistDrawer() {
    closeCartDrawer();
    closeSearchModal();
    isWishlistOpen = true;
    const backdrop = document.getElementById('wishlist-backdrop');
    const drawer = document.getElementById('wishlist-drawer');
    if (backdrop) {
      backdrop.classList.add('is-open');
      backdrop.setAttribute('aria-hidden', 'false');
    }
    if (drawer) {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('no-scroll');
    renderWishlistContents();
  }

  function closeWishlistDrawer() {
    if (!isWishlistOpen) return;
    isWishlistOpen = false;
    const backdrop = document.getElementById('wishlist-backdrop');
    const drawer = document.getElementById('wishlist-drawer');
    if (backdrop) {
      backdrop.classList.remove('is-open');
      backdrop.setAttribute('aria-hidden', 'true');
    }
    if (drawer) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    }
    if (!isMenuOpen && !isCartOpen && !isSearchOpen) {
      document.body.classList.remove('no-scroll');
    }
  }

  function openSearchModal() {
    closeCartDrawer();
    closeWishlistDrawer();
    isSearchOpen = true;
    const modal = document.getElementById('search-modal');
    const input = document.getElementById('search-modal-input');
    if (modal) {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('no-scroll');
    renderSearchResults('');
    setTimeout(() => {
      if (input) input.focus();
    }, 80);
  }

  function closeSearchModal() {
    if (!isSearchOpen) return;
    isSearchOpen = false;
    const modal = document.getElementById('search-modal');
    if (modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }
    if (!isMenuOpen && !isCartOpen && !isWishlistOpen) {
      document.body.classList.remove('no-scroll');
    }
  }

  function renderCartContents() {
    const container = document.getElementById('cart-items-container');
    const footer = document.getElementById('cart-drawer-footer');
    if (!container || !footer) return;

    const cart = global.HHStore.getCart();
    if (cart.length === 0) {
      container.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4">
          <div class="w-16 h-16 rounded-[20px] bg-[#F1EADF] flex items-center justify-center text-[#B88A52]">
            <i data-lucide="shopping-bag" class="w-7 h-7"></i>
          </div>
          <div class="space-y-1.5">
            <h3 class="font-serif-luxury text-2xl font-semibold text-[#211B19]">Your bag is empty</h3>
            <p class="text-sm text-[#8C8176] max-w-xs">
              Explore our curated silhouettes in silk, organza, and handloom Chanderi.
            </p>
          </div>
          <button type="button" id="cart-continue-empty" class="btn btn-primary mt-2">
            Continue Shopping
          </button>
        </div>
      `;
      footer.innerHTML = '';
      footer.classList.add('hidden');
      refreshIcons();
      const continueBtn = document.getElementById('cart-continue-empty');
      if (continueBtn) continueBtn.addEventListener('click', closeCartDrawer);
      return;
    }

    footer.classList.remove('hidden');
    container.innerHTML = cart
      .map(
        (item, index) => `
        <div class="flex gap-4 p-3 rounded-[18px] bg-white border border-[#211B19]/8">
          <a href="product.html?id=${encodeURIComponent(item.id)}" class="w-20 h-24 rounded-[12px] overflow-hidden shrink-0 bg-[#F1EADF]">
            <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover object-top" />
          </a>
          <div class="flex-1 min-w-0 flex flex-col justify-between">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <a href="product.html?id=${encodeURIComponent(item.id)}" class="font-serif-luxury text-base font-semibold text-[#211B19] hover:text-[#B88A52] block truncate">
                  ${item.name}
                </a>
                <p class="text-xs text-[#8C8176] mt-0.5">Size: ${item.size} · ${item.color}</p>
              </div>
              <button
                type="button"
                data-cart-remove="${index}"
                class="text-[#8C8176] hover:text-[#211B19] p-1 rounded-[8px] transition-colors"
                aria-label="Remove ${item.name}"
              >
                <i data-lucide="trash-2" class="w-4 h-4"></i>
              </button>
            </div>

            <div class="flex items-center justify-between pt-2">
              <div class="inline-flex items-center rounded-[10px] border border-[#211B19]/15 bg-[#FAF7F1]">
                <button type="button" data-cart-dec="${index}" class="w-7 h-7 flex items-center justify-center text-[#211B19] hover:text-[#B88A52]" aria-label="Decrease quantity">−</button>
                <span class="w-7 text-center text-xs font-medium">${item.qty}</span>
                <button type="button" data-cart-inc="${index}" class="w-7 h-7 flex items-center justify-center text-[#211B19] hover:text-[#B88A52]" aria-label="Increase quantity">+</button>
              </div>
              <span class="text-sm font-semibold text-[#211B19]">${global.HHData.formatINR(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    const subtotal = global.HHStore.getSubtotal();
    const deliveryFee = subtotal >= 7500 ? 0 : 250;
    const total = subtotal + deliveryFee;

    footer.innerHTML = `
      <div class="space-y-2 text-sm">
        <div class="flex items-center justify-between text-[#8C8176]">
          <span>Subtotal</span>
          <span class="text-[#211B19] font-medium">${global.HHData.formatINR(subtotal)}</span>
        </div>
        <div class="flex items-center justify-between text-[#8C8176]">
          <span>Boutique Delivery</span>
          <span class="text-[#211B19] font-medium">${deliveryFee === 0 ? 'Complimentary' : global.HHData.formatINR(deliveryFee)}</span>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-[#211B19]/10 text-base font-semibold text-[#211B19]">
          <span>Estimated Total</span>
          <span>${global.HHData.formatINR(total)}</span>
        </div>
      </div>
      <div class="grid grid-cols-1 gap-2.5">
        <a href="checkout.html" class="btn btn-primary w-full text-center">Proceed to Checkout</a>
        <button type="button" id="cart-continue-btn" class="btn btn-outline-dark w-full">Continue Shopping</button>
      </div>
    `;
    refreshIcons();

    const contBtn = document.getElementById('cart-continue-btn');
    if (contBtn) contBtn.addEventListener('click', closeCartDrawer);
  }

  function renderWishlistContents() {
    const container = document.getElementById('wishlist-items-container');
    if (!container) return;
    const ids = global.HHStore.getWishlist();

    if (ids.length === 0) {
      container.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4">
          <div class="w-16 h-16 rounded-[20px] bg-[#F1EADF] flex items-center justify-center text-[#B88A52]">
            <i data-lucide="heart" class="w-7 h-7"></i>
          </div>
          <div class="space-y-1.5">
            <h3 class="font-serif-luxury text-2xl font-semibold text-[#211B19]">No saved pieces yet</h3>
            <p class="text-sm text-[#8C8176] max-w-xs">
              Tap the heart icon on any garment to curate your personal edit.
            </p>
          </div>
          <a href="shop.html" class="btn btn-primary mt-2">Explore Boutique</a>
        </div>
      `;
      refreshIcons();
      return;
    }

    container.innerHTML = ids
      .map((id) => {
        const p = global.HHData.getProductById(id);
        if (!p) return '';
        return `
          <div class="flex gap-4 p-3 rounded-[18px] bg-white border border-[#211B19]/8">
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="w-20 h-24 rounded-[12px] overflow-hidden shrink-0 bg-[#F1EADF]">
              <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover object-top" />
            </a>
            <div class="flex-1 min-w-0 flex flex-col justify-between">
              <div class="flex items-start justify-between gap-2">
                <div class="min-w-0">
                  <p class="text-[10px] uppercase tracking-[0.18em] text-[#8C8176]">${p.categoryLabel}</p>
                  <a href="product.html?id=${encodeURIComponent(p.id)}" class="font-serif-luxury text-base font-semibold text-[#211B19] hover:text-[#B88A52] block truncate">
                    ${p.name}
                  </a>
                  <p class="text-sm font-semibold text-[#211B19] mt-0.5">${global.HHData.formatINR(p.price)}</p>
                </div>
                <button
                  type="button"
                  data-wishlist-toggle="${p.id}"
                  class="text-[#8C8176] hover:text-[#211B19] p-1"
                  aria-label="Remove from wishlist"
                >
                  <i data-lucide="x" class="w-4 h-4"></i>
                </button>
              </div>
              <button
                type="button"
                data-move-to-bag="${p.id}"
                class="mt-2 w-full py-2 px-3 rounded-[10px] bg-[#FAF7F1] border border-[#211B19]/15 text-[11px] uppercase tracking-[0.14em] font-medium hover:bg-[#211B19] hover:text-[#FAF7F1] transition-colors"
              >
                Move to Bag
              </button>
            </div>
          </div>
        `;
      })
      .join('');
    refreshIcons();
  }

  function renderSearchResults(query) {
    const container = document.getElementById('search-results-container');
    if (!container) return;
    const q = query.trim().toLowerCase();
    const matches = q
      ? global.HHData.PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.categoryLabel.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        )
      : global.HHData.PRODUCTS.slice(0, 6);

    if (matches.length === 0) {
      container.innerHTML = `
        <div class="col-span-full py-10 text-center space-y-2">
          <p class="font-serif-luxury text-2xl text-[#211B19]">No silhouettes matched "${query}"</p>
          <p class="text-sm text-[#8C8176]">Try searching for Anarkali, Silk, Satin, Kurti, or Gown.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = matches
      .map(
        (p) => `
        <a href="product.html?id=${encodeURIComponent(p.id)}" class="flex items-center gap-3.5 p-2.5 rounded-[16px] bg-white border border-[#211B19]/8 hover:border-[#B88A52] transition-colors">
          <img src="${p.image}" alt="${p.name}" class="w-16 h-20 rounded-[10px] object-cover object-top shrink-0 bg-[#F1EADF]" />
          <div class="min-w-0">
            <p class="text-[10px] uppercase tracking-[0.18em] text-[#8C8176]">${p.categoryLabel}</p>
            <p class="font-serif-luxury text-base font-semibold text-[#211B19] truncate">${p.name}</p>
            <p class="text-sm font-medium text-[#B88A52] mt-0.5">${global.HHData.formatINR(p.price)}</p>
          </div>
        </a>
      `
      )
      .join('');
  }

  function syncStoreUI() {
    const cartCount = global.HHStore.getCartCount();
    const wishlist = global.HHStore.getWishlist();

    const cartBadge = document.getElementById('header-cart-count');
    if (cartBadge) cartBadge.textContent = String(cartCount);

    const wishBadge = document.getElementById('header-wishlist-count');
    if (wishBadge) {
      wishBadge.textContent = String(wishlist.length);
      wishBadge.classList.toggle('hidden', wishlist.length === 0);
    }

    // Update all wishlist buttons on page
    document.querySelectorAll('[data-wishlist-toggle]').forEach((btn) => {
      const id = btn.getAttribute('data-wishlist-toggle');
      const active = global.HHStore.isWishlisted(id);
      btn.classList.toggle('is-wishlisted', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      const icon = btn.querySelector('svg, i');
      if (icon) {
        if (active) icon.classList.add('fill-current');
        else icon.classList.remove('fill-current');
      }
    });

    if (isCartOpen) renderCartContents();
    if (isWishlistOpen) renderWishlistContents();
  }

  function bindChromeEvents(isHome) {
    // Sticky header scroll behavior on homepage
    const header = document.getElementById('site-header');
    if (header && isHome) {
      const onScroll = () => {
        const y = window.scrollY;
        header.style.top = `${Math.max(0, 36 - y)}px`;
        if (y > 42) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    // Mobile Menu events
    const trigger = document.getElementById('mobile-menu-trigger');
    const closeBtn = document.getElementById('mobile-menu-close');
    const backdrop = document.getElementById('mobile-menu-backdrop');
    if (trigger) {
      trigger.addEventListener('click', () => (isMenuOpen ? closeMobileMenu() : openMobileMenu()));
    }
    if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
    if (backdrop) backdrop.addEventListener('click', closeMobileMenu);

    document.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Cart Drawer
    const openCartBtn = document.getElementById('open-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartBackdrop = document.getElementById('cart-backdrop');
    if (openCartBtn) openCartBtn.addEventListener('click', openCartDrawer);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCartDrawer);

    // Wishlist Drawer
    const openWishBtn = document.getElementById('open-wishlist-btn');
    const closeWishBtn = document.getElementById('close-wishlist-btn');
    const wishBackdrop = document.getElementById('wishlist-backdrop');
    if (openWishBtn) openWishBtn.addEventListener('click', openWishlistDrawer);
    if (closeWishBtn) closeWishBtn.addEventListener('click', closeWishlistDrawer);
    if (wishBackdrop) wishBackdrop.addEventListener('click', closeWishlistDrawer);

    // Search Modal
    const openSearchBtn = document.getElementById('open-search-btn');
    const closeSearchBtn = document.getElementById('close-search-btn');
    const searchModal = document.getElementById('search-modal');
    const searchInput = document.getElementById('search-modal-input');
    if (openSearchBtn) openSearchBtn.addEventListener('click', openSearchModal);
    if (closeSearchBtn) closeSearchBtn.addEventListener('click', closeSearchModal);
    if (searchModal) {
      searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) closeSearchModal();
      });
    }
    if (searchInput) {
      searchInput.addEventListener('input', (e) => renderSearchResults(e.target.value));
    }

    // Escape Key for all overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMobileMenu();
        closeCartDrawer();
        closeWishlistDrawer();
        closeSearchModal();
      }
    });

    // Global Event Delegation for Quick Add, Wishlist, Cart Actions
    document.addEventListener('click', (e) => {
      const quickAddBtn = e.target.closest('[data-quick-add]');
      if (quickAddBtn) {
        const id = quickAddBtn.getAttribute('data-quick-add');
        const product = global.HHData.getProductById(id);
        global.HHStore.addToCart(id);
        quickAddBtn.classList.add('is-added');
        const label = quickAddBtn.querySelector('span');
        const origText = label ? label.textContent : 'Quick Add';
        if (label) label.textContent = 'Added to Bag';
        showToast(`${product.name} added to your bag`);
        setTimeout(() => {
          quickAddBtn.classList.remove('is-added');
          if (label) label.textContent = origText;
        }, 1200);
        return;
      }

      const wishBtn = e.target.closest('[data-wishlist-toggle]');
      if (wishBtn) {
        const id = wishBtn.getAttribute('data-wishlist-toggle');
        const added = global.HHStore.toggleWishlist(id);
        wishBtn.classList.remove('is-pop');
        void wishBtn.offsetWidth;
        wishBtn.classList.add('is-pop');
        const product = global.HHData.getProductById(id);
        showToast(added ? `${product.name} saved to wishlist` : `Removed from wishlist`);
        return;
      }

      const moveBtn = e.target.closest('[data-move-to-bag]');
      if (moveBtn) {
        const id = moveBtn.getAttribute('data-move-to-bag');
        global.HHStore.addToCart(id);
        global.HHStore.toggleWishlist(id);
        openCartDrawer();
        showToast('Moved to your shopping bag');
        return;
      }

      const incBtn = e.target.closest('[data-cart-inc]');
      if (incBtn) {
        global.HHStore.updateQuantity(parseInt(incBtn.getAttribute('data-cart-inc'), 10), 1);
        return;
      }

      const decBtn = e.target.closest('[data-cart-dec]');
      if (decBtn) {
        global.HHStore.updateQuantity(parseInt(decBtn.getAttribute('data-cart-dec'), 10), -1);
        return;
      }

      const remBtn = e.target.closest('[data-cart-remove]');
      if (remBtn) {
        global.HHStore.removeCartItem(parseInt(remBtn.getAttribute('data-cart-remove'), 10));
      }
    });

    global.HHStore.subscribe(syncStoreUI);
  }

  /* ------------------------------------------------------------------------
   * Preloader & GSAP ScrollTrigger Animations
   * ------------------------------------------------------------------------ */
  function hidePreloader() {
    const loader = document.getElementById('page-loader');
    if (loader) {
      loader.classList.add('is-hidden');
    }
  }

  function initScrollAnimations() {
    if (prefersReducedMotion() || !global.gsap) {
      hidePreloader();
      return;
    }

    if (global.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    // Hero Timeline (when present on homepage)
    const heroFrame = document.querySelector('.hero-frame');
    if (heroFrame) {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .fromTo(
          '.hero-media',
          { clipPath: 'inset(6% 4% 6% 4% round 28px)', scale: 1.07, opacity: 0.7 },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1, opacity: 1, duration: 1.15 }
        )
        .from('.hero-eyebrow', { y: 18, opacity: 0, duration: 0.65 }, '-=0.68')
        .from('.hero-title', { y: 28, opacity: 0, duration: 0.8 }, '-=0.45')
        .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.7 }, '-=0.52')
        .from('.hero-desc', { y: 18, opacity: 0, duration: 0.65 }, '-=0.48')
        .from('.hero-ctas > *', { y: 16, opacity: 0, stagger: 0.12, duration: 0.6 }, '-=0.42');

      if (global.ScrollTrigger) {
        gsap.to('.hero-media', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-frame',
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }
    }

    // Section Fade-Up Reveals
    if (global.ScrollTrigger) {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true
          }
        });
      });

      gsap.utils.toArray('[data-stagger-grid]').forEach((grid) => {
        const items = grid.children;
        if (!items || items.length === 0) return;
        gsap.from(items, {
          y: 24,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            once: true
          }
        });
      });
    }

    hidePreloader();
  }

  global.HHUI = {
    renderChrome,
    renderProductCard,
    openCartDrawer,
    closeCartDrawer,
    showToast,
    refreshIcons,
    initScrollAnimations,
    hidePreloader
  };
})(window);
