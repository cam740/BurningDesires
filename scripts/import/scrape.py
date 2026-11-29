#!/usr/bin/env python3
"""
Scrape burningdesires.co.uk into scripts/import/data/content.json.

The live site is a Next.js app (no CMS API is reachable), so this reads the
rendered pages. Most sections are rendered by client components whose props are
serialised in the React Server Components payload (`self.__next_f.push(...)`),
which gives us the original structured section data (`blocks`, menus, posts,
products). Sections that are server-rendered only (category page headers,
contact page, footer, reviews, forms) are parsed from the HTML.

    python3 scripts/import/scrape.py            # uses .scrape-cache/ for downloads
    python3 scripts/import/scrape.py --refresh  # re-download every page
"""
import html as htmllib
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from xml.etree import ElementTree

from bs4 import BeautifulSoup

SITE = 'https://burningdesires.co.uk'
ROOT = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(ROOT, '..', '..'))
CACHE = os.path.join(REPO, '.scrape-cache')
OUT = os.path.join(ROOT, 'data', 'content.json')
REFRESH = '--refresh' in sys.argv
# Hosts of the old headless WordPress behind the site. Its pages/links are mirrored on SITE.
WP_HOSTS = ('cms.burningdesires.co.uk', 'cmses7l3qr.nimpr.uk')

os.makedirs(CACHE, exist_ok=True)


# --------------------------------------------------------------------------- fetching

def fetch(path):
    """Fetch a page from the live site (cached). Returns (status, html)."""
    key = re.sub(r'[^a-z0-9]+', '_', path.strip('/').lower()) or 'index'
    fn = os.path.join(CACHE, key + '.html')
    if os.path.exists(fn) and not REFRESH:
        with open(fn, encoding='utf8') as f:
            return 200, f.read()
    req = urllib.request.Request(SITE + path, headers={'User-Agent': 'Mozilla/5.0 (site-migration)'})
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                body = r.read().decode('utf8')
            with open(fn, 'w', encoding='utf8') as f:
                f.write(body)
            return 200, body
        except urllib.error.HTTPError as e:
            return e.code, ''
        except Exception:
            time.sleep(2 * (attempt + 1))
    return 0, ''


def sitemap_paths():
    req = urllib.request.Request(SITE + '/sitemap.xml', headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, timeout=60) as r:
        xml = r.read()
    ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
    return [norm_path(urllib.parse.urlparse(l.text.strip()).path) for l in ElementTree.fromstring(xml).findall('.//s:loc', ns)]


# --------------------------------------------------------------------------- RSC payload

def rsc_rows(page_html):
    """Decode the RSC flight data into {row_id: value}."""
    out = ''
    for p in re.findall(r'self\.__next_f\.push\((\[.*?\])\)</script>', page_html, re.S):
        try:
            a = json.loads(p)
        except Exception:
            continue
        if len(a) > 1 and isinstance(a[1], str):
            out += a[1]
    rows, i, n = {}, 0, len(out)
    while i < n:
        m = re.match(r'([0-9a-f]*):', out[i:])
        if not m:
            j = out.find('\n', i)
            i = n if j < 0 else j + 1
            continue
        key = m.group(1)
        i += m.end()
        if out[i:i + 1] == 'T':  # text row: T<hex byte length>,<text>
            k = out.find(',', i)
            ln = int(out[i + 1:k], 16)
            i = k + 1
            txt = out[i:].encode('utf8')[:ln].decode('utf8', 'ignore')
            rows[key] = txt
            i += len(txt)
            continue
        j = out.find('\n', i)
        j = n if j < 0 else j
        line = out[i:j]
        i = j + 1
        if not key or line[:1] in ('I', 'H'):
            continue
        try:
            rows[key] = json.loads(line)
        except Exception:
            pass
    return rows


def resolve(v, rows, depth=0):
    if depth > 80:
        return v
    if isinstance(v, str):
        if v == '$undefined':
            return None
        m = re.fullmatch(r'\$([0-9a-f]+)', v)
        if m and m.group(1) in rows:
            return resolve(rows[m.group(1)], rows, depth + 1)
        return v[1:] if v.startswith('$$') else v
    if isinstance(v, list):
        return [resolve(x, rows, depth + 1) for x in v]
    if isinstance(v, dict):
        return {k: resolve(x, rows, depth + 1) for k, x in v.items()}
    return v


def find_props(rows, key):
    found = []

    def walk(v):
        if isinstance(v, dict):
            if key in v:
                found.append(v)
            for x in v.values():
                walk(x)
        elif isinstance(v, list):
            for x in v:
                walk(x)

    for v in rows.values():
        walk(v)
    return [resolve(f, rows) for f in found]


# --------------------------------------------------------------------------- helpers

def norm_path(p):
    p = re.sub(r'/+', '/', p or '/')
    return p if p == '/' else p.rstrip('/')


def local_url(url):
    """Make old-site URLs relative (and drop trailing slashes) so they stay on this site."""
    if not url:
        return ''
    url = url.strip()
    m = re.match(r'^https?://(www\.)?(burningdesires\.co\.uk|cms\.burningdesires\.co\.uk|cmses7l3qr\.nimpr\.uk)(/.*)?$', url, re.I)
    if m and '/wp-content/' not in (m.group(3) or ''):
        rest = m.group(3) or '/'
        path, _, frag = rest.partition('#')
        path, _, query = path.partition('?')
        out = norm_path(path)
        return out + (('?' + query) if query else '') + (('#' + frag) if frag else '')
    if url.startswith('/') and not url.startswith('//'):
        path, _, frag = url.partition('#')
        return norm_path(path) + (('#' + frag) if frag else '')
    return url


