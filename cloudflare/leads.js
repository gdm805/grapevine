/* TOVAKIN SAVE FOR LATER (17 Dec 2026, Greg) -- Cloudflare Worker "tovakin-leads".
   The Will and Living Trust pages' "Not finishing today?" box (js/save-later.js) sends an email address here.
   This program:
     1. emails that person a link back to their Will or Living Trust, from support@tovakin.com (Microsoft 365);
     2. emails up to REMINDERS reminders, REMIND_EVERY days apart, until they buy (a daily Cron Trigger runs the
        check), then forgets the address. See REMINDERS below;
     3. emails Greg a short "new lead" note, if NOTIFY_TO is set;
     4. sends the same link again when asked ("Email me the link again", POST /again, 30 Dec 2026), up to SENDS_A_DAY
        a day. That never starts a new round of reminders.
   Every email has a one-click "stop" link that deletes the address at once. Nothing else is stored: just the
   email address, the first name if they gave one, will or trust, whether every question is answered, the
   app or browser they used (such as "google", see startedIn), and the date. Addresses are deleted after the last reminder (always within 10 days).

   Setup (Cloudflare dashboard):
     - KV namespace "tovakin-leads", bound to this Worker as LEADS
     - Variables/secrets: MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET (secret) -- a Microsoft Entra app with the
       Microsoft Graph APPLICATION permission Mail.Send (admin consent granted); SEND_FROM = support@tovakin.com;
       NOTIFY_TO = gdm@tovakin.com (optional). Never set NOTIFY_TO to support@ (its auto-reply flow would answer).
     - Trigger: Cron "0 17 * * *" (once a day, 9 AM Pacific)
   Then put this Worker's address (https://tovakin-leads.gdm805.workers.dev) in js/save-later.js AND js/lead-form.js.

   FREE CHECKLIST (18 Dec 2026, Greg) -- POST /checklist from js/lead-form.js (free-checklist.html, Learn articles):
     day 0: the Will and Trust Checklist PDF link (and the reader's state guides, if they picked a state);
     day 2: what happens without a will (their state's article if known);
     day 5: will or living trust, the differences, and how Tovakin works; then the address is deleted (always
            within 10 days). Every email has a one-click unsubscribe that deletes the address at once.
   Days 2 and 5 are marketing emails, so CAN-SPAM requires a postal address in them: set the variable
   POSTAL_ADDRESS (e.g. "Tovakin, PO Box 123, City, ST 12345"). Until it is set, only the day-0 email goes out.

   CUSTOMER RATINGS (24 Dec 2026, Greg) -- POST /rating from js/rating.js (the payment-received page):
     saves the stars and comments in LEADS as "rating:..." (one per Stripe receipt, kept until deleted by hand) and
     emails them to NOTIFY_TO. If that email fails, the daily Cron Trigger tries again. Nothing is posted anywhere
     automatically. The receipt number isn't checked here: look it up in Stripe before posting a comment.

   THANK-YOU EMAIL (27 Dec 2026, Greg) -- to everyone who buys, whatever they bought, once per order:
     the Worker "payment-check" sees a new paid order in Stripe and hands the buyer's email address and first name to
     this Worker over a private Cloudflare "service binding" (never over the public internet: see THANKS_HOST). This
     Worker sends the email and remembers only a scrambled receipt number ("thanks:...", 90 days), so nobody is
     thanked twice. Edit the wording in thanksLetter below. */
/* EMAILED DOCUMENTS (27 Dec 2026, Greg) -- /docs/... from js/email-docs.js and js/my-documents.js:
     a customer who has paid can ask for a link to their finished PDF. They must tick the consent box first.
     - The PDF is encrypted before it is stored. The key is in the emailed link and nowhere else, so the stored file
       can't be opened from the Cloudflare dashboard. The page sends the key in the body of a request, never in an
       address or header, because Cloudflare's logs record those. The download address carries a throwaway code instead,
       which stops working after 10 minutes (docTicket).
     - The link goes only to the email address on the Stripe order, never to one typed on the page.
     - It stops working after DOCS_HOURS; the 15-minute Cron Trigger deletes the file. "Delete my copy now" is on the page.
     - A record that they agreed (a scrambled receipt number, the date and the wording's version) is kept 2 years.
     Setup: R2 bucket "tovakin-doc-links" bound as DOCS, with a lifecycle rule deleting objects after 3 days (a
     backstop); service binding CHECK to grapevine-payment-check; a second Cron Trigger, exactly DOCS_CRON below.
     The wording is in js/email-docs.js; privacy.html section 2 says the same. Change them together. */
/* REMINDERS ABOUT UNFINISHED DOCUMENTS (29 Dec 2026, Greg): how many, and how many days apart. They stop early when
     - they buy anything with the same email address (sendThanks), or their browser shows a purchase (/done, js/flow.js);
     - they click the stop link.
   Answering every question doesn't stop them; it changes the wording from "pick up where you left off" to "ready to
   download". The answers never leave their browser, so that browser says so, with the code it got at sign-up (/ready).
   All of them go out inside a week because Safari can erase a site's saved answers after 7 days without a visit.
   One email per address at a time, however many documents they saved. The first reminder is the one people have always
   been told about; the others need the POSTAL_ADDRESS variable (CAN-SPAM) and wait until it is set.
   People who signed up before this change were promised a single reminder, and that is what they get.
   The numbers are also in js/save-later.js and privacy.html: change them together. */
const REMINDERS = 3;
const REMIND_EVERY = 2;
const SENDS_A_DAY = 3;   /* the link back: per address and document */
const DOCS_HOURS = 48;
const DOCS_CRON = '*/15 * * * *';
const DOCS_MAX = 25 * 1024 * 1024;
const DOCS_A_DAY = 5;   /* per order */
const TICKET_SECONDS = 600;
const ALLOWED = ['https://www.tovakin.com', 'https://tovakin.com'];
const SITE = 'https://www.tovakin.com/';
const NAMES = { will: 'Will', trust: 'Living Trust' };
const DAY = 86400000;
const STATES = ['Alaska', 'Arkansas', 'Delaware', 'District of Columbia', 'Hawaii', 'Idaho', 'Indiana', 'Iowa', 'Kansas',
  'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Montana', 'Nebraska', 'Nevada', 'New Mexico', 'New York',
  'North Dakota', 'Oklahoma', 'Oregon', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont',
  'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];
const STATE_BY_SLUG = Object.fromEntries(STATES.map(n => [n.toLowerCase().replace(/ /g, '-'), n]));
const PDF = SITE + 'free/tovakin-will-and-trust-checklist.pdf';

function cors(origin) {
  return { 'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, X-Tovakin-Session, X-Tovakin-Agree', 'Vary': 'Origin' };
}
function json(obj, status, origin) { return new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', ...cors(origin) } }); }
function rid() { const b = crypto.getRandomValues(new Uint8Array(12)); return [...b].map(x => x.toString(16).padStart(2, '0')).join(''); }
async function sha(s) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(d)].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join(''); }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

