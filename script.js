/* ============================================================
   StepUp Landing Page — script.js
   Hamburger menu, smooth scroll, form handling,
   fade-in animations, prefers-reduced-motion
   ============================================================ */

(function () {
  'use strict';

  // ---- Reduced motion preference ----
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // ---- DOM references ----
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileMenuLinks = mobileMenu
    ? mobileMenu.querySelectorAll('a[href^="#"]')
    : [];
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const contactForm = document.getElementById('contact-form');

  // ---- Mobile menu toggle ----
  function openMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.add('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    // Trap focus: move focus to the close button
    mobileMenuClose.focus();
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    hamburgerBtn.focus();
    document.body.style.overflow = '';
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', openMobileMenu);
  }

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMobileMenu);
  }

  // Close on overlay click (outside content)
  if (mobileMenu) {
    mobileMenu.addEventListener('click', function (e) {
      if (e.target === mobileMenu) {
        closeMobileMenu();
      }
    });
  }

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
      closeMobileMenu();
    }
  });

  // Close mobile menu on link click
  mobileMenuLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMobileMenu();
    });
  });

  // ---- Smooth scroll for nav links ----
  function smoothScrollTo(targetId) {
    var target = document.querySelector(targetId);
    if (!target) return;

    if (prefersReducedMotion) {
      target.scrollIntoView();
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // Desktop nav links
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      smoothScrollTo(link.getAttribute('href'));
    });
  });

  // Home button
  var homeBtn = document.querySelector('.nav-home');
  if (homeBtn) {
    homeBtn.addEventListener('click', function (e) {
      e.preventDefault();
      smoothScrollTo(homeBtn.getAttribute('href'));
    });
  }

  // Mobile menu links (also smooth scroll)
  mobileMenuLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var href = link.getAttribute('href');
      // Small delay to let menu close animation finish
      setTimeout(function () {
        smoothScrollTo(href);
      }, 150);
    });
  });

  // ---- Contact form handling ----
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameInput = document.getElementById('contact-name');
      var emailInput = document.getElementById('contact-email');
      var messageInput = document.getElementById('contact-message');
      var submitBtn = contactForm.querySelector('.contact-submit');

      // Basic validation
      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var message = messageInput.value.trim();

      if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
      }

      // Simple email regex
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      // Simulate submission (no backend)
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled = true;

      setTimeout(function () {
        submitBtn.textContent = 'Message Sent ✓';
        submitBtn.style.background = '#345D4A';
        submitBtn.style.color = '#FFFFFF';
        contactForm.reset();

        setTimeout(function () {
          submitBtn.textContent = 'Send Message';
          submitBtn.style.background = '';
          submitBtn.style.color = '';
          submitBtn.disabled = false;
        }, 3000);
      }, 1200);
    });
  }

  // ---- Intersection Observer — fade-in on scroll ----
  if (!prefersReducedMotion) {
    var fadeEls = document.querySelectorAll('.fade-in');

    if ('IntersectionObserver' in window && fadeEls.length > 0) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.15,
          rootMargin: '0px 0px -40px 0px',
        }
      );

      fadeEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      // Fallback: show everything immediately
      fadeEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    }
  } else {
    // Reduced motion: show all immediately
    document.querySelectorAll('.fade-in').forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
