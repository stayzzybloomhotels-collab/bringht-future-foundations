/* Shared interactions: Lucide icons, FAQ accordion, testimonials slider, reader modal, program-details switcher */
(function () {
  if (window.lucide && lucide.createIcons) lucide.createIcons();

  // FAQ accordion
  document.querySelectorAll('.acc-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var a = b.parentNode;
      var o = !a.classList.contains('open');
      document.querySelectorAll('.acc.open').forEach(function (x) {
        x.classList.remove('open');
        var btn = x.querySelector('.acc-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (o) {
        a.classList.add('open');
        b.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Testimonials slider
  document.querySelectorAll('[data-slider]').forEach(function (wrap) {
    var track = wrap.querySelector('.slider-track');
    var slides = wrap.querySelectorAll('.slider-slide');
    var dots = wrap.querySelectorAll('.slider-dot');
    var prev = wrap.querySelector('[data-slider-prev]');
    var next = wrap.querySelector('[data-slider-next]');
    if (!track || !slides.length) return;
    var cur = 0;

    function go(i) {
      cur = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + cur * 100 + '%)';
      dots.forEach(function (d, idx) {
        d.classList.toggle('active', idx === cur);
        d.setAttribute('aria-pressed', String(idx === cur));
      });
    }

    if (prev) prev.addEventListener('click', function () { go(cur - 1); });
    if (next) next.addEventListener('click', function () { go(cur + 1); });
    dots.forEach(function (d, idx) {
      d.addEventListener('click', function () { go(idx); });
    });

    var timer = setInterval(function () { go(cur + 1); }, 6500);
    wrap.addEventListener('mouseenter', function () { clearInterval(timer); });
    wrap.addEventListener('focusin', function () { clearInterval(timer); });
  });

  // Article / Event Details Modal Reader
  var reader = document.getElementById('reader-modal');
  if (reader) {
    var rTitle = document.getElementById('reader-title');
    var rMeta = document.getElementById('reader-meta');
    var rBody = document.getElementById('reader-body');
    var rImg = document.getElementById('reader-img');
    var rClose = document.getElementById('reader-close');
    var lastTrigger = null;

    document.querySelectorAll('[data-open-reader]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lastTrigger = btn;
        var card = btn.closest('article') || btn.parentNode;
        var img = card.querySelector('img');
        if (rImg && img) {
          rImg.src = img.src;
          rImg.alt = img.alt;
          rImg.hidden = false;
        } else if (rImg) {
          rImg.hidden = true;
        }
        if (rTitle) rTitle.textContent = btn.dataset.title || '';
        if (rMeta) rMeta.textContent = btn.dataset.meta || '';
        if (rBody) {
          var srcId = btn.dataset.contentId;
          var srcEl = srcId ? document.getElementById(srcId) : null;
          rBody.innerHTML = srcEl ? srcEl.innerHTML : '<p>' + (btn.dataset.summary || '') + '</p>';
        }
        reader.showModal();
      });
    });

    if (rClose) rClose.addEventListener('click', function () { reader.close(); });
    reader.addEventListener('click', function (e) { if (e.target === reader) reader.close(); });
    reader.addEventListener('close', function () { if (lastTrigger) lastTrigger.focus(); });
  }

  // Blog category filter
  var blogChips = document.querySelectorAll('[data-blog-filter]');
  var blogPosts = document.querySelectorAll('[data-blog-cat]');
  if (blogChips.length && blogPosts.length) {
    blogChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var cat = chip.dataset.blogFilter;
        blogChips.forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('active', on);
          c.setAttribute('aria-pressed', String(on));
        });
        blogPosts.forEach(function (post) {
          post.hidden = !(cat === 'all' || post.dataset.blogCat === cat);
        });
      });
    });
  }

  // Program-details hash switcher
  var pd = document.getElementById('pd');
  if (pd) {
    pd.classList.add('pd-js');
    var show = function () {
      var id = location.hash.slice(1);
      var arts = pd.querySelectorAll('article');
      var hit = null;
      arts.forEach(function (a) { if (a.id === id) hit = a; });
      hit = hit || arts[0];
      arts.forEach(function (a) { a.hidden = a !== hit; });
      document.querySelectorAll('[data-pd-link]').forEach(function (l) {
        l.classList.toggle('font-bold', l.getAttribute('href') === '#' + hit.id);
      });
      var h1 = hit.querySelector('h1');
      if (h1) document.title = h1.textContent + ' | Bright Future Foundation';
    };
    window.addEventListener('hashchange', function () {
      show();
      window.scrollTo({ top: 0 });
    });
    show();
  }
})();
