/**
 * H&H Boutique — Homepage Sections & Interactions
 */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    window.HHUI.renderChrome({ isHome: true, activePage: 'home' });

    renderCategories();
    renderNewArrivals();
    renderBestSellers();
    renderInstagram();
    initTestimonials();
    initNewsletter();

    window.HHUI.refreshIcons();
    window.HHUI.initScrollAnimations();
  });

  function renderCategories() {
    const grid = document.getElementById('categories-grid');
    if (!grid) return;

    // Asymmetric editorial spans on lg (12-column grid)
    const spanMap = [
      'col-span-2 lg:col-span-6 aspect-[16/11] lg:aspect-[6/5]',
      'col-span-1 lg:col-span-3 aspect-[3/4]',
      'col-span-1 lg:col-span-3 aspect-[3/4]',
      'col-span-1 lg:col-span-3 aspect-[3/4]',
      'col-span-1 lg:col-span-6 aspect-[3/4] lg:aspect-[6/5]',
      'col-span-2 lg:col-span-3 aspect-[16/10] lg:aspect-[3/4]'
    ];

    grid.innerHTML = window.HHData.CATEGORIES.map((cat, index) => {
      const spanClass = spanMap[index] || 'col-span-1 lg:col-span-4 aspect-[3/4]';
      return `
        <a
          href="shop.html?category=${encodeURIComponent(cat.id)}"
          class="category-card ${spanClass} group block"
        >
          <img src="${cat.image}" alt="${cat.name}" loading="lazy" />
          <div class="category-overlay"></div>
          <div class="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-3 text-ivory">
            <div>
              <h3 class="font-serif text-2xl sm:text-3xl font-medium tracking-wide">${cat.name}</h3>
              <p class="hidden sm:block text-xs text-champagne/90 mt-1">${cat.subtitle}</p>
            </div>
            <span class="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-champagne group-hover:text-white transition-colors shrink-0">
              <span>Explore</span>
              <i data-lucide="arrow-up-right" class="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
            </span>
          </div>
        </a>
      `;
    }).join('');
  }

  function renderNewArrivals() {
    const grid = document.getElementById('new-arrivals-grid');
    if (!grid) return;
    const items = window.HHData.PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8);
    grid.innerHTML = items.map((p) => window.HHUI.renderProductCard(p)).join('');
  }

  function renderBestSellers() {
    const grid = document.getElementById('best-sellers-grid');
    if (!grid) return;
    const items = window.HHData.PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
    grid.innerHTML = items.map((p) => window.HHUI.renderProductCard(p)).join('');
  }

  function renderInstagram() {
    const grid = document.getElementById('instagram-grid');
    if (!grid) return;
    grid.innerHTML = window.HHData.INSTAGRAM_POSTS.map(
      (post) => `
        <a href="shop.html" class="ig-tile group block" aria-label="${post.caption}">
          <img src="${post.image}" alt="${post.caption}" decoding="async" />
          <div class="ig-tile-overlay">
            <div class="flex flex-col items-center gap-1.5 px-3 text-center">
              <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              <span class="text-[11px] uppercase tracking-[0.18em]">Shop Look</span>
            </div>
          </div>
        </a>
      `
    ).join('');
  }

  function initTestimonials() {
    const items = window.HHData.TESTIMONIALS;
    const starsEl = document.getElementById('testimonial-stars');
    const quoteEl = document.getElementById('testimonial-quote');
    const authorEl = document.getElementById('testimonial-author');
    const itemEl = document.getElementById('testimonial-item');
    const dotsEl = document.getElementById('testimonial-dots');
    const prevBtn = document.getElementById('testimonial-prev');
    const nextBtn = document.getElementById('testimonial-next');
    if (!quoteEl || !items.length) return;

    let current = 0;

    function show(index, animate = true) {
      current = (index + items.length) % items.length;
      const t = items[current];

      const updateContent = () => {
        starsEl.innerHTML = Array.from({ length: t.rating })
          .map(() => '<i data-lucide="star" class="w-4 h-4 fill-current"></i>')
          .join('');
        quoteEl.textContent = `“${t.quote}”`;
        authorEl.textContent = `${t.name} — ${t.location}`;
        itemEl.textContent = `Verified Client · ${t.item}`;

        dotsEl.innerHTML = items
          .map(
            (_, idx) => `
            <button
              type="button"
              data-dot="${idx}"
              aria-label="Testimonial ${idx + 1}"
              class="h-2 rounded-full transition-all ${idx === current ? 'w-6 bg-gold' : 'w-2 bg-espresso/20'}"
            ></button>`
          )
          .join('');

        window.HHUI.refreshIcons();
      };

      if (animate && window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.to([quoteEl, authorEl, itemEl], {
          opacity: 0,
          y: 6,
          duration: 0.18,
          onComplete: () => {
            updateContent();
            gsap.to([quoteEl, authorEl, itemEl], { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' });
          }
        });
      } else {
        updateContent();
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', () => show(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => show(current + 1));
    if (dotsEl) {
      dotsEl.addEventListener('click', (e) => {
        const dot = e.target.closest('[data-dot]');
        if (dot) show(parseInt(dot.getAttribute('data-dot'), 10));
      });
    }

    show(0, false);
  }

  function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const feedback = document.getElementById('newsletter-feedback');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      if (!email) return;
      feedback.textContent = `Welcome to the H&H Private List. Your invitation has been registered for ${email} (demo mode).`;
      feedback.classList.remove('hidden');
      emailInput.value = '';
      window.HHUI.showToast('Subscribed to H&H Boutique updates');
    });
  }
})();