async function graphToken(env) {
  const r = await fetch('https://login.microsoftonline.com/' + env.MS_TENANT_ID + '/oauth2/v2.0/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: env.MS_CLIENT_ID, client_secret: env.MS_CLIENT_SECRET, scope: 'https://graph.microsoft.com/.default', grant_type: 'client_credentials' })
  });
  const j = await r.json();
  if (!j.access_token) throw new Error('token: ' + (j.error_description || r.status));
  return j.access_token;
}
async function sendMail(env, token, to, subject, html) {
  const from = env.SEND_FROM || 'support@tovakin.com';
  const r = await fetch('https://graph.microsoft.com/v1.0/users/' + encodeURIComponent(from) + '/sendMail', {
    method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: { subject, body: { contentType: 'HTML', content: html }, toRecipients: [{ emailAddress: { address: to } }] }, saveToSentItems: false })
  });
  if (r.status !== 202) throw new Error('sendMail ' + r.status + ' ' + (await r.text()).slice(0, 200));
}
/* THE LOOK OF EVERY CUSTOMER EMAIL (27 Dec 2026): the logo on top, the message, "Tovakin Team", then the same company
   wording as the support@ signature in Outlook. note = the small print for that one email (why they got it, how to stop).
   If the company wording changes, change it here and in the Outlook signature. */
const COMPANY = 'Tovakin is a service of Grapevine Docs LLC, a Washington limited liability company. Tovakin is not a law firm and does not give legal advice. ' +
  'We will never ask you to email a password, a full card number or a Social Security number.';
function frame(body, note) {
  return '<div style="background:#eef2f8;padding:24px 12px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.5;color:#222">' +
    '<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" width="100%" style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px">' +
    '<tr><td align="center" bgcolor="#ffffff" style="padding:32px 24px 12px;border-radius:12px 12px 0 0">' +
    '<a href="' + SITE + '"><img src="' + SITE + 'images/tovakin-email-logo.png" width="300" alt="Tovakin" style="display:block;width:300px;max-width:100%;height:auto;border:0;font:bold 34px Arial,sans-serif;color:#17181c"></a></td></tr>' +
    '<tr><td style="padding:12px 28px 28px">' + body +
    '<p style="margin:0 0 16px">Tovakin Team<br><a href="' + SITE + '" style="color:#2f6fdb">www.tovakin.com</a><br><a href="mailto:support@tovakin.com" style="color:#2f6fdb">support@tovakin.com</a></p>' +
    '<p style="margin:0 0 8px;font-size:12px;color:#666">' + note + '</p>' +
    '<p style="margin:0;font-size:12px;color:#666">' + COMPANY + '</p></td></tr></table></div>';
}
/* WHERE THEIR ANSWERS ARE (30 Dec 2026, Greg): answers stay in the app or browser they were typed in, and a link tapped
   in an email often opens in a different one. The first customers who asked for a link were in the Google app on an
   iPhone, and the email only said "the same browser". So the browser's own description of itself, sent with every
   request, is boiled down to one of these words, kept with the sign-up, and the emails say how to get back there.
   Not recognized, or signed up before this: the general wording. */
const APPS = { google: 'the Google app', facebook: 'the Facebook app', instagram: 'the Instagram app', edge: 'Edge', firefox: 'Firefox', duckduckgo: 'DuckDuckGo',
  samsung: 'Samsung Internet', opera: 'Opera', chrome: 'Chrome', safari: 'Safari' };
