import { BUSINESS_INFO, MENU_CATEGORIES, MENU_ITEMS } from './menu-data.js';

const state = {
  activeCategory: 'todos',
  searchQuery: '',
  cart: new Map(),
  note: '',
  lightboxIndex: 0
};

const galleryItems = [
  { src: 'assets/images/hero-plaza.jpg', alt: 'Mesa al aire libre en La Placita con tacos, salsas y café frío', caption: 'Mesa compartida en la plaza' },
  { src: 'assets/images/desayunos-cafe.jpg', alt: 'Chilaquiles verdes, huevos rancheros y latte de barra de café', caption: 'Desayunos desde las 7:00 a.m.' },
  { src: 'assets/images/tacos-cortes.jpg', alt: 'Tacos de arrachera en tortilla de maíz con salsa de molcajete', caption: 'Tacos y cortes en plato' },
  { src: 'assets/images/hamburguesas-alitas.jpg', alt: 'Hamburguesa artesanal con aguacate, tocino, papas y alitas glaseadas', caption: 'Hamburguesas, alitas y snacks' },
  { src: 'assets/images/experiencia-plaza.jpg', alt: 'Vista general de la plaza gastronómica al aire libre con mesas picnic', caption: 'Plaza abierta en forma de L' }
];

const storyVisuals = [
  { src: 'assets/images/experiencia-plaza.jpg', caption: 'Puestos fijos dispuestos en L alrededor de mesas tipo picnic al aire libre.' },
  { src: 'assets/images/hero-plaza.jpg', caption: 'Desayunos desde las 7:00 a.m., antojitos, cortes, hamburguesas y barra de café.' },
  { src: 'assets/images/desayunos-cafe.jpg', caption: 'Estacionamiento gratuito amplio y área infantil con brincolín para venir en familia.' }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initScrollSpy();
  initMobileNav();
  initLiveStatus();
  initMenu();
  initMomentJumpLinks();
  initCartModal();
  initScrollytelling();
  initGalleryLightbox();
  initRevealAnimations();
  initHeroParallax();
});

function initHeaderScroll() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initScrollSpy() {
  const navLinks = document.querySelectorAll('.nav-desktop .nav-link');
  const sections = ['momentos', 'menu', 'experiencia', 'galeria', 'ubicacion']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!navLinks.length || !sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const targetHref = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === targetHref);
          });
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function initMobileNav() {
  const toggleBtn = document.getElementById('menu-toggle');
  const closeBtn = document.getElementById('mobile-nav-close');
  const drawer = document.getElementById('mobile-nav');
  if (!toggleBtn || !closeBtn || !drawer) return;

  const openDrawer = () => {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  toggleBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
      closeDrawer();
      toggleBtn.focus();
    }
  });
}

function initLiveStatus() {
  const pillText = document.getElementById('live-status-text');
  const pillDot = document.getElementById('live-status-dot');
  if (!pillText || !pillDot) return;

  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Chihuahua',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === 'weekday')?.value;
    const hour = Number(parts.find((p) => p.type === 'hour')?.value || 0);
    const minute = Number(parts.find((p) => p.type === 'minute')?.value || 0);
    const totalMinutes = hour * 60 + minute;

    let isOpen = false;
    let statusMessage = '';

    if (weekday === 'Mon') {
      isOpen = false;
      statusMessage = 'Cerrado los lunes · Abrimos martes 7:00 a.m.';
    } else if (weekday === 'Sun') {
      isOpen = totalMinutes >= 7 * 60 && totalMinutes < 16 * 60 + 30;
      statusMessage = isOpen ? 'Abierto ahora · Hoy hasta 4:30 p.m.' : 'Cerrado ahora · Domingos 7:00 a.m. – 4:30 p.m.';
    } else {
      isOpen = totalMinutes >= 7 * 60 && totalMinutes < 22 * 60;
      statusMessage = isOpen ? 'Abierto ahora · Hoy hasta 10:00 p.m.' : 'Cerrado ahora · Mar–Sáb 7:00 a.m. – 10:00 p.m.';
    }

    pillText.textContent = statusMessage;
    pillDot.classList.toggle('is-closed', !isOpen);
  } catch {
    pillText.textContent = 'Martes a Sábado 7:00 a.m. – 10:00 p.m.';
  }
}

