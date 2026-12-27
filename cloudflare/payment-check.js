/* Tovakin payment check -- a small program that runs on Cloudflare (a "Worker"), not on the website.

   WHAT IT DOES: after someone pays, Stripe sends them to paid.html with a receipt number in the link
   (session_id=cs_...). paid.html sends that number here. This program asks Stripe, using your secret
   Stripe key, whether that receipt is real and fully paid, and which of your Payment Links it came
   through. It answers with the plan that was ACTUALLY paid for. The website never sees your Stripe key,
   and typing paid.html?plan=complete into a browser no longer unlocks anything.

   SETUP: see HOW-TO-EDIT.txt, section 3d. The short version: paste this whole file into a new Cloudflare
   Worker, add your Stripe key as a secret named STRIPE_SECRET_KEY, and paste the Worker's address into
   js/plans.js (GV_PAYMENT_CHECK_URL).

   IT ALSO STARTS THE THANK-YOU EMAIL (27 Dec 2026, Greg): every 5 minutes a Cron Trigger runs "scheduled" at the
   bottom. It asks Stripe for the last day's paid orders and hands each buyer's email address and name to the
   "tovakin-leads" program, which sends the email once per order (the wording is there, in cloudflare/leads.js).
   This is separate from unlocking documents, so a problem with the email can never hold up a purchase.
   Settings it needs in Cloudflare: a service binding named MAIL to the Worker "tovakin-leads", and a Cron Trigger
   set to every 5 minutes. To turn the email off, remove the Cron Trigger. Optional variable
   THANKS_LOOKBACK_HOURS: how far back to look for orders (25 when not set; Stripe payment pages stay open for up
   to 24 hours).

   THE ONE LIST YOU EDIT: PAYMENT_LINKS below says which plan each Stripe Payment Link sells. It must list
   the same links as js/checkout.js. When you switch from test links to live links, add the live ones here
   too (you can leave the test ones in), then click Deploy again in Cloudflare. */

var PAYMENT_LINKS = {
  /* LIVE links (real money), created 1 Nov 2026 */
  'https://buy.stripe.com/bJe3cv3zl3On3U69kP2oE00': { plan: 'will', household: 'single' },
  'https://buy.stripe.com/8x2cN5gm798H8am54z2oE01': { plan: 'will', household: 'couple' },
  'https://buy.stripe.com/7sY6oHfi370zbmydB52oE02': { plan: 'essentials', household: 'single' },
  'https://buy.stripe.com/8x28wPb1Net1fCOeF92oE03': { plan: 'essentials', household: 'couple' },
  'https://buy.stripe.com/4gMeVdedZ70z4Ya1Sn2oE04': { plan: 'complete', household: 'single' },
  'https://buy.stripe.com/00wfZhd9Vfx52Q20Oj2oE05': { plan: 'complete', household: 'couple' },
  'https://buy.stripe.com/fZu7sL1rd4Sr9eq7cH2oE06': { plan: 'doc', household: 'single' },
  'https://buy.stripe.com/dRm5kD7PB4Sr9eq7cH2oE07': { plan: 'doc', household: 'couple' },
  'https://buy.stripe.com/dRm8wP0n94Sr62e9kP2oE0a': { plan: 'health', household: 'single' },
  'https://buy.stripe.com/3cIfZhgm72Kj9eqcx12oE0b': { plan: 'health', household: 'couple' },
  'https://buy.stripe.com/fZu00j2vhckT76iaoT2oE0d': { plan: 'trustpaper', household: 'single' },
  'https://buy.stripe.com/28EdR9d9VdoXfCOaoT2oE0c': { plan: 'trustpaper', household: 'couple' },
  'https://buy.stripe.com/4gMcN5fi384D0HU7cH2oE0e': { plan: 'trustonly', household: 'single' },
  'https://buy.stripe.com/cNi8wP1rdgB962eeF92oE0f': { plan: 'trustonly', household: 'couple' }
  /* the lower-priced single documents (9 Oct 2026). tier says which documents a link may unlock (see DOC_TIER) */
  , 'https://buy.stripe.com/00w6oHc5RgB9eyKcx12oE08': { plan: 'doc', household: 'single', tier: 19 }
  , 'https://buy.stripe.com/8x214nedZ5WvfCO8gL2oE09': { plan: 'doc', household: 'single', tier: 29 }
  /* the Companion Animal Trust (pet trust), $79 (20 Nov 2026); also the Transfer on Death Deed at $79 */
  , 'https://buy.stripe.com/aFa6oH5Htet1bmy7cH2oE0g': { plan: 'doc', household: 'single', tier: 79 }
  /* the Will Package at $199 / $329 (21 Nov 2026) */
  , 'https://buy.stripe.com/7sYcN5edZ70zfCOcx12oE0h': { plan: 'essentials', household: 'single' }
  , 'https://buy.stripe.com/eVqdR95HtdoXfCO54z2oE0i': { plan: 'essentials', household: 'couple' }
  /* the Living Trust on its own at $249 / $299 (21 Nov 2026) */
  , 'https://buy.stripe.com/aFafZh2vhacLgGSdB52oE0j': { plan: 'trustdoc', household: 'single' }
  , 'https://buy.stripe.com/4gM9AT7PBfx51LYcx12oE0k': { plan: 'trustdoc', household: 'couple' }
  /* the Trust Package couple link at $479 (16 Dec 2026); the old $429 couple link above stays so earlier payments still unlock */
  , 'https://buy.stripe.com/6oU8wP0n9bgP1LY1Sn2oE0o': { plan: 'trustonly', household: 'couple' }
  /* LIVE links go here when you go live, one per line, same pattern, for example:
  , 'https://buy.stripe.com/abc123': { plan: 'will', household: 'single' } */
};

