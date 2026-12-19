/* SOCIAL LINKS: Demo URLs only. Replace with your verified organization social media URLs before launch. */
(function () {
  var SOCIAL = {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    youtube: 'https://www.youtube.com/',
    linkedin: 'https://www.linkedin.com/',
    twitter: 'https://x.com/'
  };
  var NAMES = {
    facebook: 'Facebook (demo link)',
    instagram: 'Instagram (demo link)',
    youtube: 'YouTube (demo link)',
    linkedin: 'LinkedIn (demo link)',
    twitter: 'X / Twitter (demo link)'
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
