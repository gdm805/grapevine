/* PRINT AND BINDER (5 Dec 2026, Greg): the "No printer? No problem." section on the pricing page.
   print:  the customer's finished documents, printed and mailed. After paying, they email their PDF to
           support@tovakin.com; we print, ship and delete it (see privacy.html s2 and s8).
   bundle: printed documents filed in the binder.
   binder: an empty custom 1-inch padded binder with a labeled tab for each document type.
   Each card stays hidden until its link is filled in. Every Stripe Payment Link must collect the customer's
   shipping address (Payment Link > Options > Collect customer addresses > Billing and shipping; turn OFF
   Managed Payments, which blocks physical goods).
   price: change it here and in the Stripe Payment Link together.
   photo: set to true once images/photos/binder-1600.jpg, binder-800.jpg and the .webp copies are in place. */
window.GV_PRINT = {
  print:  { link: '', price: 49 },
  bundle: { link: '', price: 138 },
  binder: { link: 'https://buy.stripe.com/cNi6oHc5R5WvcqC68D2oE0l', price: 79 },
  photo: false
};

(function () {
  var c = window.GV_PRINT || {}, sec = document.getElementById('binder');
  if (!sec) return;
  var any = false;
  sec.querySelectorAll('[data-print-item]').forEach(function (card) {
    var item = c[card.getAttribute('data-print-item')];
    if (!item || !item.link) return;
    var a = card.querySelector('[data-print-link]'), p = card.querySelector('[data-print-price]');
    if (a) a.href = item.link;
    if (p && item.price) p.textContent = '$' + item.price;
    card.hidden = false;
    any = true;
  });
  var fig = sec.querySelector('.binder-photo');
  if (fig && c.photo) fig.hidden = false;
  if (any) sec.hidden = false;
})();
