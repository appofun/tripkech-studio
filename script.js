/* ============================================================
  Day Excursion Marrakech — script.js
  Vanilla JavaScript — no frameworks, GitHub Pages compatible

  Modules:
  1. Navbar: scroll shadow + active link highlighting
  2. Mobile hamburger menu
  3. Scroll fade-in (IntersectionObserver)
  4. Contact / booking form (JS alert — no backend)
  5. Back to top button
  6. Smooth anchor scroll with header offset
============================================================ */


/* ── 1. NAVBAR: SCROLL SHADOW + ACTIVE LINK ── */
(function initNavbar() {
  const header   = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Add scrolled class (adds shadow + border) after 20px scroll
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
    highlightActiveLink();
  }, { passive: true });

  // Highlight the nav link corresponding to the visible section
  function highlightActiveLink() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const top  = section.offsetTop;
      const h    = section.offsetHeight;
      const id   = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link && scrollY >= top && scrollY < top + h) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }

  // Run once on load to set initial active state
  highlightActiveLink();
})();


/* ── 2. MOBILE HAMBURGER MENU ── */
(function initMobileMenu() {
  const hamburger  = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobile-nav');
  const closeItems = document.querySelectorAll('.mobile-nav-link, .mobile-cta');

  if (!hamburger || !mobileNav) return;

  const open = () => {
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileNav.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () =>
    mobileNav.classList.contains('open') ? close() : open()
  );

  // Close when clicking a nav link or CTA
  closeItems.forEach(item => item.addEventListener('click', close));

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });

  // Close when clicking outside the mobile nav
  document.addEventListener('click', e => {
    if (
      mobileNav.classList.contains('open') &&
      !mobileNav.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      close();
    }
  });
})();


/* ── 3. SCROLL FADE-IN (IntersectionObserver) ── */
(function initFadeIn() {
  const elements = document.querySelectorAll('.fade-in');

  // Fallback for older browsers — show all immediately
  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Stop watching once visible
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    }
  );

  elements.forEach(el => observer.observe(el));
})();


/* ── 4. CONTACT / BOOKING FORM ── */
/* NOTE: GitHub Pages has no backend, so this form shows a JS alert.
   To connect a real form backend, replace the alert block with a
   fetch() call to Formspree (https://formspree.io) or EmailJS:

   Example with Formspree:
   const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
     method: 'POST',
     headers: { 'Accept': 'application/json' },
     body: new FormData(form),
   });
   if (res.ok) { showSuccess(); } else { showError(); }
*/
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name    = document.getElementById('form-name').value.trim();
    const email   = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    // Basic validation for required fields
    if (!name || !email || !message) {
      alert('Please fill in your name, email, and message before sending.');
      return;
    }

    // Email format check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    // Show confirmation alert
    // Replace this block with your real form submission code (Formspree, EmailJS, etc.)
    alert(
      'Thank you, ' + name + '!\n\n' +
      'Please contact us by email or WhatsApp to confirm your Marrakech excursion.\n\n' +
      'Email: contact@tripkech.com\n\n' +
      'We look forward to helping you explore Morocco!'
    );

    form.reset();
  });
})();


/* ── 5. BACK TO TOP BUTTON ── */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  // Show button after scrolling 400px
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  // Smooth scroll to top on click
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


/* ── 6. SMOOTH ANCHOR SCROLL (with header offset) ── */
(function initSmoothAnchors() {
  const HEADER_HEIGHT = 80; // px — accounts for fixed header height

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      // Skip non-anchor links (href="#")
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const top = target.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();