def media_url(url):
    """Canonical URL for an uploaded file (always the public CMS host)."""
    if not url:
        return None
    for h in WP_HOSTS:
        url = url.replace('://' + h + '/', '://cms.burningdesires.co.uk/')
    return url


IMAGE_IDS = {}  # WordPress attachment id -> url (some RSC image objects only carry the id)


def collect_image_ids(v):
    if isinstance(v, dict):
        iid = v.get('id') or v.get('ID')
        if isinstance(iid, int) and isinstance(v.get('url'), str) and '/wp-content/uploads/' in v['url']:
            IMAGE_IDS.setdefault(iid, (v['url'], v.get('alt') or ''))
        for x in v.values():
            collect_image_ids(x)
    elif isinstance(v, list):
        for x in v:
            collect_image_ids(x)


def img(v):
    """RSC image object -> {$media, alt} placeholder resolved by the seed."""
    if not v or not isinstance(v, dict):
        return None
    url = v.get('url') or ''
    alt = v.get('alt') or ''
    if not url:
        iid = v.get('id') or v.get('ID')
        if iid in IMAGE_IDS:
            url, alt2 = IMAGE_IDS[iid]
            alt = alt or alt2
    if not url:
        return None
    return {'$media': media_url(url), 'alt': htmllib.unescape(alt)}


def clean_html(h):
    """Tidy WordPress HTML: localise links, drop srcset/sizes, point images at the CMS host."""
    if not h:
        return ''
    soup = BeautifulSoup(h, 'lxml')
    body = soup.body or soup
    for a in body.find_all('a', href=True):
        a['href'] = local_url(a['href'])
        if a['href'].startswith('tel:'):
            a['href'] = re.sub(r'\s+', '', a['href'])
    for im in body.find_all('img'):
        for attr in ('srcset', 'sizes', 'loading', 'decoding', 'class', 'width', 'height'):
            im.attrs.pop(attr, None)
        if im.get('src'):
            im['src'] = media_url(im['src'])
    for el in body.find_all(style=True):
        del el['style']
    return ''.join(str(c) for c in body.children).strip()


def text_lines(s):
    """Headings may contain <br>: keep them as line breaks in a plain text field."""
    if not s:
        return ''
    s = re.sub(r'<br\s*/?>', '\n', s, flags=re.I)
    s = re.sub(r'<[^>]+>', '', s)
    return htmllib.unescape(s).strip()


def link(v, label=None):
    if not v or not isinstance(v, dict) or not v.get('url'):
        return None
    return {
        'type': 'custom',
        'url': local_url(v['url']),
        'label': htmllib.unescape(label or v.get('title') or ''),
        'newTab': v.get('target') == '_blank',
    }


def html_link(a, appearance=None):
    if not a or not a.get('href'):
        return None
    out = {'type': 'custom', 'url': local_url(a['href']), 'label': a.get_text(' ', strip=True), 'newTab': a.get('target') == '_blank'}
    if appearance:
        out['appearance'] = appearance
    return out


def smart_title(s):
    s = htmllib.unescape(s or '').strip()
    if s and s.upper() == s and any(c.isalpha() for c in s):
        small = {'and', 'or', 'of', 'in', 'the', 'a', 'for', 'to', 'on', 'at'}
        words = s.lower().split()
        s = ' '.join(w if (i and w in small) else w[:1].upper() + w[1:] for i, w in enumerate(words))
    return s


def meta_of(soup):
    def m(sel, attr='content'):
        el = soup.select_one(sel)
        return htmllib.unescape(el.get(attr, '')).strip() if el else ''

    title = soup.title.get_text(strip=True) if soup.title else ''
    image = m('meta[property="og:image"]')
    return {
        'title': htmllib.unescape(title),
        'description': m('meta[name="description"]'),
        'image': {'$media': media_url(image), 'alt': ''} if image and '/wp-content/uploads/' in image else None,
        'noIndex': 'noindex' in m('meta[name="robots"]'),
    }


def main_children(soup):
    main = soup.find('main')
    return [c for c in main.children if getattr(c, 'name', None)] if main else []


def flex_sections(soup):
    fc = soup.select_one('.flexible-content')
    return [c for c in fc.children if getattr(c, 'name', None)] if fc else []


# --------------------------------------------------------------------------- blocks

FORMS_FOUND = {}


def form_fields(form_el):
    fields = []
    for wrap in form_el.find_all(['input', 'textarea', 'select']):
        name = wrap.get('name')
        if not name or wrap.get('type') == 'hidden':
            continue
        holder = wrap.find_parent(lambda t: t.name == 'div' and t.find('label', recursive=False) is not None)
        label_el = wrap.find_parent('label') or wrap.find_previous_sibling('label') or (holder.find('label', recursive=False) if holder else None)
        if wrap.get('type') == 'checkbox':
            lab = wrap.find_parent('label')
            fields.append({'blockType': 'checkbox', 'name': name, 'label': lab.get_text(' ', strip=True) if lab else name, 'required': True})
            continue
        label = label_el.get_text(' ', strip=True).rstrip('*').strip() if label_el else name
        kind = {'email': 'email', 'textarea': 'textarea'}.get(wrap.get('type') or wrap.name, 'text')
        if wrap.name == 'textarea':
            kind = 'textarea'
        fields.append({'blockType': kind, 'name': name, 'label': label, 'required': True, 'width': 50,
                       'placeholder': wrap.get('placeholder') or '', 'inputType': 'tel' if wrap.get('type') == 'tel' else None})
    return fields


