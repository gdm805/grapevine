/* TESTIMONIALS (5 Dec 2026, Greg). The "What customers say" section on the home and pricing pages.
   It stays hidden until at least one testimonial is listed below, so the pages never show an empty box.
   ONLY REAL ONES: each must be a real customer's own words, used with their permission (FTC rules), and
   never edited to change its meaning. Use first name + last initial; the state is optional.
   To add one, copy a line like this inside the [ ] and fill it in:
     { quote: 'Their exact words here.', name: 'Sarah K.', state: 'Washington', doc: 'Will Package' },
   (doc is optional: what they bought.) If they got Tovakin free or at a discount (a beta tester, a friend),
   add  free: true  and the card says "Received free access" (FTC: disclose any free product or payment).
   An apostrophe inside the words needs a backslash: don\'t */
window.GV_TESTIMONIALS = [
];

(function () {
  var list = window.GV_TESTIMONIALS || [];
  if (!list.length) return;
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var html = list.map(function (t) {
    var who = esc(t.name) + (t.state ? ', ' + esc(t.state) : '');
    return '<figure class="tm-card"><blockquote>&ldquo;' + esc(t.quote) + '&rdquo;</blockquote>' +
      '<figcaption><strong>' + who + '</strong>' + (t.doc ? '<span>' + esc(t.doc) + '</span>' : '') + (t.free ? '<span>Received free access</span>' : '') + '</figcaption></figure>';
  }).join('');
  var secs = document.querySelectorAll('[data-testimonials]');
  for (var i = 0; i < secs.length; i++) {
    var grid = secs[i].querySelector('.tm-grid');
    if (grid) { grid.innerHTML = html; secs[i].hidden = false; }
  }
})();
