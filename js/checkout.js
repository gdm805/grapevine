(function () {
  'use strict';

  /* ------------------------------------------------------------------
     TURNING ON REAL PAYMENTS: the one place to paste your Stripe Payment Links.
     A Payment Link is a ready-made, Stripe-hosted checkout page -- no code on your part beyond
     pasting the URL here.

     Each plan now has TWO prices -- single and couple (see js/plans.js) -- so Stripe needs TWO
     Payment Links per plan, six total.

     1. In your Stripe Dashboard, create a Payment Link for each plan/household combination, at the
        matching price in js/plans.js (Products > Add a Payment Link, one per row below).
     2. In that Payment Link's settings, under "After payment", choose "Redirect customers to a website"
        and enter, for the Will plan's single-person link:
          https://www.tovakin.com/paid.html?plan=will&household=single&session_id={CHECKOUT_SESSION_ID}
        Swap "will" and "single" for the matching plan/household on each link. Type {CHECKOUT_SESSION_ID}
        exactly like that -- Stripe
        fills it in automatically; it is not something you type in yourself.
     3. Paste the six Payment Link URLs below.

     Until a plan/household's link is filled in, its "Continue to secure payment" button is replaced
     with a plain notice, so the page never looks broken while you're getting Stripe set up.

     TO TEST: once the payment check is set up (GV_PAYMENT_CHECK_URL in js/plans.js, HOW-TO-EDIT.txt 3d),
     pay through a test link with Stripe's fake card 4242 4242 4242 4242. Typing paid.html?plan=will only
     unlocks anything while GV_PAYMENT_CHECK_URL is still empty.

     IMPORTANT: every link below must also be listed in PAYMENT_LINKS in cloudflare/payment-check.js, or
     payments through it can't be confirmed.
     ------------------------------------------------------------------ */
  /* LIVE links (real money), created 1 Nov 2026 with Managed Payments on. */
  var PAYMENT_LINKS = {
    will: { single: 'https://buy.stripe.com/bJe3cv3zl3On3U69kP2oE00', couple: 'https://buy.stripe.com/8x2cN5gm798H8am54z2oE01' },
    /* the Will Package at $199 / $329, live links created 21 Nov 2026 (the old $249 / $399 links stay in
       cloudflare/payment-check.js so earlier payments still unlock) */
    essentials: { single: 'https://buy.stripe.com/7sYcN5edZ70zfCOcx12oE0h', couple: 'https://buy.stripe.com/eVqdR95HtdoXfCO54z2oE0i' },
    complete: { single: 'https://buy.stripe.com/4gMeVdedZ70z4Ya1Sn2oE04', couple: 'https://buy.stripe.com/00wfZhd9Vfx52Q20Oj2oE05' },
    /* the smaller offers from "Need a smaller package?" -- paste each Stripe link between the quotes.
       "doc" is used for every single document (they all cost the same); the checkout page remembers which
       document was chosen and paid.html unlocks that one. Until a link is filled in, the checkout page
       shows the "Payments aren't turned on yet" notice for that offer. */
    doc: { single: 'https://buy.stripe.com/fZu7sL1rd4Sr9eq7cH2oE06', couple: 'https://buy.stripe.com/dRm5kD7PB4Sr9eq7cH2oE07' },
    /* the lower-priced single documents (GV_PLANS.docTier in js/plans.js): $19 = Important Contacts and Schedule A
       and $29 = Dementia Care Preferences (each one link, one price for everyone). Paste each Stripe link between the quotes. */
    doc19: { single: 'https://buy.stripe.com/00w6oHc5RgB9eyKcx12oE08', couple: 'https://buy.stripe.com/00w6oHc5RgB9eyKcx12oE08' },
    doc29: { single: 'https://buy.stripe.com/8x214nedZ5WvfCO8gL2oE09', couple: 'https://buy.stripe.com/8x214nedZ5WvfCO8gL2oE09' },
    /* $79 = the Pet Trust, live link created 20 Nov 2026 (also in cloudflare/payment-check.js, tier 79) */
    doc79: { single: 'https://buy.stripe.com/aFa6oH5Htet1bmy7cH2oE0g', couple: 'https://buy.stripe.com/aFa6oH5Htet1bmy7cH2oE0g' },
    health: { single: 'https://buy.stripe.com/dRm8wP0n94Sr62e9kP2oE0a', couple: 'https://buy.stripe.com/3cIfZhgm72Kj9eqcx12oE0b' },
    trustpaper: { single: 'https://buy.stripe.com/fZu00j2vhckT76iaoT2oE0d', couple: 'https://buy.stripe.com/28EdR9d9VdoXfCOaoT2oE0c' },
    /* the Trust Package ($349 one person / $429 a couple's joint trust). 16 Dec 2026: raised to $389 / $479; replace these two links with the new $389 / $479 Stripe links (keep the old ones in cloudflare/payment-check.js) */
    trustonly: { single: 'https://buy.stripe.com/4gMcN5fi384D0HU7cH2oE0e', couple: 'https://buy.stripe.com/6oU8wP0n9bgP1LY1Sn2oE0o' },
    /* the living trust on its own ($249 one person / $299 a couple's joint trust), 21 Nov 2026 */
    trustdoc: { single: 'https://buy.stripe.com/aFafZh2vhacLgGSdB52oE0j', couple: 'https://buy.stripe.com/4gM9AT7PBfx51LYcx12oE0k' }
  };

  function qs(name) { try { return new URLSearchParams(location.search).get(name); } catch (e) { return null; } }
  function money(n) { return window.GV_PLANS && window.GV_PLANS.money ? window.GV_PLANS.money(n) : '$' + n.toLocaleString('en-US'); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var GV = window.GV_PLANS || { order: [], prices: {}, plans: {} };
  var RETURN_LABELS = { 'package.html': 'your package summary', 'will.html': 'your will', 'pour-over.html': 'your pour-over will', 'dpoa.html': 'your power of attorney', 'dementia.html': 'your care preferences', 'hcd.html': 'your health care directive', 'hipaa.html': 'your HIPAA authorization', 'trust.html': 'your living trust', 'trust-joint.html': 'your joint living trust', 'cert.html': 'your certification of trust', 'affidavit.html': 'your affidavit of trustee', 'assignment.html': 'your assignment of personal property', 'finalwishes.html': 'your final wishes', 'contacts.html': 'your important contacts', 'schedulea.html': 'your Schedule A', 'petrust.html': 'your pet trust', 'trust-amendment.html': 'your trust amendment', 'codicil.html': 'your codicil', 'tod-deed.html': 'your transfer on death deed' };
  var RETURN_DOC = { 'will.html': 'will', 'pour-over.html': 'pourover', 'dpoa.html': 'dpoa', 'dementia.html': 'dementia', 'hcd.html': 'hcd', 'hipaa.html': 'hipaa', 'trust.html': 'trust', 'trust-joint.html': 'trustjoint', 'cert.html': 'cert', 'affidavit.html': 'affidavit', 'assignment.html': 'assignment', 'finalwishes.html': 'finalwishes', 'contacts.html': 'contacts', 'schedulea.html': 'schedulea', 'petrust.html': 'petrust', 'trust-amendment.html': 'trustamend', 'codicil.html': 'codicil', 'tod-deed.html': 'todd' };

  var root = document.getElementById('checkout');
  if (!root) return;

  var plan = qs('plan'); if (!GV.plans[plan]) plan = 'essentials';
  var ret = qs('return') || '';
  var validReturn = Object.prototype.hasOwnProperty.call(RETURN_LABELS, ret) ? ret : '';

  /* household (single or couple) -- the URL wins if present; otherwise fall back to whatever was last
     chosen on the pricing page in this browser, so the choice survives the trip through a builder. */
  var household = qs('household');
  if (household !== 'single' && household !== 'couple') {
    try { household = sessionStorage.getItem('gv.household') === 'couple' ? 'couple' : 'single'; } catch (e) { household = 'single'; }
  }
  try { sessionStorage.setItem('gv.household', household); } catch (e) {}

  /* location.pathname (not a hardcoded filename) so this link works however this page is actually served */
  function switchLink(k) { return location.pathname + '?plan=' + k + '&household=' + household + (validReturn ? '&return=' + encodeURIComponent(validReturn) : ''); }
  function householdLink(h) { return location.pathname + '?plan=' + plan + '&household=' + h + (validReturn ? '&return=' + encodeURIComponent(validReturn) : ''); }

  function switcher() {
    return '<div class="plan-switch" role="group" aria-label="Choose a plan">' + GV.order.map(function (k) {
      var p = GV.plans[k], on = k === plan;
      return '<a class="switch-pill' + (on ? ' on' : '') + '" href="' + switchLink(k) + '" aria-current="' + (on ? 'true' : 'false') + '">' + esc(p.name) + ' <span>' + money(GV.priceFor(k, household)) + '</span></a>';
    }).join('') + '</div>';
  }

  function householdToggle() {
    return '<div class="plan-switch household-switch" role="group" aria-label="Household size">' +
      '<a class="switch-pill' + (household === 'single' ? ' on' : '') + '" href="' + householdLink('single') + '" aria-current="' + (household === 'single' ? 'true' : 'false') + '">Just me</a>' +
      '<a class="switch-pill' + (household === 'couple' ? ' on' : '') + '" href="' + householdLink('couple') + '" aria-current="' + (household === 'couple' ? 'true' : 'false') + '">Me and my spouse or partner</a>' +
      '</div>';
  }

  function render() {
    var docLabel = RETURN_LABELS[validReturn];
    var docKey = RETURN_DOC[validReturn];
    /* one document per trust: a couple pays the same $49 as one person for these, using the single link */
    var payHousehold = (plan === 'doc' && docKey && (GV.trustSide || []).indexOf(docKey) > -1) ? 'single' : household;
    var p = GV.plans[plan], price = plan === 'doc' && docKey ? GV.docPrice(docKey, payHousehold) : GV.priceFor(plan, payHousehold);
    var regular = GV.regularFor ? (plan === 'doc' && docKey ? GV.docRegular(docKey, payHousehold) : GV.regularFor(plan, payHousehold)) : price;
    var sale = GV.saleOn && GV.saleOn() && window.GV_SALE;
    /* a single document's Stripe link depends on its price (doc, doc19 or doc29); doc19 and doc29 are one price for everyone */
    var linkPlan = plan === 'doc' && docKey && GV.docTier[docKey] ? GV.docTier[docKey] : plan;
    if (linkPlan === 'doc19' || linkPlan === 'doc29' || linkPlan === 'doc79') payHousehold = 'single';
    /* trust documents are priced per TRUST: the same price covers a couple's joint trust, but a couple with two
       separate trusts buys once for each trust */
    var perTrust = plan === 'trustpaper' || (plan === 'doc' && docKey && (GV.trustSide || []).indexOf(docKey) > -1);

    if (docKey && window.GVPay && window.GVPay.hasPaid(docKey)) {
      root.innerHTML =
        '<p class="overline">Checkout</p>' +
        '<h1>You’ve already unlocked ' + esc(docLabel) + '</h1>' +
        '<p class="lead">This browser shows you’ve already paid for a plan that includes this document. No need to pay again.</p>' +
        '<div class="order-card"><a class="btn btn-primary btn-lg" href="' + esc(window.GVUrl(validReturn)) + '">Continue to ' + esc(docLabel) + ' <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a></div>';
      return;
    }

    /* a single-document purchase: remember which document, so paid.html can unlock exactly that one */
    if (plan === 'doc' && docKey) { try { localStorage.setItem('grapevine.pending.doc', docKey); } catch (e) {} }
    var includes = (plan === 'doc' && docKey && window.GVFlow) ? [window.GVFlow.baseLabel(docKey)] : p.includes;
    var link = ((PAYMENT_LINKS[linkPlan] || {})[payHousehold] || '').trim();
    var payHref = '#';
    /* which ad brought this visitor (js/nav.js, last 30 days) rides on the end of the Stripe reference: "will_single_ad-meta-kids-will".
       The payment check reads only the first three parts, so this never changes what is unlocked. */
    var adTag = '';
    try {
      var ad = JSON.parse(localStorage.getItem('grapevine.adsrc.v1') || 'null');
      if (ad && Date.now() - (ad.at || 0) < 30 * 864e5 && (ad.source || ad.campaign)) adTag = '_ad-' + [ad.source, ad.campaign].filter(Boolean).join('-');
    } catch (e) { adTag = ''; }
    if (link) { payHref = link + (link.indexOf('?') > -1 ? '&' : '?') + 'client_reference_id=' + encodeURIComponent(plan + '_' + payHousehold + (plan === 'doc' && docKey ? '_' + docKey : (adTag ? '_x' : '')) + adTag); }
    /* beta testers: Stripe applies the 100%-off code for them (see GV_BETA in js/plans.js) */
    /* the price shown here goes to the Meta Pixel when the pay button is clicked (InitiateCheckout, below) */
    payValue = betaTester() ? 0 : Math.round(Number(price || 0) * 100) / 100;
    if (link && betaTester()) payHref += '&prefilled_promo_code=' + encodeURIComponent(window.GV_BETA.code);
    /* the holiday sale: Stripe applies the sale's promotion code for everyone (js/plans.js GV_SALE) */
    else if (link && sale) payHref += '&prefilled_promo_code=' + encodeURIComponent(sale.code);

    /* arrived from a finished document: a short page (1 Nov 2026, Greg): no side panel, the household goes with the
       price, a package's list folds away, and a known state isn't asked again. The refund note and the Terms box stay. */
    var grid = root.closest && root.closest('.checkout-grid');
    if (grid) grid.classList.toggle('compact', !!docLabel);
    var whatIncludes = '<ul class="includes">' + includes.map(function (x) { return '<li><svg class="ico" aria-hidden="true"><use href="#i-check"/></svg>' + esc(x) + '</li>'; }).join('') + '</ul>';

    root.innerHTML =
      '<p class="overline">Checkout</p>' +
      /* arrived from a finished document: the plan was chosen before the questions, so this page names what
         they're buying -- the whole package, or the one document -- and goes straight to paying */
      '<h1>' + (docLabel ? (plan === 'doc' || plan === 'trustdoc' ? 'Unlock ' + esc(docLabel) : 'Unlock your ' + esc(p.name) + ' package') : 'Choose your plan') + '</h1>' +
      (docLabel
        ? '<p class="lead">' + (plan === 'doc' || plan === 'trustdoc' ? 'Pay once, and this document unlocks for download.' : 'Pay once, and every document in your ' + esc(p.name) + ' package unlocks for download.') + '</p>'
        : '<p class="lead">Every price is one-time. Pick the plan that fits, then continue to secure payment.</p>') +
      (docLabel ? '' : '<p class="household-label">Pricing for</p>' + householdToggle() + switcher()) +
      '<div class="order-card">' +
        '<div class="order-head"><h2>' + esc(p.name) + '</h2><p class="price"><span class="amt">' + (GV.priceHtml ? GV.priceHtml(price, regular) : money(price)) + '</span><span class="per">one-time' + (payHousehold === 'couple' ? ', for a couple' : docLabel && linkPlan !== 'doc19' && linkPlan !== 'doc29' && linkPlan !== 'doc79' && !perTrust ? ', for one person' : '') + '</span></p></div>' +
        (docLabel
          ? (plan === 'doc' || includes.length < 2 ? '' : '<details class="includes-fold"><summary>What’s included</summary>' + whatIncludes + '</details>')
          : '<p class="plan-lead">' + esc(p.lead === 'Just your will' ? p.lead : 'Includes') + '</p>' + whatIncludes) +
        /* the living trust on its own: the Trust Package, side by side, as the other choice (21 Nov 2026, Greg) */
        (sale ? '<p class="sale-note"><strong>' + esc(sale.name) + ': ' + sale.percent + '% off</strong> through December 31. The payment page shows the discount before you pay.</p>' : '') +
        (plan === 'trustdoc' && GV.plans.trustonly ? '<p class="alt-plan">Or the <strong>Trust Package</strong>, ' + money(GV.priceFor('trustonly', household)) + ': this trust with its paperwork (Schedule A, Certification of Trust, Affidavit of Trustee, Assignment), a pour-over will, powers of attorney, health care documents, Final Wishes and Important Contacts. <a href="' + switchLink('trustonly') + '">Choose the Trust Package</a></p>' : '') +
        (perTrust ? '<p class="per-trust">Priced per trust. One purchase covers one trust, including a married couple’s joint trust. If you and your spouse or partner each have your own separate trust, you’ll need one for each person.</p>' : '') +
        (link
          ? statePick(!!docLabel) + betaSurvey() + caNotice(p, price, includes) + termsFold() + (!buyerState()
            ? '<button class="btn btn-primary btn-lg" type="button" disabled>Choose the state where you live above</button>'
            : window.GVClosedState && window.GVClosedState(buyerState())
            ? '<button class="btn btn-primary btn-lg" type="button" disabled>Not available in ' + esc(buyerState()) + ' yet</button>'
            : betaTester() && !surveyDone()
            ? '<button class="btn btn-primary btn-lg" type="button" disabled>Submit the survey above to unlock this button</button>'
            : isCA() && !caAck
            ? '<button class="btn btn-primary btn-lg" type="button" disabled>Confirm you\u2019ve read the California notice above</button>'
            : !termsAck
            ? '<button class="btn btn-primary btn-lg" type="button" disabled>Agree to the Terms and Conditions above to continue</button>'
            : '<a class="btn btn-primary btn-lg" href="' + payHref + '">' + (betaTester() ? 'Continue &mdash; your documents are free' : 'Continue to secure payment') + ' <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a>')
          : '<div class="pay-off"><p><strong>Payments aren’t turned on yet.</strong> Add a Stripe Payment Link for the ' + esc(p.name) + ' plan (' + household + ') in <code>js/checkout.js</code>, or open <code>paid.html?plan=' + plan + '&household=' + household + '</code> to try the unlocked view.</p></div>') +
        '<p class="secure-note"><svg class="ico" aria-hidden="true"><use href="#i-lock"/></svg>Handled by Stripe on their own secure page. We never see or store your card details.</p>' +
        '<p class="buy-disclaimer">Your purchase is sold through Link, Stripe’s checkout service, so your receipt and card statement may show “Link” rather than “Tovakin.”</p>' +
        '<p class="buy-disclaimer"><strong>Tovakin is not a law firm.</strong> These documents are not a substitute for the advice of an attorney.</p>' +
      '</div>' +
      '<p class="keep-drafting">Not ready to pay? <a href="' + window.GVUrl(validReturn || p.goesTo) + '">Go back to your documents</a> — your answers stay saved in this browser, and you can come back to pay whenever you like.' +
      (docLabel ? ' <a href="' + window.GVUrl('pricing.html') + '?household=' + household + '">Choose a different plan</a>' : '') + '</p>';
  }

  /* ---------- the beta test (GV_BETA in js/plans.js) ----------
     A beta tester is someone who arrived through the ?beta=1 invitation link while the beta is on. Before paying,
     they complete the feedback survey (a Tally form embedded here); Tally tells this page when it has been
     submitted, which unlocks the payment button, and Stripe then applies the 100%-off code. Remembered in this
     browser, so a tester who buys more than once takes the survey once. */
  function betaTester() {
    var b = window.GV_BETA;
    if (!b || !b.on || !b.code || !b.survey) return false;
    /* one free checkout per tester: after it (paid.js sets grapevine.beta.used), checkout is back to normal */
    try { return localStorage.getItem('grapevine.beta') === '1' && localStorage.getItem('grapevine.beta.used') !== '1'; } catch (e) { return false; }
  }
  function surveyDone() { try { return localStorage.getItem('grapevine.beta.survey') === '1'; } catch (e) { return false; } }
  function betaSurvey() {
    if (!betaTester()) return '';
    if (surveyDone()) return '<div class="beta-box done"><p><strong>Thank you for your feedback.</strong> As a beta tester your documents are free: the discount is applied for you on the payment page, so the total shows $0.00.</p></div>';
    var src = 'https://tally.so/embed/' + encodeURIComponent(window.GV_BETA.survey) + '?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1';
    return '<div class="beta-box"><p class="beta-kicker">Beta tester</p>' +
      '<h3>Last step: answer a few questions</h3>' +
      '<ol class="beta-steps"><li>Answer the short survey below (about 5 minutes) and click <strong>Submit</strong> at the end.</li><li>Then click the purple button under the survey. Your total will be $0.00.</li><li>Download your documents, then print them from the PDF.</li></ol>' +
      '<iframe class="beta-survey" data-tally-src="' + src + '" loading="lazy" width="100%" height="700" frameborder="0" title="Tovakin beta tester survey"></iframe></div>';
  }
  /* Tally's own embed script sizes the survey to its full height (no scrolling inside the box). If it can't
     load, the survey still shows, just at a fixed height. */
  function loadSurvey() {
    var f = root.querySelector('.beta-survey');
    if (!f) return;
    function fallback() { if (!f.getAttribute('src')) f.setAttribute('src', f.getAttribute('data-tally-src')); }
    if (window.Tally && window.Tally.loadEmbeds) { window.Tally.loadEmbeds(); setTimeout(fallback, 3000); return; }
    var sc = document.createElement('script');
    sc.src = 'https://tally.so/widgets/embed.js';
    sc.onload = function () { if (window.Tally && window.Tally.loadEmbeds) window.Tally.loadEmbeds(); setTimeout(fallback, 3000); };
    sc.onerror = fallback;
    document.head.appendChild(sc);
  }
  window.addEventListener('message', function (e) {
    if (!betaTester() || !/^https:\/\/tally\.so$/.test(e.origin)) return;
    var d = e.data;
    if (typeof d === 'string' && d.indexOf('Tally.FormSubmitted') > -1) {
      try { localStorage.setItem('grapevine.beta.survey', '1'); } catch (x) {}
      render();
      /* bring the thank-you note and the now-unlocked button into view */
      var done = root.querySelector('.beta-box.done');
      if (done && done.scrollIntoView) done.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  /* CALIFORNIA NOTICE (Cal. Bus. & Prof. Code 6410): shown when the customer's state (from "About you") is
     California. The bold statements are the ones 6410(b) requires in 12-point bold; (b)(3) and (b)(5) -- the
     county clerk's details -- appear only once GV_CA_LDA.registered is true (js/plans.js). */
  var caAck = false;
  var TERMS_VERSION = 'November 1, 2026';   /* the "Last updated" date on terms.html */
  function isCA() {
    try { return ((JSON.parse(localStorage.getItem('grapevine.profile.v1') || '{}') || {}).state || '') === 'California'; } catch (e) { return false; }
  }
  function caNotice(p, price, includes) {
    if (!isCA()) return '';
    var r = window.GV_CA_LDA || {};
    var reg = r.registered ? '<p>Grapevine Docs LLC is registered as a legal document assistant in ' + esc(r.county) + ' County. County clerk: ' + esc(r.clerkAddress) + (r.clerkPhone ? ', ' + esc(r.clerkPhone) : '') + (r.clerkWebsite ? ', ' + esc(r.clerkWebsite) : '') + '.</p>' +
      '<p class="ca-bold">The county clerk has not evaluated or approved the registrant\u2019s knowledge or experience, or the quality of the registrant\u2019s services.</p>' : '';
    return '<div class="ca-notice" id="ca-notice"><h3>Notice to California customers</h3>' +
      '<p><strong>Services:</strong> software you use to prepare your own ' + esc(p.name) + ' documents (' + esc(includes.join(', ')) + '). <strong>Cost:</strong> ' + money(price) + ', one time.</p>' +
      reg +
      '<p class="ca-bold">Tovakin is not an attorney and may not perform the legal services that an attorney performs.</p>' +
      '<p class="ca-bold">You may obtain information about free or low-cost representation through a local bar association or legal aid foundation. If you believe you have been a victim of fraud, the unauthorized practice of law, or any other injury, you may contact local law enforcement, a district attorney, or a legal aid foundation.</p>' +
      '<p class="ca-bold">Tovakin is not permitted to engage in the practice of law, including providing any kind of advice, explanation, opinion, or recommendation to you about possible legal rights, remedies, defenses, options, selection of forms, or strategies.</p>' +
      '<p>Under California Business and Professions Code section 6409.1, the venue for an action arising out of a dispute between you and Tovakin is the county where you have your primary residence.</p>' +
      '<p class="ca-cancel"><strong>Your right to cancel:</strong> you may cancel this purchase within 24 hours by giving us any written statement that you are canceling, by email to <a href="mailto:support@tovakin.com">support@tovakin.com</a> or by mail to Grapevine Docs LLC at the address in our Terms. A mailed cancellation is effective on its postmark date. We will then promptly return your payment, except fees for services actually, necessarily, and reasonably performed for you with your knowing and express written consent.</p>' +
      '<label class="check ca-ack"><input type="checkbox" id="ca-ack"' + (caAck ? ' checked' : '') + '><span>I have read the California notice above.</span></label></div>';
  }
  /* agreeing to the Terms is required before payment (Greg, 10 Oct 2026): the pay button stays switched off until
     this box is ticked, every visit. Every path to payment and download comes through this page. The agreement is
     also noted in this browser with the terms' "Last updated" date. At launch, Stripe's own terms box and the payment
     check's REQUIRE_TERMS go on too (cloudflare/payment-check.js), so a payment can't unlock anything without it. */
  /* THE BUYER'S STATE: asked of everyone at checkout (filled in from their documents when known), because single
     documents and some packages skip "About you". It decides the California notice and blocks states where
     Tovakin isn't available (GV_CLOSED_STATES in js/plans.js). Saved to the shared profile. */
  var STATE_NAMES = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'District of Columbia', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];
  function readProf() { try { return JSON.parse(localStorage.getItem('grapevine.profile.v1') || '{}') || {}; } catch (e) { return {}; } }
  function buyerState() { var s = readProf().state || ''; return STATE_NAMES.indexOf(s) > -1 ? s : ''; }
  function statePick(compact) {
    var cur = buyerState(), closed = window.GVClosedState ? window.GVClosedState(cur) : '';
    /* arriving from a finished document, the state was given on the document's first screen: don't ask again.
       The closed-state check still runs; the question appears only if the state is closed or wasn't saved. */
    if (compact && cur && !closed) return '';
    return '<div class="state-pick"><label for="buyer-state">State where you live</label>' +
      '<select class="input" id="buyer-state"><option value="">Choose your state</option>' +
      STATE_NAMES.map(function (s) { return '<option' + (s === cur ? ' selected' : '') + '>' + esc(s) + '</option>'; }).join('') + '</select>' +
      (closed ? '<p class="state-closed">' + esc(closed) + '</p>' : '') + '</div>';
  }
  root.addEventListener('change', function (e) {
    if (!e.target || e.target.id !== 'buyer-state') return;
    try { var pr = readProf(); pr.state = e.target.value; localStorage.setItem('grapevine.profile.v1', JSON.stringify(pr)); } catch (x) { /* storage blocked */ }
    render();
  });

  var termsAck = false;
  root.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'terms-ack') {
      termsAck = e.target.checked;
      if (termsAck) { try { localStorage.setItem('grapevine.terms', JSON.stringify({ agreed: new Date().toISOString(), version: TERMS_VERSION })); } catch (x) { /* ignore */ } }
      render();
      var t = document.getElementById('terms-ack'); if (t) t.focus();
      return;
    }
    if (e.target && e.target.id === 'ca-ack') { caAck = e.target.checked; render(); var n = document.getElementById('ca-notice'); if (n && caAck) { var b = root.querySelector('.order-card .btn-primary'); if (b && b.scrollIntoView) b.scrollIntoView({ block: 'center' }); } }
  });

  /* the Terms and Conditions, readable right here before paying. The text itself lives only in terms.html
     (its <div class="prose">) and is loaded into this fold-down the first time it's opened, so there is one
     copy to edit. Agreeing happens on Stripe's page: each Payment Link has "require customers to accept your
     terms of service" switched on, and the Cloudflare payment check refuses payments without that consent. */
  function termsFold() {
    var url = window.GVUrl('terms.html');
    /* the refund policy, shown before payment (21 Oct 2026): several states (New York GBL 218-a, Ohio CSPA and others)
       require the refund policy to be disclosed conspicuously before purchase. Keep in step with terms.html section 7.
       4 Dec 2026 (Greg): all sales final replaced by a 30-day money-back guarantee. */
    return '<p class="refund-note"><strong>30-day money-back guarantee.</strong> Not happy with your documents? Email us within 30 days of your purchase for a full refund. <a href="' + url + '#s7" target="_blank" rel="noopener">Refund policy</a></p>' +
      '<label class="check terms-ack"><input type="checkbox" id="terms-ack"' + (termsAck ? ' checked' : '') + '><span>I have read and agree to the <a href="' + url + '" target="_blank" rel="noopener">Terms and Conditions</a>, and I understand that <strong>disputes are resolved by individual arbitration, not class actions or jury trials</strong> (Section 14).</span></label>' +
      '<details class="terms-fold"><summary>Read the Terms and Conditions</summary>' +
      '<div class="terms-box" data-terms tabindex="0">Loading…</div>' +
      '<p class="terms-open"><a href="' + url + '" target="_blank" rel="noopener">Open the terms in a new tab</a></p></details>';
  }
  root.addEventListener('toggle', function (e) {
    var d = e.target;
    if (!d.classList || !d.classList.contains('terms-fold') || !d.open) return;
    var box = d.querySelector('[data-terms]');
    if (!box || box.getAttribute('data-loaded')) return;
    fetch(window.GVUrl('terms.html')).then(function (r) { return r.text(); }).then(function (html) {
      var prose = new DOMParser().parseFromString(html, 'text/html').querySelector('.prose');
      if (!prose) throw new Error('no terms');
      box.innerHTML = prose.innerHTML;
      box.setAttribute('data-loaded', '1');
    }).catch(function () {
      box.innerHTML = '<p>The terms couldn’t load here. <a href="' + window.GVUrl('terms.html') + '" target="_blank" rel="noopener">Open them in a new tab</a>.</p>';
    });
  }, true);

  /* META PIXEL (4 Dec 2026): when the "Continue to secure payment" button is clicked, tell the Meta Pixel (in this
     page's head) that a checkout started, with the price and currency only -- never which document, nor anything typed.
     Stripe charges in US dollars. If the Pixel didn't load (blocked), nothing happens and payment works as usual. */
  var payValue = 0;
  root.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.btn-primary');
    if (!a || !/^https:\/\/buy\.stripe\.com\//.test(a.getAttribute('href') || '')) return;
    try { if (typeof window.fbq === 'function') window.fbq('track', 'InitiateCheckout', { value: payValue, currency: 'USD' }); } catch (x) { /* never block payment */ }
  });

  render();
  loadSurvey();
})();
