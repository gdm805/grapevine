/* Tovakin "package" flow: lets someone answer every document in their Will, Essentials, or
   Complete package back to back, instead of finding each builder on their own. Every plan now
   starts a flow -- the order for each plan is FLOWS below, and matches what js/plans.js promises
   each plan includes. Say the word if you want the order changed, or another document added.

   Read by js/will.js, which shows the "document X of Y" progress track and the "Continue to your
   ..." button at the end of each document, and the final "package is complete" screen.
   Started by any link with a data-plan="will"/"essentials"/"complete" attribute -- see the
   "Start your will"/"Start with Essentials/Complete" buttons in pricing.html and js/pricing.js.
   Complete's trust document depends on household size (js/pricing.js's "Just me" / "Me and my
   spouse or partner" toggle, read the same way pricing.js and checkout.js read it): a single
   person gets the single-trustmaker Trust, a couple gets the Joint Trust -- decided the moment the
   flow starts, from sessionStorage['gv.household']. */
window.GVFlow = (function () {
  var KEY = 'grapevine.flow.v1';
  var FLOWS = {
    will: ['will', 'contacts'],
    essentials: ['will', 'dpoa', 'hcd', 'dementia', 'hipaa', 'finalwishes', 'contacts'],
    /* Complete starts with the TRUST: the pour-over will asks about the trust (its name, date, trustee), so the
       trust has to exist in the person's mind -- and in their answers -- first. ALL trust documents (the trust and
       its paperwork) come before the pour-over will; then the personal documents. (Changed 25 Sep 2026; it used to start with the pour-over will.) */
    complete: ['trust', 'cert', 'affidavit', 'assignment', 'pourover', 'dpoa', 'hcd', 'dementia', 'hipaa', 'finalwishes', 'contacts'],
    /* the two short packages sold from "Need a smaller package?" on the pricing page */
    health: ['dpoa', 'hcd', 'dementia', 'hipaa', 'finalwishes', 'contacts'],
    trustpaper: ['schedulea', 'cert', 'affidavit', 'assignment'],
    /* the Trust Package (21 Nov 2026, Greg): every document -- the trust, then its paperwork (Schedule A is printed
       inside the trust and is also its own step, a list that can be updated later), then the pour-over will and the
       personal documents, in Complete's order */
    trustonly: ['trust', 'schedulea', 'cert', 'affidavit', 'assignment', 'pourover', 'dpoa', 'hcd', 'dementia', 'hipaa', 'finalwishes', 'contacts']
  };
  var PAGES = {
    will: 'will.html', pourover: 'pour-over.html', dpoa: 'dpoa.html', hcd: 'hcd.html', dementia: 'dementia.html', hipaa: 'hipaa.html',
    trust: 'trust.html', trustjoint: 'trust-joint.html', cert: 'cert.html', affidavit: 'affidavit.html', assignment: 'assignment.html',
    finalwishes: 'finalwishes.html', contacts: 'contacts.html', schedulea: 'schedulea.html', petrust: 'petrust.html', trustamend: 'trust-amendment.html', codicil: 'codicil.html', minortravel: 'minor-travel.html'
  };
  var LABELS = {
    will: 'Will', pourover: 'Pour-Over Will', dpoa: 'Power of Attorney', hcd: 'Health Care Directive', dementia: 'Dementia Care Preferences', hipaa: 'HIPAA Authorization',
    trust: 'Living Trust', trustjoint: 'Living Trust', cert: 'Certification of Trust', affidavit: 'Affidavit of Trustee', assignment: 'Assignment of Property',
    finalwishes: 'Final Wishes', contacts: 'Important Contacts', schedulea: 'Schedule A (Trust Property)', petrust: 'Pet Trust', trustamend: 'Trust Amendment', codicil: 'Codicil to a Will', minortravel: 'Minor Travel and Medical Authorization'
  };

  /* Documents each person signs for themselves. For a couple, each of these is answered TWICE in a row
     (first person, then the second person, id "dpoa:2"), and the second copy can be a "mirror image"
     of the first (see the mirror box in js/will.js). Trust-side documents and Important Contacts
     are shared by the household, so they appear once. */
  var PER_PERSON = ['will', 'pourover', 'dpoa', 'hcd', 'dementia', 'hipaa', 'finalwishes'];
  function baseOf(id) { return String(id).split(':')[0]; }
  /* "About you" (about-you.html) is asked only where it saves typing: a PACKAGE that includes the Health Care
     Directive or HIPAA Authorization, which need a date of birth, phone and address (17 Oct 2026, Greg). Every
     document still asks for what it needs on its own screens, so a single document, the Will package and the
     Trust Paperwork package go straight to their first document. */
  var ABOUT_DOCS = ['hcd', 'hipaa'];
  function needsAbout(f) {
    f = f || current();
    return !!(f && f.plan !== 'doc' && (f.docs || []).some(function (id) { return ABOUT_DOCS.indexOf(baseOf(id)) > -1; }));
  }

  function household() {
    try { return sessionStorage.getItem('gv.household') === 'couple' ? 'couple' : 'single'; } catch (e) { return 'single'; }
  }
  function read() {
    try { var s = localStorage.getItem(KEY); return s ? JSON.parse(s) : null; } catch (e) { return null; }
  }
  function write(f) { try { localStorage.setItem(KEY, JSON.stringify(f)); } catch (e) { /* ignore */ } }

  /* start(plan) begins one of the packages above. start('doc', 'dpoa') begins a single document, bought on
     its own -- for a couple, the personal documents still come twice (one per person), the trust-side
     ones once. */
  function start(plan, oneDoc) {
    var docs = plan === 'doc' && PAGES[oneDoc] ? [oneDoc] : FLOWS[plan];
    if (!docs) { clear(); return null; }
    if ((plan === 'complete' || plan === 'trustonly') && household() === 'couple') {
      docs = docs.map(function (k) { return k === 'trust' ? 'trustjoint' : k; });
    }
    var couple = plan !== null && household() === 'couple';
    if (couple) {
      var doubled = [];
      docs.forEach(function (k) { doubled.push(k); if (PER_PERSON.indexOf(k) > -1) doubled.push(k + ':2'); });
      docs = doubled;
    }
    var f = { plan: plan, docs: docs, done: [], couple: couple };
    write(f);
    return f;
  }
  function current() { return read(); }
  /* Someone in a Complete package who switches between the single and joint trust (the "Write the joint
     version instead" link) is still in their package: the flow is rebuilt for that household -- a joint
     trust means a couple (personal documents twice, couple pricing), a single trust means one person --
     keeping every document already finished. Called when one of those switch links is clicked (below). */
  function useTrust(kind) {
    var f = read();
    if (!f || (kind !== 'trust' && kind !== 'trustjoint')) return f;
    var other = kind === 'trust' ? 'trustjoint' : 'trust';
    if (f.docs.indexOf(kind) > -1 || f.docs.indexOf(other) === -1) return f;
    try { sessionStorage.setItem('gv.household', kind === 'trustjoint' ? 'couple' : 'single'); } catch (e) { /* ignore */ }
    var done = f.done.map(function (d) { return d === other ? kind : d; });
    var nf = start(f.plan);
    if (!nf) return f;
    nf.done = done.filter(function (d) { return nf.docs.indexOf(d) > -1; });
    write(nf);
    return nf;
  }
  /* rebuild(plan, household): start that package again and count every document already answered in this
     browser (saved at its review screen) as done. Used when a package has gone missing from this browser but
     the answers or the purchase are still here (js/paid.js, js/will.js). */
  function savedKey(id) {
    var base = baseOf(id);
    return 'grapevine.' + base + (base === 'will' ? '.v2' : '.v1') + (/:2$/.test(id) ? '.s2' : '');
  }
  function answered(id) {
    try { return (JSON.parse(localStorage.getItem(savedKey(id)) || 'null') || {}).step === 'review'; } catch (e) { return false; }
  }
  function rebuild(plan, hh) {
    if (hh === 'couple' || hh === 'single') { try { sessionStorage.setItem('gv.household', hh); } catch (e) { /* ignore */ } }
    var f = start(plan);
    if (!f) return null;
    f.done = f.docs.filter(answered);
    write(f);
    return f;
  }
  function markDone(kind) {
    var f = read(); if (!f || f.docs.indexOf(kind) === -1) return;
    if (f.done.indexOf(kind) === -1) { f.done.push(kind); write(f); }
    if (window.GVReminders) window.GVReminders.check();
  }
  /* start this package over: only its own documents and what they pass to each other are erased. Purchases, other
     documents, and the name and address given in "About you" stay. Returns the first document's page. */
  function restart() {
    var f = read(); if (!f) return null;
    try {
      f.docs.map(savedKey).concat(['grapevine.trustfacts.v1', 'grapevine.trustpaper.v1', 'grapevine.shared.v1', 'grapevine.lastdoc.v1']).forEach(function (k) { localStorage.removeItem(k); });
    } catch (e) { /* storage blocked */ }
    f.done = []; write(f);
    return pageFor(f.docs[0]);
  }
  function clear() { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } }
  function pageFor(id) { var p = PAGES[baseOf(id)] || '#'; return /:2$/.test(id) ? p + '?spouse=2' : p; }
  function readProfileNames() { try { return JSON.parse(localStorage.getItem('grapevine.profile.v1') || '{}') || {}; } catch (e) { return {}; } }
  function labelFor(id) {
    var base = baseOf(id), label = LABELS[base] || base;
    var f = read();
    if (PER_PERSON.indexOf(base) === -1 || !(f && f.couple)) return label;
    var pr = readProfileNames();
    return label + ' \u2014 ' + (/:2$/.test(id) ? (pr.name2 || 'second person') : (pr.name || 'first person'));
  }

  /* Start (or clear) a flow the moment someone clicks a plan's "Start" button, before the browser
     follows the link. */
  document.addEventListener('click', function (e) {
    /* "Write the joint version instead" / "the single-trustmaker trust instead": keep the package, for that household */
    var sw = e.target.closest('[data-trust-switch]');
    if (sw) { useTrust(sw.getAttribute('data-trust-switch')); return; }
    var a = e.target.closest('[data-plan]');
    if (!a) return;
    var plan = a.getAttribute('data-plan');
    var f = null;
    if (plan === 'doc') f = start('doc', a.getAttribute('data-doc'));
    else if (FLOWS[plan]) f = start(plan); else clear();
    /* send the click to the flow's FIRST document (for Complete: the trust, or the joint trust for a couple),
       whatever page the link itself names, keeping its ?household= and other settings */
    if (f && f.docs.length && a.getAttribute('href') && needsAbout(f)) {
      try {
        /* a package with a health care directive or HIPAA authorization starts with "About you" (about-you.html) */
        var to = new URL('about-you.html', location.href), from = new URL(a.getAttribute('href'), location.href);
        from.searchParams.forEach(function (v, k) { to.searchParams.set(k, v); });
        a.setAttribute('href', to.href);
      } catch (err) { /* keep the link as it was */ }
    }
  });

  /* the next page to answer in a flow: its first unfinished document, or the summary when all are answered */
  function nextPage(f) {
    var id = f && f.docs.filter(function (k) { return f.done.indexOf(k) === -1; })[0];
    return id ? pageFor(id) : 'package.html';
  }
  /* upgrade(plan, household): from the will or the living trust on its own to its package (22 Dec 2026, Greg).
     Every document already answered counts as done. Returns the page to go to next. "About you" is skipped when the
     first document already gave everything it asks; otherwise js/will.js sends the person there first. */
  function upgrade(plan, hh) {
    var f = rebuild(plan, hh);
    if (!f) return '';
    try {
      var p = readProfileNames();
      if (p.name && p.state && p.ageOk && p.freeOk && (!f.couple || (p.name2 && p.ageOk2 && p.freeOk2))) {
        p.aboutDone = true; localStorage.setItem('grapevine.profile.v1', JSON.stringify(p));
      }
    } catch (e) { /* storage blocked */ }
    return nextPage(f);
  }

  /* THE LINK IN "PICK UP WHERE YOU LEFT OFF" EMAILS (29 Dec 2026, Greg): it named trust.html or will.html, which is the
     wrong page for a couple's joint trust and looks like a blank start in any other browser. My documents finds what is
     really saved here. New emails link there directly (cloudflare/leads.js); this is for the ones already sent. */
  (function () {
    try {
      if (window.top !== window || !/(^|\/)(will|trust)\.html$/.test(location.pathname)) return;
      var q = new URLSearchParams(location.search);
      if (q.get('utm_source') === 'email' && /^(savelater|reminder)$/.test(q.get('utm_medium') || '')) location.replace('my-documents.html' + location.search);
    } catch (e) { /* ignore */ }
  })();

  /* START FROM A LINK (17 Dec 2026, Greg): will.html?plan=essentials or trust.html?plan=trustonly starts that
     package, the same as its Start button on the pricing page -- so the home page and the ads can send people
     straight into the questions. Since 22 Dec 2026 (Greg) the home page starts the SHORT versions: plan=will (the
     will on its own) and plan=trustdoc (the living trust on its own, which is not a package, so any package in
     progress is put aside; its answers stay). The plan is then taken out of the address, so going Back to the page
     later doesn't undo an upgrade to the package. Only on the will and trust pages (checkout.html uses ?plan= for something else),
     and a package of the same kind already under way in this browser is kept. */
  (function () {
    try {
      if (!/(^|\/)(will|trust|trust-joint)\.html$/.test(location.pathname)) return;
      var p = new URLSearchParams(location.search).get('plan');
      if (!p || p === 'doc' || (!FLOWS[p] && p !== 'trustdoc')) return;
      var f = read(), here = /will\.html$/.test(location.pathname) ? 'will' : (/joint/.test(location.pathname) ? 'trustjoint' : 'trust');
      /* a package that includes this document and is already paid for is kept */
      var keep = f && (f.plan === p || (f.docs.indexOf(here) > -1 && window.GVPay && window.GVPay.hasPaid(here)));
      if (!keep) { if (p === 'trustdoc') clear(); else start(p); }
      var q = new URLSearchParams(location.search); q.delete('plan'); q = q.toString();
      history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
    } catch (e) { /* ignore */ }
  })();

  return { start: start, rebuild: rebuild, upgrade: upgrade, needsAbout: needsAbout, current: current, useTrust: useTrust, markDone: markDone, restart: restart, clear: clear, baseOf: baseOf, baseLabel: function (id) { return LABELS[baseOf(id)] || baseOf(id); }, pageFor: pageFor, labelFor: labelFor, plans: FLOWS };
})();

