/* Tovakin plans.
   The one place to change plan names, prices, and what each plan includes.
   js/pricing.js (the pricing page) and js/checkout.js (the payment page) both read this file, so a change
   here shows up in both places. The three-column cards in pricing.html are still written by hand in HTML;
   if you change what a plan includes here, update the <ul class="includes"> lists there too so they match,
   and the compare table further down the same page.

   PRICING BY HOUSEHOLD: every plan has two prices -- "single" (one person) and "couple" (a married couple
   or domestic partners completing their documents together). A couple generally needs two of most
   documents (two wills, two powers of attorney, and so on) rather than one shared copy, which is why the
   couple price is higher. Read a price with GV_PLANS.priceFor(planKey, household) rather than reaching
   into .prices directly, so every page stays consistent if this shape ever changes again. */

/* Resolves a same-site page filename ("will.html") to the link that actually reaches it. On the real
   site this is the identity function -- the filename already is the right relative link. This file
   is also inlined into single-page claude.ai Artifact previews of each document, where a bare
   relative filename doesn't exist and 404s; building those previews replaces this one function with
   a real filename -> artifact-URL lookup, so every script that builds a same-site link from a plain
   filename should call window.GVUrl(path) rather than concatenating the filename directly -- that's
   the one seam the preview-builder needs to patch, instead of chasing every href by hand. */
window.GVUrl = function (path) { return path; };

/* THE SAMPLE WATERMARK: "Preview - Not for Signing" across a document (in the preview, the PDF, and Word) plus the
   "sample version" notices. Three settings:
     'unpaid'  the free preview is watermarked; once someone has paid for a document, it comes out clean (current)
     true      every document is watermarked, paid or not (use while the legal text is still being reviewed)
     false     no watermark anywhere, not even on the free preview */
window.GV_SAMPLE_WATERMARK = 'unpaid';

/* THE FREE PREVIEW (23 Oct 2026, Greg): the whole document is readable before paying, so the customer sees exactly
   what they're buying (several states expect the template or the finished document to be viewable before purchase).
   It stays marked "Preview - Not for Signing," and its text can't be selected, copied or printed; the clean copy comes
   only by paying and downloading. true = the old way: standard wording blurred after the opening, answers readable. */
window.GV_PREVIEW_BLUR = false;

/* THE PAYMENT CHECK: the web address of your Cloudflare payment-check program (cloudflare/payment-check.js;
   setup steps are in HOW-TO-EDIT.txt section 3d). Once it is filled in, paid.html asks Stripe, through that
   program, whether each payment is real before unlocking anything, so typing paid.html?plan=... into a
   browser no longer works. Leave it empty ('') only while setting up; empty means the old, easy-to-bypass
   check. It looks like: 'https://grapevine-payment-check.YOURNAME.workers.dev' */
window.GV_PAYMENT_CHECK_URL = 'https://grapevine-payment-check.gdm805.workers.dev';

/* THE BETA TEST: while on is true, anyone who arrives through the beta invitation link (any page address
   ending in ?beta=1, for example https://www.tovakin.com/pricing.html?beta=1) is a beta tester in
   that browser. At checkout a beta tester must complete the feedback survey (the Tally form below); when they
   submit it, "Continue to secure payment" unlocks and takes them to Stripe with the 100%-off promotion code
   already applied, so they pay $0 and get their documents. Everyone else checks out normally.
     on      true during the beta; set to false at public launch (turns all of this off)
     code    the Stripe PROMOTION CODE (the customer-facing code, e.g. BETANOV), 100% off; in Stripe give
             it a maximum number of redemptions and an expiry date
     survey  the Tally form's ID (the part after tally.so/r/ in its share link) */
/* CALIFORNIA (Cal. Bus. & Prof. Code 6410): California customers see the required notice at checkout and must
   tick that they've read it before paying. Once Tovakin is registered as a Legal Document Assistant, set
   registered to true and fill in the county clerk's details -- then the two registration statements appear too. */
window.GV_CA_LDA = { registered: false, county: '', clerkAddress: '', clerkPhone: '', clerkWebsite: '' };