/* the web addresses allowed to ask this program about payments: your live site, plus your own computer
   for testing. Add your own domain here if you move the site to one. */
var ALLOWED_SITES = ['https://www.tovakin.com', 'https://tovakin.com', 'https://www.grapevinedocs.com', 'https://grapevinedocs.com', 'https://gdm805.github.io', 'http://localhost:8000', 'http://127.0.0.1:8000', 'http://localhost:8010', 'http://127.0.0.1:8010'];

/* true = only unlock payments where the customer ticked Stripe's "I agree to the Terms of Service" box. That box
   appears only on Payment Links with "Require customers to accept your terms of service" switched on, so switch
   it on for EVERY link before setting this to true, or payments through a link without it won't unlock.
   On since the live links (1 Nov 2026): every live link has the box switched on. */
var REQUIRE_TERMS = true;

/* the documents that can be bought one at a time (must match "singles" in js/plans.js) */
var SINGLE_DOCS = ['dpoa', 'hcd', 'dementia', 'hipaa', 'finalwishes', 'contacts', 'schedulea', 'cert', 'affidavit', 'assignment', 'petrust', 'trustamend', 'codicil', 'todd', 'minortravel'];
/* the price of each single document that isn't $49 (must match docTier in js/plans.js). A Payment Link unlocks only the
   documents at its own price ("tier", 49 when not stated), so paying $19 can't unlock a $49 document. */
var DOC_TIER = { contacts: 19, schedulea: 19, dementia: 29, petrust: 79, todd: 79, minortravel: 29 };

/* ---------- nothing below here needs editing ---------- */

/* EMAILED DOCUMENTS (27 Dec 2026): the "tovakin-leads" program asks here, over a private service binding, for the email
   address on a paid order. Requests from the internet always arrive under the Worker's real address, never this
   made-up one, so nobody outside can look up a customer's email. */
var BUYER_HOST = 'payment-check.internal';

