/* TOVAKIN SAVE FOR LATER (17 Dec 2026, Greg) -- Cloudflare Worker "tovakin-leads".
   The Will and Living Trust pages' "Not finishing today?" box (js/save-later.js) sends an email address here.
   This program:
     1. emails that person a link back to their Will or Living Trust, from support@tovakin.com (Microsoft 365);
     2. two days later, emails ONE reminder (a daily Cron Trigger runs the check), then forgets the address;
     3. emails Greg a short "new lead" note, if NOTIFY_TO is set.
   Every email has a one-click "stop" link that deletes the address at once. Nothing else is stored: just the
   email address, will or trust, and the date. Addresses are deleted after the reminder (or after 7 days).

   Setup (Cloudflare dashboard):
     - KV namespace "tovakin-leads", bound to this Worker as LEADS
     - Variables/secrets: MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET (secret) -- a Microsoft Entra app with the
       Microsoft Graph APPLICATION permission Mail.Send (admin consent granted); SEND_FROM = support@tovakin.com;
       NOTIFY_TO = gdm@tovakin.com (optional). Never set NOTIFY_TO to support@ (its auto-reply flow would answer).
     - Trigger: Cron "0 17 * * *" (once a day, 9 AM Pacific)
   Then put this Worker's address (https://tovakin-leads.gdm805.workers.dev) in js/save-later.js. */
const ALLOWED = ['https://www.tovakin.com', 'https://tovakin.com'];
const SITE = 'https://www.tovakin.com/';
const PAGES = { will: 'will.html', trust: 'trust.html' };
const NAMES = { will: 'Will', trust: 'Living Trust' };
const DAY = 86400000;

function cors(origin) {
  return { 'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0], 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type', 'Vary': 'Origin' };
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
function letter(lead, workerUrl, reminder) {
  const link = SITE + PAGES[lead.doc] + '?utm_source=email&utm_medium=' + (reminder ? 'reminder' : 'savelater');
  const stop = workerUrl + '/stop?id=' + lead.id;
  const name = NAMES[lead.doc];
  return {
    subject: reminder ? 'Your ' + name + ' is waiting for you' : 'Your link back to your ' + name,
    html: '<div style="font-family:Arial,sans-serif;font-size:16px;line-height:1.5;color:#222;max-width:560px">' +
      '<p>Hi,</p>' +
      (reminder ? '<p>Just a reminder that your ' + name + ' on Tovakin is saved and ready when you are.</p>'
                : '<p>Here is your link to pick up your ' + name + ' where you left off.</p>') +
      '<p><a href="' + esc(link) + '" style="display:inline-block;background:#2f6fdb;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">Continue my ' + name + '</a></p>' +
      '<p>Your answers are saved in the browser you started in, so open the link on that same device and browser. ' +
      'It\'s free to finish and read your whole document; you pay only when you download it, and every purchase has a 30-day money-back guarantee.</p>' +
      '<p>Questions? Just reply to this email.</p><p>Tovakin<br>support@tovakin.com</p>' +
      '<p style="font-size:12px;color:#777">You asked us to email you this link at tovakin.com. ' + (reminder ? 'This is the only reminder we\'ll send. ' : 'We\'ll send one reminder in two days. ') +
      '<a href="' + esc(stop) + '" style="color:#777">Don\'t email me again</a>. Grapevine Docs LLC, Washington.</p></div>'
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url), base = url.origin;
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });

    if (request.method === 'GET' && url.pathname === '/stop') {
      const id = (url.searchParams.get('id') || '').replace(/[^a-f0-9]/g, '');
      if (id) await env.LEADS.delete('lead:' + id);
      return new Response('<!doctype html><meta name="viewport" content="width=device-width"><body style="font-family:Arial,sans-serif;padding:40px;max-width:520px;margin:auto"><h1>Done</h1><p>We won\'t email you again, and we\'ve deleted your address.</p><p><a href="' + SITE + '">Back to Tovakin</a></p></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    if (request.method !== 'POST' || url.pathname !== '/save') return json({ error: 'not found' }, 404, origin);
    if (!ALLOWED.includes(origin)) return json({ error: 'forbidden' }, 403, origin);
    if (!env.LEADS || !env.MS_CLIENT_SECRET) return json({ error: 'setup' }, 500, origin);

    let body = {}; try { body = await request.json(); } catch (e) { /* bad json */ }
    const email = String(body.email || '').trim().toLowerCase();
    const doc = body.doc === 'trust' ? 'trust' : 'will';
    if (email.length > 200 || !/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/.test(email)) return json({ error: 'email' }, 400, origin);

    /* limits: 5 per hour from one connection (scrambled IP, forgotten after an hour), one per address per day */
    const ipKey = 'ip:' + await sha((request.headers.get('CF-Connecting-IP') || '') + new Date().toISOString().slice(0, 13));
    const n = parseInt(await env.LEADS.get(ipKey), 10) || 0;
    if (n >= 5) return json({ error: 'busy' }, 429, origin);
    await env.LEADS.put(ipKey, String(n + 1), { expirationTtl: 3700 });
    const dayKey = 'day:' + await sha(email + new Date().toISOString().slice(0, 10));
    if (await env.LEADS.get(dayKey)) return json({ ok: true }, 200, origin);
    await env.LEADS.put(dayKey, '1', { expirationTtl: 90000 });

    const lead = { id: rid(), email, doc, at: Date.now(), reminded: false };
    await env.LEADS.put('lead:' + lead.id, JSON.stringify(lead), { expirationTtl: 7 * 86400 });
    try {
      const token = await graphToken(env), m = letter(lead, base, false);
      await sendMail(env, token, email, m.subject, m.html);
      if (env.NOTIFY_TO && !/^support@/i.test(env.NOTIFY_TO)) {
        await sendMail(env, token, env.NOTIFY_TO, 'New save-for-later: ' + NAMES[doc], '<p>' + esc(email) + ' asked for a link back to their ' + NAMES[doc] + ' on tovakin.com. A reminder goes out automatically in 2 days.</p>');
      }
    } catch (e) {
      console.log('send failed', String(e));
      return json({ error: 'send' }, 502, origin);
    }
    return json({ ok: true }, 200, origin);
  },

  /* daily: one reminder to each address saved 2+ days ago, then delete it */
  async scheduled(event, env) {
    if (!env.LEADS || !env.MS_CLIENT_SECRET) return;
    const base = env.WORKER_URL || 'https://tovakin-leads.gdm805.workers.dev';
    let token = null, cursor;
    do {
      const page = await env.LEADS.list({ prefix: 'lead:', cursor });
      cursor = page.list_complete ? null : page.cursor;
      for (const k of page.keys) {
        const lead = JSON.parse(await env.LEADS.get(k.name) || 'null');
        if (!lead || Date.now() - lead.at < 2 * DAY - 3600000) continue;
        try {
          token = token || await graphToken(env);
          const m = letter(lead, base, true);
          await sendMail(env, token, lead.email, m.subject, m.html);
        } catch (e) { console.log('reminder failed', String(e)); continue; }
        await env.LEADS.delete(k.name);
      }
    } while (cursor);
  }
};
