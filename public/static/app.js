// VYRO Development — interactions
(function () {
  'use strict';

  // ---- Header scroll state ----
  var header = document.getElementById('site-header');
  function onScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---- Mobile nav toggle ----
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Scroll reveal ----
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---- Cursor glow (desktop only) ----
  var glow = document.querySelector('.cursor-glow');
  var isTouch = window.matchMedia('(pointer: coarse)').matches;
  if (glow && !isTouch) {
    var rafId = null;
    var mouseX = 0, mouseY = 0;
    window.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      glow.style.opacity = '1';
      if (rafId === null) {
        rafId = requestAnimationFrame(function () {
          glow.style.transform = 'translate(' + mouseX + 'px,' + mouseY + 'px) translate(-50%, -50%)';
          rafId = null;
        });
      }
    });
    document.addEventListener('mouseleave', function () {
      glow.style.opacity = '0';
    });
  }

  // ---- Work card click-through (whole card opens project URL) ----
  document.querySelectorAll('.work-card').forEach(function (card) {
    var url = card.getAttribute('data-url');
    if (!url) return;

    function openProject(e) {
      // Let the explicit "View Project" link handle its own navigation
      if (e.target.closest('.work-card-link')) return;
      window.open(url, '_blank', 'noopener,noreferrer');
    }

    card.addEventListener('click', openProject);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    });
  });
})();
