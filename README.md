# Burning Desires — Next.js + Payload CMS

A rebuild of [burningdesires.co.uk](https://burningdesires.co.uk) on **Next.js 16** with **Payload CMS 3** as the CMS. The old site was a Next.js front end over a private headless WordPress, so nothing on it could be edited without a developer. Payload now runs inside the same Next.js app: the admin is at `/admin`, the REST API at `/api` and GraphQL at `/api/graphql`.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, React 19) |
| CMS | Payload 3 (admin, REST and GraphQL, Lexical rich text, drafts, live preview) |
| Database | Postgres (`@payloadcms/db-postgres`) |
| Media | Local disk in dev; Vercel Blob when `BLOB_READ_WRITE_TOKEN` is set. In `next dev` without the token, design images (Media whose source is `design:<file>`) load from `public/design/home`, so a copied database shows them without the uploaded files |
| Styling | Tailwind CSS v4 with the original site's colours (gold `#C79760`, sage, taupe), fonts (Cormorant Garamond, Plus Jakarta Sans, Josefin Sans, Cormorant Infant via `@fontsource`) and components |
| Plugins | nested-docs (page hierarchy and URLs), SEO, form builder, redirects |

## Getting started

```bash
cp .env.example .env          # set DATABASE_URI and PAYLOAD_SECRET
npm install
npm run dev                   # http://localhost:3104 — admin at /admin
```

The first visit to `/admin` asks you to create an admin user.

### Importing the content from the live site

The scraped content is committed to `scripts/import/data/content.json`. To load it into an empty database:

```bash
npm run import:seed
```

The seed downloads every image into the Media collection, converts the HTML to Lexical rich text and creates the pages, projects, area pages, products, posts, reviews, forms, header, footer, settings and redirects. You can safely run it again: existing documents are updated, not duplicated. `SEED_ONLY=pages,globals npm run import:seed` re-runs selected steps.

To re-scrape the live site first (needs Python 3 with `beautifulsoup4` and `lxml`):

```bash
npm run import:scrape         # add -- --refresh to ignore the .scrape-cache download cache
```

How the scraper works: the live site has no public CMS API, so `scripts/import/scrape.py` reads the rendered pages from the sitemap (plus pages only linked from the menus). Most sections are client components whose props are embedded in the page's React Server Components payload, which gives the original structured section data (headings, columns, slides, FAQs, menus, posts, products). Server-rendered parts (category page headers, contact page, footer, reviews, forms) are parsed from the HTML. Images are downloaded through the live site's `/_next/image` endpoint because the WordPress media host is private.

## Content model

**Collections**

- **Pages**: nested via `parent`, so URLs match the old site (for example `/gas-fires/inset-gas-fires`, `/brands/kalfire`). Each page is built from layout blocks. A *breadcrumb parent* puts "Products" in the breadcrumbs of `/gas-fires` without changing its URL.
- **Projects** (`/projects/[slug]`): case studies built from the same layout blocks.
- **Area pages** (`/locations/[slug]`): local landing pages built from the same layout blocks.
- **Products** (`/product/[slug]`): outdoor stoves with price, gallery, description and warranty list.
- **Posts** (`/blog/[slug]`), **Categories**
- **Reviews**: customer reviews shown by every Reviews block (or pick specific ones per block).
- **Media**, **Users**, **Forms** and **Form submissions** (form builder), **Redirects**

**Globals**

- **Header**: top bar links, main menu (dropdown lists or full-width image cards, as on "Products"), "Visit the showroom" button, mobile menu button
- **Footer**: tagline, menus, contact column, copyright, legal links
- **Site settings**, in tabs: company details, logos and socials; trust bar (Google rating and trust points); default SEO; blog headings and the Instagram strip; product page labels and the "Why our fireplaces…" strip; 404 page

**Layout blocks.** Each one matches a section type of the old site:

| Block | Used for |
|---|---|
| Hero | Static title with breadcrumbs and italic intro, or the full-screen home slider with the trust bar |
| Page header | The category page header: breadcrumbs, title, buttons, wide banner and overlapping sub-category cards |
| Text | Heading + copy, or the split layout (big intro, two columns, optional huge outline word) |
| Columns | Image cards (with hover button), text-only cards, icon grids; optional carousel |
| Display image, Call to action | Full-width image with big text; black panel + image |
| Carousel | Two-per-view cards that reveal text on hover, or one large image per slide |
| Two columns | Green/brown panel overlapping an image (boxed or full width) |
| Image tiles | Two-per-row project tiles |
| Gallery | Grid of three or large slider, with text and button |
| Info panel | "Bespoke designs" tile beside text |
| Reviews, FAQs | |
| Form, Contact intro + form, Contact details strip, Appointment request | Forms (built in **Forms**) and the contact/visit pages |
| Showroom, Map, Video + text, Link list | Area page showroom panel, map embeds, the Chester display video, the `/locations` list |

Each page, project and area page also has sidebar switches for the "Latest from the Blog" and Instagram strips, and pages can be marked as landing pages (no header or footer, as on `/book-a-visit`).

## Routes

- `/` and `/[...slug]`: pages by full path. These also serve `/projects/[slug]` and `/locations/[slug]` and fall back to the Redirects collection.
- `/product/[slug]`, `/blog` (static), `/blog/page/[n]`, `/blog/category/[slug]`, `/blog/[slug]`
- `/sitemap.xml`, `/robots.txt` (see *Search engines and going live*)
- `/next/preview?path=…`: draft preview for logged-in editors. The "Preview" button in the admin uses it.

Pages are statically generated and revalidated hourly. Saving in the CMS revalidates the affected paths straight away. `src/proxy.ts` redirects old URLs with a trailing slash or capital letters to the lower-case path without the slash in one hop, straight to the final URL when that path is listed in **Redirects** (e.g. `/contact/` → `/contact-us`).

## Editing content

All visible text, images, links and forms are editable in `/admin`. There are no hardcoded copy strings in the components.

| To change… | Go to |
|---|---|
| A page's sections (add, remove or reorder blocks) | **Pages** → page → *Layout* |
| A case study / an area page | **Projects** / **Area pages** |
| Product prices, images, warranty text | **Products** |
| Menus, top bar, header buttons | **Header** |
| Footer tagline, menus, "Areas we cover" / "Our projects" link groups | **Footer** |
| Phone, email, address, opening hours, socials, Google rating, Instagram images (shown everywhere, including the footer and area pages) | **Site settings** |
| Business details for search engines (structured data), default share image | **Site settings → SEO** |
| Cookie banner text, GTM / GA4 / Meta Pixel IDs | **Site settings → Tracking & cookies** |
| Where enquiries are emailed | **Site settings → Enquiry notification email**, and each form's **Emails** tab |
| Customer reviews (untick *Show on site* to hide one; with none shown the review sections disappear) | **Reviews** |
| Form fields and confirmation messages | **Forms**. Submissions are in **Form submissions**. |
| Old URLs to redirect | **Redirects** |

- **Live preview:** pages, projects, area pages, products and posts autosave drafts while you type. The live preview pane updates on each save, and *Publish changes* makes the edits live.
- **Readable names in the admin:** layout blocks are named after their heading, and list rows (menu items, columns, FAQs…) show their title. Editors can rename blocks.

## 2026 redesign

The seven designed pages (home, `/gas-fires`, `/locations/manchester`, `/about`, `/contact-us`, `/blog` and the "What should you burn on a log-burning stove?" post) use the designer's templates. Pages pick a design with the **Template** select in the sidebar and are built from the "(redesign)" layout blocks. Shared copy (trust strip, "Help me choose", quote form panel, rating) is in **Site settings → Redesign**; the two quote forms are form-builder forms ("Help me choose", "Quote request").

- Template CSS: `public/design/css/<template>.css`, ported from the designer's `*.dc.html` files and scoped to `.tpl-<template>`. Design images: `public/design/home`.
- Content: `scripts/design/content.ts` → `npm run design:build` → `src/migrations/data/design-content.json`, loaded by the data migration `20261202_120000_design_content` (uploads the images to Media and updates the pages, post, reviews, forms and globals; safe to re-run). Edits made in /admin afterwards are not overwritten unless that migration is run again.
- Other pages keep their content and blocks, inside the redesign header and footer.

### Design v2 (December 2026)

- CSS: `python3 scripts/design/port-css.py <boards>/ public/design/css/ HomeOriginal=main,Services=services,Location=location,About=about,Contact=contact,BlogHub=bloghub,BlogPost=blogpost` regenerates the template CSS from the boards (run on the first boards it reproduces the v1 files byte for byte). Hand-written rules stay in `overrides.css` (incl. the phone layout of the home page from the HomeMobileOriginal board) and `estimator.css`. Bump `CSS_VERSION` in `src/components/design/DesignShell.tsx` after any CSS change.
- Fonts: Montserrat and Cormorant Garamond, self-hosted in `public/design/fonts`.
- Header: menu items ticked **Show on the right** (Showroom) sit beside the **Contact** link and the phone number.
- **Online estimate** (`Site → Online estimate` in the admin): the four fire-type tiles in the home and `/gas-fires` heroes (hero block → Form panel → "Online estimate") and in the "Online estimate band" (block, or the range block's tick box) open a full-screen flow: install or supply only → budget → setting (log burners: hearth) → new or existing → chimney (gas and log burners with installation only) → contact details → thank you. Every word is edited in that global; answers are saved to the form-builder form **Online estimate** (one field per answer) and use its Emails tab. Prices are off (`Show a price range` unticked, no price rows); when switched on, the thank-you screen shows the matching row's range. dataLayer: `estimate_start`, `estimate_step`, `form_submit`, `estimate_complete`.
- Content: data migration `20261207_100000_design_v2_content` (forms "Online estimate" and "Ask our experts", header, new images, home page, `/gas-fires`; safe to re-run).

## Deploying (Vercel)

The repo includes `vercel.json`, which builds with `scripts/vercel-build.sh` in the London region (`lhr1`). That script runs migrations, imports content when `SEED_ON_BUILD=1`, then runs `next build`.

1. Connect a **Neon Postgres** database to the project: Vercel → *Storage* → *Create Database* → Neon, in the London region. The app reads `POSTGRES_URL` / `DATABASE_URL` automatically.
2. Connect a **Vercel Blob** store. Media uploads go there via `BLOB_READ_WRITE_TOKEN`.
3. Set `PAYLOAD_SECRET`. `NEXT_PUBLIC_SERVER_URL` is optional: it defaults to the Vercel production or branch URL. Public URLs use `NEXT_PUBLIC_SITE_URL` (see the table below).
4. For the first deploy only, set `SEED_ON_BUILD=1`, plus `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` to create the first admin. The build then imports all content and media (a few minutes). Remove `SEED_ON_BUILD` afterwards.

### Environment variables

| Variable | Where | What it does |
|---|---|---|
| `DATABASE_URI` / `POSTGRES_URL` / `DATABASE_URL` | all | Postgres connection |
| `PAYLOAD_SECRET` | all | Signs admin sessions |
| `BLOB_READ_WRITE_TOKEN` | Vercel | Media in Vercel Blob (local disk without it) |
| `NEXT_PUBLIC_SERVER_URL` | optional | Origin Payload's admin/API run on (`serverURL`, CORS, live preview). Defaults to the deployment URL; leave it on the deployment host so `/admin` keeps working on the vercel.app URL |
| `NEXT_PUBLIC_SITE_URL` | Production | Public origin for canonicals, og:url, `metadataBase`, the sitemap, robots.txt and JSON-LD, e.g. `https://burningdesires.co.uk`. Falls back to the deployment URL; a Vercel production build without it prints a warning |
| `SITE_INDEXABLE` | Production, **at launch only** | `true` lets search engines index the site and loads GTM/GA4/Meta Pixel. Anything else (unset) = staging: see below |
| `RESEND_API_KEY` | Production | Sends enquiry notification emails through [Resend](https://resend.com). Without it emails are only logged to the server console |
| `EMAIL_FROM` | Production | Sender address for those emails (default `noreply@burningdesires.co.uk`); the domain must be verified in Resend. Replies go to the visitor's email address |

### Enquiry emails

Every form-builder form (Contact, Book a visit, Project enquiry, Quote request, Help me choose, and from `20261207_100000_design_v2_content` Online estimate and Ask our experts) has one notification email under **Forms → (form) → Emails**: To = the address from **Site settings → Enquiry notification email** at the time migration `20261203_100000_enquiry_emails` ran, subject "New enquiry: <form title>", and a table of every submitted field (`{{*:table}}`). Change the address on each form, or add more emails (cc, a copy to the visitor…), in the admin.

### Search engines and going live

Until `SITE_INDEXABLE=true` is set, the site cannot be indexed even if Vercel's login protection is turned off or a share link leaks:

- `robots.txt` is `User-agent: *` / `Disallow: /` with no `Sitemap:` line (`/sitemap.xml` still works for reviewers);
- every response (pages, sitemap, images, files) carries `X-Robots-Tag: noindex, nofollow` (`next.config.ts` `headers()`, decided at build time);
- every page has `<meta name="robots" content="noindex, nofollow">` (root layout and `buildMetadata()`, so no page can switch itself back to index);
- Google Tag Manager, GA4 and the Meta Pixel do **not** load, so reviewers' visits never reach the real analytics or ad accounts. The cookie banner still shows. To test the tags on staging, open any page with `?debug-tracking=1` (remembered for the browser session; `?debug-tracking=0` turns it off).

With `SITE_INDEXABLE=true` the site behaves normally: robots.txt allows `/` (disallowing `/admin`, `/api`, `/next`) with a `Sitemap:` line on `NEXT_PUBLIC_SITE_URL`, pages with *Hide from search engines (noindex)* stay noindex, and the tags load (Google Consent Mode v2 defaults to denied; the Meta Pixel loads only after marketing consent; the visitor's choice is kept in the first-party `bd_consent` cookie).

**Going live checklist**

1. In Vercel → Settings → Environment Variables (Production): set `SITE_INDEXABLE=true`, check `NEXT_PUBLIC_SITE_URL=https://burningdesires.co.uk`, and set `RESEND_API_KEY` / `EMAIL_FROM`.
2. Move the domains (`burningdesires.co.uk`, `www`) to this project, then redeploy production (environment variables are read at build time).
3. Verify:
   ```bash
   curl -sI https://burningdesires.co.uk/ | grep -i x-robots-tag     # nothing (no noindex header)
   curl -s https://burningdesires.co.uk/robots.txt                     # Allow: / … Sitemap: https://burningdesires.co.uk/sitemap.xml
   curl -s https://burningdesires.co.uk/ | grep -o '<meta name="robots"[^>]*>'   # nothing
   curl -s https://burningdesires.co.uk/ | grep -o 'rel="canonical" href="[^"]*"'
   ```
4. Submit the sitemap in Google Search Console and check GTM's preview mode against the live site.

Schema changes: edit the config locally (dev pushes the schema automatically), then run `npx payload migrate:create <name>` and commit the migration in `src/migrations`.

## Not carried over

- **Shop checkout.** The live product pages had an "Add to cart" button. The rebuild has no cart or payments; each product has an "Enquire now" button that links to the contact page (set in Site settings → Product pages).
- **The newsletter "Subscribe" box** on the old placeholder blog posts (it had no working back end).
- **Images that were already missing on the live site** (several carousel slides and the icons in "Why choose…" grids had no image in the old CMS). They show the same grey placeholder / default icon as before; upload images in the admin to fill them.
- **Instagram feed.** The old site shipped seven static images linking to placeholder posts (`instagram.com/p/example1`…). Images without a real post link (Site settings → Blog & Instagram) link to the Instagram profile instead.
- The ten older blog posts that only had a title and a one-line excerpt: the two with a matching project (Gilpin Hotel, Northcote) are unpublished and redirect to it; the other eight are noindex and out of the sitemap (and hidden from the blog listing because they have no image, as on the live site).
