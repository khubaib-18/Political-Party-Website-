/**
 * AIMIM Political Party Website — script.js
 * Features: Sticky nav, hamburger menu, scroll reveal,
 *           news filter, contact form validation, scroll-to-top
 */

/* ================================================================
   1. DOM READY
================================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHamburger();
  initScrollReveal();
  initNewsFilter();
  initContactForm();
  initScrollToTop();
  initActiveNavLinks();
  initSmoothScrollLinks();
});


/* ================================================================
   2. STICKY NAVBAR — adds .scrolled class after 80px
================================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run immediately in case page loads mid-scroll
}


/* ================================================================
   3. HAMBURGER MENU
================================================================ */
function initHamburger() {
  const btn      = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (!btn || !navLinks) return;

  btn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  // Close on nav-link click (mobile UX)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}


/* ================================================================
   4. SCROLL REVEAL
   Adds .reveal class to elements, then observes them
================================================================ */
function initScrollReveal() {
  // Elements to animate on scroll
  const selectors = [
    '.about-card',
    '.leader-card',
    '.news-card',
    '.cta-card',
    '.gallery-item',
    '.info-block',
    '.section-header',
    '.leadership-msg',
    '.media-gallery',
    '.contact-form',
    '.contact-info',
  ];

  const elements = document.querySelectorAll(selectors.join(', '));

  elements.forEach((el, i) => {
    el.classList.add('reveal');
    // Stagger siblings within same parent
    const siblings = el.parentElement.querySelectorAll('.reveal');
    const sibIndex = Array.from(siblings).indexOf(el);
    if (sibIndex === 1) el.classList.add('reveal-delay-1');
    if (sibIndex === 2) el.classList.add('reveal-delay-2');
    if (sibIndex === 3) el.classList.add('reveal-delay-3');
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach(el => observer.observe(el));
}


/* ================================================================
   5. NEWS FILTER
================================================================ */
function initNewsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const newsCards  = document.querySelectorAll('.news-card');

  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      newsCards.forEach(card => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;

        if (show) {
          card.classList.remove('hidden');
          // Trigger reveal animation
          setTimeout(() => card.classList.add('revealed'), 50);
        } else {
          card.classList.add('hidden');
          card.classList.remove('revealed');
        }
      });
    });
  });
}


/* ================================================================
   6. CONTACT FORM VALIDATION
================================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    // Name
    const name  = document.getElementById('name');
    const nameErr = document.getElementById('nameError');
    if (!name.value.trim() || name.value.trim().length < 2) {
      nameErr.textContent = 'Please enter your full name.';
      name.style.borderColor = '#dc3545';
      isValid = false;
    } else {
      nameErr.textContent = '';
      name.style.borderColor = '';
    }

    // Email
    const email    = document.getElementById('email');
    const emailErr = document.getElementById('emailError');
    const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailReg.test(email.value)) {
      emailErr.textContent = 'Please enter a valid email address.';
      email.style.borderColor = '#dc3545';
      isValid = false;
    } else {
      emailErr.textContent = '';
      email.style.borderColor = '';
    }

    // Message
    const msg    = document.getElementById('message');
    const msgErr = document.getElementById('messageError');
    if (!msg.value.trim() || msg.value.trim().length < 10) {
      msgErr.textContent = 'Message must be at least 10 characters.';
      msg.style.borderColor = '#dc3545';
      isValid = false;
    } else {
      msgErr.textContent = '';
      msg.style.borderColor = '';
    }

    if (!isValid) return;

    // Simulate form submission
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
      const success = document.getElementById('formSuccess');
      success.classList.add('show');
      form.reset();
      submitBtn.textContent = 'Send Message';
      submitBtn.disabled = false;

      // Hide success after 6 seconds
      setTimeout(() => success.classList.remove('show'), 6000);
    }, 1200);
  });

  // Live border reset on input
  ['name', 'email', 'message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        el.style.borderColor = '';
        const errEl = document.getElementById(id + 'Error');
        if (errEl) errEl.textContent = '';
      });
    }
  });
}


/* ================================================================
   7. SCROLL TO TOP BUTTON
================================================================ */
function initScrollToTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ================================================================
   8. ACTIVE NAV LINKS (based on scroll position / IntersectionObserver)
================================================================ */
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === '#' + entry.target.id
            );
          });
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  sections.forEach(section => observer.observe(section));
}


/* ================================================================
   9. SMOOTH SCROLL FOR ALL ANCHOR LINKS
================================================================ */
function initSmoothScrollLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      // Account for navbar height
      const navbarHeight = document.getElementById('navbar')?.offsetHeight || 70;
      const top = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}