/* SAVE FOR LATER (17 Dec 2026, Greg). On the Will and Living Trust pages, once someone is past the first
   screen, a small box offers: "Not finishing today? We'll email you a link back." The email address (and which
   document: will or trust) goes to the Cloudflare program "tovakin-leads" (cloudflare/leads.js), which emails
   them a link from support@tovakin.com and up to 3 reminders over the next week, which stop when they buy (the
   code it sends back is kept here and used by GVReminders in js/flow.js). The first name is optional, for "Hi Linda";
   it is only what they type in this box. Nothing they typed into the document is ever sent. Their answers stay saved in this browser only.
   Once a link has been sent, a smaller box offers "Email me the link again" (30 Dec 2026, Greg): it sends only the
   random code from sign-up, and the program emails the address it already has. If it no longer has the address (or this
   browser has no code), the full box comes back so they can type it.
   Set the program's web address below; while it is '' the box doesn't show. */
window.GV_LEADS_URL = 'https://tovakin-leads.gdm805.workers.dev';

(function () {
  var URL_ = window.GV_LEADS_URL, KEY = 'grapevine.savelater.v1', SHOW_ON = { will: 'Will', trust: 'Living Trust', trustjoint: 'Living Trust' };
  if (!URL_ || window.top !== window) return;
  function state() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function remember(k, v) { var s = state(); s[k] = v; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignore */ } }
  var box = null, view = '', hiddenThisVisit = false;
  try { hiddenThisVisit = sessionStorage.getItem('gv.savelater.no') === '1'; } catch (e) { /* ignore */ }

  function docOf(kind) { return kind === 'will' ? 'will' : 'trust'; }
  function place() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'save-later';
    var step = document.getElementById('will-step');
    step.parentNode.insertBefore(box, step.nextSibling);
  }
  function post(path, data) {
    return fetch(URL_.replace(/\/$/, '') + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok, status: r.status, j: j }; }); });
  }
  var LIMIT = 'We’ve already sent this link a few times today. Please check your spam or junk folder, or choose “My documents” in the menu.';
  var FAILED = 'That didn’t go through. Please try again, or email support@tovakin.com.';

  /* the smaller box, for someone who already had a link */
  function buildAgain(kind) {
    place(); view = 'again';
    box.innerHTML = '<p class="sl-head"><strong>Need your link again?</strong> It opens your ' + SHOW_ON[kind] + ' in this same browser, with your latest answers.</p>' +
      '<button type="button" class="btn btn-secondary" data-sl-again>Email me the link again</button><p class="sl-msg" role="status"></p>';
    var btn = box.querySelector('button'), msg = box.querySelector('.sl-msg');
    btn.addEventListener('click', function () {
      var id = (state().ids || {})[docOf(kind)];
      function type() { build(kind); box.querySelector('.sl-msg').textContent = 'Type your email address and we’ll send the link.'; box.querySelector('#sl-email').focus(); }
      if (!id) return type();
      btn.disabled = true; msg.textContent = 'Sending…';
      post('/again', { id: id }).then(function (res) {
        if (res.status === 404) return type();
        btn.disabled = false;
        msg.textContent = res.ok ? 'Sent. Check the inbox you used last time.' : res.status === 429 ? LIMIT : FAILED;
      }).catch(function () { btn.disabled = false; msg.textContent = FAILED; });
    });
  }

  function build(kind) {
    place(); view = 'form';
    box.innerHTML =
      '<form novalidate>' +
        '<p class="sl-head"><strong>Not finishing today?</strong> We’ll email you a link back to your ' + SHOW_ON[kind] + '. Your answers stay saved on this device.</p>' +
        '<div class="sl-row">' +
          '<label class="sr-only" for="sl-name">Your first name (optional)</label>' +
          '<input class="input" id="sl-name" type="text" autocomplete="given-name" maxlength="40" placeholder="First name (optional)">' +
          '<label class="sr-only" for="sl-email">Your email</label>' +
          '<input class="input" id="sl-email" type="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required>' +
          '<button type="submit" class="btn btn-secondary">Email me a link</button>' +
        '</div>' +
        '<p class="sl-fine">One email now, then up to 3 reminders over the next week. They stop when you buy. <button type="button" class="link" data-sl-no>No thanks</button></p>' +
        '<p class="sl-msg" role="status"></p>' +
      '</form>';
    var form = box.querySelector('form'), msg = box.querySelector('.sl-msg'), input = box.querySelector('#sl-email'), who = box.querySelector('#sl-name'), btn = box.querySelector('[type=submit]');
    box.querySelector('[data-sl-no]').addEventListener('click', function () {
      hiddenThisVisit = true; try { sessionStorage.setItem('gv.savelater.no', '1'); } catch (e) { /* ignore */ }
      box.hidden = true;
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var email = (input.value || '').trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = 'Please check your email address.'; input.focus(); return; }
      btn.disabled = true; msg.textContent = 'Sending…';
      post('/save', { email: email, name: (who.value || '').trim(), doc: docOf(kind) })
        .then(function (res) {
          if (res.status === 429 && res.j.error === 'limit') { btn.disabled = false; msg.textContent = LIMIT; return; }
          if (!res.ok) throw new Error(res.j && res.j.error);
          var doc = docOf(kind), ids = state().ids || {};
          remember('sent', doc);
          if (res.j.id) { ids[doc] = res.j.id; remember('ids', ids); if (window.GVReminders) window.GVReminders.check(); }
          form.innerHTML = '<p class="sl-head"><strong>Sent.</strong> Check your inbox for a link back. Come back on this same device and browser and your answers will be here. You can also choose “My documents” in the menu.</p>';
        })
        .catch(function () { btn.disabled = false; msg.textContent = FAILED; });
    });
  }

  function onStep(d) {
    d = d || {}; var kind = d.kind;
    if (!SHOW_ON[kind] || d.blank) return;
    var s = state(), already = s.sent === docOf(kind) || !!(s.ids || {})[docOf(kind)];
    var paid = !!(window.GVPay && window.GVPay.hasPaid(kind));
    /* paid and finished: that screen has its own "Email me the link", for the PDF (js/email-docs.js). Paid but still
       answering questions: they need the way back as much as anyone. */
    var show = d.step !== 'start' && (already ? !(paid && d.step === 'review') : !hiddenThisVisit);
    if (!show) { if (box) box.hidden = true; return; }
    if (already) buildAgain(kind); else if (view !== 'form') build(kind);
    box.hidden = false;
  }
  document.addEventListener('gv:step', function (e) { onStep(e.detail); });
  /* the page usually shows its first screen before this file loads */
  if (window.GV_STEP) onStep(window.GV_STEP);
})();
