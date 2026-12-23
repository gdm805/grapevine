/* AD TRACKING (17 Dec 2026, Greg). Loaded on the same pages as the Meta Pixel (marketing, checkout and
   payment-received pages) -- NEVER on the pages where people type their answers, as the privacy policy promises.

   1. GOOGLE ADS TAG. Paste your Google Ads tag ID and purchase conversion label below. Until the ID is filled
      in, nothing is loaded and nothing is sent to Google.
        id:            looks like 'AW-123456789'   (Google Ads > Goals > Conversions > your "Purchase" > Tag setup)
        purchaseLabel: looks like 'AbCdEfGhIjKlMnOp'   (the part after the slash in send_to: 'AW-123456789/AbCd...')
   2. START BUTTONS. Any link with data-start="<plan>" (the home page's "Start your will" / "Start a living
      trust") tells the Meta Pixel and Google that someone started, like the pricing page's Start buttons do.
   3. FREE CHECKLIST SIGN-UPS (18 Dec 2026). leadLabel is the label of a second Google Ads conversion, "Sign-up"
      (Goals > Conversions > New > Website > Sign-up). Until it is filled in, sign-ups are sent to Google only as a
      plain "generate_lead" event. The Meta Pixel gets a standard "Lead" event. Never the email address.
      On Learn articles this file also loads js/lead-form.js, which adds the free-checklist box. */
window.GV_GOOGLE_ADS = { id: 'AW-18641647736', purchaseLabel: 'Qct1CPKk784dEPjwg7lF', leadLabel: 'Og7ECPqQzM8dEPjwg7lF' };

window.GVAds = (function () {
  var c = window.GV_GOOGLE_ADS || {}, on = /^AW-\d+$/.test(c.id || '');
  function gtag() { window.dataLayer.push(arguments); }
  if (on) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || gtag;
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(c.id);
    document.head.appendChild(s);
    window.gtag('js', new Date());
    window.gtag('config', c.id);
  }
  return {
    /* called by js/paid.js once Stripe has confirmed a payment: amount, currency and the Stripe receipt
       number only (Google uses the receipt number so a reload isn't counted twice) */
    purchase: function (value, txn) {
      if (!on || !c.purchaseLabel) return;
      try { window.gtag('event', 'conversion', { send_to: c.id + '/' + c.purchaseLabel, value: Math.round(Number(value || 0) * 100) / 100, currency: 'USD', transaction_id: txn || '' }); } catch (e) { /* never break the page */ }
    },
    /* called by js/lead-form.js after the free checklist is sent: no email address, no state */
    lead: function () {
      try { if (typeof window.fbq === 'function') window.fbq('track', 'Lead', { content_name: 'Will and Trust Checklist' }); } catch (e) { /* ignore */ }
      if (!on) return;
      try { window.gtag('event', 'generate_lead', { lead_source: 'checklist' }); } catch (e) { /* ignore */ }
      if (c.leadLabel) { try { window.gtag('event', 'conversion', { send_to: c.id + '/' + c.leadLabel }); } catch (e) { /* ignore */ } }
    },
    start: function (plan) {
      try { if (typeof window.fbq === 'function') window.fbq('trackCustom', 'StartPlan', { plan: plan || '' }); } catch (e) { /* ignore */ }
      try { if (on) window.gtag('event', 'begin_document', { plan: plan || '' }); } catch (e) { /* ignore */ }
    }
  };
})();

document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('[data-start]');
  if (a) window.GVAds.start(a.getAttribute('data-start'));
});

/* Learn articles (learn/*.html): add the free-checklist box at the end of the article (js/lead-form.js) */
(function () {
  if (!/\/learn\/[^\/]+\.html$/.test(location.pathname) || document.querySelector('script[src*="lead-form.js"]')) return;
  var s = document.createElement('script');
  s.src = '../js/lead-form.js?v=20261222f'; s.defer = true;
  document.head.appendChild(s);
})();
