/**
 * script.js — Anaimalai Nature Safari
 * Handles Nav toggle, sticky header, active state highlighting,
 * scroll fade-in, form validation, and lightbox.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initStickyHeader();
  initActiveNav();
  initLightbox();
  initFormValidation();
  initSmoothScroll();
});

/* ─── 1. Navigation Menu ─── */
function initNav() {
  const toggle = document.getElementById('navToggle');
  const menu   = document.getElementById('navMenu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
  });

  // Close nav on click outside
  document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove('open');
      toggle.classList.remove('open');
    }
  });
}

/* ─── 2. Sticky Header ─── */
function initStickyHeader() {
  const header = document.querySelector('.main-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

/* ─── 3. Active Link State ─── */
function initActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href') || '';
    const linkPage = href.split('/').pop();
    if (linkPage === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/* ─── 4. Lightbox (Gallery Page) ─── */
function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const closeBtn    = lightbox.querySelector('.lightbox-close');
  const prevBtn     = lightbox.querySelector('.lightbox-prev');
  const nextBtn     = lightbox.querySelector('.lightbox-next');
  
  const items = [...document.querySelectorAll('.gallery-photo-card')];
  let currentIndex = 0;

  items.forEach((item, index) => {
    item.addEventListener('click', () => {
      currentIndex = index;
      openLightbox(item.querySelector('img'));
    });
  });

  function openLightbox(img) {
    if (!img) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  function navigate(direction) {
    currentIndex = (currentIndex + direction + items.length) % items.length;
    const nextImg = items[currentIndex].querySelector('img');
    if (nextImg) {
      lightboxImg.style.opacity = '0';
      setTimeout(() => {
        lightboxImg.src = nextImg.src;
        lightboxImg.alt = nextImg.alt;
        lightboxImg.style.opacity = '1';
      }, 150);
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn)  prevBtn.addEventListener('click', () => navigate(-1));
  if (nextBtn)  nextBtn.addEventListener('click', () => navigate(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });
}

/* ─── 5. Form Validation ─── */
function initFormValidation() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Reset previous error indicators
    form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    form.querySelectorAll('.form-error-msg').forEach(el => el.classList.remove('show'));

    // Validation definitions
    const validations = [
      {
        id: 'fullName',
        errorMsg: 'Please enter your full name.',
        test: (val) => val.trim().length >= 2
      },
      {
        id: 'email',
        errorMsg: 'Please enter a valid email address.',
        test: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
      },
      {
        id: 'phone',
        errorMsg: 'Please enter a valid phone number.',
        test: (val) => /^[0-9+\s\-()]{7,15}$/.test(val.trim())
      },
      {
        id: 'message',
        errorMsg: 'Please enter your message.',
        test: (val) => val.trim().length >= 5
      }
    ];

    validations.forEach(field => {
      const input = document.getElementById(field.id);
      if (!input) return;
      const errorLabel = document.getElementById(`${field.id}-error`);
      
      if (!field.test(input.value)) {
        input.classList.add('error');
        if (errorLabel) {
          errorLabel.textContent = field.errorMsg;
          errorLabel.classList.add('show');
        }
        isValid = false;
      }
    });

    if (isValid) {
      const successToast = document.getElementById('formSuccess');
      if (successToast) {
        successToast.classList.add('show');
        form.reset();
        setTimeout(() => successToast.classList.remove('show'), 5000);
      }
    }
  });

  // Clear errors on input change
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('input', () => {
      input.classList.remove('error');
      const errorLabel = document.getElementById(`${input.id}-error`);
      if (errorLabel) errorLabel.classList.remove('show');
    });
  });
}

/* ─── 6. Smooth Scroll ─── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });
}
