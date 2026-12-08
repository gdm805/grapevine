/* TESTIMONIALS (5 Dec 2026, Greg). The "What customers say" section on the home and pricing pages.
   It stays hidden until at least one testimonial is listed below, so the pages never show an empty box.
   ONLY REAL ONES: each must be a real customer's own words, used with their permission (FTC rules), and
   never edited to change its meaning. Use first name + last initial; the state is optional.
   To add one, copy a line like this inside the [ ] and fill it in:
     { quote: 'Their exact words here.', name: 'Sarah K.', state: 'Washington', doc: 'Will Package' },
   (doc is optional: what they bought.) If they got Tovakin free or at a discount (a beta tester, a friend),
   add  free: true  and the card says "Received free access" (FTC: disclose any free product or payment).
   Any other tie to disclose (family, friend, employee, a trade) goes in  note: ['Family member of the owner']
   (one line per item).
   An apostrophe inside the words needs a backslash: don\'t */
window.GV_TESTIMONIALS = [
  { quote: 'Having a family made me realize I couldn\'t put off getting our estate plan in place any longer, and Tovakin made the whole process way easier than I ever expected. One of the biggest barriers for my family was the financial burden. Tovakin made it affordable and easy to do from the comfort of our home. I\'ve already started recommending Tovakin to friends who have been procrastinating on their will or trust!', name: 'Cody J.', state: 'Washington', free: true },
  { quote: 'Its intuitive design, exceptional educational resources, and ease of use transformed what I had procrastinated for years into a manageable and rewarding experience. My only regret is not discovering Tovakin sooner!', name: 'Jeff M.', state: 'Washington', note: ['Family member of the owner', 'Received access in a trade'] },
];

(function () {
  var list = window.GV_TESTIMONIALS || [];
  if (!list.length) return;
  function esc(s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var html = list.map(function (t) {
    var who = esc(t.name) + (t.state ? ', ' + esc(t.state) : '');
    return '<figure class="tm-card"><blockquote>&ldquo;' + esc(t.quote) + '&rdquo;</blockquote>' +
      '<figcaption><strong>' + who + '</strong>' + (t.doc ? '<span>' + esc(t.doc) + '</span>' : '') + (t.free ? '<span>Received free access</span>' : '') + (t.note || []).map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('') + '</figcaption></figure>';
  }).join('');
  var secs = document.querySelectorAll('[data-testimonials]');
  for (var i = 0; i < secs.length; i++) {
    var grid = secs[i].querySelector('.tm-grid');
    if (grid) { grid.innerHTML = html; secs[i].hidden = false; }
  }
})();
