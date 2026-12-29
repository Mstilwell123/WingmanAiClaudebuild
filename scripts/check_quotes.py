#!/usr/bin/env python3
"""Downloads every page in content/sources.txt and confirms that each quote in
content/topics and content/accident.txt and content/states.txt is still on its page. Run it before each release, then update
GUIDES_CHECKED in src/data/guides.ts. Needs curl and pdftotext.

  python3 scripts/check_quotes.py
"""
import glob, html, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor

def norm(t):
    for a, b in (('’', "'"), ('‘', "'"), ('“', '"'), ('”', '"'), ('\u00a0', ' '), ('\u200b', '')): t = t.replace(a, b)
    return re.sub(r"\s+([,.;:)'])", r'\1', re.sub(r'\s+', ' ', t)).lower()

def text(url):
    with tempfile.TemporaryDirectory() as d:
        f = os.path.join(d, 'page')
        for _ in range(3):
            r = subprocess.run(['curl', '-sSLf', '-m', '60', '-A', 'Mozilla/5.0 (compatible; content-check)', '-o', f, url], capture_output=True, text=True)
            if r.returncode == 0: break
        else: return None
        if url.endswith('.pdf'):
            t = subprocess.run(['pdftotext', '-layout', f, '-'], capture_output=True, text=True).stdout
            return norm(t) + ' ' + norm(re.sub(r'(?<=[a-z])-\n\s*(?=[a-z])', '', t))  # also with words split across lines joined
        s = open(f, errors='ignore').read()
    s = re.sub(r'<(script|style|noscript)\b.*?</\1>', ' ', s, flags=re.S)
    return norm(html.unescape(re.sub(r'<[^>]+>', ' ', s)))

src = {p[0]: p[1] for p in (l.rstrip('\n').split(' | ') for l in open('content/sources.txt'))}
items, topic = [], ''
for f in sorted(glob.glob('content/topics/*.txt')):
    for l in open(f):
        if l[0] == '@': topic = l[1:].strip()
        p = l.rstrip('\n').split(' | ')
        if len(p) == 3: items.append((topic, p[0][3:].strip(), p[1], p[2]))
for f in ('accident', 'states'):
    for l in open(f'content/{f}.txt'):
        url, claim, q = l.rstrip('\n').split(' | ')
        src[url] = url
        items.append((f, url, claim, q))
with ThreadPoolExecutor(8) as ex: pages = dict(zip(src, ex.map(text, src.values())))
bad = 0
for k, v in pages.items():
    if v is None: print(f'COULD NOT OPEN {k} {src[k]}'); bad += 1
for t, k, claim, q in items:
    if pages[k] is not None and norm(q) not in pages[k]: print(f'NOT FOUND {t} {k}: {q}'); bad += 1
print(f'{len(items)} quotes on {len(src)} pages, {bad} problems')
sys.exit(bool(bad))