/* 30 QUIET DAYS (30 Dec 2026, Greg): when each document was last worked on, by document id. After 30 days without any
   work, the document asks "pick up where you left off, or start over?" (js/will.js) and the site stops opening on My
   documents because of it (js/open-saved.js, which reads the same note: keep the two in step). Nothing is ever erased
   unless the person chooses to start over. A document saved before this existed has no date, so its 30 days start the
   first time this browser is back. */
window.GVQuiet = (function () {
  var KEY = 'grapevine.worked.v1', DAYS = 30;
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function touch(id) { var w = read(); w[id] = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(w)); } catch (e) { /* storage blocked */ } }
  /* ids: one document, or every document in a package (the latest work on any of them counts) */
  function since(ids) {
    var w = read(), last = Math.max.apply(null, ids.map(function (id) { return Number(w[id]) || 0; }));
    return last > 0 && Date.now() - last > DAYS * 86400000;
  }
  return { touch: touch, since: since };
})();

/* WHAT THE EMAILED REMINDERS NEED TO KNOW (29 Dec 2026, Greg). Someone who asked for a link back (js/save-later.js) gets up
   to 3 reminders. The answers never leave this browser, so this browser has to say when
     - every question is answered (for a package, in every document in it): "ready", and the reminders say it's ready;
     - it's bought: "done", and the reminders stop. (cloudflare/leads.js also sees purchases made with the same email.)
   It sends only the code it was given at sign-up. If a message doesn't get through, it is tried again on the next page. */
