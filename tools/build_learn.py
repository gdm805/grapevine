#!/usr/bin/env python3
"""Build one real web page per Learn article, so search engines can find each article.

Run from the site folder after adding or changing an article in learn/articles.js:

    python3 tools/build_learn.py

It writes learn/<article-address>.html for every article, puts a plain list of links
into learn.html (between the "articles:start" / "articles:end" markers, for search engines;
visitors still see the normal Learn page), and refreshes the article lines in sitemap.xml.

The article text is turned into HTML the same way js/learn.js does it, so the pages match.
An article dated in the future gets its page now but stays out of the sitemap and the list;
its page sends visitors back to the Learn page until that date. Run this again on or after
that date so the article joins the sitemap.

An article with a "place:" line is only about that state. While the state is in GV_CLOSED_STATES
(js/plans.js), its page shows just that state's "not available yet" notice, search engines are told
not to list it, and it stays out of the list and the sitemap. Delete the state's line there and run
this again to bring the article back.
"""
import datetime
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://www.tovakin.com/'
PHOTO_H = {'learn-pets': 1142, 'learn-keys': 1067, 'learn-doctor': 900, 'learn-will': 898, 'learn-will-or-trust': 900,
           'learn-intestate': 1066, 'learn-trust-home': 1096, 'learn-pour-over': 2333, 'learn-executor': 1068,
           'learn-guardian': 1008, 'learn-poa': 1060,
           'learn-state-texas': 900, 'learn-state-tennessee': 900, 'learn-state-maryland': 900, 'learn-state-massachusetts': 900, 'learn-state-indiana': 900, 'learn-state-wisconsin': 900, 'learn-state-south-carolina': 900, 'learn-state-new-york': 900, 'learn-state-michigan': 900, 'learn-state-virginia': 900, 'learn-state-washington': 900, 'learn-probate': 900, 'learn-poa-powers': 900, 'learn-money-children': 900, 'learn-life-events': 900, 'learn-community-property': 900, 'learn-wa-cpa': 900, 'learn-trust-differences': 900, 'learn-beneficiaries': 900, 'learn-state-oklahoma': 900, 'learn-state-oregon': 900, 'learn-state-utah': 900, 'learn-state-nevada': 900, 'learn-state-iowa': 900, 'learn-state-arkansas': 900, 'learn-state-kansas': 900, 'learn-state-new-mexico': 900, 'learn-state-nebraska': 900, 'learn-state-west-virginia': 900, 'learn-state-idaho': 900, 'learn-state-maine': 900, 'learn-state-montana': 900, 'learn-state-delaware': 900, 'learn-state-north-dakota': 900, 'learn-state-alaska': 900, 'learn-state-south-dakota': 900, 'learn-state-vermont': 900, 'learn-state-wyoming': 900, 'learn-state-district-of-columbia': 900, 'learn-trust-texas': 900, 'learn-trust-new-york': 900, 'learn-trust-michigan': 900, 'learn-trust-virginia': 900, 'learn-trust-washington': 900, 'learn-trust-tennessee': 900, 'learn-trust-massachusetts': 900, 'learn-trust-indiana': 900, 'learn-trust-maryland': 900, 'learn-trust-wisconsin': 900, 'learn-trust-south-carolina': 900, 'learn-trust-oregon': 900, 'learn-trust-oklahoma': 900, 'learn-trust-utah': 900, 'learn-trust-nevada': 900, 'learn-trust-iowa': 900, 'learn-trust-arkansas': 900, 'learn-trust-kansas': 900, 'learn-trust-new-mexico': 900, 'learn-trust-nebraska': 900, 'learn-trust-west-virginia': 900, 'learn-trust-maine': 900, 'learn-trust-montana': 900, 'learn-trust-delaware': 900, 'learn-trust-vermont': 900, 'learn-trust-idaho': 900, 'learn-trust-north-dakota': 900, 'learn-trust-alaska': 900, 'learn-trust-south-dakota': 900, 'learn-trust-wyoming': 900, 'learn-trust-district-of-columbia': 900, 'learn-state-hawaii': 900, 'learn-trust-hawaii': 900, 'learn-nowill-texas': 900, 'learn-nowill-maryland': 900, 'learn-nowill-washington': 900, 'learn-nowill-nevada': 900, 'learn-nowill-tennessee': 900, 'learn-nowill-iowa': 900, 'learn-nowill-new-york': 900, 'learn-nowill-wisconsin': 900, 'learn-nowill-utah': 900, 'learn-nowill-michigan': 900, 'learn-nowill-massachusetts': 900, 'learn-nowill-oklahoma': 900, 'learn-nowill-virginia': 900, 'learn-nowill-south-carolina': 900, 'learn-nowill-oregon': 900, 'learn-nowill-indiana': 900, 'learn-cost-will': 900, 'learn-lawyer-will': 900, 'learn-nowill-alaska': 900, 'learn-nowill-arkansas': 900, 'learn-nowill-delaware': 900, 'learn-nowill-district-of-columbia': 900, 'learn-nowill-hawaii': 900, 'learn-nowill-idaho': 900, 'learn-nowill-kansas': 900, 'learn-nowill-maine': 900, 'learn-nowill-montana': 900, 'learn-nowill-nebraska': 900, 'learn-nowill-new-mexico': 900, 'learn-nowill-north-dakota': 900, 'learn-nowill-south-dakota': 900, 'learn-nowill-vermont': 900, 'learn-nowill-west-virginia': 900, 'learn-nowill-wyoming': 900, 'learn-avoid-texas': 900, 'learn-avoid-new-york': 900, 'learn-avoid-michigan': 900, 'learn-avoid-virginia': 900, 'learn-avoid-washington': 900, 'learn-avoid-tennessee': 900, 'learn-avoid-massachusetts': 900, 'learn-avoid-indiana': 900, 'learn-avoid-maryland': 900, 'learn-avoid-wisconsin': 900, 'learn-avoid-south-carolina': 900, 'learn-avoid-oklahoma': 900, 'learn-avoid-oregon': 900, 'learn-avoid-utah': 900, 'learn-avoid-nevada': 900, 'learn-avoid-iowa': 900, 'learn-avoid-alaska': 900, 'learn-avoid-arkansas': 900, 'learn-avoid-delaware': 900, 'learn-avoid-district-of-columbia': 900, 'learn-avoid-hawaii': 900, 'learn-avoid-idaho': 900, 'learn-avoid-kansas': 900, 'learn-avoid-maine': 900, 'learn-avoid-montana': 900, 'learn-avoid-nebraska': 900, 'learn-avoid-new-mexico': 900, 'learn-avoid-north-dakota': 900, 'learn-avoid-south-dakota': 900, 'learn-avoid-vermont': 900, 'learn-avoid-west-virginia': 900, 'learn-avoid-wyoming': 900, 'learn-cost-trust': 900, 'learn-house-trust': 900, 'learn-lawyer-trust': 900, 'learn-trust-and-will': 900, 'learn-living-will-vs-will': 900, 'learn-make-living-will': 900, 'learn-cost-poa': 900, 'learn-poa-lasts': 900, 'learn-spouse-poa': 900}
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
          'November', 'December']


