const navLinks = document.querySelectorAll('.nav-links a, .cta, .hero-actions a, .card-link');
const hero = document.getElementById('hero');
const yearEl = document.getElementById('year');

// Smooth scrolling
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href');
    if (targetId?.startsWith('#')) {
      e.preventDefault();
      document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Hero slider / background rotator
const heroImages = [
  'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1584367369853-8d2a7c99d0ae?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1586769852836-bc069f19e1b6?auto=format&fit=crop&w=1600&q=80'
];
let heroIndex = 0;

const rotateHero = () => {
  heroIndex = (heroIndex + 1) % heroImages.length;
  hero.style.transition = 'background-image 1.2s ease-in-out';
  hero.style.backgroundImage = `url('${heroImages[heroIndex]}')`;
};

setInterval(rotateHero, 6000);

// Scroll-triggered fade-in animation
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll('.section, .card, .category-card, .why-card').forEach(el => observer.observe(el));

// Form validation
const form = document.querySelector('.contact-form');
const fields = ['name', 'phone', 'message'];

const validators = {
  name: value => value.trim().length >= 3 || 'Please enter your full name.',
  phone: value => /^\d{10}$/.test(value.trim()) || 'Enter a valid 10-digit phone number.',
  message: value => value.trim().length >= 10 || 'Message should be at least 10 characters.'
};

form?.addEventListener('submit', e => {
  e.preventDefault();
  let valid = true;

  fields.forEach(field => {
    const input = form.elements[field];
    const errorEl = form.querySelector(`[data-error-for="${field}"]`);
    const result = validators[field](input.value);

    if (result !== true) {
      errorEl.textContent = result;
      input.classList.add('invalid');
      valid = false;
    } else {
      errorEl.textContent = '';
      input.classList.remove('invalid');
    }
  });

  if (valid) {
    form.reset();
    alert('Thank you! We have received your message.');
  }
});

// Footer year
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

