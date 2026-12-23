/* Form validation (forms with [data-validate]), INR donation amount chips, and demo-only feedback. */
(function () {
  var RULES = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^[+]?[\d\s()-]{8,18}$/
  };

  function isInvalid(input) {
    var v = input.value.trim();
    if (!v) return true;
    if (input.type === 'email') return !RULES.email.test(v);
    if (input.name === 'mobile' || input.name === 'phone' || input.type === 'tel') {
      return !RULES.phone.test(v);
    }
    if (input.name === 'amount') return !(Number(v) > 0);
    if (input.name === 'age') return !(Number(v) >= 16 && Number(v) <= 95);
    return false;
  }

  function validateField(input) {
    var errEl = input.parentNode.querySelector('.err');
    var bad = input.required ? isInvalid(input) : (input.value.trim() !== '' && isInvalid(input));
    if (errEl) {
      errEl.textContent = bad ? (input.dataset.msg || 'Please enter a valid value.') : '';
    }
    input.setAttribute('aria-invalid', String(bad));
    return !bad;
  }

  document.querySelectorAll('form[data-validate]').forEach(function (form) {
    form.noValidate = true;
    form.querySelectorAll('input, select, textarea').forEach(function (field) {
      field.addEventListener('blur', function () {
        if (field.required || field.value.trim() !== '') validateField(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var firstBad = null;
      form.querySelectorAll('input, select, textarea').forEach(function (field) {
        if (!validateField(field)) {
          ok = false;
          if (!firstBad) firstBad = field;
        }
      });

      var msg = form.querySelector('.form-msg');
      if (msg) {
        msg.hidden = false;
        msg.className = 'form-msg' + (ok ? '' : ' bad');
        msg.textContent = ok
          ? (form.dataset.ok || 'Demo submission validated! Because this is a static demo website with no backend server, no information was stored or transmitted.')
          : 'Please review and correct the highlighted fields above.';
      }

      if (ok && form.dataset.resetOnOk === 'true') {
        form.reset();
        document.querySelectorAll('[data-amount]').forEach(function (b) { b.classList.remove('on'); });
      }
      if (firstBad) firstBad.focus();
    });
  });

  // Donation amount presets + frequency toggle (INR / Project Udaan ₹100)
  var amtInput = document.getElementById('amount');
  var freqInput = document.getElementById('frequency');
  var freqButtons = document.querySelectorAll('[data-freq]');
  var amtButtons = document.querySelectorAll('[data-amount]');
  var summaryEl = document.getElementById('donate-summary');

  function updateDonateSummary() {
    if (!summaryEl || !amtInput) return;
    var val = Number(amtInput.value) || 0;
    var freq = freqInput ? freqInput.value : 'One-Time';
    var shares = val >= 100 ? Math.floor(val / 100) : 0;
    var impactText = '';
    if (val >= 5000) impactText = 'Equivalent to 50 community ₹100 shares toward Project Udaan land acquisition in Bundelkhand (illustrative).';
    else if (val >= 1000) impactText = 'Equivalent to 10 community ₹100 shares toward Project Udaan land acquisition (illustrative).';
    else if (val >= 500) impactText = 'Equivalent to 5 community ₹100 shares toward Project Udaan land acquisition (illustrative).';
    else if (val === 100) impactText = '1 community ₹100 share toward Project Udaan: 1 Lakh People × ₹100 = ₹1 Crore Goal.';
    else if (val > 0) impactText = shares > 0 ? ('Equivalent to ' + shares + ' × ₹100 Project Udaan shares.') : 'Every rupee supports Bright Future Foundation educational initiatives.';
    else impactText = 'Select or enter an amount to preview your contribution toward Project Udaan.';
    summaryEl.textContent = (val > 0 ? freq + ' contribution preview: ₹' + val.toLocaleString('en-IN') + ' — ' : '') + impactText;
  }

  freqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      freqButtons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      if (freqInput) freqInput.value = btn.dataset.freq;
      updateDonateSummary();
    });
  });

  amtButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!amtInput) return;
      amtInput.value = btn.dataset.amount;
      validateField(amtInput);
      amtButtons.forEach(function (b) { b.classList.toggle('on', b === btn); });
      updateDonateSummary();
    });
  });

  if (amtInput) {
    amtInput.addEventListener('input', function () {
      amtButtons.forEach(function (b) { b.classList.toggle('on', b.dataset.amount === amtInput.value); });
      updateDonateSummary();
    });
    updateDonateSummary();
  }

  // Demo payment method selector
  document.querySelectorAll('[data-pay]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('[data-pay]').forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      var payField = document.getElementById('pay-method');
      if (payField) payField.value = btn.dataset.pay;
    });
  });
})();

// Preselect amount from ?amount=100 (used by the "Donate ₹100" buttons)
(function () {
  var inp = document.getElementById('amount');
  if (!inp || !window.URLSearchParams) return;
  var v = new URLSearchParams(location.search).get('amount');
  if (v && /^\d{1,7}$/.test(v)) {
    inp.value = v;
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  }
})();

/* Valid forms with data-mail open the visitor's email app */
document.addEventListener('submit',function(e){var f=e.target;if(!f.dataset.mail)return;e.preventDefault();setTimeout(function(){if(f.querySelector('[aria-invalid="true"]')||!f.dataset.sendable&&!Array.from(f.elements).every(function(x){return !x.required||(x.type==='checkbox'?x.checked:x.value.trim())}))return;var b=Array.from(new FormData(f)).map(function(p){return p[0]+': '+p[1]}).join('\n');location.href='mailto:brightfuturefoundation07@gmail.com?subject='+encodeURIComponent(f.dataset.mail)+'&body='+encodeURIComponent(b)},0)},true);