def read(p):
    with open(os.path.join(ROOT, p), encoding='utf-8') as f:
        return f.read()


def write(p, text):
    with open(os.path.join(ROOT, p), 'w', encoding='utf-8') as f:
        f.write(text)


def esc(s):
    return (str(s).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
            .replace('"', '&quot;').replace("'", '&#39;'))


# ---------- read the articles file (same rules as parse() in js/learn.js) ----------
def parse(raw):
    m = re.search(r'String\.raw`(.*)`', raw, re.S)
    text = (m.group(1) if m else raw).replace('\r', '')
    text = re.sub(r'^[ \t]*//.*$\n?', '', text, flags=re.M)
    out = []
    for chunk in re.split(r'^=== +', text, flags=re.M)[1:]:
        nl = chunk.find('\n')
        slug = chunk[:nl].strip()
        rest = chunk[nl + 1:]
        cut = re.search(r'^---\s*$', rest, re.M)
        if not cut:
            continue
        a = {'slug': slug, 'title': slug, 'category': 'General', 'date': '', 'summary': '', 'image': '', 'alt': '', 'cta': '', 'place': '',
             'updated': '', 'related': '', 'guides': '',
             'body': re.sub(r'^---\s*\n', '', rest[cut.start():]).strip()}
        for line in rest[:cut.start()].split('\n'):
            mm = re.match(r'^(\w+):\s*(.*)$', line.strip())
            if mm and mm.group(1) in a and mm.group(1) not in ('slug', 'body'):
                a[mm.group(1)] = mm.group(2).strip()
        a['minutes'] = max(1, round(len(a['body'].split()) / 200))
        out.append(a)
    out.sort(key=lambda x: x['date'], reverse=True)
    return out


