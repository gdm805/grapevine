/* SAVE FOR LATER (17 Dec 2026, Greg). On the Will and Living Trust pages, once someone is past the first
   screen, a small box offers: "Not finishing today? We'll email you a link back." The email address (and which
   document: will or trust) goes to the Cloudflare program "tovakin-leads" (cloudflare/leads.js), which emails
   them a link from support@tovakin.com and up to 3 reminders over the next week, which stop when they buy (the
   code it sends back is kept here and used by GVReminders in js/flow.js). The first name is optional, for "Hi Linda";
   it is only what they type in this box. Nothing they typed into the document is ever sent. Their answers stay saved in this browser only.
   Set the program's web address below; while it is '' the box doesn't show. */
window.GV_LEADS_URL = 'https://tovakin-leads.gdm805.workers.dev';

(function () {
  var URL_ = window.GV_LEADS_URL, KEY = 'grapevine.savelater.v1', SHOW_ON = { will: 'Will', trust: 'Living Trust', trustjoint: 'Living Trust' };
  if (!URL_ || window.top !== window) return;
  function state() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function remember(k, v) { var s = state(); s[k] = v; try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignore */ } }
  var box = null, hiddenThisVisit = false;
  try { hiddenThisVisit = sessionStorage.getItem('gv.savelater.no') === '1'; } catch (e) { /* ignore */ }

  function build(kind) {
    box = document.createElement('div');
    box.className = 'save-later';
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
    var step = document.getElementById('will-step');
    step.parentNode.insertBefore(box, step.nextSibling);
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
      fetch(URL_.replace(/\/$/, '') + '/save', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, name: (who.value || '').trim(), doc: kind === 'will' ? 'will' : 'trust' })
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok && j.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok) throw new Error(res.j && res.j.error);
          var doc = kind === 'will' ? 'will' : 'trust', ids = state().ids || {};
          remember('sent', doc);
          if (res.j.id) { ids[doc] = res.j.id; remember('ids', ids); if (window.GVReminders) window.GVReminders.check(); }
          form.innerHTML = '<p class="sl-head"><strong>Sent.</strong> Check your inbox for a link back. Come back on this same device and browser and your answers will be here. You can also choose “My documents” in the menu.</p>';
        })
        .catch(function () { btn.disabled = false; msg.textContent = 'That didn’t go through. Please try again, or email support@tovakin.com.'; });
    });
  }

  function onStep(d) {
    d = d || {}; var kind = d.kind;
    if (!SHOW_ON[kind] || d.blank) return;
    var already = state().sent === (kind === 'will' ? 'will' : 'trust');
    var show = d.step !== 'start' && !already && !hiddenThisVisit;
    if (!show) { if (box) box.hidden = true; return; }
    if (!box) build(kind);
    box.hidden = false;
  }
  document.addEventListener('gv:step', function (e) { onStep(e.detail); });
  /* the page usually shows its first screen before this file loads */
  if (window.GV_STEP) onStep(window.GV_STEP);
})();
