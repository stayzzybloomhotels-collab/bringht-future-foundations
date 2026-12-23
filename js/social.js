/* SOCIAL LINKS: Bright Future Foundation official channels */
(function () {
  var SOCIAL = {
    youtube: 'https://youtube.com/@brightfuturefoundation07?si=1V3LE3ATiEdGJ_RJ',
    instagram: 'https://www.instagram.com/brightfuturefoundation07?dmpr=NmZlbzN2aXo1ZjFx',
    facebook: 'https://www.facebook.com/share/1A75BGxNYX/'
  };
  var NAMES = {
    youtube: 'YouTube — Bright Future Foundation',
    instagram: 'Instagram — Bright Future Foundation',
    facebook: 'Facebook — Bright Future Foundation'
  };
  document.querySelectorAll('[data-social-row]').forEach(function (row) {
    var sm = row.dataset.size === 'sm';
    var sz = sm ? 'h-3.5 w-3.5' : 'h-5 w-5';
    var pad = sm ? 'h-7 w-7' : 'h-10 w-10';
    var cleaned = (row.className || '').replace(/\b(sm:)?block\b/g, '').trim();
    row.className = (cleaned ? cleaned + ' ' : '') + 'social-row';
    row.innerHTML = Object.keys(SOCIAL).map(function (k) {
      return '<a href="' + SOCIAL[k] + '" target="_blank" rel="noopener noreferrer" aria-label="' + NAMES[k] + '" title="' + NAMES[k] + '" class="social-btn inline-grid place-items-center rounded-full text-current hover:bg-gold hover:text-forest transition ' + pad + '"><i data-lucide="' + k + '" class="' + sz + '" aria-hidden="true"></i></a>';
    }).join('');
  });
})();