def fmt_date(d):
    p = re.match(r'^(\d{4})-(\d{2})-(\d{2})$', d)
    return '%s %d, %s' % (MONTHS[int(p.group(2)) - 1], int(p.group(3)), p.group(1)) if p else d


# ---------- article text -> html (same rules as inline()/body() in js/learn.js) ----------
def make_inline(published_slugs):
    def link(m):
        label, url = m.group(1), m.group(2)
        u = url.replace('&amp;', '&')
        to = re.match(r'^(?:learn\.html)?#([\w-]+)$', u)
        if to:   # a link to another Learn article: its own page now, or plain words if not published yet
            return '<a href="%s.html">%s</a>' % (esc(to.group(1)), label) if to.group(1) in published_slugs else label
        if not re.match(r'^(https?://|mailto:|[\w#\-/.?=&]+$)', u):
            return label
        if not re.match(r'^(https?://|mailto:|#|/)', u):
            u = '../' + u   # a page on this site, seen from inside the learn folder
        if re.match(r'^https?://', u):   # another website: open it in a new tab so the article stays open
            return '<a href="%s" target="_blank" rel="noopener">%s</a>' % (esc(u), label)
        return '<a href="%s">%s</a>' % (esc(u), label)

    def inline(s):
        h = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', esc(s))
        return re.sub(r'\[([^\]]+)\]\(([^)\s]+)\)', link, h)
    return inline


def body(text, inline):
    out, para, ul, tbl = [], [], [], []

    def cells(l):
        return [c.strip() for c in re.sub(r'\|$', '', re.sub(r'^\|', '', l)).split('|')]

    def flush():
        if para:
            out.append('<p>' + inline(' '.join(para)) + '</p>'); para.clear()
        if ul:
            out.append('<ul>' + ''.join('<li>' + inline(x) + '</li>' for x in ul) + '</ul>'); ul.clear()
        if tbl:
            rows = [cells(l) for l in tbl if not re.match(r'^\|[\s:|-]+\|?$', l)]
            out.append('<div class="table-wrap"><table class="art-table"><thead><tr>' +
                       ''.join('<th scope="col">' + inline(c) + '</th>' for c in rows[0]) + '</tr></thead><tbody>' +
                       ''.join('<tr>' + ''.join(('<th scope="row">' + inline(c) + '</th>') if i == 0 else ('<td>' + inline(c) + '</td>')
                                                for i, c in enumerate(r)) + '</tr>' for r in rows[1:]) +
                       '</tbody></table></div>')
            tbl.clear()

    for raw in text.split('\n'):
        line = raw.strip()
        if not line:
            flush(); continue
        # a download box: "!download Heading | free/file.pdf | Description" (same rule in js/learn.js)
        m = re.match(r'^!download\s+([^|]+)\|\s*(free/[\w\-]+\.pdf)\s*\|(.+)$', line)
        if m:
            flush()
            out.append('<aside class="dl-box"><div><h2>%s</h2><p>%s</p></div><a class="btn btn-primary" href="../%s" target="_blank" rel="noopener">Download (PDF)</a></aside>'
                       % (esc(m.group(1).strip()), inline(m.group(3).strip()), m.group(2)))
            continue
        if line[0] == '|':
            if para or ul:
                keep = tbl[:]; tbl.clear(); flush(); tbl.extend(keep)
            tbl.append(line); continue
        if tbl:
            flush()
        m = re.match(r'^##\s+(.*)$', line)
        if m:
            flush(); out.append('<h2 id="%s">' % re.sub(r'[^a-z0-9]+', '-', m.group(1).lower()).strip('-') + inline(m.group(1)) + '</h2>')
        else:
            m = re.match(r'^-\s+(.*)$', line)
            if m:
                if para:
                    flush()
                ul.append(m.group(1))
            else:
                if ul:
                    flush()
                para.append(line)
    flush()
    return ''.join(out)


def photo(a, sizes, version, prefix):
    if not a['image']:
        return ''
    base = esc(prefix + 'images/photos/' + a['image'])
    q = '?v=' + version
    return ('<figure class="photo photo-article"><picture><source type="image/webp" srcset="%s-800.webp%s 800w, %s-1600.webp%s 1600w" sizes="%s">'
            '<img src="%s-1600.jpg%s" alt="%s" width="1600" height="%d" decoding="async"></picture></figure>'
            % (base, q, base, q, sizes, base, q, esc(a['alt']), PHOTO_H.get(a['image'], 1000)))