def register_form(key, title, form_el, submit_default='Submit'):
    btn = form_el.find('button', attrs={'type': 'submit'}) or form_el.find('button')
    FORMS_FOUND[key] = {
        'title': title,
        'submitButtonLabel': btn.get_text(' ', strip=True) if btn else submit_default,
        'fields': form_fields(form_el),
    }
    return {'$form': key}


def convert_block(b, el, page_path):
    t = b.get('blockType')
    rbm = bool(b.get('removeBottomMargin'))
    if t == 'hero':
        sh = b.get('staticHero') or {}
        out = {
            'blockType': 'hero',
            'style': 'slider' if b.get('heroType') == 'Slider' else 'static',
            'heading': text_lines(sh.get('heading')),
            'subheading_html': clean_html(sh.get('subheading')),
            'showBreadcrumbs': bool(sh.get('breadcrumb')),
            'removeBottomMargin': rbm,
            'slides': [],
        }
        for s in b.get('slides') or []:
            links = [link(s.get('button1')), link(s.get('button2'))]
            out['slides'].append({
                'image': img(s.get('image')),
                'eyebrow': text_lines(s.get('eyebrow')),
                'heading': text_lines(s.get('heading')),
                'subheading': text_lines(s.get('subheading')),
                'links': [{'link': l} for l in links if l],
            })
        out['showTrustBar'] = out['style'] == 'slider' and bool(el.select_one('img[alt="Google Reviews"]'))
        return out
    if t == 'display-image':
        return {'blockType': 'displayImage', 'image': img(b.get('image')), 'heading': text_lines(b.get('heading')), 'link': link(b.get('button'))}
    if t == 'generic-text-block':
        return {
            'blockType': 'textBlock',
            'heading': text_lines(b.get('heading')),
            'intro': text_lines(b.get('intro')),
            'content_html': clean_html(b.get('content')),
            'content2_html': clean_html(b.get('content2')),
            'link': link(b.get('button')),
            'splitText': bool(b.get('splitText')),
            'outlineText': text_lines(b.get('outlineText')),
            'removeBottomMargin': rbm,
        }
    if t == 'columned-layout':
        style = {'Image': 'image', 'Icon': 'icon', 'Icon aside': 'iconAside'}.get(b.get('blockStyle'), 'image')
        items = []
        if style == 'image':
            for c in b.get('columns') or []:
                items.append({
                    'style': 'content' if c.get('columnStyle') == 'Content' else 'fullImage',
                    'image': img(c.get('image')),
                    'heading': text_lines(c.get('heading')),
                    'subheading': text_lines(c.get('subheading')),
                    'content_html': clean_html(c.get('content')),
                    'link': link(c.get('link')),
                    'badge': text_lines((c.get('badge') or {}).get('text')) if c.get('showBadge') else '',
                })
        else:
            for c in b.get('iconColumns') or []:
                items.append({
                    'style': 'fullImage',
                    'image': img(c.get('image')),
                    'heading': text_lines(c.get('heading')),
                    'content_html': clean_html(c.get('content')),
                    'link': link(c.get('link')),
                })
        return {
            'blockType': 'columns',
            'heading': text_lines(b.get('heading')),
            'content_html': clean_html(b.get('content')),
            'columns': str(b.get('numberOfColumns') or '3'),
            'style': style,
            'textAlign': b.get('textAlign') or 'left',
            'carousel': bool(b.get('carousel')),
            'mobileCarousel': bool(b.get('mobileCarousel')),
            'removeBottomMargin': rbm,
            'items': items,
        }
    if t == 'call-to-action':
        return {'blockType': 'callToAction', 'image': img(b.get('image')), 'heading': text_lines(b.get('heading')),
                'content_html': clean_html(b.get('content')), 'link': link(b.get('button'))}
    if t == 'carousel':
        return {
            'blockType': 'carousel',
            'heading': text_lines(b.get('heading')),
            'content_html': clean_html(b.get('content')),
            'link': link(b.get('button')),
            'style': 'large' if b.get('style') == 'Large single image' else 'columned',
            'slides': [{'image': img(s.get('image')), 'heading': text_lines(s.get('heading')),
                        'content_html': clean_html(s.get('content')), 'link': link(s.get('link'))} for s in b.get('carousel') or []],
        }
    if t == 'reviews':
        h2 = el.find('h2')  # the old theme falls back to a default heading when none is set
        return {'blockType': 'reviews', 'heading': text_lines(b.get('heading')) or (h2.get_text(' ', strip=True) if h2 else ''), 'content_html': clean_html(b.get('content')), 'link': link(b.get('button'))}
    if t == 'frequently-asked-questions':
        return {
            'blockType': 'faqs',
            'heading': text_lines(b.get('heading')),
            'content_html': clean_html(b.get('content')),
            'link': link(b.get('button')),
            'questions': [{'question': text_lines(q.get('question') or q.get('title')), 'answer_html': clean_html(q.get('answer') or q.get('content'))}
                          for q in b.get('questions') or []],
        }
    if t == 'two-column-layout':
        return {
            'blockType': 'twoColumn',
            'eyebrow': text_lines(b.get('subHeading')),
            'heading': text_lines(b.get('heading')),
            'image': img(b.get('image')),
            'content_html': clean_html(b.get('content')),
            'link': link(b.get('button')),
            'reverse': bool(b.get('reverseColumnOrder')),
            'fullWidth': bool(b.get('fullWidth')),
            'background': (b.get('backgroundColour') or 'None').lower(),
            'smallHeading': bool(b.get('smallHeading')),
            'removeBottomMargin': rbm,
        }
    if t == 'gallery':
        return {
            'blockType': 'gallery',
            'style': 'slider' if b.get('style') == 'Large slider' else 'basic',
            'images': [{'image': img(i)} for i in b.get('gallery') or [] if img(i)],
            'intro_html': clean_html(b.get('intro')),
            'link': link(b.get('link')),
            'removeBottomMargin': rbm,
        }
    if t == 'location-showroom':
        iframe = el.find('iframe')
        return {
            'blockType': 'locationShowroom',
            'image': img(b.get('image')),
            'mapEmbedUrl': (iframe.get('src') if iframe else None) or b.get('map_embed_url') or '',
            'contactLabel': (el.find('p').get_text(strip=True) if el.find('p') else 'Contact us'),
            'phone': b.get('phone') or '',
            'email': b.get('email') or '',
            'link': link(b.get('button')),
        }
    if t == 'form':
        form = el.find('form')
        return {
            'blockType': 'formBlock',
            'heading': text_lines(b.get('heading')),
            'content_html': clean_html(b.get('content')),
            'form': register_form('enquiry', 'Project enquiry', form) if form else None,
        }
    if t == 'two-column-repeater':
        return {
            'blockType': 'twoColumnRepeater',
            'content_html': clean_html(b.get('content')),
            'items': [{'image': img(c.get('image')), 'heading': text_lines(c.get('heading')),
                       'content_html': clean_html(c.get('content')), 'link': link(c.get('link'))} for c in b.get('columns') or []],
        }
    if t == 'map':
        iframe = el.find('iframe')
        return {'blockType': 'map', 'embedUrl': b.get('embedUrl') or (iframe.get('src') if iframe else '')}
    if t == 'video':
        return {'blockType': 'video', 'content_html': clean_html(b.get('content')), 'videoUrl': b.get('video') or '', 'link': link(b.get('button'))}
    if t == 'info-block':
        return {
            'blockType': 'infoBlock',
            'items': [{'style': 'cta' if c.get('style') == 'CTA' else 'text', 'heading': text_lines(c.get('heading')),
                       'content_html': clean_html(c.get('content')), 'link': link(c.get('link'))} for c in b.get('columns') or []],
        }
    print('  ! unknown block', t, page_path)
    return None