window.GVReminders = (function () {
  var KEY = 'grapevine.savelater.v1', API = 'https://tovakin-leads.gdm805.workers.dev', busy = {};
  function state() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function keep(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* ignore */ } }
  function stage(doc, answered) {
    var F = window.GVFlow, Pay = window.GVPay, kinds = doc === 'will' ? ['will'] : ['trust', 'trustjoint'];
    if (Pay && kinds.some(function (k) { return Pay.hasPaid(k); })) return 'done';
    var f = F.current();
    if (f && f.docs && f.docs.some(function (id) { return kinds.indexOf(F.baseOf(id)) > -1; })) {
      return f.docs.every(function (id) { return (f.done || []).indexOf(id) > -1; }) ? 'ready' : '';
    }
    return kinds.indexOf(answered) > -1 ? 'ready' : '';
  }
  /* answered: the document on this page, when its last question has just been answered (js/will.js).
     due = what still has to be sent, told = what has been */
  function check(answered) {
    try {
      if (window.top !== window) return;
      var s = state(), ids = s.ids || {};
      Object.keys(ids).forEach(function (doc) {
        var id = ids[doc], now = stage(doc, answered) || (s.due || {})[doc];
        if (!now || busy[id] || (s.told || {})[doc] === now) return;
        busy[id] = true;
        s.due = s.due || {}; s.due[doc] = now; keep(s);
        fetch(API + '/' + now, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: id }), keepalive: true })
          .then(function (r) {
            if (!r.ok) throw new Error(now);
            busy[id] = false;
            var t = state(); if (!t.ids || t.ids[doc] !== id) return;
            if (t.due) delete t.due[doc];
            t.told = t.told || {};
            if (now === 'done') { delete t.ids[doc]; delete t.told[doc]; } else t.told[doc] = now;
            keep(t);
          })
          .catch(function () { busy[id] = false; });
      });
    } catch (e) { /* never break the page */ }
  }
  setTimeout(check, 0);
  return { check: check };
})();