def row(a):
    return ('<li><a href="%s.html"><span class="post-main"><span class="post-cat">%s</span><strong>%s</strong><span>%s</span>'
            '<span class="post-meta">%s &middot; %d min read</span></span><svg class="doc-go" aria-hidden="true"><use href="#i-arrow"/></svg></a></li>'
            % (esc(a['slug']), esc(a['category']), esc(a['title']), esc(a['summary']), esc(fmt_date(a['date'])), a['minutes']))


GUIDES = ('State guides', 'Trust guides', 'No-will guides', 'Probate guides')
# what a state guide shows under "Keep reading": the main articles on its own topic (keep the same in js/learn.js)
GUIDE_RELATED = {'State guides': ['what-is-a-will', 'how-much-does-a-will-cost', 'do-i-need-a-lawyer-to-make-a-will'],
                 'Trust guides': ['what-is-a-living-trust', 'how-much-does-a-living-trust-cost', 'why-a-living-trust'],
                 'No-will guides': ['dying-without-a-will', 'what-is-probate', 'what-is-a-will'],
                 'Probate guides': ['what-is-probate', 'beneficiary-designations', 'why-a-living-trust']}
GUIDE_LISTS = {'State guides': 'How to make a will in your state', 'Trust guides': 'How to make a living trust in your state',
               'No-will guides': 'What happens without a will in your state', 'Probate guides': 'How to avoid probate in your state'}


def related_to(a, published):
    """The articles under "Keep reading": the article's own "related:" line, then the newest in its category."""
    live = {x['slug']: x for x in published}
    named = GUIDE_RELATED.get(a['category']) or [s.strip() for s in a['related'].split(',')]
    out = [live[s] for s in named if s in live and s != a['slug']]
    if len(out) < 2:
        topics = [x for x in published if x['category'] not in GUIDES and x['slug'] != a['slug'] and x not in out]
        topics.sort(key=lambda x: x['category'] != a['category'])   # same category first; the sort keeps newest first
        out = (out + topics)[:2]
    return out


def guide_list(a, published):
    """A "guides:" line lists every state's guide of that category, so readers and search engines reach each one."""
    found = sorted((re.sub(r'^.* in ', '', x['title']), x['slug']) for x in published if x['category'] == a['guides'])
    if not found:
        return ''
    return ('<section class="guide-list"><h2>%s</h2><ul>%s</ul></section>'
            % (GUIDE_LISTS[a['guides']], ''.join('<li><a href="%s.html">%s</a></li>' % (esc(s), esc(n)) for n, s in found)))


def article_html(a, published, inline, version):
    # optional "cta: Button words | page.html" line in an article: its own button instead of "Compare the documents"
    c = [x.strip() for x in a['cta'].split('|')] if a['cta'] else []
    cta = (('Free to answer and read. Pay only when you download.', esc(c[1]), esc(c[0])) if len(c) == 2 and re.match(r'^[\w\-./#?=&]+$', c[1])
           else ('See what each document does, then answer a few plain questions to make yours.', 'index.html#finder', 'Compare the documents'))
    related = related_to(a, published)
    day = 'Updated ' + fmt_date(a['updated']) if a['updated'] else fmt_date(a['date'])
    return ('<article class="article"><div class="container narrow">'
            '<a class="back" href="../learn.html"><svg class="ico flip" aria-hidden="true"><use href="#i-arrow"/></svg> All articles</a>'
            '<p class="post-cat">%s</p><h1>%s</h1><p class="post-meta">%s &middot; %d min read</p>%s'
            '<div class="prose">%s</div>%s'
            '<p class="note"><strong>General information, not legal advice.</strong> Laws differ by state and change over time. Tovakin is not a law firm. For advice about your situation, talk to a licensed attorney in your state.</p>'
            '<aside class="cta-card"><div><h2>Ready to put this into action?</h2><p>%s</p></div><a class="btn btn-primary" href="../%s">%s <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a></aside>'
            '%s</div></article>'
            % (esc(a['category']), esc(a['title']), esc(day), a['minutes'],
               photo(a, '(min-width: 760px) 720px, 94vw', version, '../'), body(a['body'], inline), guide_list(a, published),
               cta[0], cta[1], cta[2],
               ('<section class="related"><h3>Keep reading</h3><ul class="post-list">' + ''.join(row(x) for x in related) + '</ul></section>') if related else ''))


