/* Animated counters & progress bars. Values marked as demo/illustrative figures until verified. */
(function () {
  function runCounter(el) {
    var end = +el.dataset.count || 0;
    var suf = el.dataset.suffix || '';
    var pre = el.dataset.prefix || '';
    var t0 = performance.now();
    function fmt(n) {
      return pre + Math.round(n).toLocaleString('en-US') + suf;
    }
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches || end === 0) {
      el.textContent = fmt(end);
      return;
    }
    (function step(now) {
      var k = Math.min((now - t0) / 1400, 1);
      var eased = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(end * eased);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  function runBar(el) {
    var w = Math.max(0, Math.min(100, +el.dataset.w || 0));
    el.style.width = w + '%';
  }

  var counters = document.querySelectorAll('[data-count]');
  var bars = document.querySelectorAll('.bar > i[data-w]');
  if (!counters.length && !bars.length) return;

  if (!('IntersectionObserver' in window)) {
    counters.forEach(runCounter);
    bars.forEach(runBar);
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      if (entry.target.hasAttribute('data-count')) runCounter(entry.target);
      if (entry.target.hasAttribute('data-w')) runBar(entry.target);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.35 });

  counters.forEach(function (el) { io.observe(el); });
  bars.forEach(function (el) { io.observe(el); });
})();