function selectMenuCategory(catId) {
  const tabsContainer = document.getElementById('category-tabs');
  const grid = document.getElementById('menu-grid');
  if (!tabsContainer || !grid) return;

  state.activeCategory = catId;
  tabsContainer.querySelectorAll('.tab-btn').forEach((b) => {
    const active = b.dataset.category === catId;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
    if (active) {
      b.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  });
  renderMenu(grid);
}

function initMomentJumpLinks() {
  document.querySelectorAll('[data-jump-category]').forEach((link) => {
    link.addEventListener('click', () => {
      const cat = link.dataset.jumpCategory;
      if (cat) selectMenuCategory(cat);
    });
  });
}

function initMenu() {
  const tabsContainer = document.getElementById('category-tabs');
  const grid = document.getElementById('menu-grid');
  const searchInput = document.getElementById('menu-search');
  if (!tabsContainer || !grid || !searchInput) return;

  MENU_CATEGORIES.forEach((cat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `tab-btn${cat.id === state.activeCategory ? ' is-active' : ''}`;
    btn.textContent = cat.label;
    btn.dataset.category = cat.id;
    btn.setAttribute('aria-pressed', cat.id === state.activeCategory ? 'true' : 'false');
    btn.addEventListener('click', () => selectMenuCategory(cat.id));
    tabsContainer.appendChild(btn);
  });

  searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    renderMenu(grid);
  });

  grid.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.btn-add');
    if (!addBtn) return;
    const itemId = addBtn.dataset.itemId;
    const item = MENU_ITEMS.find((i) => i.id === itemId);
    if (!item) return;

    const current = state.cart.get(itemId) || { item, qty: 0 };
    current.qty += 1;
    state.cart.set(itemId, current);
    updateOrderBar();

    addBtn.textContent = '✓ Agregado';
    addBtn.classList.add('is-added');
    setTimeout(() => {
      addBtn.textContent = '+ Agregar';
      addBtn.classList.remove('is-added');
    }, 900);
  });

  renderMenu(grid);
}