function startedIn(request) {
  const ua = request.headers.get('User-Agent') || '';
  const found = [['google', /\bGSA\//], ['facebook', /\bFBA[NV]\b|FB_IAB/], ['instagram', /\bInstagram\b/], ['edge', /\bEdg(e|A|iOS)?\//], ['firefox', /\b(Firefox|FxiOS)\//],
    ['duckduckgo', /DuckDuckGo|\bDdg\//], ['samsung', /SamsungBrowser\//], ['opera', /\b(OPR|OPT|OPiOS)\//], ['', /; wv\)/], ['chrome', /\b(Chrome|CriOS)\//], ['safari', /\bVersion\/[\d.]+ .*Safari\//]]
    .find(x => x[1].test(ua));
  return found ? found[0] : '';
}
/* two = more than one document saved; it only changes "it" to "them" */
function wayBack(app, two) {
  const P = '<p style="margin:0 0 16px">', page = '<strong>tovakin.com/my-documents.html</strong>', it = two ? 'them' : 'it', where = Object.hasOwn(APPS, app || '') ? APPS[app] : '';
  if (!where) return P + '<strong>Don\'t see your answers?</strong> They\'re saved in the app or browser you started in, not on our servers, and this link may open in a different one. ' +
    'On the same phone or computer, open the one you used, such as the Google app, Safari or Chrome, and go to ' + page + '.</p>';
  const how = app === 'facebook' || app === 'instagram' ? 'open ' + where + ', open our website from Tovakin\'s page there, and choose <strong>My documents</strong> in the menu'
    : app === 'google' ? 'open the Google app, type ' + page + ' in the search bar and open that page' : 'open ' + where + ' and go to ' + page;
  return P + '<strong>It looks like you started in ' + where + '.</strong> Your answers are saved there, not on our servers. If this link opens somewhere else, you won\'t see them. To get back to ' + it +
    ', use the same phone or computer: ' + how + '.</p>';
}
/* reminder number n (1 to REMINDERS); docs = what they saved, ['will'], ['trust'] or both; ready = every question is
   answered and only the purchase is left. The name is the one they typed in the box, if they gave one. */
function reminderLetter(lead, docs, n, ready, workerUrl, env) {
  const page = 'my-documents.html', link = SITE + page + '?utm_source=email&utm_medium=reminder&utm_content=' + n;
  const stop = workerUrl + '/stop?id=' + lead.id;
  const what = docs.map(d => NAMES[d]).join(' and '), two = docs.length > 1, last = n >= REMINDERS, name = firstName(lead.name);
  const it = two ? 'them' : 'it', P = '<p style="margin:0 0 16px">';
  const open = ready ? [
    'Good news: you\'ve answered every question for your ' + what + '. The hard part is done! All that\'s left is to read ' + it + ' through and download ' + it + '.',
    'Just checking in. Your ' + what + ' ' + (two ? 'are' : 'is') + ' all filled in and ready for you to read and download whenever you have a few minutes.',
    'This is our last note about your ' + what + '. You\'ve done all the work, and we\'d love to see you finish. ' + (two ? 'They\'re' : 'It\'s') + ' ready to read and download.'
  ] : [
    'Thanks for starting your ' + what + ' with us. You\'ve already made a good start, and you can pick up right where you left off.',
    'Just checking in on your ' + what + '. Life gets busy, we know! There are still a few questions left, and you can do them a little at a time.',
    'This is our last note about your ' + what + '. You\'ve already made a start, and we\'d love to help you finish.'
  ];
  const subject = ready ? ['your ' + what + ' ' + (two ? 'are' : 'is') + ' ready', 'your ' + what + ' ' + (two ? 'are' : 'is') + ' still here for you', 'one last note about your ' + what]
    : ['your ' + what + ' ' + (two ? 'are' : 'is') + ' waiting for you', 'ready to pick up where you left off?', 'one last note about your ' + what];
  const i = Math.min(n, open.length) - 1, sub = subject[i];
  return {
    subject: name ? name + ', ' + sub : sub[0].toUpperCase() + sub.slice(1),
    html: frame(P + 'Hi' + (name ? ' ' + esc(name) : '') + ',</p>' + P + open[i] + '</p>' +
      '<p style="margin:24px 0;text-align:center"><a href="' + esc(link) + '" style="' + BTN + ';font-size:18px;padding:16px 32px">' + (ready ? 'Open my documents' : 'Continue my documents') + '</a></p>' +
      P + 'Or go to <a href="' + esc(link) + '" style="color:#2f6fdb">www.tovakin.com/' + page + '</a>.</p>' + wayBack(lead.app, two) +
      (last ? P + 'One tip: some browsers, including Safari on iPhone, can erase saved answers after about a week without a visit, so it\'s best not to wait too long.</p>' : '') +
      P + (ready ? 'You pay only when you download, and every purchase has a 30-day money-back guarantee.' : 'It\'s free to finish and read everything. You pay only when you download, and every purchase has a 30-day money-back guarantee.') + '</p>' +
      P + '<strong>Need a hand?</strong> Reply to this email, write to <a href="mailto:support@tovakin.com" style="color:#2f6fdb">support@tovakin.com</a>, or tap <strong>Help</strong> at the top of <a href="' + SITE + '" style="color:#2f6fdb">our website</a> to chat with our automated assistant any time.</p>',
      'You asked us at tovakin.com to email you a link and reminders. ' + (last ? 'This is the last one. ' : 'We send ' + REMINDERS + ' at most, and they stop when you buy. ') +
      '<a href="' + esc(stop) + '" style="color:#666">Stop the reminders</a> (one click; we delete your address).' +
      (env.POSTAL_ADDRESS ? '<br>' + esc(env.POSTAL_ADDRESS) : ''))
  };
}
/* the link they asked for, sent at once. reminder = true only for people who signed up before 29 Dec 2026;
   again = they asked for the same link once more */
function letter(lead, workerUrl, reminder, again) {
  const link = SITE + 'my-documents.html?utm_source=email&utm_medium=' + (reminder ? 'reminder' : 'savelater');
  const stop = workerUrl + '/stop?id=' + lead.id;
  const name = NAMES[lead.doc];
  return {
    subject: reminder ? 'Your ' + name + ' is waiting for you' : 'Your link back to your ' + name,
    html: frame('<p>Hi' + (firstName(lead.name) ? ' ' + esc(firstName(lead.name)) : '') + ',</p>' +
      (reminder ? '<p>Just a reminder that your ' + name + ' on Tovakin is saved and ready when you are.</p>'
                : '<p>Here is your link to pick up your ' + name + ' where you left off.</p>') +
      '<p><a href="' + esc(link) + '" style="display:inline-block;background:#2f6fdb;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Continue my ' + name + '</a></p>' +
      wayBack(lead.app) +
      '<p>It\'s free to finish and read your whole document; you pay only when you download it, and every purchase has a 30-day money-back guarantee.</p>' +
      '<p>Questions? Just reply to this email.</p>',
      'You asked us to email you this link at tovakin.com. ' + (reminder ? 'This is the only reminder we\'ll send. ' : again ? 'Asking for it again doesn\'t add any reminders. ' : 'If you don\'t finish, we\'ll send up to ' + REMINDERS + ' reminders over the next week. They stop when you buy. ') +
      '<a href="' + esc(stop) + '" style="color:#666">Don\'t email me again</a>.')
  };
}

/* ---- free checklist emails (facts only: describe, never suggest what or whom to choose) ---- */
const BTN = 'display:inline-block;background:#2f6fdb;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold';
function u(path, step) { return SITE + path + (path.includes('?') ? '&' : '?') + 'utm_source=email&utm_medium=checklist&utm_campaign=step' + step; }
function saleLine(now) {
  const d = new Date(now), end = Date.UTC(2027, 0, 1, 8); /* HOLIDAY26 ends Dec 31, 2026, Pacific time */
  return d.getTime() < end ? '<p>Through December 31, every Tovakin document is 20% off; the discount is applied at checkout.</p>' : '';
}
function checklistLetter(lead, workerUrl, step, env) {
  const stop = workerUrl + '/stop?id=' + lead.id;
  const st = STATE_BY_SLUG[lead.state] || '', sl = lead.state;
  let subject, body;
  if (step === 0) {
    subject = 'Your free Will and Trust Checklist';
    body = '<p>Hi,</p><p>Here is your Will and Trust Checklist from Tovakin: two pages listing the names, property and papers that go into a will or living trust, and the main differences between the two.</p>' +
      '<p><a href="' + esc(PDF) + '" style="' + BTN + '">Download the checklist (PDF)</a></p>' +
      (st ? '<p>Guides for ' + st + ':</p><ul>' +
        '<li><a href="' + esc(u('learn/how-to-make-a-will-in-' + sl + '.html', 0)) + '">How to make a will in ' + st + '</a></li>' +
        '<li><a href="' + esc(u('learn/how-to-make-a-living-trust-in-' + sl + '.html', 0)) + '">How to make a living trust in ' + st + '</a></li>' +
        '<li><a href="' + esc(u('learn/how-to-avoid-probate-in-' + sl + '.html', 0)) + '">How to avoid probate in ' + st + '</a></li></ul>' : '') +
      '<p>Over the next week we\'ll send two short emails about wills and trusts. You can stop them with the link below.</p>';
  } else if (step === 1) {
    subject = st ? 'What happens without a will in ' + st : 'What happens if you die without a will';
    const art = st ? 'learn/what-happens-if-you-die-without-a-will-in-' + sl + '.html' : 'learn/dying-without-a-will.html';
    body = '<p>Hi,</p><p>When someone dies without a will, state law decides who inherits, in a fixed order of relatives. A court appoints someone to settle the estate, and if there are children under 18 and no parent able to care for them, a court decides who raises them.</p>' +
      '<p>People the law doesn\'t treat as family, such as an unmarried partner, a close friend, a stepchild who was never adopted or a charity, generally receive nothing under these rules.</p>' +
      '<p><a href="' + esc(u(art, 1)) + '" style="' + BTN + '">' + (st ? 'Read how it works in ' + st : 'Read how it works') + '</a></p>' +
      '<p>A will names who receives your property, who settles your estate and who you nominate as guardian for your children. At Tovakin you can complete and read a will for free; you pay only to download it.</p>' +
      '<p><a href="' + esc(u('will.html', 1)) + '">Start a will</a></p>' + saleLine(Date.now());
  } else {
    subject = 'Will or living trust: the differences';
    body = '<p>Hi,</p><p>Both a will and a living trust say who receives your property. Here is how they differ:</p><ul>' +
      '<li><strong>Probate:</strong> property passing under a will generally goes through probate court; property held in a living trust generally does not.</li>' +
      '<li><strong>Privacy:</strong> a will usually becomes a public court record after death; a trust generally stays private.</li>' +
      '<li><strong>If you can\'t manage your affairs:</strong> a will takes effect only at death; a successor trustee can manage trust property during your lifetime.</li>' +
      '<li><strong>Children:</strong> a will nominates a guardian; a living trust is paired with a pour-over will for that.</li>' +
      '<li><strong>After signing:</strong> a trust controls only property retitled into it ("funding").</li></ul>' +
      '<p><a href="' + esc(u('learn/will-vs-living-trust.html', 2)) + '">Read the full comparison</a></p>' +
      '<p>Tovakin offers both, for your state, along with powers of attorney and health care directives. You answer plain questions, read your whole document for free, and pay only to download it. Every purchase has a 30-day money-back guarantee.</p>' +
      '<p><a href="' + esc(u('pricing.html', 2)) + '" style="' + BTN + '">See documents and prices</a></p>' + saleLine(Date.now()) +
      '<p>This is the last email in this series.</p>';
  }
  const note = 'You asked for the Will and Trust Checklist at tovakin.com. ' +
    '<a href="' + esc(stop) + '" style="color:#666">Unsubscribe</a> (one click; we delete your address).' +
    (env.POSTAL_ADDRESS ? '<br>' + esc(env.POSTAL_ADDRESS) : '');
  return { subject, html: frame(body + '<p>Questions? Just reply to this email.</p>', note) };
}

/* ---- thank-you email after a purchase ---- */
/* Only a service binding can call this Worker by this made-up host name. A request from the internet always arrives
   under the Worker's real address, so nobody outside can use /thanks to send email. */
const THANKS_HOST = 'tovakin-leads.internal';
function firstName(full) {
  const n = String(full || '').trim().split(/\s+/)[0];
  if (!/^\p{L}[\p{L}'’-]{1,19}$/u.test(n)) return '';
  /* "LINDA" or "linda" becomes "Linda"; "DeShawn" is left alone */
  return n === n.toUpperCase() || n === n.toLowerCase() ? n[0].toUpperCase() + n.slice(1).toLowerCase() : n;
}
function thanksLetter(order) {
  const name = firstName(order.name);
  /* paid.html asks Stripe about this order, unlocks it in whatever browser opens the link, and leads to the
     download. from=email tells it not to count the sale again for the ads (js/paid.js). */
  const open = esc(SITE + 'paid.html?session_id=' + encodeURIComponent(order.session) + '&from=email');
  const P = '<p style="margin:0 0 16px">';
  return {
    subject: 'Open your Tovakin documents',
    html: frame(
      P + 'Hi' + (name ? ' ' + esc(name) : '') + ',</p>' +
      P + 'Thank you for your purchase. We know these documents matter to you and your family, and we appreciate you choosing Tovakin.</p>' +
      '<p style="margin:24px 0;text-align:center"><a href="' + open + '" style="' + BTN + ';font-size:18px;padding:16px 32px">Open my documents</a></p>' +
      P + '<strong>Use the same phone or computer, and the same browser, you used to fill them in.</strong> Your answers are saved there, not on our servers. On a different device, the button still unlocks your purchase, but you\'ll need to answer the questions again.</p>' +
      P + '<strong>To download:</strong> if any document isn\'t finished, finish it first. Then choose Download and save the PDF. On an iPhone, tap Download if you\'re asked, then open the Files app and look in Downloads.</p>' +
      P + '<strong>Before you sign,</strong> read the <a href="' + SITE + 'signing.html">signing steps</a>. Each document has its own, such as who must be there when you sign.</p>' +
      P + 'Keep this email, and please don\'t forward it. Anyone with the button can use your purchase.</p>' +
      P + 'If you have a question or something isn\'t right, just reply to this email.</p>' +
      '<p style="margin:0 0 16px">How did it go? Good or bad, <a href="' + esc(SITE + 'rate.html?session_id=' + encodeURIComponent(order.session)) + '">your honest star rating</a> helps us improve.</p>',
      'You\'re getting this one email because you bought from tovakin.com. Your receipt comes separately.')
  };
}
/* every saved sign-up, or delete the ones for one address (remindersOnly leaves the free checklist's emails alone) */
async function allLeads(env) {
  const out = []; let cursor;
  do {
    const page = await env.LEADS.list({ prefix: 'lead:', cursor });
    cursor = page.list_complete ? null : page.cursor;
    for (const k of page.keys) { const lead = JSON.parse(await env.LEADS.get(k.name) || 'null'); if (lead) out.push({ key: k.name, lead }); }
  } while (cursor);
  return out;
}
/* how many times the link went to this address for this document today, and the sign-up it belongs to: "2:<code>" */
async function linkDayKey(email, doc) { return 'day:' + await sha(email + doc + new Date().toISOString().slice(0, 10)); }
async function sendAgain(env, lead, dayKey, base, origin) {
  const was = await env.LEADS.get(dayKey), n = parseInt(was, 10) || 0;
  if (n >= SENDS_A_DAY) return json({ error: 'limit' }, 429, origin);
  await env.LEADS.put(dayKey, (n + 1) + ':' + lead.id, { expirationTtl: 90000 });
  try {
    const m = letter(lead, base, false, true);
    await sendMail(env, await graphToken(env), lead.email, m.subject, m.html);
  } catch (e) {
    console.log('send again failed', String(e));
    await env.LEADS.put(dayKey, n + ':' + lead.id, { expirationTtl: 90000 });
    return json({ error: 'send' }, 502, origin);
  }
  return json({ ok: true }, 200, origin);
}
/* a sign-up is kept 10 days from the day it was made, however often it is updated */
function saveLead(env, lead) {
  return env.LEADS.put('lead:' + lead.id, JSON.stringify(lead), { expirationTtl: Math.max(60, Math.round((lead.at + 10 * DAY - Date.now()) / 1000)) });
}
/* asked again: they are in the app or browser that has their answers now */
async function usedNow(env, lead, request) {
  const app = startedIn(request);
  if (app && app !== lead.app) { lead.app = app; await saveLead(env, lead); }
}
async function forget(env, email, remindersOnly) {
  for (const x of await allLeads(env)) {
    if (x.lead.email === email.toLowerCase() && !(remindersOnly && x.lead.kind === 'checklist')) await env.LEADS.delete(x.key);
  }
}
async function sendThanks(request, env) {
  const reply = (o, status) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
  if (!env.LEADS || !env.MS_CLIENT_SECRET) return reply({ error: 'setup' }, 500);
  const o = await request.json(), email = String(o.email || '').trim();
  if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(o.session || '')) return reply({ error: 'session' }, 400);
  if (email.length > 200 || !/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(email)) return reply({ error: 'email' }, 400);
  const key = 'thanks:' + await sha(o.session);
  if (await env.LEADS.get(key)) return reply({ ok: true, already: true }, 200);
  /* remembered before sending, so a slow send can't go out twice; forgotten again if it fails, so it's retried */
  await env.LEADS.put(key, '1', { expirationTtl: 90 * 86400 });
  /* they bought: no more "not finished" reminders. A problem here must never hold up the thank-you. */
  try { await forget(env, email, true); } catch (e) { console.log('could not stop reminders', String(e)); }
  try {
    const m = thanksLetter(o);
    await sendMail(env, await graphToken(env), email, m.subject, m.html);
  } catch (e) {
    console.log('thank-you send failed, will retry', String(e));
    await env.LEADS.delete(key);
    return reply({ error: 'send' }, 502);
  }
  return reply({ ok: true }, 200);
}

/* ---- emailed documents ---- */
const enc = new TextEncoder();
async function hash(s) { return new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s))); }
function hex(b) { return [...b].map(x => x.toString(16).padStart(2, '0')).join(''); }
async function docKeys(t) {
  return { file: 'docs/' + hex(await hash('file:' + t)), key: await crypto.subtle.importKey('raw', await hash('key:' + t), 'AES-GCM', false, ['encrypt', 'decrypt']) };
}
async function seal(key, data) { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: hex(iv), data: await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, data) }; }
function unhex(s) { return new Uint8Array(s.match(/../g).map(x => parseInt(x, 16))); }
/* a throwaway code for the download address. The key is kept for 10 minutes, itself locked with that code. */
async function docTicket(env, t) {
  const code = hex(crypto.getRandomValues(new Uint8Array(32))), k = await docKeys(code), s = await seal(k.key, enc.encode(t));
  await env.LEADS.put('docsticket:' + k.file, JSON.stringify({ iv: s.iv, data: hex(new Uint8Array(s.data)) }), { expirationTtl: TICKET_SECONDS });
  return code;
}
async function fromTicket(env, code) {
  const k = await docKeys(code), s = JSON.parse(await env.LEADS.get('docsticket:' + k.file) || 'null');
  return s ? new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unhex(s.iv) }, k.key, unhex(s.data))) : '';
}
function docsLetter(name, link, until) {
  const when = new Date(until).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' Pacific time';
  const P = '<p style="margin:0 0 16px">';
  return {
    subject: 'Your Tovakin documents are ready to download',
    html: frame(P + 'Hi' + (name ? ' ' + esc(name) : '') + ',</p>' +
      P + 'Here is the link you asked for. It opens a page where you can download your documents as a PDF, on any phone or computer.</p>' +
      '<p style="margin:24px 0;text-align:center"><a href="' + esc(link) + '" style="' + BTN + ';font-size:18px;padding:16px 32px">Get my documents</a></p>' +
      P + '<strong>The link works until ' + esc(when) + '.</strong> Then it stops working and we delete our copy. Save the PDF before then.</p>' +
      P + '<strong>Please don\'t forward this email.</strong> Anyone with the link can open your documents until it expires. You can delete our copy sooner on the same page.</p>' +
      P + '<strong>Before you sign,</strong> read the <a href="' + SITE + 'signing.html">signing steps</a>.</p>' +
      P + 'If you didn\'t ask for this, reply to this email and we\'ll help.</p>',
      'You\'re getting this email because you asked for a link to your documents at tovakin.com.')
  };
}
async function docsRequest(request, env, url, origin) {
  if (!env.DOCS || !env.LEADS) return json({ error: 'setup' }, 500, origin);

  if (request.method === 'POST' && url.pathname === '/docs/send') {
    if (!ALLOWED.includes(origin)) return json({ error: 'forbidden' }, 403, origin);
    if (!env.CHECK || !env.MS_CLIENT_SECRET) return json({ error: 'setup' }, 500, origin);
    const agree = request.headers.get('X-Tovakin-Agree') || '', session = request.headers.get('X-Tovakin-Session') || '';
    if (!/^v\d{1,3}$/.test(agree)) return json({ error: 'consent' }, 400, origin);
    if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(session)) return json({ error: 'session' }, 400, origin);
    if (Number(request.headers.get('Content-Length') || 0) > DOCS_MAX) return json({ error: 'too large' }, 413, origin);
    const who = await (await env.CHECK.fetch('https://payment-check.internal/?session_id=' + session)).json().catch(() => ({}));
    if (!who.ok) return json({ error: 'not_paid' }, 402, origin);
    if (!/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(who.email || '')) return json({ error: 'no_email' }, 409, origin);
    const order = hex(await hash('order:' + session)).slice(0, 32), now = Date.now();
    const dayK = 'docsday:' + order + ':' + new Date(now).toISOString().slice(0, 10), n = parseInt(await env.LEADS.get(dayK), 10) || 0;
    if (n >= DOCS_A_DAY) return json({ error: 'busy' }, 429, origin);
    const body = await request.arrayBuffer();
    if (body.byteLength > DOCS_MAX) return json({ error: 'too large' }, 413, origin);
    if (String.fromCharCode(...new Uint8Array(body.slice(0, 5))) !== '%PDF-') return json({ error: 'not a pdf' }, 400, origin);
    await env.LEADS.put(dayK, String(n + 1), { expirationTtl: 2 * 86400 });

    const token = hex(crypto.getRandomValues(new Uint8Array(32))), k = await docKeys(token), sealed = await seal(k.key, body);
    const until = now + DOCS_HOURS * 3600000;
    /* only one copy per order: asking again replaces the last one, and its link stops working */
    const lastK = 'docslast:' + order, last = await env.LEADS.get(lastK);
    if (last) await env.DOCS.delete(last);
    await env.DOCS.put(k.file, sealed.data, { customMetadata: { until: String(until), iv: sealed.iv } });
    await env.LEADS.put(lastK, k.file, { expirationTtl: DOCS_HOURS * 3600 });
    await env.LEADS.put('docsagreed:' + order + ':' + now, JSON.stringify({ at: new Date(now).toISOString(), wording: agree }), { expirationTtl: 730 * 86400 });
    try {
      const m = docsLetter(firstName(who.name), SITE + 'my-documents.html#' + token, until);
      await sendMail(env, await graphToken(env), who.email, m.subject, m.html);
    } catch (e) {
      console.log('document link email failed', String(e));
      await env.DOCS.delete(k.file);
      return json({ error: 'send' }, 502, origin);
    }
    return json({ ok: true, to: who.email.replace(/^(.)[^@]*/, '$1•••'), until }, 200, origin);
  }

  const good = x => /^[a-f0-9]{64}$/.test(x), download = request.method === 'GET' && url.pathname === '/docs/file';
  if (!download && request.method !== 'POST') return json({ error: 'not found' }, 404, origin);
  let t = '';
  if (download) { const code = url.searchParams.get('c') || ''; t = good(code) ? await fromTicket(env, code) : ''; }
  else t = (await request.text()).slice(0, 100);
  if (!good(t)) return json({ error: 'gone' }, 410, origin);
  const k = await docKeys(t);
  if (url.pathname === '/docs/delete') { await env.DOCS.delete(k.file); return json({ ok: true }, 200, origin); }
  const info = await env.DOCS.head(k.file), until = info ? Number(info.customMetadata.until) : 0;
  if (!info || Date.now() >= until) { if (info) await env.DOCS.delete(k.file); return json({ error: 'gone' }, 410, origin); }
  if (url.pathname === '/docs/info') return json({ ok: true, until }, 200, origin);
  if (url.pathname === '/docs/ticket') return json({ ok: true, code: await docTicket(env, t) }, 200, origin);
  if (download) {
    const o = await env.DOCS.get(k.file);
    const pdf = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unhex(o.customMetadata.iv) }, k.key, await o.arrayBuffer());
    return new Response(pdf, { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': 'attachment; filename="Tovakin-Documents.pdf"', 'Cache-Control': 'no-store, private', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex' } });
  }
  return json({ error: 'not found' }, 404, origin);
}
async function purgeDocs(env) {
  if (!env.DOCS) return;
  let cursor;
  do {
    const page = await env.DOCS.list({ prefix: 'docs/', cursor, include: ['customMetadata'] });
    for (const o of page.objects) if (!(Number((o.customMetadata || {}).until) > Date.now())) await env.DOCS.delete(o.key);
    cursor = page.truncated ? page.cursor : null;
  } while (cursor);
}