def page_header(soup):
    """The default page template's header: breadcrumbs, H1, buttons, image and child category cards."""
    kids = main_children(soup)
    head = next((k for k in kids if k.name == 'section' and k.select_one('h1') and 'pt-1' in (k.get('class') or [])), None)
    if not head:
        return None
    h1 = head.find('h1').get_text(' ', strip=True)
    sub = head.find('p')
    links = []
    for a in head.find_all('a'):
        links.append(html_link(a, 'primary' if 'bg-beige' in ' '.join(a.get('class', [])) else 'outline'))
    out = {'blockType': 'pageHeader', 'heading': smart_title(h1), 'subheading': sub.get_text(' ', strip=True) if sub else '',
           'links': [{'link': l} for l in links if l], 'image': None, 'cardEyebrow': '', 'cards': []}
    idx = kids.index(head)
    nxt = kids[idx + 1] if idx + 1 < len(kids) else None
    if nxt is not None and nxt.name == 'section' and 'container-custom' in (nxt.get('class') or []):
        first = nxt.find('img')
        if first and not first.find_parent('a'):
            out['image'] = img_from_html(first)
        for a in nxt.find_all('a'):
            im = a.find('img')
            eyebrow = a.find('p')
            if eyebrow and not out['cardEyebrow']:
                out['cardEyebrow'] = eyebrow.get_text(strip=True)
            out['cards'].append({
                'title': a.find('h3').get_text(' ', strip=True) if a.find('h3') else '',
                'image': img_from_html(im) if im else None,
                'link': {'type': 'custom', 'url': local_url(a['href']), 'label': a.find('span').get_text(strip=True) if a.find('span') else 'View Category'},
            })
    if not h1 and not out['links'] and not out['cards']:
        return None
    return out


def img_from_html(im):
    src = im.get('src') or ''
    if '/_next/image' in src:
        q = urllib.parse.parse_qs(urllib.parse.urlparse(src).query)
        src = q.get('url', [''])[0]
    if '/wp-content/uploads/' not in src:
        return None
    alt = im.get('alt') or ''
    if alt.endswith('category image'):
        alt = ''
    return {'$media': media_url(src), 'alt': alt}


def breadcrumb_labels(soup):
    nav = soup.select_one('main nav.container-custom') or soup.select_one('.flexible-content nav')
    if not nav:
        return []
    return [x.get_text(strip=True) for x in nav.find_all(['a', 'span']) if x.get_text(strip=True) not in ('>', '›')]


# --------------------------------------------------------------------------- pages

REVIEWS = {}
# Admin titles where the on-page heading differs from the name used in menus/breadcrumbs
TITLE_OVERRIDES = {'/': 'Home', '/products': 'Products', '/projects': 'Projects'}


def collect_reviews(soup):
    for card in soup.select('.hidden.md\\:grid .p-8.text-center'):
        ps = card.find_all('p')
        if len(ps) >= 2:
            quote, name = ps[0].get_text(' ', strip=True), ps[1].get_text(' ', strip=True)
            stars = len(card.select('svg'))
            REVIEWS.setdefault(name, {'name': name, 'content': quote, 'rating': min(5, stars) or 5})


