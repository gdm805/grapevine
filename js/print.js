/* PRINT AND BINDER (5 Dec 2026, Greg): the "No printer? No problem." section on the pricing page.
   Links and prices live in js/mailorder.js (GV_PRINT), loaded just before this file.
   binder: an empty padded binder with tabs, bought straight from its Stripe link.
   print and bundle: ordered from the Download screen after the documents are paid for (the PDF has to come
   along), so here their buttons send people to choose their documents. Each card stays hidden until its
   link is set (and, for print and bundle, the upload program too). */
(function () {
  var c = window.GV_PRINT || {}, sec = document.getElementById('binder');
  if (!sec) return;
  var any = false;
  sec.querySelectorAll('[data-print-item]').forEach(function (card) {
    var key = card.getAttribute('data-print-item'), item = c[key];
    if (!item || !item.link) return;
    if (key !== 'binder' && !c.uploadUrl) return;
    var a = card.querySelector('[data-print-link]'), p = card.querySelector('[data-print-price]');
    if (a && key === 'binder') a.href = item.link;
    if (p && item.price) p.textContent = '$' + item.price;
    card.hidden = false;
    any = true;
  });
  var fig = sec.querySelector('.binder-photo');
  if (fig && c.photo) fig.hidden = false;
  if (any) sec.hidden = false;
})();
