/* Tovakin package summary (package.html): the last stop in a package, before paying and downloading.
   Lists every document in the package (js/flow.js), shows which are answered, and lets the person jump
   back into any one to review or change the answers ("?review=1" opens that document at its review
   screen). Not paid yet: one "Continue to payment" button for the whole package. Paid: "Download all"
   builds one PDF from every document, the same way the last document used to (a hidden frame per
   document, read through window.GrapevineWill). */
(function () {
  'use strict';
  var root = document.getElementById('pkg-summary');
  if (!root) return;
  var F = window.GVFlow, GV = window.GV_PLANS;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function url(p) { return window.GVUrl ? window.GVUrl(p) : p; }
  /* a document's page, with extra settings added the right way whether or not it already has "?spouse=2" */
  function docHref(id, extra) {
    var p = F.pageFor(id), q = '', i = p.indexOf('?');
    if (i > -1) { q = p.slice(i + 1); p = p.slice(0, i); }
    var all = [q, extra].filter(Boolean).join('&');
    return url(p) + (all ? '?' + all : '');
  }

  /* documents opened from here show a "Back to your package summary" link (js/will.js) */
  try { sessionStorage.setItem('gv.fromSummary', '1'); } catch (e) { /* ignore */ }
  var f = F && F.current();
  /* one document bought on its own isn't a package: send the person to that document's last screen, where its
     Download PDF button is (22 Oct 2026, Greg landed on a summary that called his finished document unfinished) */
  if (f && f.plan === 'doc' && f.docs && f.docs.length === 1) {
    location.replace(docHref(f.docs[0], 'review=1' + (/[?&]download=all\b/.test(location.search) ? '&download=all' : '')));
    return;
  }
  if (!f || !f.docs || !f.docs.length) {
    root.innerHTML = '<div class="pkg-summary"><h1>No package in progress</h1>' +
      '<p class="lead">Choose a plan on the Pricing page to start. Your answers are saved in this browser as you go.</p>' +
      '<a class="btn btn-primary" href="' + url('pricing.html') + '">See plans and pricing</a></div>';
    return;
  }

  var names = { will: 'Last Will', essentials: 'Will', complete: 'Complete', health: 'Powers of Attorney and Health Care', trustpaper: 'Trust Paperwork', trustonly: 'Trust', trustdoc: 'Living Trust', doc: 'Document' };
  var pkg = names[f.plan] || f.plan;
  var household = f.couple ? 'couple' : 'single';
  var paid = window.GVPay ? f.docs.every(function (k) { return window.GVPay.hasPaid(F.baseOf(k)); }) : true;
  var done = f.done || [];
  var open = f.docs.filter(function (k) { return done.indexOf(k) === -1; });

  function beta() {
    try { return !!(window.GV_BETA && window.GV_BETA.on && localStorage.getItem('grapevine.beta') === '1' && localStorage.getItem('grapevine.beta.used') !== '1'); } catch (e) { return false; }
  }
  var price = GV && GV.priceFor ? GV.priceFor(f.plan, household) : 0;
  var checkoutHref = url('checkout.html') + '?plan=' + encodeURIComponent(f.plan) + '&household=' + household + '&return=package.html';

  var rows = f.docs.map(function (k) {
    var isDone = done.indexOf(k) > -1;
    return '<div class="pkg-sum-row' + (isDone ? '' : ' pkg-sum-open') + '">' +
      '<span class="pkg-check">' + (isDone ? '✓' : '•') + '</span>' +
      '<span class="pkg-doc-name">' + esc(F.labelFor(k)) + '<small>' + (isDone ? 'Answered' : 'Not finished yet') + '</small></span>' +
      '<a class="btn btn-secondary btn-sm" href="' + esc(docHref(k, isDone ? 'review=1' : '')) + '">' + (isDone ? 'Check or change' : 'Finish it') + '</a>' +
      '</div>';
  }).join('');

  var note = open.length ?
    '<p class="pkg-sum-warn"><strong>' + open.length + (open.length === 1 ? ' document still needs' : ' documents still need') + ' answers.</strong> Choose “Finish it” next to ' + (open.length === 1 ? 'it' : 'each one') + '.</p>' : '';

  /* the one next step, at the TOP of the page: pay, then download (or, once paid, download) */
  var n = f.docs.length, action;
  if (paid) {
    action = '<div class="pkg-sum-pay"><h2>Download your documents</h2>' +
      '<p>Download all ' + n + ' at once as one PDF, then print from that file. Keep the file. To come back later, open tovakin.com in this same browser and choose “My documents” in the menu.</p>' +
      '<div class="pkg-sum-btns"><button type="button" class="btn btn-primary pay-btn" id="dl-all">Download all ' + n + ' (PDF)</button></div>' +
      '<p class="buy-disclaimer"><strong>Tovakin is not a law firm.</strong> These documents are not a substitute for the advice of an attorney.</p>' +
      '<p class="pkg-status" id="pkg-status" role="status"></p><div class="pkg-save" id="pkg-save" hidden></div></div>';
  } else {
    var b = beta();
    action = '<div class="pkg-sum-pay"><h2>' + (open.length ? 'When they\u2019re all answered' : 'Three steps left') + '</h2>' +
      '<ol class="pkg-paysteps"><li>' + (b ? 'Answer a short survey (about 5 minutes) and submit it. Beta testers pay nothing.' : 'Pay ' + (price ? (GV && GV.money ? GV.money(price) : '$' + price) : '') + ' once for all ' + n + ' documents.') + '</li>' +
      '<li>Download them, then print the PDF.</li>' +
      '<li>Sign each one, following its signing steps (on this page).</li></ol>' +
      /* no way to pay until every document is answered (30 Dec 2026, Greg): the button goes to the next one instead */
      (open.length ? '<a class="btn btn-primary pay-btn" href="' + esc(docHref(open[0], '')) + '">Finish your ' + esc(F.labelFor(open[0])) + ' <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a>' :
      '<a class="btn btn-primary pay-btn" href="' + esc(checkoutHref) + '">' + (b ? 'Take the survey' : 'Pay ' + (price ? (GV && GV.money ? GV.money(price) : '$' + price) : '') + ' and download') + ' <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a>') +
      '<p class="pkg-free">Checking and changing your answers stays free, before and after you pay.</p></div>';
  }

  var prof = {};
  try { prof = JSON.parse(localStorage.getItem('grapevine.profile.v1') || '{}') || {}; } catch (e) { prof = {}; }
  var aboutRow = '<div class="pkg-sum-row"><span class="pkg-check">' + (prof.aboutDone ? '✓' : '•') + '</span>' +
    '<span class="pkg-doc-name">Personal information<small>' + esc([prof.name, prof.name2].filter(Boolean).join(' and ') || 'Not finished yet') + '</small></span>' +
    '<a class="btn btn-secondary btn-sm" href="' + esc(url('about-you.html') + '?next=package.html') + '">' + (prof.aboutDone ? 'Check or change' : 'Finish it') + '</a></div>';
  if (!window.GVFlow || !window.GVFlow.needsAbout || window.GVFlow.needsAbout(f)) rows = aboutRow + rows;
  /* HOW TO SIGN (removed from this page 13 Oct 2026, Greg): the signing steps are the first pages of the
     "Download all" PDF and the download box says so; the Questions page answers "How do I sign?" */
  root.innerHTML = '<div class="pkg-summary">' +
    '<p class="overline">Your ' + esc(pkg) + (f.plan === 'will' ? '' : ' package') + (f.couple ? ' for both of you' : '') + '</p>' +
    '<h1>' + (open.length ? 'Almost done' : 'Your documents are ready') + '</h1>' +
    note + action +
    /* the will on its own: the Will Package as the other choice (22 Dec 2026, Greg) */
    (f.plan === 'will' && !paid && !open.length && window.GVUpgrade ? window.GVUpgrade('essentials', household, price) : '') +
    '<h2 class="pkg-sum-h">Your documents</h2><p class="pkg-sum-sub">Choose \u201cCheck or change\u201d to look over a document or change an answer.' + (paid ? ' Each also has its own Download PDF button.' : '') + '</p>' +
    '<div class="pkg-sum-list">' + rows + '</div>' +
    /* packages with a living trust: where to get the deed for the home (22 Dec 2026, Greg). Same words in js/will.js */
    (f.docs.some(function (k) { return /^trust(joint)?(:|$)/.test(String(k)); }) ? '<div class="sign-line deed-help"><p><strong>Need a deed to move your home into your trust?</strong> ' +
      '<a href="https://www.deedclaim.com/" target="_blank" rel="noopener">DeedClaim</a> prepares deeds online for all 50 states. It\u2019s a separate company, and we don\u2019t receive a fee for mentioning it. A local real estate attorney can also help.</p></div>' : '') +
    '</div>';

  /* ---------- Download all: one PDF built from every document ---------- */
  function status(msg, bad) {
    var el = document.getElementById('pkg-status');
    if (el) { el.textContent = msg; el.className = 'pkg-status' + (bad ? ' bad' : ''); }
  }
  function loadKindBlocks(id) {
    return new Promise(function (resolve) {
      var iframe = document.createElement('iframe');
      iframe.setAttribute('aria-hidden', 'true');
      iframe.style.cssText = 'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;left:-9999px;top:-9999px;';
      var settled = false, giveUp = setTimeout(function () { finish(); }, 12000);
      function finish() {
        if (settled) return; settled = true; clearTimeout(giveUp);
        var api = iframe.contentWindow && iframe.contentWindow.GrapevineWill, got = { blocks: [], footer: '' };
        try { if (api) got = { blocks: api.blocks(), footer: api.exportOptions().footer, signing: api.signing ? api.signing() : '' }; } catch (e) { /* keep empty */ }
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
        resolve(got);
      }
      iframe.addEventListener('load', function () {
        var prev = null, stable = 0, tries = 0;
        (function poll() {
          if (settled) return;
          var api = iframe.contentWindow && iframe.contentWindow.GrapevineWill;
          if (api) {
            var t = api.text();
            if (t === prev) { stable++; if (stable >= 2) return finish(); } else { stable = 0; prev = t; }
          }
          if (++tries > 90) return finish();
          setTimeout(poll, 100);
        })();
      });
      iframe.src = docHref(id, 'export=1');
      document.body.appendChild(iframe);
    });
  }
  function offerSave(blob, filename) {
    var box = document.getElementById('pkg-save'); if (!box) return;
    box.innerHTML = '<a class="btn btn-secondary" href="' + URL.createObjectURL(blob) + '" download="' + esc(filename) + '">Save the PDF again</a>' +
      '<span>If nothing downloaded, click this. The file is named <strong>' + esc(filename) + '</strong> and goes to your Downloads folder.</span>';
    box.hidden = false;
  }
  /* where the file went, for iPhone and iPad, which have no "Downloads folder" on the screen */
  var IOS_NOTE = /iphone|ipad|ipod/i.test(navigator.userAgent || '') || (/macintosh/i.test(navigator.userAgent || '') && navigator.maxTouchPoints > 1)
    ? ' On an iPhone or iPad, tap Download if you\u2019re asked, then open the Files app and look in Downloads.' : '';
  function autoSave(blob, filename) {
    var a = document.createElement('a'), u = URL.createObjectURL(blob);
    a.href = u; a.download = filename; document.body.appendChild(a); a.click();
    /* keep the file for 10 minutes (27 Dec 2026): an iPhone asks before it downloads, and deleting the file after a
       second left the person with an error instead of their document */
    setTimeout(function () { a.remove(); }, 1500);
    setTimeout(function () { URL.revokeObjectURL(u); }, 600000);
  }
  /* build one PDF from every document, one document at a time (so a phone or older computer isn't asked to
     build all of them at once); resolves to { blob, filename } */
  function buildPackage() {
    if (!window.GVExport) return Promise.reject(new Error('no export'));
    var out = [];
    return f.docs.reduce(function (p, id, i) {
      return p.then(function () {
        status('Preparing your package PDF... document ' + (i + 1) + ' of ' + f.docs.length + '.');
        return loadKindBlocks(id).then(function (r) { out.push(r); });
      });
    }, Promise.resolve()).then(function () {
      var parts = sheetPartsFrom(out), combined = [], sheet = parts.length && window.GVExport.sheetBlocks;
      /* the signing sheet first, on pages of its own with its own footer -- not part of any document */
      if (sheet) combined = window.GVExport.sheetBlocks(parts);
      out.forEach(function (r, i) { if (i > 0 || sheet) combined.push({ k: 'break', footer: r.footer }); combined.push.apply(combined, r.blocks); });
      var who = '';
      try { who = (JSON.parse(localStorage.getItem('grapevine.profile.v1') || '{}') || {}).name || ''; } catch (e) { who = ''; }
      var file = String(who).replace(/[^\w]+/g, '-').replace(/^-|-$/g, '');
      var opts = { footer: sheet ? window.GVExport.sheetFooter : ((out[0] && out[0].footer) || (pkg + ' Package')), draftLabel: '', title: pkg + ' Package', base: 'Tovakin-' + pkg.replace(/\s+/g, '-') + '-Package' + (file ? '-' + file : ''), notice: true };
      return window.GVExport.pdf(combined, opts).then(function (blob) { return { blob: blob, filename: opts.base + '.pdf' }; });
    });
  }
  function busy(on) { ['dl-all', 'print-all'].forEach(function (id) { var b = document.getElementById(id); if (b) b.disabled = on; }); }
  /* California: written consent before the first delivery (js/ca-consent.js) */
  function consent(el) {
    if (window.GVCaConsent && window.GVCaConsent.needed()) { window.GVCaConsent.require(function () { el.click(); }); return false; }
    return true;
  }
  var btn = document.getElementById('dl-all');
  if (btn) btn.addEventListener('click', function () {
    if (!consent(btn)) return;
    if (!window.GVExport) { status('The download tools did not load. Open each document to download it instead.', true); return; }
    busy(true);
    status('Preparing your package PDF... this can take up to a minute for a large package.');
    buildPackage().then(function (r) {
      offerSave(r.blob, r.filename);
      autoSave(r.blob, r.filename);
      status('Done. Your package PDF is downloading to your Downloads folder. It starts with the signing steps, on their own pages, then every document.' + IOS_NOTE);
    }).catch(function () {
      status('We could not build the combined PDF. Open each document to download it instead.', true);
    }).then(function () { busy(false); });
  });
  var pbtn = document.getElementById('print-all');
  if (pbtn) pbtn.addEventListener('click', function () {
    if (!consent(pbtn)) return;
    if (!window.GVExport || !window.GVExport.printStart) { status('The print tools did not load. Open each document to print it instead.', true); return; }
    /* the new tab (where one is needed) must open inside this click, before the PDF is built */
    var job = window.GVExport.printStart();
    busy(true);
    status('Preparing your package to print... this can take up to a minute for a large package.');
    buildPackage().then(function (r) {
      return job.show(r.blob, r.filename, function (blob, name) { offerSave(blob, name); autoSave(blob, name); });
    }).then(function (msg) { status(msg); }).catch(function () {
      job.cancel();
      status('We could not build the combined PDF. Open each document to print it instead.', true);
    }).then(function () { busy(false); });
  });
  /* PRINT AND MAIL (5 Dec 2026, Greg): "We print it and mail it" under Download all, once paid (js/mailorder.js) */
  function withMail(cb) { if (window.GVMail) return cb(); var s = document.createElement('script'); s.src = 'js/mailorder.js?v=20261206a'; s.onload = cb; document.head.appendChild(s); }
  if (paid) withMail(function () {
    var payBox = root.querySelector('.pkg-sum-pay');
    if (!payBox || !window.GVMail.on() || payBox.querySelector('[data-mail-box]')) return;
    payBox.insertAdjacentHTML('beforeend', window.GVMail.box());
    window.GVMail.wire(payBox, function () { return buildPackage().then(function (r) { return r.blob; }); }, function (fn) {
      if (window.GVCaConsent && window.GVCaConsent.needed()) window.GVCaConsent.require(fn); else fn();
    });
  });
  /* EMAIL ME A LINK (27 Dec 2026, Greg): above "We print it and mail it", once paid (js/email-docs.js) */
  if (paid && window.GVEmailDocs) window.GVEmailDocs.add(root.querySelector('.pkg-save'), f.plan, function () { return buildPackage().then(function (r) { return r.blob; }); }, function (fn) {
    if (window.GVCaConsent && window.GVCaConsent.needed()) window.GVCaConsent.require(fn); else fn();
  });
  function sheetPartsFrom(out) {
    return out.map(function (r, i) { return { label: F.labelFor(f.docs[i]), html: r && r.signing }; })
      .filter(function (p, i) { return p.html && done.indexOf(f.docs[i]) > -1; });
  }
  function signStatus(msg, bad) {
    var el = document.getElementById('sign-status');
    if (el) { el.textContent = msg; el.className = 'pkg-status' + (bad ? ' bad' : ''); }
  }
  /* the signing sheet on its own: each document's steps, fresh, then one PDF of just the steps */
  function sheetFile() {
    var out = [];
    return f.docs.reduce(function (p, id, i) {
      return p.then(function () {
        signStatus('Preparing your signing steps... document ' + (i + 1) + ' of ' + f.docs.length + '.');
        return done.indexOf(id) > -1 ? loadKindBlocks(id).then(function (r) { out[i] = r; }) : null;
      });
    }, Promise.resolve()).then(function () {
      var parts = sheetPartsFrom(out);
      if (!parts.length) throw new Error('no steps');
      return window.GVExport.signingSheet(parts);
    }).then(function (blob) { return { blob: blob, filename: 'Tovakin-How-to-Sign.pdf' }; });
  }
  var sp = document.getElementById('sheet-pdf'), spr = document.getElementById('sheet-print');
  if (sp) sp.addEventListener('click', function () {
    if (!window.GVExport || !window.GVExport.signingSheet) { signStatus('The download tools did not load. Please reload the page.', true); return; }
    sheetFile().then(function (r) { autoSave(r.blob, r.filename); signStatus('Your signing steps are downloading to your Downloads folder.' + IOS_NOTE); })
      .catch(function () { signStatus('We could not build the signing steps PDF. Please reload the page and try again.', true); });
  });
  if (spr) spr.addEventListener('click', function () {
    if (!window.GVExport || !window.GVExport.signingSheet) { signStatus('The print tools did not load. Please reload the page.', true); return; }
    var job = window.GVExport.printStart();
    sheetFile().then(function (r) { return job.show(r.blob, r.filename, autoSave); }).then(function (msg) { signStatus(msg); })
      .catch(function () { job.cancel(); signStatus('We could not build the signing steps PDF. Please reload the page and try again.', true); });
  });
  if (location.hash === '#how-to-sign') { var hs = document.getElementById('how-to-sign'); if (hs) setTimeout(function () { hs.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 300); }
  /* arriving from the payment page: bring the download box into view, and start the download if every document
     is finished, so "Download your documents" on the payment page is one click (1 Nov 2026) */
  if (/[?&]download=all\b/.test(location.search)) {
    var box = root.querySelector('.pkg-sum-pay');
    if (box) setTimeout(function () { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 300);
    if (btn && !open.length) {
      history.replaceState(null, '', location.pathname + location.search.replace(/([?&])download=all\b&?/, '$1').replace(/[?&]$/, '') + location.hash);
      setTimeout(function () { btn.click(); }, 400);
    }
  }
})();
