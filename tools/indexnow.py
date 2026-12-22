#!/usr/bin/env python3
"""Tell Bing (and through IndexNow, DuckDuckGo, Yandex and others) that pages changed, so they recrawl within hours.

Run from the site folder AFTER the change is pushed and live on www.tovakin.com:

    python3 tools/indexnow.py                 # every URL in sitemap.xml
    python3 tools/indexnow.py make-a-will.html learn/what-is-a-will.html   # just these pages

The key file 2567f737a21c4bc89a084c0b073a038d.txt in the site root proves we own the site; keep it there.
Google does not use IndexNow: for Google, use Search Console (resubmit the sitemap or "Request indexing").
"""
import json, os, re, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://www.tovakin.com/'
KEY = '2567f737a21c4bc89a084c0b073a038d'

if len(sys.argv) > 1:
    urls = [SITE + p.lstrip('/') for p in sys.argv[1:]]
else:
    with open(os.path.join(ROOT, 'sitemap.xml'), encoding='utf-8') as f:
        urls = re.findall(r'<loc>([^<]+)</loc>', f.read())
body = json.dumps({'host': 'www.tovakin.com', 'key': KEY, 'keyLocation': SITE + KEY + '.txt', 'urlList': urls}).encode()
req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body,
                             headers={'Content-Type': 'application/json; charset=utf-8'})
try:
    with urllib.request.urlopen(req, timeout=30) as r:
        print('IndexNow: %d for %d URLs (200 or 202 means accepted)' % (r.status, len(urls)))
except urllib.error.HTTPError as e:
    print('IndexNow error %d: %s' % (e.code, e.read()[:300]))
    sys.exit(1)
