/* PRINT AND MAIL (5 Dec 2026, Greg): "We print it and mail it" next to Download, once the documents are paid for.
   The customer picks Printed documents or Binder + printed documents. Their finished PDF (the same file Download
   gives them) is sent to our print-upload program (cloudflare/print-upload.js), which stores it in a private
   Cloudflare R2 bucket that deletes every file 30 days after upload. The customer then pays on the Stripe link,
   which carries the order number (client_reference_id), so the payment in Stripe matches the file in R2
   (named <order number>.pdf). Nothing shows until uploadUrl and that option's link are filled in.
   This file is also the one place the pricing page's print and binder cards get their links and prices
   (js/print.js reads GV_PRINT).
   price: change it here and in the Stripe Payment Link together. Every link must collect a shipping address. */
window.GV_PRINT = {
  uploadUrl: 'https://tovakin-print-upload.gdm805.workers.dev',
  print:  { link: 'https://buy.stripe.com/5kQbJ1edZckT9eqeF92oE0m', price: 49 },
  bundle: { link: 'https://buy.stripe.com/3cI7sL8TFbgPfCO2Wr2oE0n', price: 118 },
  binder: { link: 'https://buy.stripe.com/cNi6oHc5R5WvcqC68D2oE0l', price: 79 },
  photo: false
};

window.GVMail = (function () {
  var C = window.GV_PRINT;
  function on() { return !!(C.uploadUrl && (C.print.link || C.bundle.link)); }
  function opt(key, label) {
    var o = C[key];
    return o && o.link ? '<button type="button" class="btn btn-secondary" data-mail="' + key + '">' + label + ' — $' + o.price + '</button>' : '';
  }
  /* the box that goes under the Download button */
  function box() {
    if (!on()) return '';
    if (!document.getElementById('mail-css')) {
      var st = document.createElement('style'); st.id = 'mail-css';
      st.textContent = '.mail-box{margin-top:24px;padding:20px;border:1px solid var(--line,#dfe6ef);border-radius:14px;background:var(--paper,#fff);text-align:left}' +
        '.mail-box h3{margin:0 0 6px;font-size:19px}.mail-box p{margin:0 0 14px;color:var(--ink-soft,#4a5a6a);font-size:15px}' +
        '.mail-btns{display:flex;flex-wrap:wrap;gap:10px}.mail-status{margin:12px 0 0!important}.mail-status.bad{color:#b42318!important}';
      document.head.appendChild(st);
    }
    return '<div class="mail-box" data-mail-box>' +
      '<h3>No printer? We’ll print it and mail it to you.</h3>' +
      '<p>Shipping included. Arrives in 7 to 10 business days. Your file is deleted automatically within 30 days.</p>' +
      '<div class="mail-btns">' + opt('print', 'Printed documents') + opt('bundle', 'Printed + binder with tabs') +
      (C.binder && C.binder.link ? '<a class="btn btn-secondary" href="' + C.binder.link + '">Empty binder with tabs \u2014 $' + C.binder.price + '</a>' : '') + '</div>' +
      '<p class="mail-status" role="status"></p></div>';
  }
  function upload(blob) {
    return fetch(C.uploadUrl.replace(/\/$/, '') + '/upload', { method: 'POST', headers: { 'Content-Type': 'application/pdf' }, body: blob })
      .then(function (r) { if (!r.ok) throw new Error('upload ' + r.status); return r.json(); })
      .then(function (j) { if (!j || !j.id) throw new Error('no id'); return j.id; });
  }
  /* wire up a box: makePdf() returns a promise of the PDF blob; gate(fn) runs fn after any consent step */
  function wire(root, makePdf, gate) {
    var b = root && root.querySelector('[data-mail-box]'); if (!b || b.getAttribute('data-wired')) return;
    b.setAttribute('data-wired', '1');
    var st = b.querySelector('.mail-status');
    function say(m, bad) { st.textContent = m; st.className = 'mail-status' + (bad ? ' bad' : ''); }
    function busy(x) { b.querySelectorAll('[data-mail]').forEach(function (k) { k.disabled = x; }); }
    b.addEventListener('click', function (e) {
      var k = e.target.closest('[data-mail]'); if (!k) return;
      var o = C[k.getAttribute('data-mail')];
      (gate || function (fn) { fn(); })(function () {
        busy(true); say('Preparing your documents for printing... this can take up to a minute.');
        Promise.resolve().then(makePdf).then(upload).then(function (id) {
          say('Taking you to payment...');
          location.href = o.link + (o.link.indexOf('?') > -1 ? '&' : '?') + 'client_reference_id=' + encodeURIComponent(id);
        }).catch(function () {
          busy(false);
          say('Something went wrong sending your documents. Please try again, or email support@tovakin.com.', true);
        });
      });
    });
  }
  return { on: on, box: box, wire: wire };
})();