export default {
  async fetch(request, env) {
    var wantsBuyer = new URL(request.url).hostname === BUYER_HOST;
    var origin = request.headers.get('Origin') || '';
    var cors = {
      'Access-Control-Allow-Origin': ALLOWED_SITES.indexOf(origin) > -1 ? origin : ALLOWED_SITES[0],
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Vary': 'Origin',
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json'
    };
    function reply(body, status) { return new Response(JSON.stringify(body), { status: status || 200, headers: cors }); }

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'GET') return reply({ ok: false, reason: 'method' }, 405);
    if (!env.STRIPE_SECRET_KEY) return reply({ ok: false, reason: 'setup', message: 'STRIPE_SECRET_KEY is not set in Cloudflare.' }, 500);

    var session = new URL(request.url).searchParams.get('session_id') || '';
    if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(session)) return reply({ ok: false, reason: 'bad_session' }, 400);

    var res = await fetch('https://api.stripe.com/v1/checkout/sessions/' + session + '?expand[]=payment_link', {
      headers: { Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY }
    });
    if (res.status === 404) return reply({ ok: false, reason: 'not_found' }, 404);
    if (!res.ok) return reply({ ok: false, reason: 'stripe_error', status: res.status }, 502);
    var s = await res.json();

    /* 'no_payment_required' = a 100%-off promotion code (beta testers) brought the total to $0 */
    if (s.status !== 'complete' || (s.payment_status !== 'paid' && s.payment_status !== 'no_payment_required')) return reply({ ok: false, reason: 'not_paid' }, 402);
    if (REQUIRE_TERMS && !(s.consent && s.consent.terms_of_service === 'accepted')) return reply({ ok: false, reason: 'no_terms' }, 403);

    var link = s.payment_link && typeof s.payment_link === 'object' ? s.payment_link.url : '';
    var sold = PAYMENT_LINKS[link];
    if (!sold) return reply({ ok: false, reason: 'unknown_link' }, 404);

    /* for a single document, checkout.html records which one in the payment (client_reference_id, such as
       "doc_single_hcd"), so one payment always unlocks the same one document */
    var doc = '';
    if (sold.plan === 'doc') {
      var parts = String(s.client_reference_id || '').split('_');
      if (SINGLE_DOCS.indexOf(parts[2]) > -1) doc = parts[2];
      if (doc && (DOC_TIER[doc] || 49) !== (sold.tier || 49)) return reply({ ok: false, reason: 'wrong_document' }, 402);
    }

    if (wantsBuyer) return reply({ ok: true, plan: sold.plan, email: (s.customer_details || {}).email || '', name: (s.customer_details || {}).name || '' });

    /* free = paid $0 with a 100%-off code (beta testers); the site then retires that browser's beta discount */
    return reply({ ok: true, plan: sold.plan, household: sold.household, doc: doc, session: session, free: s.amount_total === 0 });
  },

  async scheduled(event, env) {
    if (!env.STRIPE_SECRET_KEY || !env.MAIL) { console.log('thank-you email not set up'); return; }
    var since = Math.floor(Date.now() / 1000) - (Number(env.THANKS_LOOKBACK_HOURS) || 25) * 3600;
    var after = '';
    do {
      var res = await fetch('https://api.stripe.com/v1/checkout/sessions?status=complete&limit=100&created[gte]=' + since +
        '&expand[]=data.payment_link' + (after ? '&starting_after=' + after : ''), { headers: { Authorization: 'Bearer ' + env.STRIPE_SECRET_KEY } });
      if (!res.ok) { console.log('thank-you: Stripe answered ' + res.status); return; }
      var page = await res.json();
      for (var s of page.data) {
        /* document purchases only: not $0 test orders, and not printing orders for documents already bought */
        var link = s.payment_link && typeof s.payment_link === 'object' ? s.payment_link.url : '';
        var who = s.customer_details || {};
        if (s.payment_status !== 'paid' || !s.amount_total || !PAYMENT_LINKS[link] || !who.email) continue;
        try {
          var sent = await env.MAIL.fetch('https://tovakin-leads.internal/thanks', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ session: s.id, email: who.email, name: who.name || '' })
          });
          if (!sent.ok) console.log('thank-you not sent, will retry: ' + sent.status);
        } catch (e) { console.log('thank-you not sent, will retry: ' + e); }
      }
      after = page.has_more && page.data.length ? page.data[page.data.length - 1].id : '';
    } while (after);
  }
};
