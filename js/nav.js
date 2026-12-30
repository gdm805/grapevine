(function () {
  'use strict';

  /* MY DOCUMENTS (29 Dec 2026, Greg): the way back to a saved or bought document, last in the menu and in the footer of
     every page (my-documents.html, js/my-documents.js). Added here so it doesn't have to be typed into every page. */
  (function () {
    var here = /(^|\/)my-documents(\.html)?$/.test(location.pathname);
    ['.primary', '.foot-nav'].forEach(function (sel) {
      var menu = document.querySelector(sel);
      if (!menu || menu.querySelector('a[href*="my-documents"]')) return;
      var a = document.createElement('a');
      a.href = window.GVUrl ? window.GVUrl('my-documents.html') : 'my-documents.html';
      a.textContent = 'My documents';
      if (here && sel === '.primary') a.setAttribute('aria-current', 'page');
      menu.appendChild(a);
    });
  })();

  /* The menu button (three lines) that phones and tablets see instead of the full menu: tap it to open
     the menu below the header, tap again, press Escape, or pick a page to close it. */
  var header = document.querySelector('.site-header');
  var btn = header && header.querySelector('.menu-btn');
  if (!btn) return;

  function set(open) {
    header.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
  }
  btn.addEventListener('click', function () { set(!header.classList.contains('open')); });
  header.addEventListener('click', function (e) { if (e.target.closest('.primary a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && header.classList.contains('open')) { set(false); btn.focus(); } });
  window.addEventListener('resize', function () { if (window.innerWidth > 899) set(false); });
})();

/* AD LINKS (15 Oct 2026): a visitor who arrives from one of our tagged ad links (?utm_source=meta&utm_campaign=kids-will)
   has that tag remembered in this browser, so checkout can note which ad a paid order came from (js/checkout.js adds it to
   the Stripe reference). No cookies; this note itself is sent nowhere until the person pays. Kept 30 days. (The Meta Pixel
   on some pages, added 4 Dec 2026, is separate: see privacy.html section 7.) */
(function () {
  'use strict';
  try {
    var q = new URLSearchParams(location.search), src = q.get('utm_source'), camp = q.get('utm_campaign');
    if (!src && !camp) return;
    var tidy = function (v) { return String(v || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40); };
    localStorage.setItem('grapevine.adsrc.v1', JSON.stringify({ source: tidy(src), campaign: tidy(camp), at: Date.now() }));
  } catch (e) { /* storage blocked: nothing remembered */ }
})();

/* BETA BANNER (temporary): a thin strip above the header for beta testers only -- people who arrived through
   an address ending in ?beta=1 (remembered in this browser). It turns itself off after BETA_UNTIL, so nothing
   needs to be removed when the beta ends (though this block can be deleted then). */
(function () {
  'use strict';
  var BETA_UNTIL = new Date('2026-10-25T00:00:00');   /* beta testing ended Oct 25, 2026 */
  var EMAIL = 'support@tovakin.com';
  if (new Date() >= BETA_UNTIL) return;
  var tester = false;
  try {
    if (/[?&]beta=1\b/.test(location.search)) localStorage.setItem('grapevine.beta', '1');
    tester = localStorage.getItem('grapevine.beta') === '1';
  } catch (e) { /* storage blocked: no banner */ }
  var header = document.querySelector('.site-header');
  if (!tester || !header) return;
  var bar = document.createElement('div');
  bar.className = 'beta-bar';
  bar.innerHTML = '<div class="container"><strong>Beta tester?</strong> Questions, problems or ideas: email <a href="mailto:' + EMAIL + '?subject=Tovakin%20beta">' + EMAIL + '</a>. Thank you for helping!</div>';
  header.parentNode.insertBefore(bar, header);
})();

/* HOLIDAY SALE STRIP: a line at the top of every page while the sale runs. The dates and percent are set in
   js/plans.js (GV_SALE); this copy is for pages that don't load js/plans.js -- keep them matching. */
(function () {
  'use strict';
  var s = window.GV_SALE || { percent: 20, start: '2026-11-27', end: '2026-12-31', name: 'Holiday sale' };
  var on = s.on;
  if (on === undefined) {
    var d = new Date(), t = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    on = t >= s.start && t <= s.end;
    try { if (/^(127\.0\.0\.1|localhost)$/.test(location.hostname) && localStorage.getItem('grapevine.salepreview') === '1') on = true; } catch (e) { /* ignore */ }
  }
  var header = document.querySelector('.site-header');
  if (!on || !header) return;
  var bar = document.createElement('div');
  bar.className = 'sale-bar';
  bar.innerHTML = '<div class="container"><strong>' + s.name + ': ' + s.percent + '% off every document</strong> through December 31. <a href="' + (window.GVUrl ? window.GVUrl('pricing.html') : 'pricing.html') + '">See prices</a></div>';
  header.parentNode.insertBefore(bar, header);
})();

/* WELCOME BACK: someone who closed the site in the middle of a package sees a strip at the top of the home,
   pricing and other pages that takes them straight back to the next unfinished document (or, when every
   document is answered, to the package summary). Answers are saved in this browser as they go. Not shown
   on the document pages themselves, which already restore the answers. */
(function () {
  'use strict';
  if (document.querySelector("[data-kind]") || /(package|about-you|my-documents)(\.html)?$/.test(location.pathname)) return;
  var f = null;
  try { f = JSON.parse(localStorage.getItem('grapevine.flow.v1') || 'null'); } catch (e) { f = null; }
  if (!f || !f.docs || !f.docs.length) { oneDoc(); return; }
  if (f.docs.every(function (k) { return /^todd(:|$)/.test(String(k)); })) return;   /* no longer sold (22 Dec 2026) */
  var PAGES = { will: 'will.html', pourover: 'pour-over.html', dpoa: 'dpoa.html', hcd: 'hcd.html', dementia: 'dementia.html', hipaa: 'hipaa.html',
    trust: 'trust.html', trustjoint: 'trust-joint.html', cert: 'cert.html', affidavit: 'affidavit.html', assignment: 'assignment.html',
    finalwishes: 'finalwishes.html', contacts: 'contacts.html', schedulea: 'schedulea.html', petrust: 'petrust.html', trustamend: 'trust-amendment.html', codicil: 'codicil.html', minortravel: 'minor-travel.html' };
  var NAMES = { will: 'Last Will', essentials: 'Will', complete: 'Complete', health: 'Powers of Attorney and Health Care', trustpaper: 'Trust Paperwork', trustonly: 'Trust', trustdoc: 'Living Trust' };
  var done = f.done || [];
  var nextId = f.docs.filter(function (k) { return done.indexOf(k) === -1; })[0];
  var href = 'package.html', prof = {};
  try { prof = JSON.parse(localStorage.getItem('grapevine.profile.v1') || '{}') || {}; } catch (e) { prof = {}; }
  /* "About you" only for a package with a health care directive or HIPAA authorization (see needsAbout in js/flow.js) */
  var needsAbout = f.plan !== 'doc' && f.docs.some(function (k) { return /^(hcd|hipaa)(:|$)/.test(String(k)); });
  if (needsAbout && !prof.aboutDone) nextId = nextId || 'about';
  if (needsAbout && !prof.aboutDone) href = 'about-you.html';
  else if (nextId) {
    var base = String(nextId).split(':')[0];
    href = (PAGES[base] || 'package.html') + (/:2$/.test(nextId) ? '?spouse=2' : '');
  }
  if (window.GVUrl) href = window.GVUrl(href.split('?')[0]) + (href.indexOf('?') > -1 ? href.slice(href.indexOf('?')) : '');
  var what = f.plan === 'doc' ? 'your document' : 'your ' + (NAMES[f.plan] || '') + ' package';
  var header = document.querySelector('.site-header');
  if (!header) return;
  var bar = document.createElement('div');
  bar.className = 'resume-bar';
  bar.innerHTML = '<div class="container"><span>Welcome back. Your answers are saved in this browser (' + done.length + ' of ' + f.docs.length + ' documents answered).</span> ' +
    '<a href="' + href + '">' + (nextId ? 'Continue ' + what : 'Review ' + what) + ' &rarr;</a></div>';
  header.parentNode.insertBefore(bar, header);

  /* one document started on its own (saved by js/will.js saveLastDoc): back to it, if its answers are still here */
  function oneDoc() {
    var d = null, s = null;
    try { d = JSON.parse(localStorage.getItem('grapevine.lastdoc.v1') || 'null'); } catch (e) { d = null; }
    if (!d || !d.ls || !/^[\w-]+\.html$/.test(d.page || '') || d.page === 'tod-deed.html') return;
    try { s = JSON.parse(localStorage.getItem(d.ls) || 'null'); } catch (e) { s = null; }
    if (!s || !s.answers || !s.step || s.step === 'start') return;
    var hdr = document.querySelector('.site-header');
    if (!hdr) return;
    var name = d.label || 'document';
    var div = document.createElement('div');
    div.className = 'resume-bar';
    div.innerHTML = '<div class="container"><span>Welcome back. Your answers are saved in this browser.</span> ' +
      '<a href="' + (window.GVUrl ? window.GVUrl(d.page) : d.page) + '">' + (d.paid ? 'Go to your ' : 'Continue your ') + name.replace(/[<>&"]/g, '') + ' &rarr;</a></div>';
    hdr.parentNode.insertBefore(div, hdr);
  }
})();

/* "Need help?" button, bottom-right of every page: opens a small panel with the signing steps, the Questions page
   and our support email -- and, once switched on, the AI help chat (cloudflare/help-chat.js). It helps with
   using the site, not with anyone's legal situation -- the panel says so.

   THE HELP CHAT SWITCH:
     url  the web address of the Cloudflare help-chat program, e.g. 'https://grapevine-help-chat.gdm805.workers.dev'
     on   false = the chat shows only in TEST MODE: in a browser that has opened any page with ?chat=1 at the end
          of its address (?chat=0 turns test mode off again). true = everyone sees it. Before setting true:
          the Privacy Policy must mention the chat (launch checklist 11d). */
/* OWNER MODE (js/plans.js): on this computer only, ?owner=1 turns it on and ?owner=0 off, from any page; a small
   label in the corner shows while it's on. Never on www.tovakin.com (the address check fails there). */
(function () {
  if (!/^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname)) return;
  var on = false;
  try {
    var q = new URLSearchParams(location.search).get('owner');
    if (q === '1') localStorage.setItem('grapevine.owner', '1');
    if (q === '0') localStorage.removeItem('grapevine.owner');
    on = localStorage.getItem('grapevine.owner') === '1';
  } catch (e) { on = false; }
  if (!on) return;
  function badge() {
    if (document.getElementById('gv-owner-badge')) return;
    var b = document.createElement('div');
    b.id = 'gv-owner-badge';
    b.textContent = 'Owner mode (this computer only) \u00b7 turn off: add ?owner=0';
    b.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:99999;background:#17181c;color:#fff;font:600 12px/1.3 system-ui,sans-serif;padding:7px 11px;border-radius:8px;opacity:.9;pointer-events:none';
    document.body.appendChild(b);
  }
  if (document.body) badge(); else document.addEventListener('DOMContentLoaded', badge);
})();

var GV_CHAT = { url: 'https://grapevine-help-chat.gdm805.workers.dev', on: true };
(function () {
  'use strict';
  if (document.getElementById('gv-help')) return;
  var navSrc = document.currentScript && document.currentScript.src;
  try {
    if (/[?&]chat=1\b/.test(location.search)) localStorage.setItem('grapevine.chat', '1');
    if (/[?&]chat=0\b/.test(location.search)) localStorage.removeItem('grapevine.chat');
  } catch (e) { /* storage blocked */ }
  var chatOn = false;
  try { chatOn = !!GV_CHAT.url && (GV_CHAT.on || localStorage.getItem('grapevine.chat') === '1'); } catch (e) { chatOn = !!GV_CHAT.url && GV_CHAT.on; }
  function url(p) { return window.GVUrl ? window.GVUrl(p) : p; }
  /* "How do I sign?": the Signing page (signing.html, 30 Nov 2026), which explains signing for every document
     and says where each person's own steps for their state are */
  function signHref() {
    var f = null;
    try { f = JSON.parse(localStorage.getItem('grapevine.flow.v1') || 'null'); } catch (e) { f = null; }
    return url('signing.html');
  }
  var wrap = document.createElement('div');
  wrap.id = 'gv-help';
  wrap.className = 'gv-help';
  wrap.innerHTML =
    '<button type="button" class="gv-help-btn" aria-label="Need help?" aria-expanded="false" aria-controls="gv-help-panel"><span class="gv-help-q" aria-hidden="true">Help</span><span class="gv-help-txt">Need help?</span></button>' +
    '<div class="gv-help-panel" id="gv-help-panel" role="dialog" aria-label="Help" hidden>' +
      '<button type="button" class="gv-help-x" aria-label="Close">&times;</button>' +
      '<p class="gv-help-h">How can we help?</p>' +
      (chatOn ? '<div class="gv-chat"><div class="gv-chat-log" aria-live="polite"></div>' +
        '<form class="gv-chat-form"><label class="gv-sr" for="gv-chat-in">Your question</label>' +
        '<textarea id="gv-chat-in" rows="2" maxlength="1500" placeholder="Type your question"></textarea>' +
        '<button type="submit" class="gv-chat-send">Send</button></form>' +
        '<p class="gv-help-note gv-chat-note">An automated assistant answers here. It helps with using Tovakin and can\u2019t give legal advice. Please don\u2019t type account numbers or Social Security numbers.</p></div>' : '') +
      '<a class="gv-help-link" href="' + url('my-documents.html') + '">Get back to my documents &rarr;<span class="gv-help-sub">Also in the menu at the top of every page: My documents</span></a>' +
      '<a class="gv-help-link" href="' + signHref() + '">How do I sign my documents? &rarr;</a>' +
      '<a class="gv-help-link" href="' + url('questions.html') + '">Common questions &rarr;</a>' +
      '<a class="gv-help-link" href="mailto:support@tovakin.com?subject=Tovakin%20help">Email support@tovakin.com &rarr;</a>' +
      '<p class="gv-help-note">We help with using Tovakin, such as finding your documents, downloading and printing. We can’t give legal advice about your situation.</p>' +
    '</div>';
  var btn = wrap.querySelector('.gv-help-btn'), panel = wrap.querySelector('.gv-help-panel');
  /* the button sits in the top bar, next to "Get started" ("Help" on phones), so it never covers anything on the
     page (21 Nov 2026, Greg: the floating button sat on top of wording); the panel opens under the top bar.
     A page without the top bar keeps the floating button in the bottom corner. */
  function mount() {
    var bar = document.querySelector('.site-header .bar');
    if (bar) {
      wrap.classList.add('gv-help--top');
      btn.classList.add('gv-help-btn--bar');
      bar.insertBefore(btn, bar.querySelector('.menu-btn'));
    }
    document.body.appendChild(wrap);
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  function set(open) { panel.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false'); if (open) { var l = panel.querySelector('#gv-chat-in') || panel.querySelector('a'); if (l) l.focus(); } }
  btn.addEventListener('click', function () { set(panel.hidden); });
  if (chatOn) {
    chat(wrap);
  }
  wrap.querySelector('.gv-help-x').addEventListener('click', function () { set(false); btn.focus(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { set(false); btn.focus(); } });
  document.addEventListener('click', function (e) { if (!panel.hidden && !wrap.contains(e.target) && !btn.contains(e.target)) set(false); });

  /* THE HELP CHAT: the conversation is kept for this browser tab only (sessionStorage), so it follows the person
     from page to page and is gone when the tab closes. Each question goes to the Cloudflare program, which
     answers with Claude under Greg's no-legal-advice instructions. */
  function chat(root) {
    var KEY = 'gv.chat.v1', EMAIL = 'support@tovakin.com';
    var GREETING = 'Hi! I can help with using Tovakin: finding your documents, paying, downloading, printing and signing steps. I can\u2019t give legal advice about your situation.';
    var log = root.querySelector('.gv-chat-log'), form = root.querySelector('.gv-chat-form'), input = root.querySelector('#gv-chat-in');
    /* a glossary term in a chat answer opens its definition inside the chat, so nobody leaves the page they're on
       (22 Oct 2026). The term list (js/glossary.js) loads the first time one is tapped. */
    function withGlossary(cb) {
      if (window.GV_GLOSSARY) return cb();
      var me = [].filter.call(document.scripts, function (sc) { return /js\/nav\.js/.test(sc.src); })[0];
      var v = me && (me.src.match(/[?&]v=([^&]+)/) || [])[1];
      var sc = document.createElement('script');
      sc.src = (window.GVUrl ? window.GVUrl('js/glossary.js') : 'js/glossary.js') + (v ? '?v=' + v : '');
      sc.onload = cb; sc.onerror = cb;
      document.head.appendChild(sc);
    }
    log.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-gl-id]');
      if (!a) return;
      e.preventDefault();
      var id = a.getAttribute('data-gl-id'), open = a.nextElementSibling && a.nextElementSibling.classList.contains('gv-chat-def');
      if (open) { a.nextElementSibling.remove(); a.setAttribute('aria-expanded', 'false'); return; }
      withGlossary(function () {
        var g = (window.GV_GLOSSARY || []).filter(function (x) { return x.id === id; })[0];
        if (!g) { window.open(a.href, '_blank', 'noopener'); return; }
        var box = document.createElement('span');
        box.className = 'gv-chat-def';
        box.innerHTML = '<strong>' + esc(g.term) + '</strong> ' + esc(g.def) + (g.varies ? ' <em>The rules for this vary by state.</em>' : '') +
          ' <a href="' + esc(a.href) + '" target="_blank" rel="noopener">Open in Terms Explained</a>';
        a.insertAdjacentElement('afterend', box);
        a.setAttribute('aria-expanded', 'true');
      });
    });
    var sendBtn = root.querySelector('.gv-chat-send');
    var state = { id: '', messages: [] };
    try { state = JSON.parse(sessionStorage.getItem(KEY) || 'null') || state; } catch (e) { /* new chat */ }
    function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
    function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    /* plain text, with web addresses on tovakin.com and the support email made into links */
    /* a short name for a site link in a chat answer, instead of the whole address (22 Oct 2026):
       www.tovakin.com/glossary.html#successor-trustee -> "Successor Trustee"; pricing.html -> "Documents & Pricing" */
    var PAGE_NAMES = { 'my-documents.html': 'My documents', 'pricing.html': 'Documents & Pricing', 'questions.html': 'Questions', 'glossary.html': 'Terms Explained', 'learn.html': 'Learn',
      'terms.html': 'Terms and Conditions', 'privacy.html': 'Privacy Policy', '#finder': 'What does each document do?' };
    /* glossary term names by link id -- a copy from js/glossary.js; refresh it if a term is added or renamed */
    var TERM_NAMES = {"estate":"Estate","last-will-and-testament":"Last Will and Testament","testator":"Testator","executor":"Executor","alternate":"Alternate","beneficiary":"Beneficiary","contingent-beneficiary":"Contingent Beneficiary","specific-gift":"Specific Gift","residuary-estate":"Residuary Estate","per-stirpes":"Per Stirpes","per-capita":"Per Capita","lapse":"Lapse","intestate":"Intestate / Intestacy","probate":"Probate","non-probate-asset":"Non-Probate Asset","letters-testamentary":"Letters Testamentary","self-proving-affidavit":"Self-Proving Affidavit","codicil":"Codicil","holographic-will":"Holographic Will","pour-over-will":"Pour-Over Will","guardian-of-a-minor":"Guardian of a Minor","conservator":"Conservator","custodian":"Custodian (UTMA)","pet-caretaker":"Pet Caretaker","trust":"Trust","revocable-living-trust":"Revocable Living Trust","joint-trust":"Joint Trust","trustmaker":"Trustmaker","trustee":"Trustee","successor-trustee":"Successor Trustee","co-trustees":"Co-Trustees","trust-estate":"Trust Estate","funding-a-trust":"Funding a Trust","schedule-a":"Schedule A","certification-of-trust":"Certification of Trust","affidavit-of-trustee":"Affidavit of Trustee","general-assignment":"General Assignment","restatement":"Restatement","amendment":"Amendment","beneficiary-trust":"Beneficiary Trust","special-needs-trust":"Special Needs Trust","survivors-trust":"Survivor's Trust / Family Trust","fiduciary":"Fiduciary","community-property":"Community Property","separate-property":"Separate Property","joint-tenancy-with-right-of-survivorship":"Joint Tenancy with Right of Survivorship","tenancy-by-the-entirety":"Tenancy by the Entirety","transfer-on-death":"Transfer-on-Death (TOD) / Payable-on-Death (POD)","beneficiary-designation":"Beneficiary Designation","deed":"Deed","power-of-attorney":"Power of Attorney","principal":"Principal","agent":"Agent","durable-power-of-attorney":"Durable Power of Attorney","springing-power-of-attorney":"Springing Power of Attorney","co-agents":"Co-Agents","incapacity":"Incapacity","health-care-directive":"Health Care Directive","health-care-agent":"Health Care Agent","living-will":"Living Will","life-sustaining-treatment":"Life-Sustaining Treatment","dnr":"DNR / POLST","hipaa-authorization":"HIPAA Authorization","dementia-care-preferences":"Dementia Care Preferences","organ-and-tissue-donation":"Organ and Tissue Donation","final-wishes":"Final Wishes","witness":"Witness","notary-public":"Notary Public","acknowledgment":"Acknowledgment","attestation-clause":"Attestation Clause","execute":"Execute (a Document)","revoke":"Revoke"};
    function linkName(u) {
      var m = u.match(/^www\.[^/]+\/?([^#?]*)(?:\?[^#]*)?(?:#(.*))?$/), page = m ? m[1].replace(/^index\.html$/, '') : '', hash = m && m[2] ? decodeURIComponent(m[2]) : '';
      if (page === 'glossary.html' && hash) {
        return TERM_NAMES[hash] || 'Terms Explained';
      }
      if (page === 'learn.html' && hash) return 'Learn article';
      if (!page && hash === 'finder') return PAGE_NAMES['#finder'];
      if (PAGE_NAMES[page]) return PAGE_NAMES[page];
      if (!page) return 'tovakin.com';
      return u.replace(/^www\./, '');
    }
    function format(s) {
      return esc(s).replace(/(https?:\/\/)?(www\.(?:tovakin|grapevinedocs)\.com[^\s<),]*)/g, function (_, p, u) {
        var href = 'https://' + u.replace(/[.]$/, ''), tail = /[.]$/.test(u) ? '.' : '';
        var gl = u.match(/glossary\.html#([a-z0-9-]+)/);
        return '<a href="' + href + '" target="_blank" rel="noopener"' + (gl ? ' data-gl-id="' + gl[1] + '"' : '') + '>' + esc(linkName(u.replace(/[.]$/, ''))) + '</a>' + tail;
      }).replace(new RegExp(EMAIL.replace(/[.]/g, '\\.'), 'g'), '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a>').replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');   /* **bold** from the chat shows as bold */
    }
    function bubble(role, text) {
      var d = document.createElement('div');
      d.className = 'gv-chat-msg gv-chat-' + (role === 'user' ? 'me' : 'bot');
      d.innerHTML = format(text);
      log.appendChild(d); log.scrollTop = log.scrollHeight;
      return d;
    }
    function render() {
      log.innerHTML = '';
      bubble('assistant', GREETING);
      state.messages.forEach(function (m) { bubble(m.role, m.content); });
    }
    render();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (!q || sendBtn.disabled) return;
      input.value = '';
      state.messages.push({ role: 'user', content: q }); save();
      bubble('user', q);
      var wait = bubble('assistant', 'Typing\u2026'); wait.classList.add('gv-chat-wait');
      sendBtn.disabled = true;
      fetch(GV_CHAT.url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: state.id, messages: state.messages }) })
        .then(function (r) { return r.json(); })
        .then(function (a) { return a; }, function () { return null; })
        .then(function (a) {
          var text = a && a.reply ? a.reply : 'Sorry, I can\u2019t answer right now. Please email ' + EMAIL + '.';
          if (a && a.id) state.id = a.id;
          state.messages.push({ role: 'assistant', content: text }); save();
          wait.remove(); bubble('assistant', text);
        })
        .then(function () { sendBtn.disabled = false; input.focus(); });
    });
    /* Enter sends; Shift+Enter starts a new line */
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit')); } });
  }
})();

/* a link to a question on the Questions page (questions.html#how-to-sign) opens that answer */
(function () {
  'use strict';
  function openHash() {
    var id = location.hash.slice(1), el = id && /^[\w-]+$/.test(id) && document.getElementById(id);
    if (el && el.tagName === 'DETAILS') { el.open = true; setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 150); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', openHash); else openHash();
  window.addEventListener('hashchange', openHash);
})();

/* POP-UP LINKS (23 Oct 2026): links from the help chat and from the definition boxes in the document questions open
   in a separate pop-up window on top of the page, so nobody loses their place. A blocked pop-up falls back to a new
   tab. */
(function () {
  var SEL = '.gv-chat-log a[href^="http"]:not([data-gl-id]), .gv-chat-def a[href^="http"], .gl-pop a[href]';
  window.GVPopup = function (url, name) {
    var w = Math.min(1100, screen.availWidth - 80), h = Math.min(850, screen.availHeight - 80);
    var win = window.open(url, name || 'tovakin-popup', 'popup=yes,width=' + w + ',height=' + h + ',left=' + Math.round((screen.availWidth - w) / 2) + ',top=' + Math.round((screen.availHeight - h) / 2));
    if (win) { try { win.opener = null; } catch (x) {} win.focus(); }
    return !!win;
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest(SEL);
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (window.GVPopup(a.href, 'tovakin-popup')) e.preventDefault();
  });
})();
