/* Tovakin Learn section.
   You should not need to edit this file. Your articles live in learn/articles.js. */
(function () {
  'use strict';
  var app = document.getElementById('learn-app');
  if (!app) return;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }

  /* ---------- read the articles file ---------- */
  function parse(raw) {
    var text = String(raw || '').replace(/\r/g, '').replace(/^[ \t]*\/\/.*$\n?/gm, '');
    var list = [];
    text.split(/^=== +/m).slice(1).forEach(function (chunk) {
      var nl = chunk.indexOf('\n');
      var slug = chunk.slice(0, nl).trim();
      var rest = chunk.slice(nl + 1), cut = rest.search(/^---\s*$/m);
      if (cut < 0) return;
      var a = { slug: slug, title: slug, category: 'General', date: '', summary: '', image: '', alt: '', body: rest.slice(cut).replace(/^---\s*\n/, '').trim() };
      rest.slice(0, cut).split('\n').forEach(function (l) {
        var m = /^(\w+):\s*(.*)$/.exec(l.trim());
        if (m && a.hasOwnProperty(m[1])) a[m[1]] = m[2].trim();
      });
      a.minutes = Math.max(1, Math.round(a.body.split(/\s+/).length / 200));
      list.push(a);
    });
    return list.sort(function (x, y) { return y.date.localeCompare(x.date); });
  }
  /* SCHEDULED ARTICLES (19 Oct 2026): an article whose date is still in the future stays hidden -- from the
     list and from its own link -- until that day arrives (by the visitor's own calendar), so a batch can be
     written ahead and appear one at a time. Add ?preview=1 to the Learn page to see scheduled ones too. */
  var preview = /[?&]preview=1\b/.test(location.search);
  var today = (function () { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); })();
  var articles = parse(window.LEARN_ARTICLES).filter(function (a) { return preview || !a.date || a.date <= today; });

  /* ---------- article text -> html ---------- */
  function inline(s) {
    var h = esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    return h.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, label, url) {
      var u = url.replace(/&amp;/g, '&');
      /* a link to another Learn article that isn't published yet stays plain words until its date arrives */
      var to = /^(?:learn\.html)?#([\w-]+)$/.exec(u);
      if (to && !articles.some(function (x) { return x.slug === to[1]; })) return label;
      if (/^https?:\/\//.test(u)) return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + label + '</a>'; /* other websites open in a new tab */
      return /^(https?:\/\/|mailto:|[\w#\-\/.?=&]+$)/.test(u) ? '<a href="' + esc(u) + '">' + label + '</a>' : label;
    });
  }
  function body(text) {
    var html = '', para = [], ul = [], tbl = [];
    function cells(l) { return l.replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); }); }
    function flush() {
      if (para.length) { html += '<p>' + inline(para.join(' ')) + '</p>'; para = []; }
      if (ul.length) { html += '<ul>' + ul.map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul>'; ul = []; }
      /* a table (25 Oct 2026): rows written as | cell | cell |, the first row is the heading row */
      if (tbl.length) {
        var rows = tbl.filter(function (l) { return !/^\|[\s:|-]+\|?$/.test(l); }).map(cells);
        html += '<div class="table-wrap"><table class="art-table"><thead><tr>' + rows[0].map(function (c) { return '<th scope="col">' + inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          rows.slice(1).map(function (r) { return '<tr>' + r.map(function (c, i) { return i === 0 ? '<th scope="row">' + inline(c) + '</th>' : '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
        tbl = [];
      }
    }
    text.split('\n').forEach(function (raw) {
      var line = raw.trim(), m;
      if (!line) { flush(); return; }
      if (line.charAt(0) === '|') { if (para.length || ul.length) { var t = tbl; tbl = []; flush(); tbl = t; } tbl.push(line); return; }
      if (tbl.length) flush();
      if ((m = /^##\s+(.*)$/.exec(line))) { flush(); html += '<h2>' + inline(m[1]) + '</h2>'; }
      else if ((m = /^-\s+(.*)$/.exec(line))) { if (para.length) flush(); ul.push(m[1]); }
      else { if (ul.length) flush(); para.push(line); }
    });
    flush();
    return html;
  }
  function fmtDate(d) {
    var p = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d);
    if (!p) return d;
    return ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][+p[2] - 1] + ' ' + (+p[3]) + ', ' + p[1];
  }

  /* ---------- the two views ---------- */
  var filter = 'All';
  var baseTitle = document.title;
  var metaDesc = document.querySelector('meta[name="description"]');
  var baseDesc = metaDesc ? metaDesc.getAttribute('content') : '';

  /* ARTICLE PAGES (18 Nov 2026): each article also has its own page, learn/<address>.html, made by
     tools/build_learn.py so search engines can find it. The list links there; ?preview=1 keeps the old
     in-page view so scheduled articles can be read before their page is live. */
  function link(a) { return preview ? '#' + a.slug : 'learn/' + a.slug + '.html'; }
  function row(a) {
    return '<li><a href="' + esc(link(a)) + '"><span class="post-main"><span class="post-cat">' + esc(a.category) + '</span><strong>' + esc(a.title) + '</strong><span>' + esc(a.summary) + '</span>' +
      '<span class="post-meta">' + esc(fmtDate(a.date)) + ' &middot; ' + a.minutes + ' min read</span></span>' +
      '<svg class="doc-go" aria-hidden="true"><use href="#i-arrow"/></svg></a></li>';
  }
  /* STATE GUIDES (14 Dec 2026): the "State guides" articles are not listed one by one. The Learn page shows
     one "How to make a will in [state]" picker instead, and the topic chips and list hold everything else. */
  var STATE_CAT = 'State guides', STATE_PREFIX = 'How to make a will in ';
  function stateName(a) { return a.title.indexOf(STATE_PREFIX) === 0 ? a.title.slice(STATE_PREFIX.length) : a.title; }
  /* every state and DC is in the picker. A state with a guide opens it. A state Tovakin does not serve yet
     (NOT_SERVED) shows a "not available yet" message; a served state still waiting for its guide shows "coming soon". */
  var ALL_PLACES = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
    'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan',
    'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
    'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
    'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'Washington, DC', 'West Virginia', 'Wisconsin', 'Wyoming'];
  var NOT_SERVED = ['Alabama', 'Arizona', 'California', 'Colorado', 'Connecticut', 'Florida', 'Georgia', 'Illinois', 'Kentucky', 'Louisiana',
    'Minnesota', 'Mississippi', 'Missouri', 'New Hampshire', 'New Jersey', 'North Carolina', 'Ohio', 'Pennsylvania', 'Rhode Island'];
  function statePicker(states) {
    if (!states.length) return '';
    var byName = {};
    states.forEach(function (a) { byName[stateName(a)] = link(a); });
    return '<form class="state-pick" data-state-pick><div class="sp-text"><span class="post-cat">State guides</span>' +
      '<label for="state-pick" class="sp-title">How to make a will in</label>' +
      '<p>Witnesses, notaries, handwritten wills and small estates, explained for your state.</p></div>' +
      '<div class="sp-row"><select id="state-pick" name="state"><option value="">Choose your state</option>' +
      ALL_PLACES.map(function (n) {
        var v = byName[n] || (NOT_SERVED.indexOf(n) > -1 ? 'not-served' : 'coming-soon');
        return '<option value="' + esc(v) + '" data-name="' + esc(n) + '">' + esc(n) + '</option>';
      }).join('') +
      '</select><button type="submit" class="btn btn-primary">Read the guide <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></button></div>' +
      '<p class="sp-msg" role="status" aria-live="polite"></p></form>';
  }
  function listView() {
    var states = articles.filter(function (a) { return a.category === STATE_CAT; })
      .sort(function (x, y) { return stateName(x).localeCompare(stateName(y)); });
    var topics = articles.filter(function (a) { return a.category !== STATE_CAT; });
    var cats = ['All'].concat(topics.map(function (a) { return a.category; }).filter(function (c, i, arr) { return arr.indexOf(c) === i; }));
    if (cats.indexOf(filter) < 0) filter = 'All';
    var shown = topics.filter(function (a) { return filter === 'All' || a.category === filter; });
    var feat = shown[0], rest = shown.slice(1);
    return '<section class="learn-hero hero-center"><div class="container"><h1>Estate planning, <em>explained plainly.</em></h1>' +
      '<p class="lead">Short, clear guides to wills, trusts and the paperwork that protects your family. General information, written for people doing this for the first time.</p></div></section>' +
      '<section class="learn-body"><div class="container">' +
      statePicker(states) +
      '<div class="filters" role="group" aria-label="Filter by topic">' + cats.map(function (c) {
        return '<button type="button" class="chip" data-filter="' + esc(c) + '" aria-pressed="' + (c === filter ? 'true' : 'false') + '">' + esc(c) + '</button>';
      }).join('') + '</div>' +
      (feat ? '<a class="feat' + (feat.image ? ' feat-photo' : '') + '" href="' + esc(link(feat)) + '">' + photo(feat, '(min-width: 900px) 420px, 94vw') + '<span class="feat-text"><span class="post-cat">' + esc(feat.category) + '</span><h2>' + esc(feat.title) + '</h2><p>' + esc(feat.summary) + '</p>' +
        '<span class="post-meta">' + esc(fmtDate(feat.date)) + ' &middot; ' + feat.minutes + ' min read</span><span class="feat-go">Read the article <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></span></span></a>' : '<p>No articles yet.</p>') +
      (rest.length ? '<ul class="post-list">' + rest.map(row).join('') + '</ul>' : '') +
      '</div></section>';
  }
  /* an article's photo (optional "image:" and "alt:" lines; the files are in images/photos, see CREDITS.txt there) */
  var PHOTO_H = { 'learn-pets': 1142, 'learn-keys': 1067, 'learn-doctor': 900, 'learn-will': 898, 'learn-will-or-trust': 900, 'learn-intestate': 1066,
    'learn-trust-home': 1096, 'learn-pour-over': 2333, 'learn-executor': 1068, 'learn-guardian': 1008, 'learn-poa': 1060 , 'learn-state-texas': 900, 'learn-state-tennessee': 900, 'learn-state-maryland': 900, 'learn-state-massachusetts': 900, 'learn-state-indiana': 900, 'learn-state-wisconsin': 900, 'learn-state-south-carolina': 900, 'learn-state-new-york': 900, 'learn-state-michigan': 900, 'learn-state-virginia': 900, 'learn-state-washington': 900, 'learn-probate': 900, 'learn-poa-powers': 900, 'learn-money-children': 900, 'learn-life-events': 900, 'learn-community-property': 900, 'learn-wa-cpa': 900, 'learn-trust-differences': 900, 'learn-beneficiaries': 900, 'learn-state-oklahoma': 900, 'learn-state-oregon': 900, 'learn-state-utah': 900, 'learn-state-nevada': 900, 'learn-state-iowa': 900, 'learn-state-arkansas': 900, 'learn-state-kansas': 900, 'learn-state-new-mexico': 900, 'learn-state-nebraska': 900, 'learn-state-west-virginia': 900, 'learn-state-idaho': 900, 'learn-state-maine': 900, 'learn-state-montana': 900, 'learn-state-delaware': 900, 'learn-state-north-dakota': 900, 'learn-state-alaska': 900, 'learn-state-south-dakota': 900, 'learn-state-vermont': 900, 'learn-state-wyoming': 900, 'learn-state-district-of-columbia': 900};
  function photo(a, sizes) {
    if (!a.image) return '';
    var v = (document.querySelector('script[src*="js/learn.js"]') || {}).src, q = v && v.indexOf('?v=') > -1 ? v.slice(v.indexOf('?v=')) : '';
    var base = window.GVUrl ? window.GVUrl('images/photos/' + a.image) : 'images/photos/' + a.image;
    return '<figure class="photo photo-article"><picture><source type="image/webp" srcset="' + esc(base) + '-800.webp' + q + ' 800w, ' + esc(base) + '-1600.webp' + q + ' 1600w" sizes="' + sizes + '">' +
      '<img src="' + esc(base) + '-1600.jpg' + q + '" alt="' + esc(a.alt) + '" width="1600" height="' + (PHOTO_H[a.image] || 1000) + '" decoding="async"></picture></figure>';
  }
  function articleView(a) {
    var related = a.category === STATE_CAT ? articles.filter(function (x) { return x.category !== STATE_CAT; }).slice(0, 2)
      : articles.filter(function (x) { return x.slug !== a.slug && x.category === a.category; }).slice(0, 2);
    if (related.length < 2) related = related.concat(articles.filter(function (x) { return x.slug !== a.slug && related.indexOf(x) < 0; })).slice(0, 2);
    return '<article class="article"><div class="container narrow">' +
      '<a class="back" href="#"><svg class="ico flip" aria-hidden="true"><use href="#i-arrow"/></svg> All articles</a>' +
      '<p class="post-cat">' + esc(a.category) + '</p><h1>' + esc(a.title) + '</h1>' +
      '<p class="post-meta">' + esc(fmtDate(a.date)) + ' &middot; ' + a.minutes + ' min read</p>' +
      photo(a, '(min-width: 760px) 720px, 94vw') +
      '<div class="prose">' + body(a.body) + '</div>' +
      '<p class="note"><strong>General information, not legal advice.</strong> Laws differ by state and change over time. Tovakin is not a law firm. For advice about your situation, talk to a licensed attorney in your state.</p>' +
      '<aside class="cta-card"><div><h2>Ready to put this into action?</h2><p>See what each document does, then answer a few plain questions to make yours.</p></div><a class="btn btn-primary" href="index.html#finder">Compare the documents <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a></aside>' +
      (related.length ? '<section class="related"><h3>Keep reading</h3><ul class="post-list">' + related.map(row).join('') + '</ul></section>' : '') +
      '</div></article>';
  }

  function route() {
    var slug = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    var a = articles.filter(function (x) { return x.slug === slug; })[0];
    if (a && !preview) { location.replace('learn/' + a.slug + '.html'); return; }   /* old learn.html#address links */
    if (a) {
      app.innerHTML = articleView(a);
      document.title = a.title + ' | Tovakin';
      if (metaDesc) metaDesc.setAttribute('content', a.summary);
    } else {
      app.innerHTML = listView();
      document.title = baseTitle;
      if (metaDesc) metaDesc.setAttribute('content', baseDesc);
    }
    window.scrollTo(0, 0);
  }
  /* the state picker: choosing a state opens its guide; the button does the same (and works for keyboard users) */
  function goState(sel) {
    if (!sel || !sel.value) return;
    var msg = sel.form.querySelector('.sp-msg'), name = sel.options[sel.selectedIndex].getAttribute('data-name');
    if (sel.value === 'not-served') {
      msg.innerHTML = '<strong>Tovakin isn&rsquo;t available in ' + esc(name) + ' yet.</strong> We&rsquo;re working on bringing our wills and trusts to your state.';
    } else if (sel.value === 'coming-soon') {
      msg.innerHTML = '<strong>Our ' + esc(name) + ' guide is coming soon.</strong> Tovakin already serves ' + esc(name) + ', so you can <a href="will.html">start your will now</a>.';
    } else { msg.innerHTML = ''; location.href = sel.value; }
  }
  app.addEventListener('change', function (e) { if (e.target.id === 'state-pick') goState(e.target); });
  app.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-state-pick]');
    if (f) { e.preventDefault(); goState(f.querySelector('select')); }
  });
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]');
    if (b) { filter = b.getAttribute('data-filter'); app.innerHTML = listView(); }
  });
  window.addEventListener('hashchange', route);
  route();
})();
