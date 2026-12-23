/* Project Udaan: campaign config, progress bar, share buttons, ₹100 calculator, certificates marquee */
(function () {
  // ===== EDIT HERE =====
  var UDAAN = {
    target: 10000000,   // ₹1 Crore goal
    raised: 0,          // update with the verified amount collected so far
    payUrl: 'https://razorpay.me/@strubanstayzzyinnhospitalityp'
  };
  // =====================

  var inr = function (n) { return '₹' + Number(n).toLocaleString('en-IN'); };

  // Donate buttons -> real payment link when configured, otherwise the donate page
  if (UDAAN.payUrl) {
    document.querySelectorAll('[data-pay-off]').forEach(function (e) { e.hidden = true; });
    document.querySelectorAll('[data-pay-on]').forEach(function (e) { e.hidden = false; });
    document.querySelectorAll('[data-donate]').forEach(function (a) {
      a.href = UDAAN.payUrl; a.target = '_blank'; a.rel = 'noopener noreferrer';
    });
  }

  // Progress
  document.querySelectorAll('[data-udaan-progress]').forEach(function (box) {
    var pct = Math.min(100, Math.round((UDAAN.raised / UDAAN.target) * 1000) / 10);
    var bar = box.querySelector('.pbar'), fill = box.querySelector('.pbar > i');
    var p = box.querySelector('[data-p-pct]'), r = box.querySelector('[data-p-raised]');
    if (p) p.textContent = pct + '%';
    if (r) r.textContent = UDAAN.raised > 0 ? inr(UDAAN.raised) + ' collected' : 'Progress updates will be published here';
    if (bar) bar.setAttribute('aria-valuenow', String(pct));
    if (fill) setTimeout(function () { fill.style.width = pct + '%'; }, 200);
  });

  // Share
  var base = location.href.split('#')[0].split('?')[0].replace(/[^\/]*$/, '');
  var pageUrl = base + 'project-udaan.html';
  var text = 'Project Udaan: One Lakh People. One School. One Better Future. मेरा ₹100, बच्चों के बेहतर भविष्य के नाम. Join Bright Future Foundation: ';
  document.querySelectorAll('[data-share-wa]').forEach(function (a) {
    a.href = 'https://wa.me/?text=' + encodeURIComponent(text + pageUrl); a.target = '_blank'; a.rel = 'noopener noreferrer';
  });
  document.querySelectorAll('[data-share-fb]').forEach(function (a) {
    a.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(pageUrl); a.target = '_blank'; a.rel = 'noopener noreferrer';
  });
  function copy(btn) {
    var done = function () { var o = btn.dataset.label || btn.textContent; btn.dataset.label = o; btn.textContent = 'Link copied'; setTimeout(function () { btn.textContent = o; }, 2200); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(pageUrl).then(done, function () { window.prompt('Copy this link:', pageUrl); });
    else window.prompt('Copy this link:', pageUrl);
  }
  document.querySelectorAll('[data-copy-link]').forEach(function (b) { b.addEventListener('click', function () { copy(b); }); });
  document.querySelectorAll('[data-share]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (navigator.share) { navigator.share({ title: 'Project Udaan', text: text, url: pageUrl }).catch(function () {}); }
      else { window.open('https://wa.me/?text=' + encodeURIComponent(text + pageUrl), '_blank', 'noopener'); }
    });
  });

  // ₹100 calculator
  document.querySelectorAll('[data-calc]').forEach(function (box) {
    var r = box.querySelector('input[type=range]');
    function upd() {
      var n = Number(r.value), t = n * 100;
      box.querySelector('[data-calc-n]').textContent = n.toLocaleString('en-IN');
      box.querySelector('[data-calc-total]').textContent = inr(t);
      box.querySelector('[data-calc-pct]').textContent = (Math.round(t / UDAAN.target * 1000) / 10) + '%';
    }
    r.addEventListener('input', upd); upd();
  });

  // Certificates: one-row auto-scrolling marquee + lightbox
  var mq = document.querySelector('[data-cert-marquee]');
  if (mq) {
    var track = mq.querySelector('.cert-track');
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dlg = document.createElement('dialog');
    dlg.className = 'cert-dialog'; dlg.setAttribute('aria-label', 'Certificate preview');
    dlg.innerHTML = '<div class="cd-bar"><span data-cd-title></span><button type="button" class="btn btn-line !py-1.5 !px-4 !text-sm" data-cd-close>Close</button></div><img alt="" data-cd-img>';
    document.body.appendChild(dlg);
    function openCert(card) {
      dlg.querySelector('[data-cd-title]').textContent = card.dataset.title || '';
      var im = dlg.querySelector('[data-cd-img]'); im.src = card.dataset.src; im.alt = card.dataset.title + ' certificate of Bright Future Foundation';
      dlg.showModal();
    }
    dlg.querySelector('[data-cd-close]').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    if (!reduce) {
      Array.prototype.slice.call(track.children).forEach(function (c) {
        var k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.tabIndex = -1; track.appendChild(k);
      });
    }
    track.addEventListener('click', function (e) { var c = e.target.closest('.cert-card'); if (c) openCert(c); });
  }
})();