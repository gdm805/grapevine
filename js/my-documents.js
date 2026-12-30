/* MY DOCUMENTS (29 Dec 2026, Greg): the "My documents" link in the menu, and the links in our "pick up where you left
   off" emails, open this page. It lists what is saved in this browser and leads straight back to it (see saved below).
   Nothing is looked up anywhere else, and nothing is sent.
   With a code after the # it is something else: (27 Dec 2026, Greg) the page the emailed DOWNLOAD link opens (js/email-docs.js, cloudflare/leads.js). The code
   after the # in the address is the only key to the file. Browsers never send that part to the site that hosts this
   page, and this page has no ads or tracking code on it. Keep it that way. */
(function () {
  'use strict';
  var API = 'https://tovakin-leads.gdm805.workers.dev', root = document.getElementById('mydocs');
  var t = (location.hash.match(/^#([a-f0-9]{64})$/) || [])[1] || '';
  /* the key goes in the body of the request, never in an address, so it isn't written to any log */
  function ask(what) { return fetch(API + '/docs/' + what, { method: 'POST', body: t, cache: 'no-store' }).then(function (r) { return r.json(); }); }
  function card(h) { root.innerHTML = '<div class="paid-card">' + h + '</div>'; }
  function gone() {
    card('<h1>This link has expired</h1><p class="lead">Links work for 48 hours. We’ve deleted our copy, or a newer link replaced this one.</p>' +
      '<p>To get your documents again, use the same device and browser you made them in, go to tovakin.com and choose “My documents” in the menu. You can download them there or ask for a new link.</p>' +
      '<div class="paid-actions"><a class="btn btn-primary" href="my-documents.html">Go to My documents</a></div>' +
      '<p class="paid-note">Need help? Email <a href="mailto:support@tovakin.com">support@tovakin.com</a>.</p>');
  }
  function trouble() {
    card('<h1>We couldn’t check your link</h1><p class="lead">Check your internet connection and try again.</p>' +
      '<div class="paid-actions"><button type="button" class="btn btn-primary" id="again">Try again</button></div>');
    document.getElementById('again').addEventListener('click', start);
  }
  function show(until) {
    var when = new Date(until).toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' });
    card('<h1>Your documents are ready</h1><p class="lead">Download the PDF and save it somewhere safe.</p>' +
      '<div class="paid-actions"><button type="button" class="btn btn-primary btn-lg" id="get">Download my documents</button>' +
      '<a class="btn btn-secondary btn-lg" href="signing.html">How signing works</a></div>' +
      '<p id="get-status" role="status"></p>' +
      '<p class="paid-sign"><strong>Available until ' + when + '.</strong> Then this link stops working and we delete our copy. On an iPhone, tap Download if you’re asked, then open the Files app and look in Downloads.</p>' +
      '<p class="paid-sign"><strong>Don’t sign yet.</strong> Each document has its own signing steps, such as who must be there when you sign. Read them first.</p>' +
      '<p class="paid-note">Saved your PDF? <button type="button" class="link" id="del">Delete Tovakin’s copy now</button></p>');
    var get = document.getElementById('get'), st = document.getElementById('get-status');
    get.addEventListener('click', function () {
      get.disabled = true; st.textContent = 'Starting your download...';
      ask('ticket').then(function (a) {
        get.disabled = false;
        if (a.error === 'gone') return gone();
        if (!a.ok) throw new Error('ticket');
        st.textContent = 'Your download has started. If nothing happens, click the button again.';
        location.href = API + '/docs/file?c=' + a.code;
      }).catch(function () { get.disabled = false; st.textContent = 'That didn’t work. Check your internet connection and try again.'; });
    });
    var del = document.getElementById('del'), armed = false;
    del.addEventListener('click', function () {
      if (!armed) { armed = true; del.textContent = 'Click again to delete it. This link will stop working.'; return; }
      del.disabled = true; del.textContent = 'Deleting...';
      ask('delete').then(function (a) {
        if (!a.ok) throw new Error('delete');
        card('<h1>Deleted</h1><p class="lead">We’ve deleted our copy of your documents, and this link no longer works. The PDF you saved isn’t affected.</p>');
      }).catch(function () { armed = false; del.disabled = false; del.textContent = 'That didn’t work. Click to try again.'; });
    });
  }
  /* ---- no code in the address: what is saved in this browser ---- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function read(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  var KINDS = ['trust', 'trustjoint', 'will', 'schedulea', 'cert', 'affidavit', 'assignment', 'pourover', 'dpoa', 'hcd', 'dementia', 'hipaa',
    'finalwishes', 'contacts', 'petrust', 'trustamend', 'codicil', 'minortravel'];
  var PACKAGES = { will: 'Last Will', essentials: 'Will Package', complete: 'Complete Package', health: 'Powers of Attorney and Health Care Package', trustpaper: 'Trust Paperwork Package', trustonly: 'Trust Package' };
  /* how far one document got: '' (not started), 'going' or 'review' (every question answered) */
  function progress(id) {
    var base = id.split(':')[0], s = read('grapevine.' + base + (base === 'will' ? '.v2' : '.v1') + (/:2$/.test(id) ? '.s2' : ''));
    return !s || !s.answers || !s.step || s.step === 'start' ? '' : s.step === 'review' ? 'review' : 'going';
  }
  function saved() {
    var F = window.GVFlow, Pay = window.GVPay, list = [], inPkg = [], f = F.current();
    if (f && f.docs && f.docs.length && f.plan !== 'doc' && PACKAGES[f.plan]) {
      var done = f.done || [], started = done.length || f.docs.some(progress);
      var paid = f.docs.every(function (id) { return Pay.hasPaid(F.baseOf(id)); });
      if (started || paid) {
        inPkg = f.docs.map(F.baseOf);
        var left = f.docs.filter(function (id) { return done.indexOf(id) === -1; });
        /* the package page lists every document, each with its own button; someone still answering goes to the next one */
        list.push({ name: PACKAGES[f.plan], pkg: true, paid: paid, ready: !left.length,
          note: done.length + ' of ' + f.docs.length + ' documents answered', href: paid || !left.length ? 'package.html' : F.pageFor(left[0]) });
      }
    }
    var last = (read('grapevine.lastdoc.v1') || {}).page;
    KINDS.forEach(function (k) {
      if (inPkg.indexOf(k) > -1) return;
      [k, k + ':2'].forEach(function (id) {
        var p = progress(id); if (!p) return;
        var page = F.pageFor(id), item = { name: F.baseLabel(k) + (id !== k ? ' (second person)' : ''), paid: Pay.hasPaid(k), ready: p === 'review',
          note: p === 'review' ? 'Every question answered' : 'Started, not finished', href: page + (p === 'review' ? (page.indexOf('?') > -1 ? '&' : '?') + 'review=1' : '') };
        if (page === last) list.splice(list[0] && inPkg.length ? 1 : 0, 0, item); else list.push(item);
      });
    });
    return list;
  }
  /* bought, but with questions open (30 Dec 2026, Greg): they went back to change something, started another one after
     buying, or paid early. "Paid" next to "not finished" read as if the unfinished answers had been paid for. */
  function status(d) {
    if (!d.paid) return d.note;
    if (d.ready) return d.note + ' · Paid';
    return 'Already purchased. ' + (d.pkg ? d.note + '.' : 'Some questions still need answers.');
  }
  function mine() {
    var list = saved(), q = new URLSearchParams(location.search), emailed = q.get('utm_source') === 'email';
    /* from our email, with just one thing saved: straight back to it */
    if (emailed && list.length === 1) { location.replace(list[0].href); return; }
    if (!list.length) {
      card('<h1>' + (emailed ? 'Your answers aren’t in this browser' : 'No saved documents in this browser') + '</h1>' +
        '<p class="lead">Your answers are kept in the browser you typed them in, not on our servers. If you’ve already started, here’s how to get back to them.</p>' +
        '<ol class="mydocs-steps"><li><strong>Use the same phone, tablet or computer</strong> you started on.</li>' +
        '<li><strong>Open the same browser,</strong> such as Safari or Chrome. A link tapped inside an email, Facebook or Google app can open in that app instead.</li>' +
        '<li><strong>Type tovakin.com/my-documents.html</strong> in the address bar at the top.</li></ol>' +
        '<p class="paid-sign"><strong>Already paid?</strong> Look for our email called “Open your Tovakin documents.” Its button unlocks your purchase. If you downloaded your PDF, it’s in your Downloads folder. On an iPhone, that’s in the Files app.</p>' +
        '<p class="paid-note">If you used a private window or cleared your browsing data, the answers are gone and we don’t have a copy. Still stuck? Email <a href="mailto:support@tovakin.com">support@tovakin.com</a>.</p>' +
        '<div class="paid-actions"><a class="btn btn-secondary" href="pricing.html">Start a document</a></div>');
      return;
    }
    card('<h1>My documents</h1><p class="lead">Pick up where you left off. These are saved in this browser, on this device.</p>' +
      '<div class="mydocs-list">' + list.map(function (d) {
        return '<div class="mydocs-row"><div><strong>' + esc(d.name) + '</strong><span>' + esc(status(d)) + '</span></div>' +
          '<a class="btn btn-primary" href="' + esc(d.href) + '" aria-label="' + esc((d.paid && d.ready ? 'Open and download ' : d.ready ? 'Open ' : 'Continue ') + d.name) + '">' + (d.paid && d.ready ? 'Open and download' : d.ready ? 'Open' : 'Continue') + '</a></div>';
      }).join('') + '</div>' +
      /* the 30 days: GVQuiet in js/flow.js and js/open-saved.js. Only said while something is unfinished. */
      (list.some(function (d) { return !d.ready; }) ?
        '<p class="paid-note"><strong>Finishing later?</strong> Open tovakin.com in this same browser and you’ll come straight to this page. After 30 days without activity, the site opens on the home page instead, and you’ll find your documents under “My documents” in the menu. When you continue one, we’ll ask if you want to pick up where you left off or start over. We won’t erase your answers unless you choose to start over. Safari may erase saved answers after 7 days without a visit, so try to come back within a week.</p><p class="paid-note">' :
        '<p class="paid-note">To come back later, open tovakin.com in this same browser and choose “My documents” in the menu. ') +
      'Something missing? It may be in another browser or on another device. Email <a href="mailto:support@tovakin.com">support@tovakin.com</a> if you need help.</p>');
  }
  /* Home, clicked from here, shows the home page and doesn't come straight back (js/open-saved.js) */
  function noteHere() { try { sessionStorage.setItem('gv.mydocs', String(Date.now())); } catch (e) { /* storage blocked */ } }
  noteHere(); window.addEventListener('pagehide', noteHere);
  function start() {
    if (!location.hash) return mine();
    if (!t) return gone();
    card('<h1>Finding your documents…</h1>');
    ask('info').then(function (a) { if (a.ok) show(a.until); else if (a.error === 'gone') gone(); else trouble(); }).catch(trouble);
  }
  window.addEventListener('hashchange', function () { location.reload(); });
  start();
})();