def prefix_paths(page):
    """Point the Learn page's own links (css/, js/, images/, other pages) one folder up."""
    def fix(m):
        attr, q, url = m.group(1), m.group(2), m.group(3)
        if re.match(r'^(https?:|mailto:|#|/|data:|\.\./)', url):
            return m.group(0)
        return '%s=%s../%s%s' % (attr, q, url, q)
    return re.sub(r'\b(href|src)=(["\'])([^"\']*)\2', fix, page)


def closed_states():
    """The states Tovakin doesn't serve and the notice for each, from GV_CLOSED_STATES in js/plans.js."""
    block = re.search(r'window\.GV_CLOSED_STATES = \{(.*?)\n\};', read('js/plans.js'), re.S).group(1)
    return {k: v.replace('\\u2019', '\u2019') for k, v in re.findall(r"^\s*'([^']+)': '([^']*)'", block, re.M)}


def closed_html(notice):
    return ('<article class="article"><div class="container narrow">'
            '<a class="back" href="../learn.html"><svg class="ico flip" aria-hidden="true"><use href="#i-arrow"/></svg> All articles</a>'
            '<h1>Not available yet</h1><p class="lead">%s</p>'
            '<p style="margin-top:28px"><a class="btn btn-primary" href="../learn.html">See all articles <svg class="ico" aria-hidden="true"><use href="#i-arrow"/></svg></a></p>'
            '</div></article>' % esc(notice))


