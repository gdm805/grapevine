/* PRINTED AND SHIPPED (5 Dec 2026, Greg): the "Want it on paper?" section on the pricing page.
   Printed documents $49, or printed in a 1" binder with labeled tabs $118. Shipping (USPS Priority Mail) included.
   The section stays hidden until BOTH Stripe Payment Links below are filled in. In Stripe, make each link
   collect the customer's shipping address and email (Payment Link > Options > Collect customers' addresses).
   photo: set to true once images/photos/binder-1600.jpg (and -800.jpg) are in place. */
window.GV_PRINT = {
  docsLink: '',     /* Stripe Payment Link for Printed documents, $49 */
  binderLink: '',   /* Stripe Payment Link for Printed documents in a binder with tabs, $118 */
  photo: false
};

(function () {
  var c = window.GV_PRINT || {}, sec = document.getElementById('print');
  if (!sec || !c.docsLink || !c.binderLink) return;
  var a = sec.querySelector('[data-print="docs"]'), b = sec.querySelector('[data-print="binder"]');
  if (a) a.href = c.docsLink;
  if (b) b.href = c.binderLink;
  var fig = sec.querySelector('.print-photo');
  if (fig && c.photo) fig.hidden = false;
  sec.hidden = false;
})();
