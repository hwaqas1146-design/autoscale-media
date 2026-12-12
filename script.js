/* ============================================
   AutoScale Media - Main JavaScript
   AI Marketing Automation for Real Estate
   ============================================ */

(function () {
  'use strict';

  /* ---- DOM Ready ---- */
  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initHeaderScroll();
    initContactForm();
    initFooterYear();
    initSmoothScroll();
    initScrollAnimations();
  });

  /* ============================================
     Mobile Navigation Toggle
     ============================================ */
  function initNavigation() {
    var toggle = document.getElementById('nav-toggle');
    var menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', function () {
      var isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      menu.classList.toggle('nav__menu--active');
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close menu when a nav link is clicked
    var navLinks = menu.querySelectorAll('.nav__link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('nav__menu--active');
        document.body.style.overflow = '';
      });
    });

    // Close menu on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('nav__menu--active')) {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('nav__menu--active');
        document.body.style.overflow = '';
        toggle.focus();
      }
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (
        menu.classList.contains('nav__menu--active') &&
        !menu.contains(e.target) &&
        !toggle.contains(e.target)
      ) {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('nav__menu--active');
        document.body.style.overflow = '';
      }
    });
  }

  /* ============================================
     Header Scroll Effect
     ============================================ */
  function initHeaderScroll() {
    var header = document.getElementById('header');
    if (!header) return;

    var scrollThreshold = 50;

    function onScroll() {
      if (window.scrollY > scrollThreshold) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // Run on load
  }

  /* ============================================
     Smooth Scroll for Anchor Links
     ============================================ */
  function initSmoothScroll() {
    var anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var targetId = this.getAttribute('href');
        if (targetId === '#') return;

        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });

          // Update URL without jumping
          if (history.pushState) {
            history.pushState(null, null, targetId);
          }
        }
      });
    });
  }

  /* ============================================
     Contact Form (mailto-based)
     ============================================ */
  function initContactForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = form.querySelector('#name');
      var email = form.querySelector('#email');
      var phone = form.querySelector('#phone');
      var message = form.querySelector('#message');

      if (!name || !email || !message) return;

      var subject = encodeURIComponent('New Inquiry from ' + name.value.trim());
      var body = encodeURIComponent(
        'Name: ' + name.value.trim() + '\n' +
        'Email: ' + email.value.trim() + '\n' +
        'Phone: ' + (phone ? phone.value.trim() : 'N/A') + '\n\n' +
        'Message:\n' + message.value.trim()
      );

      // Build mailto link
      var mailtoLink = 'mailto:hello@YOUR-DOMAIN.com' +
        '?subject=' + subject +
        '&body=' + body;

      // Open email client
      window.location.href = mailtoLink;
    });
  }

  /* ============================================
     Footer Year
     ============================================ */
  function initFooterYear() {
    var yearEl = document.getElementById('year');
    if (yearEl) {
      yearEl.textContent = new Date().getFullYear();
    }
  }

  /* ============================================
     Scroll Animations (Intersection Observer)
     ============================================ */
  function initScrollAnimations() {
    // Check for Intersection Observer support
    if (!('IntersectionObserver' in window)) return;

    // Check for reduced motion preference
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    var animatedElements = document.querySelectorAll(
      '.service-card, .process__step, .about__content, .about__audience, .faq__item, .contact__info, .contact__form'
    );

    // Add initial hidden state via JS (not CSS, to keep content accessible without JS)
    animatedElements.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    animatedElements.forEach(function (el) {
      observer.observe(el);
    });
  }

})();
