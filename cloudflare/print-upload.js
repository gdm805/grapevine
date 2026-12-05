/* TOVAKIN PRINT UPLOAD (5 Dec 2026, Greg) -- Cloudflare Worker "tovakin-print-upload".
   When a customer clicks "Printed documents" or "Printed + binder" next to Download, the website sends their
   finished PDF here. This program saves it in the private R2 bucket bound as PRINTS, named <order number>.pdf,
   and answers with the order number. The website then sends the customer to the Stripe link with that number
   as client_reference_id, so the Stripe payment shows which file to print.
   Setup (Cloudflare dashboard): R2 bucket "tovakin-prints" with a lifecycle rule deleting objects after 30 days;
   this Worker with an R2 binding named PRINTS to that bucket. Nothing here lets anyone read files back:
   download them from the R2 bucket in the Cloudflare dashboard. */
const ALLOWED = ['https://www.tovakin.com', 'https://tovakin.com'];
const MAX = 25 * 1024 * 1024;   // 25 MB

function cors(origin) {
  return {
    'Access-Control-Allow-Origin': ALLOWED.includes(origin) ? origin : ALLOWED[0],
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  };
}
function json(obj, status, origin) {
  return new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json', ...cors(origin) } });
}
function orderId() {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b = crypto.getRandomValues(new Uint8Array(8));
  let s = ''; for (const x of b) s += abc[x % abc.length];
  return 'TV-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + s;
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const url = new URL(request.url);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
    if (request.method !== 'POST' || url.pathname !== '/upload') return json({ error: 'not found' }, 404, origin);
    if (!ALLOWED.includes(origin)) return json({ error: 'forbidden' }, 403, origin);
    const len = Number(request.headers.get('Content-Length') || 0);
    if (len > MAX) return json({ error: 'too large' }, 413, origin);
    const body = await request.arrayBuffer();
    if (!body.byteLength || body.byteLength > MAX) return json({ error: 'bad size' }, 400, origin);
    const head = new Uint8Array(body.slice(0, 5));
    if (String.fromCharCode(...head) !== '%PDF-') return json({ error: 'not a pdf' }, 400, origin);
    const id = orderId();
    await env.PRINTS.put(id + '.pdf', body, { httpMetadata: { contentType: 'application/pdf' } });
    return json({ id }, 200, origin);
  }
};