def scrape_layout_page(path, page_html):
    soup = BeautifulSoup(page_html, 'lxml')
    rows = rsc_rows(page_html)
    blocks = next((p['blocks'] for p in find_props(rows, 'blocks') if isinstance(p.get('blocks'), list)), [])
    sections = flex_sections(soup)
    layout = []
    ph = page_header(soup)
    if ph:
        layout.append(ph)
    for b, el in zip(blocks, sections):
        if b.get('blockType') == 'reviews':
            collect_reviews(el)
        c = convert_block(b, el, path)
        if c:
            layout.append(c)
    heading = ''
    for blk in layout:
        if blk['blockType'] == 'hero' and blk.get('heading'):
            heading = blk['heading']
            break
        if blk['blockType'] == 'pageHeader' and blk.get('heading'):
            heading = blk['heading']
            break
    meta = meta_of(soup)
    title = smart_title(heading) or meta['title'].split(' | ')[0]
    # Breadcrumb ancestors that are not URL ancestors (e.g. /products above /gas-fires)
    crumb_parent = None
    nav = soup.select_one('main nav.container-custom') or soup.select_one('.flexible-content nav')
    if nav:
        hrefs = [local_url(a['href']) for a in nav.find_all('a', href=True) if local_url(a['href']) != '/']
        if hrefs and not path.startswith(hrefs[0] + '/'):
            crumb_parent = hrefs[0]
    text = soup.get_text(' ')
    return {
        'path': path,
        'slug': path.rsplit('/', 1)[-1] or 'home',
        'title': title.replace('\n', ' '),
        'meta': meta,
        'layout': layout,
        'showLatestPosts': 'Latest from the Blog' in text,
        'showInstagram': 'FOLLOW US ON INSTAGRAM' in text,
        'breadcrumbParent': crumb_parent,
    }


def scrape_contact(path, page_html):
    """Contact page: custom template (intro + form, details strip) followed by layout blocks."""
    page = scrape_layout_page(path, page_html)
    soup = BeautifulSoup(page_html, 'lxml')
    kids = main_children(soup)
    intro = next(k for k in kids if k.find('form'))
    details = next(k for k in kids if k.name == 'section' and k.find('address'))
    labels = [h.get_text(strip=True) for h in details.find_all('h3')]
    layout = [b for b in page['layout'] if b['blockType'] != 'pageHeader']
    contact_blocks = [
        {
            'blockType': 'contactForm',
            'heading': intro.find('h1').get_text(' ', strip=True),
            'formHeading': intro.find('h2').get_text(' ', strip=True) if intro.find('h2') else '',
            'form': register_form('contact', 'Contact', intro.find('form')),
        },
        {
            'blockType': 'contactDetails',
            'visitLabel': labels[0] if labels else 'Visit us',
            'contactLabel': labels[1] if len(labels) > 1 else 'Contact us',
            'followLabel': labels[2] if len(labels) > 2 else 'Follow us',
        },
    ]
    # The contact page shows reviews first, then the map etc. – keep the original order after the custom sections.
    page['layout'] = [{'blockType': 'pageHeader', 'heading': '', 'links': [], 'cards': []}] + contact_blocks + layout
    page['title'] = 'Contact us'
    return page


def scrape_book_visit(path, page_html):
    soup = BeautifulSoup(page_html, 'lxml')
    root = soup.select_one('.container-custom.max-w-\\[1200px\\]') or soup.find('main')
    form = root.find('form')
    back = root.find('a') or root.find('button')
    note = None
    for p in root.find_all('p'):
        if 'agree to be contacted' in p.get_text():
            note = p.get_text(' ', strip=True)
    heading = root.find(['h1', 'h2'])
    return {
        'path': path,
        'slug': 'book-a-visit',
        'title': 'Book a Visit',
        'meta': meta_of(soup),
        'hideHeaderFooter': True,
        'showLatestPosts': False,
        'showInstagram': False,
        'layout': [{
            'blockType': 'appointment',
            'backLabel': back.get_text(' ', strip=True) if back else 'Back',
            'heading': text_lines(str(heading)) if heading else '',
            'form': register_form('appointment', 'Book a visit', form, 'Request my appointment'),
            'note': note or '',
            'showTrustBar': True,
        }],
    }


def scrape_locations_index(path, page_html):
    soup = BeautifulSoup(page_html, 'lxml')
    page = {'path': path, 'slug': 'locations', 'title': 'Locations', 'meta': meta_of(soup), 'showLatestPosts': False, 'showInstagram': False}
    ph = page_header(soup)
    lst = soup.select_one('main ul.border-t')
    page['layout'] = [ph, {'blockType': 'linkList', 'links': [{'link': html_link(a)} for a in lst.find_all('a')]}]
    return page


# --------------------------------------------------------------------------- posts & products