/* THE PACKAGE AS AN UPGRADE (22 Dec 2026, Greg): shown once the will or the living trust on its own is answered (the will on
   package.html, the trust on its last screen). Facts and prices only, no suggestion of which to choose. */
window.GVUpgrade = function (plan, household, priceNow) {
  var GV = window.GV_PLANS, F = window.GVFlow;
  if (!GV || !F || !GV.plans[plan]) return '';
  var trust = plan === 'trustonly';
  var adds = trust ? 'Schedule A, Certification of Trust, Affidavit of Trustee, Assignment of Property, Pour-Over Will, Power of Attorney, Health Care Directive, Dementia Care Preferences, HIPAA Authorization, Final Wishes and Important Contacts'
    : 'Power of Attorney, Health Care Directive, Dementia Care Preferences, HIPAA Authorization and Final Wishes';
  return '<div class="upgrade-box"><h3>Or add the rest: the ' + (trust ? 'Trust' : 'Will') + ' Package</h3>' +
    '<p>Adds ' + adds + '.' + (household === 'couple' ? ' Each of you gets your own copy of the personal ones.' : '') + '</p>' +
    '<p><strong>' + GV.money(GV.priceFor(plan, household)) + ' in all</strong>, one-time, instead of ' + GV.money(priceNow) + '. ' +
    (trust ? 'Your trust is' : household === 'couple' ? 'Your wills are' : 'Your will is') + ' already done. You\u2019d answer the added documents before you pay and download.</p>' +
    '<button type="button" class="btn btn-secondary" data-upgrade="' + plan + '" data-upgrade-household="' + household + '">Add these documents</button></div>';
};
document.addEventListener('click', function (e) {
  var b = e.target.closest && e.target.closest('[data-upgrade]');
  if (!b) return;
  var to = window.GVFlow.upgrade(b.getAttribute('data-upgrade'), b.getAttribute('data-upgrade-household'));
  if (!to) return;
  var i = to.indexOf('?');
  location.href = i > -1 ? window.GVUrl(to.slice(0, i)) + to.slice(i) : window.GVUrl(to);
});
