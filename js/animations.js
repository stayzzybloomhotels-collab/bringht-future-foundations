/* Scroll reveal. Elements with .reveal fade in once; data-d sets a stagger delay in seconds. */
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  els.forEach(function (e) {
    if (e.dataset.d) e.style.setProperty('--d', e.dataset.d + 's');
  });
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06, rootMargin: '0px 0px -24px 0px' });
  els.forEach(function (e) { io.observe(e); });
})();