function renderMenu(grid) {
  const countEl = document.getElementById('menu-count');
  const filtered = MENU_ITEMS.filter((item) => {
    const matchCategory = state.activeCategory === 'todos' || item.category === state.activeCategory;
    const matchQuery =
      !state.searchQuery ||
      item.name.toLowerCase().includes(state.searchQuery) ||
      item.description.toLowerCase().includes(state.searchQuery);
    return matchCategory && matchQuery;
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} ${filtered.length === 1 ? 'platillo' : 'platillos'}`;
  }

  grid.innerHTML = '';
  if (filtered.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'menu-empty';
    empty.textContent = 'No encontramos platillos con esa búsqueda. Intenta con otro ingrediente o categoría.';
    grid.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  filtered.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'menu-item';

    const priceHtml =
      item.price !== null
        ? `<span class="menu-item-price">$${item.price}.00 MXN</span>`
        : `<span class="menu-item-price is-tbd">Precio por confirmar</span>`;

    card.innerHTML = `
      <div class="menu-item-info">
        <div class="menu-item-title-row">
          <h3 class="menu-item-name">${escapeHtml(item.name)}</h3>
          ${item.popular ? '<span class="badge-popular">Popular</span>' : ''}
        </div>
        <p class="menu-item-desc">${escapeHtml(item.description)}</p>
      </div>
      <div class="menu-item-side">
        ${priceHtml}
        <button type="button" class="btn-add" data-item-id="${escapeHtml(item.id)}" aria-label="Agregar ${escapeHtml(item.name)} al pedido por WhatsApp">+ Agregar</button>
      </div>
    `;
    fragment.appendChild(card);
  });
  grid.appendChild(fragment);
}

function updateOrderBar() {
  const bar = document.getElementById('order-bar');
  const countEl = document.getElementById('order-bar-count');
  if (!bar || !countEl) return;

  let totalQty = 0;
  state.cart.forEach((entry) => {
    totalQty += entry.qty;
  });

  if (totalQty > 0) {
    countEl.textContent = `${totalQty} ${totalQty === 1 ? 'platillo' : 'platillos'} en tu pedido`;
    bar.classList.add('is-visible');
  } else {
    bar.classList.remove('is-visible');
  }
}

function initCartModal() {
  const openBtn = document.getElementById('open-cart-btn');
  const modal = document.getElementById('cart-modal');
  const closeBtn = document.getElementById('close-cart-btn');
  const listEl = document.getElementById('cart-list');
  const totalEl = document.getElementById('cart-total');
  const noteInput = document.getElementById('cart-note');
  const sendWaBtn = document.getElementById('send-whatsapp-btn');

  if (!openBtn || !modal || !closeBtn || !listEl || !totalEl || !noteInput || !sendWaBtn) return;

  const renderCart = () => {
    listEl.innerHTML = '';
    let knownTotal = 0;
    let hasTbd = false;

    if (state.cart.size === 0) {
      listEl.innerHTML = '<p style="color:var(--text-secondary);margin:0;">Tu lista está vacía. Agrega platillos del menú para enviar tu consulta por WhatsApp.</p>';
      totalEl.textContent = '';
      return;
    }

    state.cart.forEach(({ item, qty }, id) => {
      if (item.price !== null) {
        knownTotal += item.price * qty;
      } else {
        hasTbd = true;
      }

      const row = document.createElement('div');
      row.className = 'cart-row';
      row.innerHTML = `
        <div>
          <strong>${escapeHtml(item.name)}</strong>
          <div style="font-size:0.8125rem;color:var(--text-secondary);">
            ${item.price !== null ? `$${item.price * qty}.00 MXN` : 'Precio por confirmar'}
          </div>
        </div>
        <div class="qty-controls">
          <button type="button" class="qty-btn" data-action="dec" data-id="${escapeHtml(id)}" aria-label="Restar ${escapeHtml(item.name)}">-</button>
          <span>${qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-id="${escapeHtml(id)}" aria-label="Sumar ${escapeHtml(item.name)}">+</button>
        </div>
      `;
      listEl.appendChild(row);
    });

    totalEl.textContent = hasTbd
      ? `Subtotal estimado: $${knownTotal}.00 MXN (+ platillos por confirmar)`
      : `Subtotal estimado: $${knownTotal}.00 MXN`;
  };

  openBtn.addEventListener('click', () => {
    renderCart();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  });

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  listEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;
    const id = btn.dataset.id;
    const entry = state.cart.get(id);
    if (!entry) return;

    if (btn.dataset.action === 'inc') {
      entry.qty += 1;
    } else {
      entry.qty -= 1;
      if (entry.qty <= 0) state.cart.delete(id);
    }
    updateOrderBar();
    renderCart();
  });

  noteInput.addEventListener('input', (e) => {
    state.note = e.target.value;
  });

  sendWaBtn.addEventListener('click', () => {
    const lines = ['Hola La Placita, me gustaría consultar / pedir:'];
    state.cart.forEach(({ item, qty }) => {
      const priceLabel = item.price !== null ? `($${item.price * qty} MXN)` : '(precio por confirmar)';
      lines.push(`• ${qty}x ${escapeHtml(item.name)} ${priceLabel}`);
    });
    if (state.note.trim()) {
      lines.push(`Nota: ${state.note.trim()}`);
    }
    const url = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });
}

function initScrollytelling() {
  const steps = document.querySelectorAll('.story-step');
  const visualImg = document.getElementById('scrolly-img');
  const visualCaption = document.getElementById('scrolly-caption');
  const progressFill = document.getElementById('scrolly-progress-fill');
  if (!steps.length || !visualImg || !visualCaption) return;

  const activateStep = (index) => {
    steps.forEach((step, idx) => step.classList.toggle('is-active', idx === index));
    if (progressFill) {
      progressFill.style.height = `${((index + 1) / steps.length) * 100}%`;
    }
    const data = storyVisuals[index] || storyVisuals[0];
    if (visualImg.getAttribute('src') !== data.src) {
      visualImg.style.opacity = '0.6';
      visualImg.setAttribute('src', data.src);
      setTimeout(() => {
        visualImg.style.opacity = '1';
      }, 120);
    }
    visualCaption.textContent = data.caption;
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.step || 0);
            activateStep(idx);
          }
        });
      },
      { rootMargin: '-35% 0px -35% 0px', threshold: 0.1 }
    );
    steps.forEach((step) => observer.observe(step));
  }

  steps.forEach((step, idx) => {
    step.addEventListener('click', () => activateStep(idx));
  });
}

function initGalleryLightbox() {
  const buttons = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('lightbox-modal');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  const imgEl = document.getElementById('lightbox-img');
  const capEl = document.getElementById('lightbox-caption');

  if (!buttons.length || !modal || !closeBtn || !prevBtn || !nextBtn || !imgEl || !capEl) return;

  const showImage = (index) => {
    state.lightboxIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[state.lightboxIndex];
    imgEl.src = item.src;
    imgEl.alt = item.alt;
    capEl.textContent = item.caption;
  };

  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      showImage(idx);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  closeBtn.addEventListener('click', closeModal);
  prevBtn.addEventListener('click', () => showImage(state.lightboxIndex - 1));
  nextBtn.addEventListener('click', () => showImage(state.lightboxIndex + 1));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') showImage(state.lightboxIndex - 1);
    if (e.key === 'ArrowRight') showImage(state.lightboxIndex + 1);
  });
}

function initRevealAnimations() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

function initHeroParallax() {
  const heroImg = document.getElementById('hero-bg-img');
  if (!heroImg) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      if (y < 900) {
        heroImg.style.transform = `scale(1.03) translateY(${y * 0.14}px)`;
      }
    },
    { passive: true }
  );
}