/* ---- customer ratings ---- */
function ratingLetter(r) {
  const row = (k, v) => '<p><strong>' + k + ':</strong> ' + esc(v).replace(/\n/g, '<br>') + '</p>';
  return {
    subject: 'New customer rating: ' + r.stars + ' of 5 stars',
    html: '<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#222;max-width:560px">' +
      row('Rating', r.stars + ' of 5 stars') + row('Liked', r.liked || '(blank)') + row('Disliked', r.disliked || '(blank)') +
      row('OK to post publicly', r.mayPost ? 'YES, as ' + r.name + ', ' + r.state : 'NO, keep this private') +
      (r.free ? row('Note', 'This order was free. If you post the comment, it must say "Received free access".') : '') +
      row('Stripe receipt', r.session) +
      '<p style="font-size:13px;color:#777">Look the receipt up in Stripe before posting a comment, and post the words exactly as written.</p></div>'
  };
}
async function mailRating(env, key, r, token) {
  if (!env.NOTIFY_TO || /^support@/i.test(env.NOTIFY_TO)) throw new Error('NOTIFY_TO is not set');
  const m = ratingLetter(r);
  await sendMail(env, token || await graphToken(env), env.NOTIFY_TO, m.subject, m.html);
  await env.LEADS.put(key, JSON.stringify(r), { metadata: { emailed: true } });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url), base = url.origin;
    if (url.hostname === THANKS_HOST) return request.method === 'POST' && url.pathname === '/thanks' ? sendThanks(request, env) : json({ error: 'not found' }, 404, origin);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });

    if (url.pathname.startsWith('/docs/')) return docsRequest(request, env, url, origin);

    if (request.method === 'GET' && url.pathname === '/stop') {
      const id = (url.searchParams.get('id') || '').replace(/[^a-f0-9]/g, '');
      const mine = id ? JSON.parse(await env.LEADS.get('lead:' + id) || 'null') : null;
      if (mine) { await env.LEADS.delete('lead:' + id); await forget(env, mine.email); }
      return new Response('<!doctype html><meta name="viewport" content="width=device-width"><body style="font-family:Arial,sans-serif;padding:40px;max-width:520px;margin:auto"><h1>Done</h1><p>We won\'t email you again, and we\'ve deleted your address.</p><p><a href="' + SITE + '">Back to Tovakin</a></p></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    /* the customer's own browser says every question is answered (/ready) or it's bought (/done): only the code is sent */
    if (request.method === 'POST' && (url.pathname === '/done' || url.pathname === '/ready')) {
      if (!ALLOWED.includes(origin)) return json({ error: 'forbidden' }, 403, origin);
      if (!env.LEADS) return json({ error: 'setup' }, 500, origin);
      let b = {}; try { b = await request.json() || {}; } catch (e) { /* bad json */ }
      if (!/^[a-f0-9]{24}$/.test(b.id || '')) return json({ error: 'id' }, 400, origin);
      if (url.pathname === '/done') await env.LEADS.delete('lead:' + b.id);
      else {
        const lead = JSON.parse(await env.LEADS.get('lead:' + b.id) || 'null');
        if (lead && lead.next && !lead.ready) await saveLead(env, { ...lead, ready: true });
      }
      return json({ ok: true }, 200, origin);
    }
    /* "Email me the link again": only the code is sent; the link goes to the address given at sign-up, never another one */
    if (request.method === 'POST' && url.pathname === '/again') {
      if (!ALLOWED.includes(origin)) return json({ error: 'forbidden' }, 403, origin);
      if (!env.LEADS || !env.MS_CLIENT_SECRET) return json({ error: 'setup' }, 500, origin);
      let b = {}; try { b = await request.json() || {}; } catch (e) { /* bad json */ }
      if (!/^[a-f0-9]{24}$/.test(b.id || '')) return json({ error: 'id' }, 400, origin);
      const lead = JSON.parse(await env.LEADS.get('lead:' + b.id) || 'null');
      if (!lead || !NAMES[lead.doc]) return json({ error: 'gone' }, 404, origin);
      await usedNow(env, lead, request);
      return sendAgain(env, lead, await linkDayKey(lead.email, lead.doc), base, origin);
    }
    if (request.method === 'POST' && url.pathname === '/checklist') {
      if (!ALLOWED.includes(origin)) return json({ error: 'forbidden' }, 403, origin);
      if (!env.LEADS || !env.MS_CLIENT_SECRET) return json({ error: 'setup' }, 500, origin);
      let b = {}; try { b = await request.json(); } catch (e) { /* bad json */ }
      const email = String(b.email || '').trim().toLowerCase();
      const state = STATE_BY_SLUG[b.state] ? b.state : '';
      if (email.length > 200 || !/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/.test(email)) return json({ error: 'email' }, 400, origin);
      const ipK = 'ip:' + await sha((request.headers.get('CF-Connecting-IP') || '') + new Date().toISOString().slice(0, 13));
      const c = parseInt(await env.LEADS.get(ipK), 10) || 0;
      if (c >= 5) return json({ error: 'busy' }, 429, origin);
      await env.LEADS.put(ipK, String(c + 1), { expirationTtl: 3700 });
      /* one series per address: a repeat sign-up within 10 days just gets OK */
      const onceK = 'cl:' + await sha(email);
      if (await env.LEADS.get(onceK)) return json({ ok: true }, 200, origin);
      await env.LEADS.put(onceK, '1', { expirationTtl: 10 * 86400 });
      const lead = { id: rid(), kind: 'checklist', email, state, at: Date.now(), step: 0 };
      try {
        const token = await graphToken(env), m = checklistLetter(lead, base, 0, env);
        await sendMail(env, token, email, m.subject, m.html);
        if (env.NOTIFY_TO && !/^support@/i.test(env.NOTIFY_TO)) {
          await sendMail(env, token, env.NOTIFY_TO, 'New checklist sign-up', '<p>' + esc(email) + ' downloaded the Will and Trust Checklist' + (state ? ' (' + STATE_BY_SLUG[state] + ')' : '') + ' from ' + esc(String(b.from || '').slice(0, 80)) + '. Two follow-up emails go out automatically.</p>');
        }
      } catch (e) {
        console.log('checklist send failed', String(e));
        await env.LEADS.delete(onceK);
        return json({ error: 'send' }, 502, origin);
      }
      await env.LEADS.put('lead:' + lead.id, JSON.stringify(lead), { expirationTtl: 10 * 86400 });
      return json({ ok: true }, 200, origin);
    }
    if (request.method === 'POST' && url.pathname === '/rating') {
      if (!ALLOWED.includes(origin)) return json({ error: 'forbidden' }, 403, origin);
      if (!env.LEADS) return json({ error: 'setup' }, 500, origin);
      let b = {}; try { b = await request.json() || {}; } catch (e) { /* bad json */ }
      const text = (v, max) => String(v == null ? '' : v).trim().slice(0, max);
      const session = String(b.session || ''), stars = Number(b.stars), mayPost = b.mayPost === true;
      if (!/^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(session) || ![1, 2, 3, 4, 5].includes(stars)) return json({ error: 'rating' }, 400, origin);
      const r = { stars, liked: text(b.liked, 1000), disliked: text(b.disliked, 1000), mayPost,
        name: mayPost ? text(b.name, 40) : '', state: mayPost ? text(b.state, 40) : '', free: b.free === true, session, at: new Date().toISOString() };
      if (mayPost && (!r.name || !r.state)) return json({ error: 'name' }, 400, origin);
      const ipR = 'ipr:' + await sha((request.headers.get('CF-Connecting-IP') || '') + new Date().toISOString().slice(0, 13));
      const c = parseInt(await env.LEADS.get(ipR), 10) || 0;
      if (c >= 5) return json({ error: 'busy' }, 429, origin);
      await env.LEADS.put(ipR, String(c + 1), { expirationTtl: 3700 });
      /* one rating per order: a repeat just gets OK */
      const key = 'rating:' + await sha(session);
      if (await env.LEADS.get(key)) return json({ ok: true }, 200, origin);
      await env.LEADS.put(key, JSON.stringify(r), { metadata: { emailed: false } });
      try { await mailRating(env, key, r); } catch (e) { console.log('rating email failed, will retry daily', String(e)); }
      return json({ ok: true }, 200, origin);
    }
    if (request.method !== 'POST' || url.pathname !== '/save') return json({ error: 'not found' }, 404, origin);
    if (!ALLOWED.includes(origin)) return json({ error: 'forbidden' }, 403, origin);
    if (!env.LEADS || !env.MS_CLIENT_SECRET) return json({ error: 'setup' }, 500, origin);

    let body = {}; try { body = await request.json(); } catch (e) { /* bad json */ }
    const email = String(body.email || '').trim().toLowerCase();
    const doc = body.doc === 'trust' ? 'trust' : 'will';
    if (email.length > 200 || !/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/.test(email)) return json({ error: 'email' }, 400, origin);

    /* limits: 5 per hour from one connection (scrambled IP, forgotten after an hour), and SENDS_A_DAY per address and document */
    const ipKey = 'ip:' + await sha((request.headers.get('CF-Connecting-IP') || '') + new Date().toISOString().slice(0, 13));
    const n = parseInt(await env.LEADS.get(ipKey), 10) || 0;
    if (n >= 5) return json({ error: 'busy' }, 429, origin);
    await env.LEADS.put(ipKey, String(n + 1), { expirationTtl: 3700 });
    const dayKey = await linkDayKey(email, doc), [sentToday, earlier] = String(await env.LEADS.get(dayKey) || '0').split(':');
    if (Number(sentToday) >= SENDS_A_DAY) return json({ error: 'limit' }, 429, origin);
    /* asked already today: the same link again, on the same sign-up, so the reminders don't start over */
    const same = earlier ? JSON.parse(await env.LEADS.get('lead:' + earlier) || 'null') : null;
    if (same) { await usedNow(env, same, request); return sendAgain(env, same, dayKey, base, origin); }

    /* sent = reminders so far, next = when the next one is due (an hour early, so the daily run never just misses it) */
    const now = Date.now(), lead = { id: rid(), email, name: firstName(body.name), doc, app: startedIn(request), at: now, sent: 0, next: now + REMIND_EVERY * DAY - 3600000 };
    await env.LEADS.put(dayKey, (Number(sentToday) + 1) + ':' + lead.id, { expirationTtl: 90000 });
    await saveLead(env, lead);
    try {
      const token = await graphToken(env), m = letter(lead, base, false);
      await sendMail(env, token, email, m.subject, m.html);
      if (env.NOTIFY_TO && !/^support@/i.test(env.NOTIFY_TO)) {
        await sendMail(env, token, env.NOTIFY_TO, 'No reply needed: someone saved their ' + NAMES[doc] + ' for later', '<p><strong>Automatic notice. You don\'t need to do anything.</strong></p><p>' + esc(email) + ' started a ' + NAMES[doc] + ' on tovakin.com and used the "Not finishing today?" box. We\'ve already emailed them their link back, and up to ' + REMINDERS + ' reminders go out over the next week, stopping if they buy. They haven\'t reported a problem.</p>');
      }
    } catch (e) {
      console.log('send failed', String(e));
      /* forgotten again, so trying again really sends it */
      await env.LEADS.delete('lead:' + lead.id); await env.LEADS.delete(dayKey);
      return json({ error: 'send' }, 502, origin);
    }
    return json({ ok: true, id: lead.id }, 200, origin);
  },

  /* daily: save-for-later -- the reminders that are due (see REMINDERS);
     free checklist -- the day-2 and day-5 emails */
  async scheduled(event, env) {
    await purgeDocs(env);
    if (event.cron === DOCS_CRON) return;   /* the 15-minute run only deletes expired documents */
    if (!env.LEADS || !env.MS_CLIENT_SECRET) return;
    const base = env.WORKER_URL || 'https://tovakin-leads.gdm805.workers.dev';
    let token = null, cursor;
    const leads = await allLeads(env), people = {};
    for (const { key, lead } of leads) {
      if (lead.next) { (people[lead.email] = people[lead.email] || []).push({ key, lead }); continue; }
      if (lead.kind === 'checklist') {
        /* day 2 and day 5 follow-ups; marketing emails need POSTAL_ADDRESS (CAN-SPAM) */
        const due = lead.step === 0 ? 2 : 5, age = Date.now() - lead.at;
        if (!env.POSTAL_ADDRESS || age < due * DAY - 3600000) continue;
        try {
          token = token || await graphToken(env);
          const m = checklistLetter(lead, base, lead.step + 1, env);
          await sendMail(env, token, lead.email, m.subject, m.html);
        } catch (e) { console.log('checklist follow-up failed', String(e)); continue; }
        if (lead.step === 0) {
          lead.step = 1;
          await env.LEADS.put(key, JSON.stringify(lead), { expirationTtl: Math.max(60, Math.round((lead.at + 10 * DAY - Date.now()) / 1000)) });
        } else await env.LEADS.delete(key);
        continue;
      }
      /* signed up before 29 Dec 2026: the one reminder they were promised */
      if (Date.now() - lead.at < 2 * DAY - 3600000) continue;
      try {
        token = token || await graphToken(env);
        const m = letter(lead, base, true);
        await sendMail(env, token, lead.email, m.subject, m.html);
      } catch (e) { console.log('reminder failed', String(e)); continue; }
      await env.LEADS.delete(key);
    }

    /* one email per person, covering everything they saved. The newest sign-up sets the pace. */
    for (const mine of Object.values(people)) {
      mine.sort((a, b) => b.lead.at - a.lead.at);
      const newest = mine[0].lead, n = newest.sent + 1;
      if (Date.now() < newest.next || (n > 1 && !env.POSTAL_ADDRESS)) continue;
      const docs = Object.keys(NAMES).filter(d => mine.some(x => x.lead.doc === d));
      try {
        token = token || await graphToken(env);
        const m = reminderLetter(newest, docs, n, mine.every(x => x.lead.ready), base, env);
        /* counted before sending: if something breaks in between, they get one too few, never one too many */
        for (const { key, lead } of mine) {
          const next = { ...lead, sent: lead.sent + 1, next: Date.now() + REMIND_EVERY * DAY - 3600000 };
          if (next.sent >= REMINDERS) await env.LEADS.delete(key);
          else await saveLead(env, next);
        }
        await sendMail(env, token, newest.email, m.subject, m.html);
      } catch (e) { console.log('reminder failed', String(e)); }
    }

    /* customer ratings whose email to Greg didn't go through */
    cursor = undefined;
    do {
      const page = await env.LEADS.list({ prefix: 'rating:', cursor });
      cursor = page.list_complete ? null : page.cursor;
      for (const k of page.keys) {
        if (k.metadata && k.metadata.emailed) continue;
        try {
          token = token || await graphToken(env);
          await mailRating(env, k.name, JSON.parse(await env.LEADS.get(k.name)), token);
        } catch (e) { console.log('rating email failed', String(e)); }
      }
    } while (cursor);
  }
};
