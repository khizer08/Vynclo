// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('#nav-menu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Year in footer
const yearEl = document.querySelector('#year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Reveal on scroll using IntersectionObserver
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
revealEls.forEach(el => observer.observe(el));

// Testimonials slider
const slider = document.querySelector('.slider');
if (slider) {
  const track = slider.querySelector('.slider-track');
  const slides = Array.from(slider.querySelectorAll('.slide'));
  const prevBtn = slider.querySelector('.prev');
  const nextBtn = slider.querySelector('.next');
  let index = 0;
  let autoplayId = null;

  function update() {
    const offset = -index * 100;
    track.style.transform = `translateX(${offset}%)`;
  }

  function go(delta) {
    index = (index + delta + slides.length) % slides.length;
    update();
  }

  prevBtn?.addEventListener('click', () => go(-1));
  nextBtn?.addEventListener('click', () => go(1));

  function startAutoplay() {
    if (autoplayId) return;
    autoplayId = setInterval(() => go(1), 5000);
  }
  function stopAutoplay() {
    if (!autoplayId) return;
    clearInterval(autoplayId);
    autoplayId = null;
  }

  const useAutoplay = slider.getAttribute('data-autoplay') === 'true';
  if (useAutoplay) startAutoplay();
  slider.addEventListener('mouseenter', stopAutoplay);
  slider.addEventListener('mouseleave', () => useAutoplay && startAutoplay());
}

// Simple form validation + fake submit
const form = document.querySelector('.contact-form');
if (form) {
  const statusEl = form.querySelector('.form-status');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.textContent = '';

    const nameInput = form.querySelector('#name');
    const emailInput = form.querySelector('#email');
    const messageInput = form.querySelector('#message');

    const fields = [nameInput, emailInput, messageInput];
    let valid = true;
    fields.forEach(field => {
      const errorEl = field.parentElement.querySelector('.error');
      if (!field.value.trim()) {
        errorEl.textContent = 'This field is required';
        valid = false;
      } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        errorEl.textContent = 'Enter a valid email';
        valid = false;
      } else {
        errorEl.textContent = '';
      }
    });

    if (!valid) {
      statusEl.textContent = 'Please fix the errors and try again.';
      return;
    }

    // Simulate submit
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';
    await new Promise(r => setTimeout(r, 1000));
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
    statusEl.textContent = 'Thanks! We will get back to you shortly.';
    form.reset();
  });
}


