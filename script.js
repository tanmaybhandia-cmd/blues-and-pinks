// Blues & Pinks - student project scripts

// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Reveal-on-scroll animation
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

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
    if (show) visible++;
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

if (searchInput) {
  searchInput.addEventListener('input', applyFilters);
}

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