/* STATES WHERE TOVAKIN ISN'T AVAILABLE: a customer who lives in one of these can't finish a document or pay.
   Checked on each document's first screen and at checkout (which asks every buyer's state). To open a state,
   delete its line. Arizona: certified legal document preparer rules (ACJA 7-208). Florida (18 Oct 2026, Greg):
   unlicensed practice of law is a felony there (Fla. Stat. 454.23), and the Florida Supreme Court has held that
   nonlawyers drafting living trusts practice law (613 So. 2d 426) -- off until a Florida attorney says otherwise. Missouri (18 Oct 2026, Greg): Janson v. LegalZoom (W.D. Mo.
   2011) let a class action over document software go forward, and Missouri lets buyers sue for three times the price. North Carolina (20 Oct 2026, Greg): G.S. 84-2.2 requires
   State Bar registration AND review of every template by an NC-licensed attorney -- off until that review is done. California (20 Oct 2026, Greg): Legal Document Assistant
   registration and bond (Bus. & Prof. Code 6400 and after) -- off until confirmed or registered. Ohio, Minnesota, Kentucky,
   Connecticut, New Jersey (22 Oct 2026, Greg): elevated UPL risk for answer-driven document software -- Ohio Board on UPL
   Adv. Op. 2008-03; Minn. Stat. 481.02 subd. 1 (wills/trusts for another); KBA U-63; Conn. UPL is a felony (C.G.S. 51-88);
   New Jersey: active UPL class actions against LegalZoom. Illinois (25 Oct 2026, Greg): 815 ILCS 505/2BB bars non-lawyer
   "assembly, drafting, execution, and funding of a living trust document" (no forms/software exemption). Louisiana, Rhode Island, Mississippi
   (26 Oct 2026, Greg): La. R.S. 37:212 (drawing papers for a fee; civil law); R.I.G.L. 11-27-2(4) (drafting a will "for another
   person", criminal); Miss. Code 73-3-55 (writing a will for a fee). Georgia (26 Oct 2026, Greg): O.C.G.A.
   15-19-50/51/56/60 (broad; treble-damage consumer suits; HB 1433 felony bill died in committee 2026, may return 2027). Colorado (27 Oct 2026, Greg):
   C.R.C.P. 232.2(c)(9) (interactive legal software) and OARC guidance of 8 Sep 2026 (nonlawyer trust documents and wills are UPL).
   Pennsylvania, New Hampshire (28 Oct 2026, Greg): 42 Pa.C.S. 2524 incl. (c) UTPCPL treble damages, PBA UPL opinion;
   RSA 311:11 ("no corporation shall ... draw wills"); will.com also excludes both. Research: grapevine-private-notes/UPL-50-STATE-REVIEW-OCT-26-2026.txt; grapevine-private-notes/STATE-RULES-RESEARCH-OCT-2026.txt */
