/* OPEN ON "MY DOCUMENTS" (30 Dec 2026, Greg): someone who comes to the home page with a started, unfinished document
   saved in this browser goes to My documents instead. Everyone else sees the home page. It only looks at what is saved
   in this browser; nothing is sent. Loaded first in index.html, so the home page doesn't flash by.
   The home page still shows when they
     - click the logo or Home on our own pages (the browser says where the click came from; My documents doesn't share
       that, so js/my-documents.js leaves a note in this tab instead: gv.mydocs, good for 30 minutes);
     - follow a link with something after the address, such as an ad link (?utm_...) or /#finder.
   After 30 days without work on it, a document no longer counts (30 Dec 2026, Greg): see GVQuiet in js/flow.js. One with
   no date yet gets today's, so its 30 days start now.
   "Unfinished" is worked out as in js/my-documents.js: keep the two in step. */
(function () {
  'use strict';
  try {
    if (window.top !== window || location.search || location.hash) return;
    var from = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
    if (from === location.hostname.replace(/^www\./, '')) return;
    if (Date.now() - Number(sessionStorage.getItem('gv.mydocs') || 0) < 30 * 60000) return;
    var KINDS = ['trust', 'trustjoint', 'will', 'schedulea', 'cert', 'affidavit', 'assignment', 'pourover', 'dpoa', 'hcd', 'dementia', 'hipaa',
      'finalwishes', 'contacts', 'petrust', 'trustamend', 'codicil', 'minortravel'];
    var read = function (k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } };
    var step = function (id) {
      var base = id.split(':')[0], s = read('grapevine.' + base + (base === 'will' ? '.v2' : '.v1') + (/:2$/.test(id) ? '.s2' : ''));
      return s && s.answers && s.step && s.step !== 'start' ? s.step : '';
    };
    var worked = read('grapevine.worked.v1') || {};
    var fresh = function (ids) {
      var last = Math.max.apply(null, ids.map(function (id) { return Number(worked[id]) || 0; }));
      if (!last) { last = worked[ids[0]] = Date.now(); localStorage.setItem('grapevine.worked.v1', JSON.stringify(worked)); }
      return Date.now() - last <= 30 * 86400000;
    };
    var f = read('grapevine.flow.v1'), inPkg = [], open = false;
    if (f && f.docs && f.docs.length && ['will', 'essentials', 'complete', 'health', 'trustpaper', 'trustonly'].indexOf(f.plan) > -1) {
      var done = f.done || [];
      if (done.length || f.docs.some(step)) {
        inPkg = f.docs.map(function (id) { return id.split(':')[0]; });
        open = f.docs.some(function (id) { return done.indexOf(id) === -1; }) && fresh(f.docs);
      }
    }
    /* every document is looked at, not just the first match, so each undated one gets its date */
    KINDS.forEach(function (k) {
      if (inPkg.indexOf(k) === -1) [k, k + ':2'].forEach(function (id) { var s = step(id); if (s && s !== 'review' && fresh([id])) open = true; });
    });
    if (open) location.replace('my-documents.html');
  } catch (e) { /* storage blocked or an old browser: the home page, as always */ }
})();
