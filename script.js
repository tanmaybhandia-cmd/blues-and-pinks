// Blues & Pinks scripts

// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => navLinks.classList.toggle('open'));
}

// Scroll animations
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Tag elements so they animate in on scroll (done here so the pages still work without JS)
function tag(selector, cls, stagger, group) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add(...cls.split(' '));
    if (stagger) el.style.setProperty('--d', ((i % (group || 4)) * stagger).toFixed(2) + 's');
  });
}
tag('.section-title, .eyebrow:not(.pop), .lead, .split p, .page-hero + section h2', 'reveal');
tag('.grid.cols-4 .aisle', 'reveal', 0.12);
tag('.stats > div', 'reveal', 0.1);
tag('.tl-item', 'reveal rv-left', 0.1);
tag('.split > div:first-child', 'reveal rv-left');
tag('.story-stack, .about-photos', 'reveal rv-right');
tag('.contact-grid > *:first-child', 'reveal rv-left');
tag('.contact-grid > *:last-child', 'reveal rv-right');
tag('.map-frame', 'reveal');
tag('.filter-bar', 'reveal');
tag('.product-card', 'reveal', 0.08, 4);
tag('.footer-grid > div', 'reveal rv-fade', 0.12, 3);
tag('.aisle-img, .story-photo, .store-gallery figure', 'rv-img', 0.1, 3);

// Scroll line, sticky header, parallax
const line = document.createElement('div');
line.className = 'scroll-line';
document.body.appendChild(line);
const header = document.querySelector('.site-header');
const parallaxImgs = document.querySelectorAll('.hero-art .photo img, .about-collage .photo img');
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  line.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
  if (header) header.classList.toggle('scrolled', y > 10);
  if (!reduceMotion) {
    parallaxImgs.forEach((img, i) => {
      img.style.setProperty('--py', (y * (i % 2 ? -0.05 : 0.08)).toFixed(1) + 'px');
    });
  }
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
onScroll();

// Reveal-on-scroll animation
const revealEls = document.querySelectorAll('.reveal, .rv-img');
if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  revealEls.forEach((el) => { if (!el.classList.contains('visible')) observer.observe(el); });
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// Count-up numbers
document.querySelectorAll('.count').forEach((el) => {
  const to = parseInt(el.dataset.to, 10);
  if (!to || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(el);
      let n = 0;
      const step = Math.max(1, Math.round(to / 24));
      const t = setInterval(() => {
        n = Math.min(to, n + step);
        el.textContent = n;
        if (n >= to) clearInterval(t);
      }, 40);
    });
  }, { threshold: 0.6 });
  el.textContent = '0';
  io.observe(el);
});

// Product catalogue: category filter + search
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('productSearch');
const productCards = document.querySelectorAll('.product-card');
const noResults = document.getElementById('noResults');
let activeFilter = 'all';

function applyFilters() {
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
  let visible = 0;
  productCards.forEach((card) => {
    const inCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    const inSearch = query === '' || card.textContent.toLowerCase().includes(query);
    const show = inCategory && inSearch;
    card.style.display = show ? '' : 'none';
    if (show) {
      visible++;
      card.style.animation = 'none';
      void card.offsetWidth;
      card.style.animation = '';
    }
  });
  if (noResults) noResults.style.display = visible === 0 ? 'block' : 'none';
}

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    applyFilters();
  });
});

if (searchInput) searchInput.addEventListener('input', applyFilters);

// Contact form: front-end demo only, never actually submits anywhere
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
if (contactForm && formSuccess) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formSuccess.style.display = 'block';
    contactForm.reset();
  });
}

// Heavier scroll motion: scroll-linked parallax on photos, cards and headings
(function () {
  if (reduceMotion) return;
  const imgs = Array.from(document.querySelectorAll('.rv-img img'));
  const cards = Array.from(document.querySelectorAll('.grid.cols-4 .aisle'));
  const titles = Array.from(document.querySelectorAll('.section-title'));
  const heroText = document.querySelector('.hero-grid > div:first-child');
  const heroImgs = Array.from(document.querySelectorAll('.hero-art .photo img, .about-collage .photo img'));
  const clamp = (v, m) => Math.max(-m, Math.min(m, v));
  let t = false;
  function frame() {
    const vh = window.innerHeight, y = window.scrollY;
    imgs.forEach((im) => {
      if (heroImgs.includes(im)) return;
      const r = im.parentElement.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      im.style.setProperty('--py', clamp(((r.top + r.height / 2) - vh / 2) * -0.14, 24).toFixed(1) + 'px');
    });
    heroImgs.forEach((im, i) => {
      im.style.setProperty('--py', clamp(y * (i % 2 ? -0.16 : 0.2), 30).toFixed(1) + 'px');
    });
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      c.style.translate = '0 ' + clamp(((r.top + r.height / 2) - vh / 2) * (i % 2 ? -0.07 : 0.07), 22).toFixed(1) + 'px';
    });
    titles.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      el.style.translate = clamp(((r.top + r.height / 2) - vh / 2) * 0.1, 40).toFixed(1) + 'px 0';
    });
    if (heroText) { heroText.style.translate = '0 ' + Math.min(y * 0.25, 120).toFixed(1) + 'px'; heroText.style.opacity = Math.max(0.15, 1 - y / 700).toFixed(2); }
    t = false;
  }
  window.addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();
})();