def scrape_posts(all_html):
    posts = {}
    for page_html in all_html:
        rows = rsc_rows(page_html)
        for p in find_props(rows, 'posts'):
            for post in p['posts'] or []:
                posts[post['slug']] = post
        for p in find_props(rows, 'post'):
            post = p['post']
            if isinstance(post, dict) and post.get('slug'):
                posts.setdefault(post['slug'], post)
    out = []
    for slug, p in posts.items():
        content = clean_html(p.get('content') or '')
        content = re.sub(r'^\s*<h1>.*?</h1>\s*', '', content, flags=re.S)  # title is shown separately
        status, page_html = fetch(f'/blog/{slug}/')
        soup = BeautifulSoup(page_html, 'lxml') if page_html else None
        out.append({
            'slug': slug,
            'title': htmllib.unescape(p['title']),
            'publishedAt': (p.get('date') or '2026-01-01T00:00:00') + 'Z',
            'excerpt': text_lines(p.get('excerpt') or '').replace('[&hellip;]', '…').replace('[…]', '…'),
            'featuredImage': img(p.get('featured_image')),
            'content_html': content,
            'author': (p.get('author') or {}).get('name') or '',
            'categories': [{'title': c, 'slug': re.sub(r'[^a-z0-9]+', '-', c.lower()).strip('-')} for c in p.get('categories') or []],
            'meta': meta_of(soup) if soup else None,
        })
    return out


def scrape_stub_post(path, page_html):
    """Older posts that are still in the sitemap but only render a title and excerpt."""
    soup = BeautifulSoup(page_html, 'lxml')
    crumbs = breadcrumb_labels(soup)
    title = smart_title(crumbs[-1]) if crumbs else smart_title(soup.title.get_text())
    main = soup.find('main')
    excerpt = ''
    for p in main.find_all('p'):
        t = p.get_text(' ', strip=True)
        if len(t) > 20 and 'Subscribe' not in t and 'Expert in' not in t:
            excerpt = t
            break
    author = ''
    for p in main.select('h3, h4, p'):
        if p.get_text(strip=True).isupper() and 1 < len(p.get_text(strip=True).split()) < 4 and 'POST' not in p.get_text():
            author = smart_title(p.get_text(strip=True))
            break
    return {
        'slug': path.rsplit('/', 1)[-1],
        'title': title,
        'publishedAt': '2025-01-01T00:00:00Z',
        'excerpt': excerpt,
        'featuredImage': None,
        'content_html': f'<p>{htmllib.escape(excerpt)}</p>' if excerpt else '',
        'author': author,
        'categories': [],
        'meta': meta_of(soup),
    }


def scrape_product(path, page_html, known):
    soup = BeautifulSoup(page_html, 'lxml')
    rows = rsc_rows(page_html)
    slug = path.rsplit('/', 1)[-1]
    gal = next(iter(find_props(rows, 'mainImage')), {})
    kids = main_children(soup)
    main = next(k for k in kids if k.name == 'section' and k.find('h1'))
    price_el = main.select_one('h1 + div')
    intro = main.select_one('.product-intro-content .prose') or main.select_one('.product-intro-content')
    info = known.get(slug, {})
    price_txt = price_el.get_text(' ', strip=True) if price_el else (info.get('acf_price') or '')
    m = re.search(r'([\d,]+(?:\.\d+)?)', price_txt)
    warranty = next((k for k in kids if k.name == 'section' and 'warranty' in k.get_text().lower()), None)
    out = {
        'slug': slug,
        'title': main.find('h1').get_text(' ', strip=True),
        'price': float(m.group(1).replace(',', '')) if m else None,
        'image': img(gal.get('mainImage')),
        'gallery': [{'image': img(g)} for g in gal.get('gallery') or [] if img(g)],
        'description_html': clean_html(intro.decode_contents()) if intro else clean_html(info.get('intro')),
        'meta': meta_of(soup),
    }
    if warranty:
        h2 = warranty.find('h2')
        h3 = warranty.find('h3')
        prose = warranty.select_one('.prose')
        out['supportingHeading'] = h2.get_text(' ', strip=True) if h2 else ''
        out['supportingContent_html'] = clean_html(prose.decode_contents()) if prose else ''
        btn = warranty.find('button')
        out['supportingButtonLabel'] = btn.get_text(' ', strip=True) if btn else ''
        out['benefitsHeading'] = h3.get_text(' ', strip=True) if h3 else ''
        out['benefits'] = [{'text': d.find_all('span')[-1].get_text(' ', strip=True)} for d in warranty.select('.grid .flex.items-start')]
    return out


def product_page_extras(page_html):
    """Shared product-page sections (range heading, benefits strip) -> Site settings."""
    soup = BeautifulSoup(page_html, 'lxml')
    rows = rsc_rows(page_html)
    data = next(iter(find_props(rows, 'data')), {}).get('data') or {}
    kids = main_children(soup)
    range_sec = next((k for k in kids if 'SEE THE REST' in k.get_text()), None)
    view_all = range_sec.find('a', string=re.compile('VIEW ALL', re.I)) if range_sec else None
    benefits_sec = next((k for k in kids if 'SOMETHING MORE' in k.get_text()), None)
    benefits = []
    if benefits_sec:
        benefits_sec = benefits_sec.find('section') or benefits_sec
        for col in benefits_sec.select('.text-center'):
            im = col.find('img')
            if not col.find('h3'):
                continue
            benefits.append({'title': col.find('h3').get_text(' ', strip=True), 'text': col.find('p').get_text(' ', strip=True) if col.find('p') else '',
                             '$icon': (im.get('src') or '').split('?')[0] if im else None})
    posts_heading = soup.find(string=re.compile('INSPIRATION FROM BURNING DESIRES'))
    enquire = soup.find('button', string=re.compile('Enquire', re.I))
    return {
        'rangeHeading': data.get('heading') or 'SEE THE REST OF THE RANGE',
        'viewAllLabel': view_all.get_text(strip=True) if view_all else 'VIEW ALL RANGE',
        'viewAllUrl': '/products',  # the live "/shop" link 404s
        'benefitsHeading': benefits_sec.find('h2').get_text(' ', strip=True) if benefits_sec else '',
        'benefits': benefits,
        'postsHeading': posts_heading.strip() if posts_heading else '',
        'enquireLabel': enquire.get_text(strip=True) if enquire else 'Enquire Now',
    }


