/* CUSTOMER RATING (24 Dec 2026, Greg). The "How was Tovakin?" box on the payment-received page (paid.html), shown
   under "You're all set" once a payment is confirmed. js/paid.js calls window.GVRating.show().

   It asks for 1 to 5 stars, what the customer liked and disliked, and whether we may post it with their first name,
   last initial and state. Everyone who pays sees the same box and the same thank-you, whatever they rate.

   What it sends: only what is typed in this box, plus the Stripe receipt number (so a rating can be matched to a real
   order) and whether the order was free. It goes to the Cloudflare program "tovakin-leads" (cloudflare/leads.js,
   /rating), which saves it and emails it to Greg. Nothing is posted on the site automatically: to show one, copy it
   into js/testimonials.js. Nothing here is sent to Meta or Google. */
window.GVRating = (function () {
  'use strict';
  var SEND_URL = 'https://tovakin-leads.gdm805.workers.dev';
  var KEY = 'tovakin.rated.v1';
  var WORDS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
  var STATES = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];

  function rated() { try { return JSON.parse(localStorage.getItem(KEY) || '[]') || []; } catch (e) { return []; } }
  function remember(session) { try { localStorage.setItem(KEY, JSON.stringify(rated().concat(session).slice(-50))); } catch (e) { /* storage blocked */ } }

  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.6 1.1 6.45L12 17.45 6.2 20.5l1.1-6.45-4.7-4.6 6.5-.95z"/></svg>';
  var THANKS = '<h2>Thank you</h2><p class="rate-lead">Your rating was sent. If anything needs fixing, or you’d like us to change or remove your comments, email <a href="mailto:support@tovakin.com">support@tovakin.com</a>.</p>';

  function show(after, opts) {
    var session = opts.session;
    if (!after || !session) return;
    var box = document.createElement('section');
    box.className = 'rate-card';
    box.setAttribute('aria-label', 'Rate Tovakin');
    after.parentNode.insertBefore(box, after.nextSibling);
    if (rated().indexOf(session) > -1) { box.innerHTML = THANKS; return; }

    var stars = '';
    for (var i = 1; i <= 5; i++) stars += '<label class="rate-star"><input type="radio" name="rate-stars" value="' + i + '"><span class="sr-only">' + i + (i === 1 ? ' star, ' : ' stars, ') + WORDS[i] + '</span>' + STAR + '</label>';
    box.innerHTML =
      '<h2>How was Tovakin?</h2>' +
      '<p class="rate-lead">Good or bad, your honest rating helps us improve. It’s optional.</p>' +
      '<fieldset class="rate-stars"><legend class="sr-only">Your rating, from 1 to 5 stars</legend>' + stars + '</fieldset>' +
      '<p class="rate-word" aria-live="polite">Tap a star to rate</p>' +
      '<div class="rate-more" hidden>' +
        '<label for="rate-liked">What did you like? <span>(optional)</span></label>' +
        '<textarea class="rate-input" id="rate-liked" rows="3" maxlength="1000"></textarea>' +
        '<label for="rate-disliked">What didn’t you like, or what could be better? <span>(optional)</span></label>' +
        '<textarea class="rate-input" id="rate-disliked" rows="3" maxlength="1000"></textarea>' +
        '<p class="rate-fine">Please leave out private details, such as what’s in your documents.</p>' +
        '<label class="rate-ok"><input type="checkbox" id="rate-ok"><span>Tovakin may post my rating and comments publicly, with my first name, last initial and state.</span></label>' +
        '<div class="rate-who" hidden>' +
          '<div><label for="rate-shown">First name and last initial</label><input class="rate-input" id="rate-shown" type="text" maxlength="40" autocomplete="off" placeholder="Such as Linda M."></div>' +
          '<div><label for="rate-place">State</label><select class="rate-input" id="rate-place"><option value="">Choose your state</option>' +
            STATES.map(function (s) { return '<option>' + s + '</option>'; }).join('') + '</select></div>' +
        '</div>' +
        '<button class="btn btn-primary" type="button">Send my rating</button>' +
        '<p class="rate-msg" role="alert"></p>' +
        '<p class="rate-fine">If you don’t check the box, only Tovakin sees this. See our <a href="privacy.html">privacy policy</a>.</p>' +
      '</div>';

    function $(s) { return box.querySelector(s); }
    var picked = 0, labels = box.querySelectorAll('.rate-star'), ok = $('#rate-ok'), who = $('.rate-who'), btn = $('button'), msg = $('.rate-msg');
    $('.rate-stars').addEventListener('change', function (e) {
      picked = Number(e.target.value);
      for (var n = 0; n < labels.length; n++) labels[n].classList.toggle('on', n < picked);
      $('.rate-word').textContent = WORDS[picked];
      $('.rate-more').hidden = false;
    });
    ok.addEventListener('change', function () { who.hidden = !ok.checked; });
    box.addEventListener('input', function () { msg.textContent = ''; });

    btn.addEventListener('click', function () {
      var name = $('#rate-shown').value.trim(), state = $('#rate-place').value;
      if (ok.checked && !name) { msg.textContent = 'Please add the name to show, or uncheck the box.'; $('#rate-shown').focus(); return; }
      if (ok.checked && !state) { msg.textContent = 'Please choose your state, or uncheck the box.'; $('#rate-place').focus(); return; }
      btn.disabled = true; btn.textContent = 'Sending…'; msg.textContent = '';
      fetch(SEND_URL + '/rating', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session: session, free: !!opts.free, stars: picked,
          liked: $('#rate-liked').value.trim(), disliked: $('#rate-disliked').value.trim(),
          mayPost: ok.checked, name: ok.checked ? name : '', state: ok.checked ? state : ''
        })
      }).then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok) throw new Error('send'); }); })
        .then(function () { remember(session); box.innerHTML = THANKS; box.tabIndex = -1; box.focus(); })
        .catch(function () { btn.disabled = false; btn.textContent = 'Send my rating'; msg.textContent = 'That didn’t go through. Please try again in a minute.'; });
    });
  }
  return { show: show };
})();
