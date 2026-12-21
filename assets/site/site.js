// GIFT Canada site script: phone menu and the email sign-up forms.
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Sign-ups go to the Camp Moses site, which adds the address to GIFT's email list (Sender).
  var API = 'https://www.campmoses.org/api/subscribe';
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  Array.prototype.forEach.call(document.querySelectorAll('form[data-subscribe]'), function (form) {
    var msg = form.querySelector('.subscribe-msg');
    var btn = form.querySelector('button');
    // Bot guard: real people take a few seconds and never fill the hidden "website" field.
    var shownAt = Date.now();
    function show(text, ok) {
      msg.textContent = text;
      msg.className = 'subscribe-msg ' + (ok ? 'ok' : 'error');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (form.email.value || '').trim();
      if (!EMAIL_RE.test(email)) { show('Please enter a valid email address.', false); return; }
      btn.disabled = true;
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: email, website: form.website ? form.website.value : '', t: Date.now() - shownAt }) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (res.ok) { show('Thank you! You are signed up for GIFT Canada updates.', true); form.reset(); }
          else { show((res.d && res.d.error) || 'Sorry, something went wrong. Please try again.', false); }
        })
        .catch(function () { show('Sorry, something went wrong. Please try again.', false); })
        .then(function () { btn.disabled = false; });
    });
  });
})();
