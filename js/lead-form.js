/* FREE CHECKLIST SIGN-UP (18 Dec 2026, Greg). The lead magnet: "Will and Trust Checklist" (free PDF,
   free/tovakin-will-and-trust-checklist.pdf, made from tools/checklist-pdf.html).

   Where the form shows:
     - free-checklist.html, the landing page for Google and Meta ads (inside <div data-lead-form>);
     - at the end of every Learn article (js/track.js loads this file there and it adds a small box). On a
       "...-in-<state>" article the state is picked already.

   What it sends: the email address and, if picked, the state, to the Cloudflare program "tovakin-leads"
   (cloudflare/leads.js, /checklist). That program emails the checklist from support@tovakin.com, then two short
   emails over the next week, each with a one-click unsubscribe, then deletes the address.
   It also tells Google Ads and the Meta Pixel that someone signed up ("Lead") -- never the email address.

   Uses the same program address as the save-for-later box: window.GV_LEADS_URL in js/save-later.js, copied below.
   While it is '' the form is replaced by a plain download button, so the page still works before the program is live. */
window.GV_LEADS_URL = window.GV_LEADS_URL || 'https://tovakin-leads.gdm805.workers.dev';

(function () {
  var PDF = 'free/tovakin-will-and-trust-checklist.pdf';
  var STATES = ['Alaska', 'Arkansas', 'Delaware', 'District of Columbia', 'Hawaii', 'Idaho', 'Indiana', 'Iowa', 'Kansas',
    'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Montana', 'Nebraska', 'Nevada', 'New Mexico', 'New York',
    'North Dakota', 'Oklahoma', 'Oregon', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
    'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];
  function slug(s) { return s.toLowerCase().replace(/ /g, '-'); }
  var inLearn = /\/learn\//.test(location.pathname), root = inLearn ? '../' : '';
  var KEY = 'tovakin.checklist.v1';
  function done() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }

  function stateFromPage() {
    var m = location.pathname.match(/-in-([a-z-]+)\.html$/);
    if (!m) return '';
    for (var i = 0; i < STATES.length; i++) if (slug(STATES[i]) === m[1]) return slug(STATES[i]);
    return '';
  }

  function successHtml(emailed) {
    return '<p class="lf-head"><strong>' + (emailed ? 'Sent. Check your inbox.' : 'Free to download, no sign-up needed.') + '</strong></p>' +
      (emailed ? '<p class="lf-fine">It comes from support@tovakin.com. If you don’t see it in a few minutes, check your spam or promotions folder.</p>' : '') +
      '<p><a class="btn btn-primary" href="' + root + PDF + '" target="_blank" rel="noopener" data-lf-dl>Download the checklist (PDF)</a></p>';
  }

  function render(box) {
    var URL_ = window.GV_LEADS_URL;
    if (!URL_ || done()) { box.innerHTML = successHtml(false); return; }
    var pre = stateFromPage(), opts = '<option value="">Your state (optional)</option>';
    STATES.forEach(function (s) { opts += '<option value="' + slug(s) + '"' + (slug(s) === pre ? ' selected' : '') + '>' + s + '</option>'; });
    opts += '<option value="other">Another state</option>';
    var id = 'lf' + Math.random().toString(36).slice(2, 7);
    box.innerHTML =
      '<form novalidate class="lf-form">' +
        '<label class="sr-only" for="' + id + 'e">Your email</label>' +
        '<input class="lf-input" id="' + id + 'e" type="email" autocomplete="email" inputmode="email" placeholder="Your email address" required>' +
        '<label class="sr-only" for="' + id + 's">Your state</label>' +
        '<select class="lf-input" id="' + id + 's">' + opts + '</select>' +
        '<button type="submit" class="btn btn-primary">Email me the free checklist</button>' +
        '<p class="lf-fine">We’ll email you the checklist now and two short emails about wills and trusts in the next week. Unsubscribe with one click. See our <a href="' + root + 'privacy.html">privacy policy</a>.</p>' +
        '<p class="lf-msg" role="status"></p>' +
      '</form>';
    var form = box.querySelector('form'), input = box.querySelector('input'), sel = box.querySelector('select'),
        btn = box.querySelector('[type=submit]'), msg = box.querySelector('.lf-msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (input.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = 'Please check your email address.'; input.focus(); return; }
      btn.disabled = true; msg.textContent = 'Sending…';
      fetch(URL_.replace(/\/$/, '') + '/checklist', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, state: sel.value, from: location.pathname.replace(/^.*\//, '') || 'index.html' })
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j.ok; }); })
        .then(function (ok) {
          if (!ok) throw new Error('send');
          try { localStorage.setItem(KEY, '1'); } catch (e2) { /* ignore */ }
          try { if (window.GVAds) window.GVAds.lead(); } catch (e3) { /* ignore */ }
          box.innerHTML = successHtml(true);
        })
        .catch(function () { btn.disabled = false; msg.innerHTML = 'That didn’t go through. You can <a href="' + root + PDF + '" target="_blank" rel="noopener">download the checklist here</a> instead.'; });
    });
  }

  var CSS = '.lf-form{display:grid;gap:10px}.lf-input{width:100%;min-height:48px;padding:0 14px;border:1.5px solid rgba(23,24,28,.28);border-radius:10px;font:400 16px/1.2 var(--sans,inherit);background:#fff;color:#17181c}' +
    '.lf-input:focus{outline:2px solid #2f6fdb;outline-offset:1px}.lf-form .btn{width:100%;white-space:normal}.lf-fine{font-size:13.5px;color:#626673;margin:0}.lf-msg{font-size:14.5px;color:#b3261e;margin:0}.lf-msg:empty{display:none}.lf-head{margin:0 0 6px;font-size:18px}' +
    '.lead-box{margin:36px 0 8px;padding:clamp(20px,3vw,30px);border-radius:24px;background:#eaf1fd;display:grid;gap:18px;grid-template-columns:minmax(0,1fr)}' +
    '@media(min-width:760px){.lead-box{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-items:center}}' +
    '.lead-box h2{margin:2px 0 8px;font-size:24px}.lead-box p{margin:0}.lb-kicker{font:700 12px/1 var(--sans,inherit);letter-spacing:.08em;text-transform:uppercase;color:#2f6fdb}';
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  function init() {
    var boxes = document.querySelectorAll('[data-lead-form]');
    for (var i = 0; i < boxes.length; i++) render(boxes[i]);
    /* Learn articles: a small box after the article text */
    var prose = document.querySelector('article.article .prose');
    if (prose && !boxes.length) {
      var aside = document.createElement('aside');
      aside.className = 'lead-box';
      aside.innerHTML = '<div class="lb-copy"><p class="lb-kicker">Free download</p><h2>Will and Trust Checklist</h2>' +
        '<p>Two pages: the names, property and papers that go into a will or living trust, plus the main differences between the two.</p></div>' +
        '<div class="lb-form"></div>';
      prose.parentNode.insertBefore(aside, prose.nextSibling);
      render(aside.querySelector('.lb-form'));
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
