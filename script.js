// ===== Theme Toggle =====
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  setTheme(current === 'dark' ? 'light' : 'dark');
});

// ===== Sticky Navbar =====
const navbar = document.querySelector('.navbar');
const scrollTopBtn = document.querySelector('.scroll-top');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 60;
  navbar.classList.toggle('scrolled', scrolled);
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});

// ===== Scroll to Top =====
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== Mobile Menu =====
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
  const isOpen = mobileNav.classList.contains('open');
  hamburger.innerHTML = isOpen
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
});

// Close mobile nav on link click
mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    hamburger.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
  });
});

// ===== Scroll Animations =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

// ===== Active Nav Link =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// ===== Gallery Lightbox =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const galleryItems = document.querySelectorAll('.gallery-item');
let currentGalleryIndex = 0;

const galleryImages = [];
galleryItems.forEach((item, index) => {
  const img = item.querySelector('img');
  galleryImages.push({ src: img.src, alt: img.alt });
  item.addEventListener('click', () => {
    currentGalleryIndex = index;
    showLightbox(index);
  });
});

function showLightbox(index) {
  lightboxImg.src = galleryImages[index].src;
  lightboxImg.alt = galleryImages[index].alt;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.querySelector('.lightbox-prev').addEventListener('click', (e) => {
  e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
  showLightbox(currentGalleryIndex);
});

document.querySelector('.lightbox-next').addEventListener('click', (e) => {
  e.stopPropagation();
  currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
  showLightbox(currentGalleryIndex);
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
    showLightbox(currentGalleryIndex);
  }
  if (e.key === 'ArrowRight') {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
    showLightbox(currentGalleryIndex);
  }
});

// ===== Reviews Carousel Auto-Scroll =====
const carousel = document.querySelector('.reviews-carousel');
let isAutoScrolling = true;
let scrollInterval;

function startAutoScroll() {
  scrollInterval = setInterval(() => {
    if (!isAutoScrolling) return;
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    if (carousel.scrollLeft >= maxScroll - 10) {
      carousel.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      carousel.scrollBy({ left: 360, behavior: 'smooth' });
    }
  }, 4000);
}

carousel.addEventListener('mouseenter', () => { isAutoScrolling = false; });
carousel.addEventListener('mouseleave', () => { isAutoScrolling = true; });
startAutoScroll();

// ===== Form Validation =====
const form = document.getElementById('appointmentForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  let valid = true;

  // Clear previous errors
  form.querySelectorAll('.form-error').forEach(err => {
    err.style.display = 'none';
  });

  // Validate name
  const name = form.querySelector('#formName');
  if (!name.value.trim()) {
    showError(name, 'Please enter your name');
    valid = false;
  }

  // Validate phone
  const phone = form.querySelector('#formPhone');
  const phoneRegex = /^[+]?[\d\s-]{10,15}$/;
  if (!phoneRegex.test(phone.value.trim())) {
    showError(phone, 'Please enter a valid phone number');
    valid = false;
  }

  // Validate email
  const email = form.querySelector('#formEmail');
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email.value.trim() && !emailRegex.test(email.value.trim())) {
    showError(email, 'Please enter a valid email');
    valid = false;
  }

  if (valid) {
    form.style.display = 'none';
    formSuccess.style.display = 'block';
    setTimeout(() => {
      form.reset();
      form.style.display = 'block';
      formSuccess.style.display = 'none';
    }, 5000);
  }
});

function showError(input, message) {
  let errorEl = input.parentElement.querySelector('.form-error');
  if (!errorEl) {
    errorEl = document.createElement('span');
    errorEl.className = 'form-error';
    input.parentElement.appendChild(errorEl);
  }
  errorEl.textContent = message;
  errorEl.style.display = 'block';
}

// ===== Lazy Loading Images =====
if ('IntersectionObserver' in window) {
  const lazyImages = document.querySelectorAll('img[data-src]');
  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        imgObserver.unobserve(img);
      }
    });
  });
  lazyImages.forEach(img => imgObserver.observe(img));
}

// ===== Smooth scroll for CTA buttons (slower, elegant) =====
function smoothScrollTo(target, duration = 1200) {
  const targetEl = document.querySelector(target);
  if (!targetEl) return;
  const start = window.scrollY;
  const end = targetEl.getBoundingClientRect().top + window.scrollY - 80;
  const distance = end - start;
  let startTime = null;
  
  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }
  
  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, start + distance * easeInOutCubic(progress));
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href.length > 1) {
      e.preventDefault();
      smoothScrollTo(href, 1400);
    }
  });
});