window.GV_CLOSED_STATES = {
  'California': 'Tovakin isn\u2019t available in California yet. We\u2019re confirming California\u2019s rules for online document services and hope to offer California documents soon.',
  'Arizona': 'Tovakin isn\u2019t available in Arizona yet. We\u2019re confirming Arizona\u2019s rules for online document services and hope to offer Arizona documents soon.',
  'Florida': 'Tovakin isn\u2019t available in Florida yet. We\u2019re confirming Florida\u2019s rules for online document services and hope to offer Florida documents soon.',
  'Missouri': 'Tovakin isn\u2019t available in Missouri yet. We\u2019re confirming Missouri\u2019s rules for online document services and hope to offer Missouri documents soon.',
  'North Carolina': 'Tovakin isn\u2019t available in North Carolina yet. We\u2019re confirming North Carolina\u2019s rules for online document services and hope to offer North Carolina documents soon.',
  'Ohio': 'Tovakin isn\u2019t available in Ohio yet. We\u2019re confirming Ohio\u2019s rules for online document services and hope to offer Ohio documents soon.',
  'Minnesota': 'Tovakin isn\u2019t available in Minnesota yet. We\u2019re confirming Minnesota\u2019s rules for online document services and hope to offer Minnesota documents soon.',
  'Kentucky': 'Tovakin isn\u2019t available in Kentucky yet. We\u2019re confirming Kentucky\u2019s rules for online document services and hope to offer Kentucky documents soon.',
  'Connecticut': 'Tovakin isn\u2019t available in Connecticut yet. We\u2019re confirming Connecticut\u2019s rules for online document services and hope to offer Connecticut documents soon.',
  'New Jersey': 'Tovakin isn\u2019t available in New Jersey yet. We\u2019re confirming New Jersey\u2019s rules for online document services and hope to offer New Jersey documents soon.',
  'Illinois': 'Tovakin isn\u2019t available in Illinois yet. We\u2019re confirming Illinois\u2019s rules for online document services and hope to offer Illinois documents soon.',
  'Louisiana': 'Tovakin isn\u2019t available in Louisiana yet. We\u2019re confirming Louisiana\u2019s rules for online document services and hope to offer Louisiana documents soon.',
  'Rhode Island': 'Tovakin isn\u2019t available in Rhode Island yet. We\u2019re confirming Rhode Island\u2019s rules for online document services and hope to offer Rhode Island documents soon.',
  'Mississippi': 'Tovakin isn\u2019t available in Mississippi yet. We\u2019re confirming Mississippi\u2019s rules for online document services and hope to offer Mississippi documents soon.',
  'Georgia': 'Tovakin isn\u2019t available in Georgia yet. We\u2019re confirming Georgia\u2019s rules for online document services and hope to offer Georgia documents soon.',
  'Colorado': 'Tovakin isn\u2019t available in Colorado yet. We\u2019re confirming Colorado\u2019s rules for online document services and hope to offer Colorado documents soon.',
  'Pennsylvania': 'Tovakin isn\u2019t available in Pennsylvania yet. We\u2019re confirming Pennsylvania\u2019s rules for online document services and hope to offer Pennsylvania documents soon.',
  'New Hampshire': 'Tovakin isn\u2019t available in New Hampshire yet. We\u2019re confirming New Hampshire\u2019s rules for online document services and hope to offer New Hampshire documents soon.',
  /* off 31 Oct 2026 (Greg): Ala. Code 34-3-6(b)(2); Coffee County Abstract v. State, 445 So. 2d 852 (Ala. 1983) */
  'Alabama': 'Tovakin isn\u2019t available in Alabama yet. We\u2019re confirming Alabama\u2019s rules for online document services and hope to offer Alabama documents soon.'
  /* Washington: off 31 Oct 2026 pending the Washington attorney's advice on chapter 19.295 RCW; reopened 23 Nov 2026 (Greg) */
};
/* OWNER MODE (3 Nov 2026): on Greg's own computer only (the site running at 127.0.0.1 or localhost), every document
   unlocks without paying, with no preview watermark, and closed states open, so documents can be worked on and
   downloaded freely. Turn it on by opening any local page with ?owner=1 at the end of the address, off with ?owner=0.
   It can never switch on at www.tovakin.com: the address check below fails there. */
window.GVOwner = (function () {
  var local = /^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname);
  if (!local) return function () { return false; };
  try {
    var q = new URLSearchParams(location.search).get('owner');
    if (q === '1') localStorage.setItem('grapevine.owner', '1');
    if (q === '0') localStorage.removeItem('grapevine.owner');
  } catch (e) { /* storage blocked: owner mode stays off */ }
  return function () { try { return localStorage.getItem('grapevine.owner') === '1'; } catch (e) { return false; } };
})();
window.GVClosedState = function (state) { return window.GVOwner() ? '' : (window.GV_CLOSED_STATES || {})[state] || ''; };

window.GV_BETA = { on: false, code: 'BETANOV', survey: '445AKO' };   /* beta testing ended Oct 25, 2026 (on: false turns off the free beta checkout and survey) */
(function () {
  try {
    if (window.GV_BETA && window.GV_BETA.on && /[?&]beta=1\b/.test(location.search)) localStorage.setItem('grapevine.beta', '1');
  } catch (e) { /* storage blocked: not a beta tester in this browser */ }
})();

/* THE HOLIDAY SALE (21 Nov 2026, Greg): 20% off every document from Black Friday, Nov 27, through Dec 31, 2026.
   While it runs (by the visitor's own date), every price on the site shows 20% off with the regular price crossed out,
   a strip at the top of every page says so, and checkout sends the Stripe promotion code below with the payment, so
   Stripe takes the 20% off. The code must exist in Stripe (Product catalog > Coupons: 20% off, once, expires Dec 31)
   with this exact name. The same dates are in js/nav.js (the strip), keep them matching. After Dec 31 it all turns
   itself off. To try it before Nov 27 on this computer only: add ?sale=1 to a page address on 127.0.0.1 (?sale=0 off). */
