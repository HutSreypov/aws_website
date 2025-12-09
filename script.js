const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const modal = document.getElementById('productModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalClose = document.querySelector('.modal-close');
const productButtons = document.querySelectorAll('.product-card .btn');
const testimonials = document.querySelectorAll('.testimonial');
const contactForm = document.getElementById('cakeForm');
const feedback = document.querySelector('.form-feedback');
const yearSpan = document.getElementById('year');
const animateItems = document.querySelectorAll('[data-animate]');
const filterPills = document.querySelectorAll('.filter-pill');
const cards = document.querySelectorAll('.product-card');

const descriptions = {
  'Confetti Jubilee': 'Vanilla funfetti layers filled with Swiss meringue buttercream and rainbow sprinkles.',
  'Strawberry Fraisier': 'Génoise sponge, mousseline cream, and fresh strawberries glazed to a mirror shine.',
  'Mocha Truffle Slice': 'Dark chocolate sponge, espresso ganache, and cocoa nib crunch with piped rosettes.',
  'Skyline Rainbow': 'Six pastel vanilla sponges stacked with vanilla bean buttercream and confetti shards.',
  'Café Caramel Torte': 'Brown butter sponge brushed with espresso syrup and finished with salted caramel buttercream.',
  'Petal Pink Velvet': 'Blush velvet cake, rosewater cream cheese frosting, and strawberry shards.'
};

const modalState = { lastFocus: null };

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

productButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const product = button.dataset.product;
    modalTitle.textContent = product;
    modalDescription.textContent = descriptions[product];
    modalState.lastFocus = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    modal.setAttribute('aria-modal', 'true');
    modalClose.focus();
  });
});

filterPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    filterPills.forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    const filter = pill.dataset.filter;
    cards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !match);
    });
  });
});

modalClose.addEventListener('click', () => closeModal());
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal.classList.contains('open')) {
    closeModal();
  }
});

const closeModal = () => {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  modal.setAttribute('aria-modal', 'false');
  modalState.lastFocus?.focus();
};

let currentTestimonial = 0;
setInterval(() => {
  testimonials[currentTestimonial].classList.remove('active');
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  testimonials[currentTestimonial].classList.add('active');
}, 4000);

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  feedback.textContent = 'Thank you! We will get back within 24 hours.';
  contactForm.reset();
});

yearSpan.textContent = new Date().getFullYear();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);

animateItems.forEach((item) => {
  item.style.animationPlayState = 'paused';
  observer.observe(item);
});