def main():
    today = datetime.date.today().isoformat()
    learn = read('learn.html')
    version = re.search(r'\?v=(\w+)', learn).group(1)
    closed = closed_states()
    every = parse(read('learn/articles.js'))
    articles = [a for a in every if a['place'] not in closed]
    offline = [a for a in every if a['place'] in closed]
    published = [a for a in articles if not a['date'] or a['date'] <= today]
    pub_slugs = {a['slug'] for a in published}
    inline = make_inline(pub_slugs)

    # the page shell: learn.html with its paths moved up one folder, without the list app and its scripts
    shell = learn
    shell = re.sub(r'<script src="learn/articles\.js[^"]*"></script>\n', '', shell)
    shell = re.sub(r'<script src="js/learn\.js[^"]*"></script>\n', '', shell)
    shell = re.sub(r'<div id="learn-app">.*?</div>\s*(?=</main>)', '{{ARTICLE}}\n', shell, flags=re.S)
    shell = prefix_paths(shell)
    shell = shell.replace('<script src="../js/nav.js', '<script>window.GVUrl=function(p){return "../"+p;};</script>\n<script src="../js/nav.js')

    written = []
    for a in articles:
        url = SITE + 'learn/' + a['slug'] + '.html'
        title = a['title'] + ' | Tovakin'
        image = (SITE + 'images/photos/' + a['image'] + '-1600.jpg') if a['image'] else SITE + 'images/og-image.png'
        ld = {'@context': 'https://schema.org', '@type': 'Article', 'headline': a['title'], 'description': a['summary'],
              'datePublished': a['date'], 'mainEntityOfPage': url, 'image': image,
              'author': {'@type': 'Organization', 'name': 'Tovakin', 'url': SITE},
              'publisher': {'@type': 'Organization', 'name': 'Tovakin', 'url': SITE,
                            'logo': {'@type': 'ImageObject', 'url': SITE + 'images/apple-touch-icon.png'}}}
        if a['updated']:
            ld['dateModified'] = a['updated']
        page = shell
        page = re.sub(r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%s">' % url, page)
        page = re.sub(r'<title>.*?</title>', '<title>%s</title>' % esc(title), page)
        page = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % esc(a['summary']), page)
        page = re.sub(r'<meta property="og:type" content="[^"]*">', '<meta property="og:type" content="article">', page)
        page = re.sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % esc(title), page)
        page = re.sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % esc(a['summary']), page)
        page = re.sub(r'<meta property="og:image" content="[^"]*">', '<meta property="og:image" content="%s">' % esc(image), page)
        # breadcrumb trail (18 Dec 2026, SEO): lets Google show "Tovakin > Learn > article" in search results
        crumbs = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
            {'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE},
            {'@type': 'ListItem', 'position': 2, 'name': 'Learn', 'item': SITE + 'learn.html'},
            {'@type': 'ListItem', 'position': 3, 'name': a['title'], 'item': url}]}
        extra = '<meta property="og:url" content="%s">\n<script type="application/ld+json">%s</script>\n<script type="application/ld+json">%s</script>\n' % (
            url, json.dumps(ld, ensure_ascii=False).replace('</', '<\\/'), json.dumps(crumbs, ensure_ascii=False).replace('</', '<\\/'))
        if a['date'] > today:   # scheduled: stay hidden until its date, like the Learn page does
            extra += ('<script>(function(){var d=new Date(),t=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);'
                      'if(t<"%s"&&!/[?&]preview=1\\b/.test(location.search))location.replace("../learn.html");})();</script>\n' % a['date'])
        page = page.replace('</head>', extra + '</head>', 1)
        # a scheduled article may link to any article that is live by its own date (it is never seen before then)
        own = inline if a['date'] <= today else make_inline({x['slug'] for x in articles if not x['date'] or x['date'] <= a['date']})
        page = page.replace('{{ARTICLE}}', article_html(a, published, own, version))
        page = page.replace('<!doctype html>\n', '<!doctype html>\n<!-- Made by tools/build_learn.py from learn/articles.js. Edit the article there, then run the tool again. -->\n', 1)
        write('learn/%s.html' % a['slug'], page)
        written.append(a['slug'])

    # articles about a state Tovakin doesn't serve: the same address, with only that state's notice
    for a in offline:
        page = shell
        title = 'Not available in %s yet | Tovakin' % a['place']
        for pattern, value in ((r'<title>.*?</title>', '<title>%s</title>' % esc(title)),
                               (r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % esc(closed[a['place']])),
                               (r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="%s">' % esc(title)),
                               (r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="%s">' % esc(closed[a['place']])),
                               (r'<link rel="canonical" href="[^"]*">', '<link rel="canonical" href="%slearn/%s.html">' % (SITE, a['slug']))):
            page = re.sub(pattern, value, page)
        page = page.replace('</head>', '<meta name="robots" content="noindex">\n</head>', 1).replace('{{ARTICLE}}', closed_html(closed[a['place']]))
        page = page.replace('<!doctype html>\n', '<!doctype html>\n<!-- Made by tools/build_learn.py from learn/articles.js. Edit the article there, then run the tool again. -->\n', 1)
        write('learn/%s.html' % a['slug'], page)
        written.append(a['slug'])

    # remove pages for articles that no longer exist
    for f in os.listdir(os.path.join(ROOT, 'learn')):
        if f.endswith('.html') and f[:-5] not in written and 'build_learn.py' in read('learn/' + f)[:300]:
            os.remove(os.path.join(ROOT, 'learn', f))

    # a plain list of the published articles inside learn.html, for search engines (the Learn app replaces it)
    plain = ('<div id="learn-app"><!-- articles:start (made by tools/build_learn.py) -->\n'
             '<section class="learn-body"><div class="container"><h1>Learn</h1><ul class="post-list">\n' +
             ''.join('<li><a href="learn/%s.html">%s</a> &ndash; %s</li>\n' % (esc(a['slug']), esc(a['title']), esc(a['summary'])) for a in published) +
             '</ul></div></section>\n<!-- articles:end --></div>')
    write('learn.html', re.sub(r'<div id="learn-app">.*?</div>(?=\s*</main>)', lambda m: plain, learn, count=1, flags=re.S))

    # sitemap: keep the other pages, replace the article lines
    sm = read('sitemap.xml')
    sm = re.sub(r'\s*<url><loc>https://www\.tovakin\.com/learn/[^<]*</loc>.*?</url>', '', sm, flags=re.S)
    lines = ''.join('\n  <url><loc>%slearn/%s.html</loc><lastmod>%s</lastmod><priority>0.7</priority></url>' % (SITE, a['slug'], a['updated'] or a['date'] or today) for a in sorted(published, key=lambda x: x['slug']))
    sm = sm.replace('\n</urlset>', lines + '\n</urlset>')
    write('sitemap.xml', sm)

    print('%d article pages written (%d published, %d scheduled, %d offline). learn.html list and sitemap.xml updated.'
          % (len(written), len(published), len(articles) - len(published), len(offline)))


if __name__ == '__main__':
    sys.exit(main())
