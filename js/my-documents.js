/* MY DOCUMENTS (27 Dec 2026, Greg): the page the emailed link opens (js/email-docs.js, cloudflare/leads.js). The code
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
      '<p>To get your documents again, open tovakin.com on the device and browser you used to make them. You can download them there or ask for a new link.</p>' +
      '<div class="paid-actions"><a class="btn btn-primary" href="package.html">Go to my package</a></div>' +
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
  function start() {
    if (!t) return gone();
    card('<h1>Finding your documents…</h1>');
    ask('info').then(function (a) { if (a.ok) show(a.until); else if (a.error === 'gone') gone(); else trouble(); }).catch(trouble);
  }
  window.addEventListener('hashchange', function () { location.reload(); });
  start();
})();
