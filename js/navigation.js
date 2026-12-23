/* Navigation: mobile menu, dropdowns, active state, sticky header, progress bar, back-to-top, announcement bar */
(function () {
  var h = document.querySelector('.site-header');
  var t = document.getElementById('navToggle');
  var m = document.getElementById('mobileMenu');

  if (t && m) {
    t.addEventListener('click', function () {
      var o = m.classList.toggle('open');
      t.setAttribute('aria-expanded', String(o));
      document.body.style.overflow = o ? 'hidden' : '';
    });
    m.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        m.classList.remove('open');
        t.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  document.querySelectorAll('.dd > button').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var d = b.parentNode;
      var o = !d.classList.contains('open');
      document.querySelectorAll('.dd.open').forEach(function (x) {
        x.classList.remove('open');
        x.firstElementChild.setAttribute('aria-expanded', 'false');
      });
      if (o) {
        d.classList.add('open');
        b.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target.closest('.dd')) {
      document.querySelectorAll('.dd.open').forEach(function (x) {
        x.classList.remove('open');
        x.firstElementChild.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.dd.open').forEach(function (x) {
        x.classList.remove('open');
        x.firstElementChild.setAttribute('aria-expanded', 'false');
      });
      
      if (m && m.classList.contains('open')) {
        m.classList.remove('open');
        t.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    }
  });

  var cur = document.body.dataset.page;
  if (cur) {
    document.querySelectorAll('[data-nav~="' + cur + '"]').forEach(function (a) {
      a.classList.add('active');
      if (a.tagName === 'A') a.setAttribute('aria-current', 'page');
    });
  }

  var p = document.getElementById('progress');
  var tt = document.querySelector('.to-top');
  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (h) h.classList.toggle('scrolled', y > 20);
    if (p) p.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    if (tt) tt.classList.toggle('show', y > 500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (tt) {
    tt.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  var a = document.querySelector('.announce');
  var x = document.getElementById('annClose');
  try {
    if (a && sessionStorage.getItem('bff-ann') === '1') a.hidden = true;
  } catch (e) {}
  if (a && x) {
    x.addEventListener('click', function () {
      a.hidden = true;
      try { sessionStorage.setItem('bff-ann', '1'); } catch (e) {}
    });
  }
})();