# --------------------------------------------------------------------------- globals

def scrape_globals(home_html, inner_html):
    rows = rsc_rows(inner_html)
    hp = next(iter(find_props(rows, 'mainNavigationMenu')))
    go = hp.get('globalOptions') or {}

    def nav(items):
        out = []
        for i in items or []:
            out.append({
                'label': htmllib.unescape(i['title']),
                'url': local_url(i['url']),
                'image': img(i.get('menuImage')),
                'children': nav(i.get('children')),
            })
        return out

    soup = BeautifulSoup(inner_html, 'lxml')
    header = soup.find('header')
    cta = header.select_one('.relative.z-\\[80\\].flex.items-center.gap-4 a')
    mob = header.select('.lg\\:hidden.fixed a.block')
    navs = nav(hp['mainNavigationMenu'])
    for n in navs:
        n['style'] = 'cards' if any(c.get('image') for c in n['children']) else 'list'
    header_data = {
        'topLinks': [{'label': x['label'], 'url': x['url']} for x in nav(hp.get('preHeaderMenu'))],
        'navItems': navs,
        'ctaLabel': cta.get_text(strip=True) if cta else 'Visit the showroom',
        'ctaUrl': local_url(cta['href']) if cta else '/book-a-visit',
        'mobilePrimaryLabel': mob[0].get_text(strip=True) if mob else 'Request an appointment',
        'mobilePrimaryUrl': local_url(mob[0]['href']) if mob else '/book-a-visit',
        'viewAllLabel': 'View all',
    }
    footer = soup.find('footer')
    cols = footer.select('.grid > div')
    menus = []
    for c in cols:
        h4 = c.find('h4')
        if not h4 or not c.find('ul') or c.find('a', href=re.compile('^(tel|mailto):')):
            continue
        menus.append({'title': h4.get_text(strip=True), 'links': [{'label': a.get_text(strip=True).title() if a.get_text(strip=True).isupper() else a.get_text(strip=True),
                                                                      'url': local_url(a['href'])} for a in c.find_all('a')]})
    contact_col = next((c for c in cols if c.find('a', href=re.compile('^tel:'))), None)
    follow_col = next((c for c in cols if c.find('h4') and 'Follow' in c.find('h4').get_text()), None)
    addr = contact_col.select_one('span.whitespace-pre-line') if contact_col else None
    footer_data = {
        'tagline': footer.find('h3').get_text(' ', strip=True),
        'subTagline': footer.find('h3').find_next('p').get_text(' ', strip=True),
        'menus': menus,
        'contactHeading': contact_col.find('h4').get_text(strip=True) if contact_col else 'Contact',
        'phone': contact_col.find('a', href=re.compile('^tel:')).get_text(strip=True) if contact_col else '',
        'email': contact_col.find('a', href=re.compile('^mailto:')).get_text(strip=True) if contact_col else '',
        'address': re.sub(r'\s*,\s*\n', ',\n', '\n'.join(s.strip() for s in addr.get_text('\n').split('\n') if s.strip())).replace('\n,', ',') if addr else '',
        'followHeading': follow_col.find('h4').get_text(strip=True) if follow_col else 'Follow us',
        'copyright': footer.find('p', string=re.compile('Copyright')).get_text(' ', strip=True),
    }
    home = BeautifulSoup(home_html, 'lxml')
    trust = home.select_one('.border-b.border-black\\/5')
    rating_txt = trust.find('span', string=re.compile('on Google')).get_text(strip=True) if trust else '4.0 on Google'
    count_txt = trust.find('span', string=re.compile('reviews')).get_text(strip=True) if trust else '70 reviews'
    insta = home.find('h2', string=re.compile('FOLLOW US', re.I)) or home.find(lambda t: t.name == 'h2' and 'INSTAGRAM' in t.get_text())
    insta_sec = insta.find_parent('section') if insta else None
    insta_link = insta.find('a') if insta else None
    blog_sec = home.find(lambda t: t.name == 'h2' and 'Latest from the Blog' in t.get_text())
    settings = {
        'siteName': 'Burning Desires',
        'phone': go.get('phone_number') or '',
        'email': go.get('email') or '',
        'address': (go.get('address') or '').replace('\r\n', '\n').split('\n\nOpening Hours')[0].strip(),
        'openingHours': ('Opening Hours' + (go.get('address') or '').replace('\r\n', '\n').split('Opening Hours', 1)[1]).strip() if 'Opening Hours' in (go.get('address') or '') else '',
        'socials': [{'platform': k, 'url': go[k]} for k in ('facebook', 'instagram', 'linkedin') if go.get(k)],
        'googleRating': float(re.search(r'[\d.]+', rating_txt).group(0)),
        'googleReviewCount': int(re.search(r'\d+', count_txt).group(0)),
        'trustPoints': [{'text': s.get_text(' ', strip=True)} for s in trust.select('span.flex.items-center')] if trust else [],
        'latestPostsHeading': blog_sec.get_text(' ', strip=True) if blog_sec else 'Latest from the Blog',
        'instagram': {
            'heading': insta.contents[0].strip() if insta else 'FOLLOW US ON INSTAGRAM',
            'handle': insta_link.get_text(' ', strip=True) if insta_link else '',
            'url': insta_link['href'] if insta_link else go.get('instagram'),
            'images': [{'$static': urllib.parse.parse_qs(urllib.parse.urlparse(im.get('src') or '').query).get('url', [im.get('src')])[0], 'url': a.get('href')} for a in (insta_sec.select('a.group') if insta_sec else []) for im in [a.find('img')] if im],
        },
    }
    return header_data, footer_data, settings


