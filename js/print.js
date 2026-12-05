/* ESTATE PLANNING BINDER (5 Dec 2026, Greg): the "Keep it all in one place" section on the pricing page.
   An empty custom 1-inch padded binder with a labeled tab for each document type, mailed by USPS Priority Mail.
   The customer prints and files their own documents; Tovakin never receives them.
   The section stays hidden until link is filled in. In Stripe, make the Payment Link collect the customer's
   shipping address (Payment Link > Options > Collect customers' addresses).
   price: change it here and in the Stripe Payment Link together.
   photo: set to true once images/photos/binder-1600.jpg, binder-800.jpg and the .webp copies are in place. */
window.GV_BINDER = {
  link: 'https://buy.stripe.com/cNi6oHc5R5WvcqC68D2oE0l',
  price: 79,
  photo: false
};

(function () {
  var c = window.GV_BINDER || {}, sec = document.getElementById('binder');
  if (!sec || !c.link) return;
  var a = sec.querySelector('[data-binder-link]'), p = sec.querySelector('[data-binder-price]');
  if (a) a.href = c.link;
  if (p && c.price) p.textContent = '$' + c.price;
  var fig = sec.querySelector('.binder-photo');
  if (fig && c.photo) fig.hidden = false;
  sec.hidden = false;
})();
