/* ============================================
   Main JS — Orange County Garage Doors
   Vanilla JS only — no frameworks
   ============================================ */

(function () {
  'use strict';

  // ── Scroll reveal ──
  function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach(function (el) { observer.observe(el); });
  }

  // ── Sticky header ──
  function initStickyHeader() {
    var header = document.getElementById('site-header');
    if (!header) return;

    function onScroll() {
      if (window.scrollY > 60) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── Mobile nav toggle ──
  function initMobileNav() {
    var toggle = document.querySelector('.nav-toggle');
    var navList = document.getElementById('nav-list');
    if (!toggle || !navList) return;

    toggle.addEventListener('click', function () {
      var open = navList.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // Close nav when a link is clicked
    navList.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navList.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click
    document.addEventListener('click', function (e) {
      if (!toggle.contains(e.target) && !navList.contains(e.target)) {
        navList.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ── Hero background pan effect ──
  function initHeroPan() {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    setTimeout(function () { hero.classList.add('loaded'); }, 100);
  }

  // ── Smooth scroll for anchor links ──
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        var headerH = document.getElementById('site-header')
          ? document.getElementById('site-header').offsetHeight
          : 72;
        var top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
        window.scrollTo({ top: top, behavior: 'smooth' });
      });
    });
  }

  // ── Contact form handling ──
  function initContactForm() {
    var form = document.getElementById('contact-form');
    var success = document.getElementById('form-success');
    if (!form || !success) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            form.style.display = 'none';
            success.hidden = false;
          } else {
            btn.textContent = 'Error — try calling (714) 464-2881';
            btn.disabled = false;
          }
        })
        .catch(function () {
          btn.textContent = 'Error — try calling (714) 464-2881';
          btn.disabled = false;
        });
    });
  }

  // ── Active nav link on scroll ──
  function initActiveNav() {
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-list a[href^="#"]');
    if (!sections.length || !navLinks.length) return;

    function updateActiveLink() {
      var scrollY = window.scrollY + 100;
      sections.forEach(function (section) {
        var top = section.offsetTop;
        var height = section.offsetHeight;
        var id = section.getAttribute('id');

        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach(function (link) {
            link.style.color = '';
            link.style.background = '';
            if (link.getAttribute('href') === '#' + id) {
              link.style.color = '#f97316';
            }
          });
        }
      });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
  }

  // ── Init ──
  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initStickyHeader();
    initMobileNav();
    initHeroPan();
    initSmoothScroll();
    initContactForm();
    initActiveNav();
  });
})();
