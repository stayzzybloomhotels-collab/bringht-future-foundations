/* Gallery: category filters + keyboard-accessible lightbox with previous/next */
(function () {
  var chips = document.querySelectorAll('[data-filter]');
  var items = [].slice.call(document.querySelectorAll('.g-item'));
  var dlg = document.getElementById('lb');
  if (!items.length || !dlg) return;

  var idx = 0;
  var last = null;
  var emptyMsg = document.getElementById('gallery-empty');

  function applyFilter(cat) {
    chips.forEach(function (x) {
      var on = x.dataset.filter === cat;
      x.classList.toggle('active', on);
      x.setAttribute('aria-pressed', String(on));
    });
    var visibleCount = 0;
    items.forEach(function (it) {
      var cats = (it.dataset.cat || '').split(/\s+/);
      var match = cat === 'all' || cats.indexOf(cat) !== -1;
      it.hidden = !match;
      if (match) visibleCount++;
    });
    if (emptyMsg) emptyMsg.hidden = visibleCount > 0;
  }

  chips.forEach(function (c) {
    c.addEventListener('click', function () {
      applyFilter(c.dataset.filter);
    });
  });

  function visibleItems() {
    return items.filter(function (i) { return !i.hidden; });
  }

  function showSlide(i) {
    var v = visibleItems();
    if (!v.length) return;
    idx = (i + v.length) % v.length;
    var it = v[idx];
    var img = it.querySelector('img');
    var body = document.getElementById('lb-body');
    body.innerHTML = '';
    if (img) {
      var clone = img.cloneNode();
      clone.className = 'w-full max-h-[70vh] object-contain rounded-2xl bg-forest/5';
      body.appendChild(clone);
    }
    var capEl = document.getElementById('lb-cap');
    var counterEl = document.getElementById('lb-count');
    if (capEl) capEl.textContent = it.dataset.caption || '';
    if (counterEl) counterEl.textContent = (idx + 1) + ' / ' + v.length;
  }

  items.forEach(function (it) {
    it.addEventListener('click', function () {
      last = it;
      showSlide(visibleItems().indexOf(it));
      dlg.showModal();
    });
  });

  var closeBtn = document.getElementById('lb-close');
  var prevBtn = document.getElementById('lb-prev');
  var nextBtn = document.getElementById('lb-next');

  if (closeBtn) closeBtn.addEventListener('click', function () { dlg.close(); });
  if (prevBtn) prevBtn.addEventListener('click', function () { showSlide(idx - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { showSlide(idx + 1); });

  dlg.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') showSlide(idx - 1);
    if (e.key === 'ArrowRight') showSlide(idx + 1);
  });

  dlg.addEventListener('click', function (e) {
    if (e.target === dlg) dlg.close();
  });

  dlg.addEventListener('close', function () {
    if (last) last.focus();
  });
})();
