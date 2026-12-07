/* =========================================================================
   T-ROC @ CES 2027
   Motion behaviours lifted from the two source sites:
     · count-up on scroll + easeInOutCubic  -> T-ROC smart-vending script.js
     · slide-up / number-ticker easing      -> CES ces-*.css keyframes
   ========================================================================= */
(function () {
  'use strict';

  var reduced = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------
     1. Countdown to CES 2027 — Wed 6 Jan 2027, Las Vegas (UTC-8)
     --------------------------------------------------------------- */
  (function countdown() {
    var el = {
      d: document.getElementById('cd-d'),
      h: document.getElementById('cd-h'),
      m: document.getElementById('cd-m'),
      s: document.getElementById('cd-s')
    };
    var sr = document.getElementById('cd-sr');
    if (!el.d) return;

    var TARGET = Date.UTC(2027, 0, 6, 18, 0, 0); // 10:00 PST
    var last = {};

    function pad(n) { return n < 10 ? '0' + n : String(n); }

    function paint(key, value) {
      if (last[key] === value) return;
      last[key] = value;
      var node = el[key];
      node.innerHTML = '<span>' + value + '</span>';
      if (reduced) return;
      node.classList.remove('is-rolling');
      void node.offsetWidth;          // restart the CSS animation
      node.classList.add('is-rolling');
    }

    function tick() {
      var diff = Math.max(0, TARGET - Date.now());
      var sec = Math.floor(diff / 1000);
      var d = Math.floor(sec / 86400);
      var h = Math.floor((sec % 86400) / 3600);
      var m = Math.floor((sec % 3600) / 60);
      var s = sec % 60;

      paint('d', String(d));
      paint('h', pad(h));
      paint('m', pad(m));
      paint('s', pad(s));

      if (sr && last.sr !== d) {
        last.sr = d;
        sr.textContent = d + ' days until CES 2027.';
      }
    }

    tick();
    setInterval(tick, 1000);
  })();

  /* ---------------------------------------------------------------
     2. Scroll reveal — T-ROC timing (opacity .55s ease-out)
     --------------------------------------------------------------- */
  (function reveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (reduced || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(items, function (n) { n.classList.add('is-visible'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { root: null, rootMargin: '0px 0px -60px 0px', threshold: 0.15 });

    Array.prototype.forEach.call(items, function (n, i) {
      n.style.transitionDelay = Math.min(i % 4, 3) * 90 + 'ms';
      io.observe(n);
    });
  })();

  /* ---------------------------------------------------------------
     3. Stat count-up — ported from T-ROC's smart-vending script.js
     --------------------------------------------------------------- */
  (function counters() {
    var section = document.getElementById('stats');
    if (!section) return;

    var values = section.querySelectorAll('[data-count]');
    if (!values.length) return;

    var duration = 1600;

    function easeInOutCubic(t) {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }
    function formatNum(n) {
      return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function runCount(el) {
      var count = parseInt(el.getAttribute('data-count'), 10);
      // Placeholder stats stay as written — never animate a fake number to a fake total.
      if (!count || isNaN(count)) return;

      var prefix = el.getAttribute('data-prefix') || '';
      var suffix = el.getAttribute('data-suffix') || '';
      var start = 0;
      var t0 = null;

      el.classList.remove('is-placeholder');

      function step(ts) {
        if (!t0) t0 = ts;
        var progress = Math.min((ts - t0) / duration, 1);
        var current = Math.round(start + (count - start) * easeInOutCubic(progress));
        el.textContent = prefix + formatNum(current) + suffix;
        if (progress < 1) requestAnimationFrame(step);
        else el.textContent = prefix + formatNum(count) + suffix;
      }

      if (reduced) {
        el.textContent = prefix + formatNum(count) + suffix;
        return;
      }
      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(values, runCount);
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Array.prototype.forEach.call(values, runCount);
        io.disconnect();
      });
    }, { root: null, rootMargin: '0px', threshold: 0.2 });

    io.observe(section);
  })();

  /* ---------------------------------------------------------------
     4. Header shadow + scroll progress bar
        One scroll listener, one rAF, both jobs — a second listener here
        was the obvious way to do it and the wrong one.
     --------------------------------------------------------------- */
  (function header() {
    var h = document.querySelector('.site-header');
    var bar = document.getElementById('progress');
    if (!h) return;
    var ticking = false;

    function paint() {
      h.style.boxShadow = window.scrollY > 40 ? '0 10px 30px rgba(0,0,0,.45)' : 'none';
      if (bar) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        var pct = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
        bar.style.width = (pct * 100).toFixed(2) + '%';
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(paint);
    }, { passive: true });

    window.addEventListener('resize', paint, { passive: true });
    paint();
  })();

})();