window.GV_SALE = { code: 'HOLIDAY26', percent: 20, start: '2026-11-27', end: '2026-12-31', name: 'Holiday sale' };
window.GV_SALE.on = (function (s) {
  try {
    if (/^(127\.0\.0\.1|localhost)$/.test(location.hostname)) {
      var q = new URLSearchParams(location.search).get('sale');
      if (q === '1') localStorage.setItem('grapevine.salepreview', '1');
      if (q === '0') localStorage.removeItem('grapevine.salepreview');
      if (localStorage.getItem('grapevine.salepreview') === '1') return true;
    }
  } catch (e) { /* ignore */ }
  var d = new Date(), t = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  return t >= s.start && t <= s.end;
})(window.GV_SALE);

window.GV_PLANS = {
  order: ['will', 'essentials', 'complete'],
  prices: {
    will: { single: 119, couple: 199 },
    /* the Will Package (21 Nov 2026, Greg): $199 / $329, down from $249 / $399, so it costs less than the stand-alone
       will plus the Powers of Attorney and Health Care package ($248 / $398) */
    essentials: { single: 199, couple: 329 },
    complete: { single: 429, couple: 549 },
    /* the smaller offers: any one document, and two short packages (see also `extra` below) */
    doc: { single: 49, couple: 79 },
    /* trust-side single documents (Schedule A, Certification, Affidavit, Assignment) are priced per TRUST: the
       same price covers a couple's JOINT trust, but a couple with two separate trusts buys once for each trust
       (the pricing page and checkout say so). Display only: they are bought through the "doc" plan. */
    doctrust: { single: 49, couple: 49 },
    /* lower-priced single documents (9 Oct 2026): Important Contacts and Schedule A at $19 (one list per household,
       one Schedule A per trust, so a couple pays the same), Dementia Care Preferences at $29 (one price for everyone).
       Each price has its own Stripe Payment Link in js/checkout.js and cloudflare/payment-check.js. */
    doc19: { single: 19, couple: 19 },
    doc29: { single: 29, couple: 29 },
    /* the Pet Trust (20 Nov 2026, Greg): $79, one price for everyone */
    doc79: { single: 79, couple: 79 },
    health: { single: 129, couple: 199 },
    trustpaper: { single: 129, couple: 129 },
    /* just a living trust, new or a restatement (21 Oct 2026, Greg): one person's trust, or a couple's joint trust */
    /* 16 Dec 2026 (Greg): the couple price raised from $429 to $479 (still under LegalZoom $499 and Trust & Will $599); one person stays $349 */
    trustonly: { single: 349, couple: 479 },
    /* the living trust on its own (21 Nov 2026, Greg): one person's trust, or a couple's joint trust */
    trustdoc: { single: 249, couple: 299 }
  },
  /* plans that are sold from the "Need a smaller package?" part of the pricing page rather than as one of
     the three main plans. They are looked up like any plan (prices, checkout, unlocking) but stay out of
     `order`, which is the list the checkout page offers as "choose a different plan". */
  extra: ['doc', 'health', 'trustpaper', 'trustonly', 'trustdoc'],
  /* the documents that can be bought one at a time, in the order the pricing page lists them */
  trustSide: ['schedulea', 'cert', 'affidavit', 'assignment', 'trustamend'],
  singles: ['dpoa', 'hcd', 'dementia', 'hipaa', 'finalwishes', 'contacts', 'schedulea', 'cert', 'affidavit', 'assignment', 'petrust', 'trustamend', 'codicil', 'todd'],
  /* a document that is NOT sold on its own goes to this package from its own page. (Dementia Care Preferences
     were package-only from 19 Oct 2026; sold on their own again at $29 from 21 Nov 2026, Greg.) */
  docPlan: { trust: 'trustdoc', trustjoint: 'trustdoc' },
  /* which price a single document is sold at: 'doc' ($49 / $79), 'doctrust' ($49 per trust), 'doc19', 'doc29', 'doc79' */
  docTier: { contacts: 'doc19', schedulea: 'doc19', dementia: 'doc29', petrust: 'doc79', todd: 'doc79' },
  docPriceKey: function (docKey) { return this.docTier[docKey] || ((this.trustSide || []).indexOf(docKey) > -1 ? 'doctrust' : 'doc'); },
  /* the price of one single document for this household */
  docPrice: function (docKey, household) { return this.priceFor(this.docPriceKey(docKey), household); },
  /* the price to pay: the regular price, or during the sale (window.GV_SALE above) that price less the sale percent,
     to the cent, exactly as Stripe's percent-off code works it out */
  priceFor: function (planKey, household) {
    var r = this.regularFor(planKey, household), s = window.GV_SALE;
    return s && s.on && r ? Math.round(r * (100 - s.percent)) / 100 : r;
  },
  regularFor: function (planKey, household) {
    var p = this.prices[planKey];
    if (!p) return 0;
    return p[household === 'couple' ? 'couple' : 'single'];
  },
  docRegular: function (docKey, household) { return this.regularFor(this.docPriceKey(docKey), household); },
  saleOn: function () { return !!(window.GV_SALE && window.GV_SALE.on); },
  /* "$119", or "$95.20" when there are cents */
  money: function (n) { return '$' + Number(n || 0).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); },
  /* a price as HTML: during the sale, the regular price crossed out before it */
  priceHtml: function (now, regular) { return (this.saleOn() && regular && regular !== now ? '<s class="was">' + this.money(regular) + '</s> ' : '') + this.money(now); },
  plans: {
    will: {
      /* 21 Nov 2026 (Greg): now sold as the stand-alone will in Single documents */
      name: 'Last Will',
      tag: 'The one document almost everyone needs.',
      lead: 'Just your will',
      /* the full list of what this plan unlocks, always -- no trailing "and more". Keep this list and
         the plan's own <ul class="includes"> in pricing.html in sync. */
      includes: ['Last Will and Testament', 'Important Contacts', 'A guardian for your minor children', 'Care of your pets (a caretaker named in your will, with money for their care)'],
      cta: 'Start your will',
      why: 'Start here if you mainly want to name a guardian for your children and say who receives what you own.',
      /* which builders this plan unlocks for download and print, by their data-kind:
         will | pourover | dpoa | dementia | hcd | hipaa | trust | trustjoint | cert | affidavit | assignment | finalwishes | contacts | petrust | trustamend | codicil | todd */
      unlocks: ['will', 'contacts'],
      goesTo: 'will.html'
    },
    essentials: {
      /* 21 Nov 2026 (Greg): sold as the "Will Package" (the will with the powers of attorney and health care documents) */
      name: 'Will',
      tag: 'Your will, plus the documents that let someone act for you.',
      lead: 'Everything in Will, plus these additional documents:',
      includes: ['Last Will and Testament', 'Durable Power of Attorney', 'Health Care Directive', 'Dementia Care Preferences', 'HIPAA Authorization', 'Final Wishes', 'Important Contacts'],
      cta: 'Start with Essentials',
      why: 'Adds the documents that let someone speak and act for you, plus Final Wishes.',
      unlocks: ['will', 'dpoa', 'dementia', 'hcd', 'hipaa', 'finalwishes', 'contacts'],
      goesTo: 'will.html'
    },
    complete: {
      name: 'Complete',
      tag: 'Everything in Essentials, plus a trust for your home and savings.',
      lead: 'Everything in Essentials, plus these additional documents:',
      includes: ['Revocable Living Trust (or a Joint Trust, for couples)', 'Certification of Trust', 'Affidavit of Trustee', 'General Assignment of Personal Property to Trust', 'Pour-Over Will', 'Durable Power of Attorney', 'Health Care Directive', 'Dementia Care Preferences', 'HIPAA Authorization', 'Final Wishes', 'Important Contacts', 'Care of your pets (a caretaker named in your trust, with money for their care)'],
      cta: 'Start with Complete',
      why: 'Adds a trust and the paperwork that supports it, so your home and savings can pass on privately.',
      /* Complete customers get the pour-over will instead of the plain will, but nothing stops them from also
         wanting the plain one, so the top plan unlocks every builder that exists today. */
      unlocks: ['will', 'pourover', 'dpoa', 'dementia', 'hcd', 'hipaa', 'trust', 'trustjoint', 'schedulea', 'cert', 'affidavit', 'assignment', 'finalwishes', 'contacts'],
      goesTo: 'trust.html'
    },
    doc: {
      name: 'Single document',
      tag: 'Any one document, on its own.',
      lead: 'The document you chose',
      includes: [],
      cta: 'Start this document',
      why: 'Just the one document you need.',
      /* filled in from what was bought -- see js/entitlements.js, which remembers which document(s) */
      unlocks: [],
      goesTo: 'hcd.html'
    },
    health: {
      /* 21 Nov 2026 (Greg): the Durable Power of Attorney added, same price; renamed from "Health Care Package" */
      name: 'Powers of Attorney and Health Care',
      tag: 'The documents that name who acts for you, for money and for medical care.',
      lead: 'Your powers of attorney and health care documents',
      includes: ['Durable Power of Attorney', 'Health Care Directive', 'Dementia Care Preferences', 'HIPAA Authorization', 'Final Wishes', 'Important Contacts'],
      cta: 'Start this package',
      why: 'For someone who needs their money and medical decisions covered, and their final wishes in writing.',
      unlocks: ['dpoa', 'hcd', 'dementia', 'hipaa', 'finalwishes', 'contacts'],
      goesTo: 'dpoa.html'
    },
    trustpaper: {
      name: 'Trust Paperwork',
      tag: 'The supporting documents for a trust you already have.',
      lead: 'The paperwork that goes with a trust',
      includes: ['Schedule A (Trust Property)', 'Certification of Trust', 'Affidavit of Trustee', 'General Assignment of Personal Property to Trust'],
      cta: 'Start Trust Paperwork',
      why: 'For someone who already has a trust and needs the documents that go with it.',
      unlocks: ['schedulea', 'cert', 'affidavit', 'assignment'],
      goesTo: 'schedulea.html'
    },
    trustonly: {
      /* 21 Nov 2026 (Greg): the Trust Paperwork documents added, same price; renamed "Trust Package". The separate
         Trust Paperwork Package ($129) is no longer offered on the pricing page (its plan stays here for anyone
         who bought it). */
      name: 'Trust',
      /* 21 Nov 2026 (Greg): every document, like Complete: the trust and its paperwork, a pour-over will (and the
         plain will), the powers of attorney and health care documents, Final Wishes and Important Contacts */
      tag: 'A living trust and its paperwork, with your will, powers of attorney and health care documents.',
      lead: 'Every document',
      includes: ['Revocable Living Trust (or a Joint Trust, for couples)', 'A new trust, or a restatement of a trust you already have', 'Schedule A (Trust Property)', 'Certification of Trust', 'Affidavit of Trustee', 'General Assignment of Personal Property to Trust', 'Pour-Over Will (works with your trust)', 'Durable Power of Attorney', 'Health Care Directive', 'Dementia Care Preferences', 'HIPAA Authorization', 'Final Wishes', 'Important Contacts'],
      cta: 'Start the Trust Package',
      why: 'For someone who wants a living trust and its paperwork, without the other documents.',
      /* a single person writes trust.html; a couple writes the joint trust (trust-joint.html). Started from the
         pricing page it is a package flow (js/flow.js); bought from the trust page directly, GV_PLANS.docPlan. */
      unlocks: ['trust', 'trustjoint', 'schedulea', 'cert', 'affidavit', 'assignment', 'will', 'pourover', 'dpoa', 'hcd', 'dementia', 'hipaa', 'finalwishes', 'contacts'],
      goesTo: 'trust.html'
    },
    /* the living trust on its own (21 Nov 2026, Greg): the trust page sells this; checkout offers the Trust Package beside it */
    trustdoc: {
      name: 'Living Trust',
      tag: 'Just a living trust, new or a restatement.',
      lead: 'Your living trust',
      includes: ['Revocable Living Trust (or a Joint Trust, for couples)', 'A new trust, or a restatement of a trust you already have', 'Schedule A (Trust Property), inside the trust'],
      cta: 'Start your living trust',
      why: 'For someone who wants a living trust on its own.',
      unlocks: ['trust', 'trustjoint'],
      goesTo: 'trust.html'
    }
  }
};
