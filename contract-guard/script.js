/* ========================================
   Contract Guard — Interactions & Animations
   ======================================== */

(function () {
  'use strict';

  /* ---- Reveal on scroll ---- */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => obs.observe(el));
  }

  /* ---- Counter animation ---- */
  function initCounters() {
    function animate(el, target, duration) {
      duration = duration || 1800;
      var start = performance.now();
      function step(now) {
        var progress = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target).toLocaleString('pt-BR');
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            var t = parseInt(e.target.dataset.target || '0');
            animate(e.target, t);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll('.s-stats__number, .s-results__number').forEach(function (el) {
      obs.observe(el);
    });
  }

  /* ---- Bar fill animation ---- */
  function initBars() {
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            var el = e.target;
            el.style.setProperty('--bar-width', el.dataset.width + '%');
            el.classList.add('animate');
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll('.s-results__bar-fill').forEach(function (el) {
      obs.observe(el);
    });
  }

  /* ---- Document mockup line animation ---- */
  function initDocAnimation() {
    var lines = document.querySelectorAll('.doc-line');
    if (!lines.length) return;
    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            var allLines = e.target.closest('.doc-body').querySelectorAll('.doc-line');
            allLines.forEach(function (line, i) {
              setTimeout(function () {
                line.classList.add('animate');
              }, i * 300);
            });
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(lines[0]);
  }

  /* ---- FAQ accordion ---- */
  function initFaq() {
    document.querySelectorAll('.s-faq__trigger').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var item = this.closest('.s-faq__item');
        var wasOpen = item.classList.contains('open');

        // Close all
        document.querySelectorAll('.s-faq__item').forEach(function (i) {
          i.classList.remove('open');
        });

        // Toggle clicked
        if (!wasOpen) {
          item.classList.add('open');
        }
      });
    });
  }

  /* ---- Mobile nav toggle ---- */
  function initNav() {
    var toggle = document.getElementById('navToggle');
    var mobile = document.getElementById('navMobile');
    if (!toggle || !mobile) return;

    toggle.addEventListener('click', function () {
      toggle.classList.toggle('active');
      mobile.classList.toggle('open');
    });

    // Close mobile nav on link click
    mobile.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.classList.remove('active');
        mobile.classList.remove('open');
      });
    });
  }

  /* ---- Sticky CTA ---- */
  function initStickyCta() {
    var cta = document.getElementById('stickyCta');
    if (!cta) return;

    var heroEnd = document.querySelector('.s-stats');
    if (!heroEnd) return;

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) {
            cta.classList.add('visible');
          } else {
            cta.classList.remove('visible');
          }
        });
      },
      { threshold: 0 }
    );
    obs.observe(heroEnd);
  }

  /* ---- Navbar background on scroll ---- */
  function initNavScroll() {
    var nav = document.getElementById('navbar');
    if (!nav) return;

    window.addEventListener('scroll', function () {
      if (window.scrollY > 20) {
        nav.style.borderBottomColor = 'rgba(255,255,255,0.08)';
      } else {
        nav.style.borderBottomColor = 'rgba(255,255,255,0.06)';
      }
    }, { passive: true });
  }

  /* ---- Smooth scroll for anchor links ---- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ---- Init ---- */
  document.addEventListener('DOMContentLoaded', function () {
    initReveal();
    initCounters();
    initBars();
    initDocAnimation();
    initFaq();
    initNav();
    initStickyCta();
    initNavScroll();
    initSmoothScroll();
  });
})();