# --------------------------------------------------------------------------- main

def main():
    paths = sitemap_paths()
    # Pages linked from the site but missing from the sitemap
    extra = ['/privacy-policy']
    for p in extra:
        if p not in paths:
            paths.append(p)
    pages, projects, locations, products, stub_posts = [], [], [], [], []
    html_by_path = {}
    for path in paths:
        status, page_html = fetch(path + ('/' if path != '/' else ''))
        if status != 200 or not page_html:
            print('  ! fetch failed', path, status)
            continue
        html_by_path[path] = page_html
        for p in find_props(rsc_rows(page_html), 'blocks'):
            collect_image_ids(p)
        for p in find_props(rsc_rows(page_html), 'products'):
            collect_image_ids(p)

    # products listed in "see the rest of the range" carry extra fields
    known_products = {}
    for path, page_html in html_by_path.items():
        if path.startswith('/product/'):
            for d in find_props(rsc_rows(page_html), 'data'):
                for pr in (d.get('data') or {}).get('products') or []:
                    if isinstance(pr, dict) and pr.get('slug'):
                        known_products[pr['slug']] = pr

    for path, page_html in html_by_path.items():
        print('page', path)
        if path.startswith('/blog'):
            if path != '/blog':
                stub_posts.append((path, page_html))
            continue
        if path.startswith('/product/'):
            products.append(scrape_product(path, page_html, known_products))
            continue
        if path == '/contact-us':
            pages.append(scrape_contact(path, page_html))
            continue
        if path == '/book-a-visit':
            pages.append(scrape_book_visit(path, page_html))
            continue
        if path == '/locations':
            pages.append(scrape_locations_index(path, page_html))
            continue
        doc = scrape_layout_page(path, page_html)
        doc['title'] = TITLE_OVERRIDES.get(path, doc['title'])
        if re.match(r'^/projects/[^/]+$', path):
            projects.append(doc)
        elif re.match(r'^/locations/[^/]+$', path):
            locations.append(doc)
        else:
            parts = path.strip('/').split('/')
            doc['parentPath'] = ('/' + '/'.join(parts[:-1])) if len(parts) > 1 else None
            pages.append(doc)

    # Real posts come from the RSC payloads of the blog listing / cards
    posts = scrape_posts([html_by_path.get('/blog', '')] + list(html_by_path.values()))
    real = {p['slug'] for p in posts}
    posts += [scrape_stub_post(path, h) for path, h in stub_posts if path.rsplit('/', 1)[-1] not in real]

    header, footer, settings = scrape_globals(html_by_path['/'], html_by_path['/blog'])
    blog_soup = BeautifulSoup(html_by_path['/blog'], 'lxml')
    blog_meta = meta_of(blog_soup)
    filt = blog_soup.select('main section a, main section button')
    settings['blog'] = {
        'heading': 'Blog',
        'allLabel': next((x.get_text(strip=True) for x in filt if 'ALL' in x.get_text()), 'All blog posts'),
        'metaTitle': blog_meta['title'],
        'metaDescription': blog_meta['description'],
        'relatedHeading': 'Related posts',
        'readMoreLabel': 'Read more',
    }
    first_product = next((h for p, h in html_by_path.items() if p.startswith('/product/')), None)
    settings['product'] = product_page_extras(first_product) if first_product else {}
    settings['defaultMetaDescription'] = meta_of(BeautifulSoup(html_by_path['/'], 'lxml'))['description']

    redirects = [
        ['/contact', '/contact-us'],
        ['/shop', '/products'],
        ['/sale', '/products'],
        ['/product', '/products'],
        ['/product/media-wall-fireplace', '/media-wall-fireplace'],
        ['/electric-fires/wall-mounted-electric-fires', '/electric-fires'],
        ['/locations/electric-fireplaces-preston', '/'],
        ['/category/news', '/blog'],
        ['/author/admin', '/blog'],
    ]
    for town in ['blackburn', 'bradford', 'chester', 'crewe', 'halifax', 'huddersfield', 'lancaster', 'oldham', 'stockport', 'warrington']:
        redirects.append([f'/locations/electric-fireplaces-{town}', f'/locations/{town}'])
    for p in posts:  # old WordPress permalinks without the /blog prefix
        redirects.append([f"/{p['slug']}", f"/blog/{p['slug']}"])

    data = {
        'scrapedAt': time.strftime('%Y-%m-%d'),
        'settings': settings,
        'header': header,
        'footer': footer,
        'reviews': list(REVIEWS.values()),
        'forms': FORMS_FOUND,
        'pages': pages,
        'projects': projects,
        'locations': locations,
        'products': products,
        'posts': posts,
        'redirects': redirects,
    }
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w', encoding='utf8') as f:
        json.dump(data, f, indent=1, ensure_ascii=False)
    print(f"pages {len(pages)}, projects {len(projects)}, locations {len(locations)}, products {len(products)}, posts {len(posts)}, reviews {len(REVIEWS)}, forms {len(FORMS_FOUND)}")


if __name__ == '__main__':
    main()
