/* EMAIL ME A LINK TO MY DOCUMENTS (27 Dec 2026, Greg): for customers who have paid, on the package summary
   (js/package.js) and a single document's last screen (js/will.js). Nothing is sent unless they tick the box and
   press the button. The finished PDF then goes to our "tovakin-leads" program (cloudflare/leads.js), which stores it
   encrypted for 48 hours and emails a link to the address on their Stripe order.
     url  the program's address.   on  false = hidden from everyone (?emaildocs=1 shows it in one browser, for testing).
   THE CONSENT WORDING is AGREE below. If it changes, raise VERSION (v1, v2...) so our records show which wording each
   person agreed to, and change privacy.html section 2 to match. */
window.GV_EMAIL_DOCS = { url: 'https://tovakin-leads.gdm805.workers.dev', on: true };

window.GVEmailDocs = (function () {
  var C = window.GV_EMAIL_DOCS, VERSION = 'v1', HOURS = 48;
  var AGREE = 'I’m asking Tovakin to store a copy of my finished documents for up to ' + HOURS + ' hours so I can download them from an emailed link. ' +
    'They may include personal, family, financial and health care information. Anyone who has the link can open them during that time. ' +
    'After ' + HOURS + ' hours the link stops working and Tovakin deletes its copy.';
  function on() {
    try { if (/[?&]emaildocs=1\b/.test(location.search)) localStorage.setItem('grapevine.emaildocs', '1'); } catch (e) { /* storage blocked */ }
    try { return !!C.url && (C.on || localStorage.getItem('grapevine.emaildocs') === '1'); } catch (e) { return !!C.url && C.on; }
  }
  /* the Stripe receipt number of a confirmed purchase that covers this plan or document */
  function sessionFor(what) {
    var G = window.GV_PLANS || {}, plans = G.plans || {}, found = '';
    Object.keys(plans).forEach(function (p) {
      if (found) return;
      try {
        var r = JSON.parse(localStorage.getItem('grapevine.paid.' + p) || 'null');
        if (!r || r.verified !== true || !/^cs_(test|live)_/.test(r.session || '')) return;
        if (p === what || (p === 'doc' ? (r.docs || []).indexOf(what) > -1 : (plans[p].unlocks || []).indexOf(what) > -1)) found = r.session;
      } catch (e) { /* not a purchase record */ }
    });
    return found;
  }
  function css() {
    if (document.getElementById('email-docs-css')) return;
    var st = document.createElement('style'); st.id = 'email-docs-css';
    st.textContent = '.email-docs{margin-top:24px;padding:20px;border:1px solid var(--line,#dfe6ef);border-radius:14px;background:var(--paper,#fff);text-align:left}' +
      '.email-docs h3{margin:0 0 6px;font-size:19px}.email-docs p{margin:0 0 14px;color:var(--ink-soft,#4a5a6a);font-size:15px}' +
      '.email-docs label{display:flex;gap:12px;align-items:flex-start;margin:0 0 14px;font-size:15px;line-height:1.5;cursor:pointer}' +
      '.email-docs input{flex:none;width:22px;height:22px;margin:2px 0 0}.email-docs .ed-status{margin:12px 0 0}.email-docs .ed-status.bad{color:#b42318}' +
      '.email-docs button[disabled]{opacity:.5;cursor:not-allowed}';
    document.head.appendChild(st);
  }
  var SAY = {
    not_paid: 'We couldn’t confirm your payment. Use Download instead, or email support@tovakin.com.',
    no_email: 'Your order doesn’t have an email address. Use Download instead, or email support@tovakin.com.',
    busy: 'You’ve asked for several links today. Please try again tomorrow, or use Download.'
  };
  /* after = the element to go under; what = the plan or document; makePdf() returns a promise of the PDF */
  function add(after, what, makePdf, gate) {
    if (!after || !on()) return;
    var session = sessionFor(what), home = after.parentNode;
    if (!session || home.querySelector('.email-docs')) return;
    css();
    var b = document.createElement('div'); b.className = 'email-docs';
    b.innerHTML = '<h3>Trouble downloading? We can email you a link.</h3>' +
      '<p>It goes to the email address you used when you paid, and works on any phone or computer.</p>' +
      '<label><input type="checkbox"><span><strong>Email me a link to my documents.</strong> ' + AGREE + '</span></label>' +
      '<button type="button" class="btn btn-secondary" disabled>Email me the link</button>' +
      '<p class="ed-status" role="status"></p>';
    after.insertAdjacentElement('afterend', b);
    var box = b.querySelector('input'), btn = b.querySelector('button'), st = b.querySelector('.ed-status');
    function say(m, bad) { st.textContent = m; st.className = 'ed-status' + (bad ? ' bad' : ''); }
    box.addEventListener('change', function () { btn.disabled = !box.checked; });
    btn.addEventListener('click', function () {
      if (!box.checked) return;
      (gate || function (fn) { fn(); })(function () {
        btn.disabled = box.disabled = true;
        say('Preparing your documents. Please keep this page open. This can take up to a minute.');
        Promise.resolve().then(makePdf).then(function (blob) {
          return fetch(C.url + '/docs/send', { method: 'POST', body: blob, headers: { 'Content-Type': 'application/pdf', 'X-Tovakin-Session': session, 'X-Tovakin-Agree': VERSION } });
        }).then(function (r) { return r.json(); }).then(function (a) {
          box.disabled = false; box.checked = false;
          if (!a.ok) return say(SAY[a.error] || 'We couldn’t send your link. Please try again, use Download, or email support@tovakin.com.', true);
          say('Sent to ' + a.to + '. It should arrive within a few minutes. Check your spam folder if you don’t see it. The link works for ' + HOURS + ' hours.');
        }).catch(function () {
          box.disabled = false; btn.disabled = false;
          say('We couldn’t send your link. Please try again, use Download, or email support@tovakin.com.', true);
        });
      });
    });
  }
  return { add: add, on: on };
})();
