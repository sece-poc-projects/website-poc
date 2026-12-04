# SECE website: Next.js homepage POC

Proof of concept for moving sece.ac.in from WordPress/Elementor to Next.js. Homepage only.
**All content is dummy text and every image is a labelled placeholder.**

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Requires Node.js 20.9 or newer (built and tested on Node 22).

## Where things are

| Path | What it holds |
| --- | --- |
| `src/content/home.ts` | All homepage text, links and image references. Replace from the WordPress export. |
| `public/images/placeholder/` | Labelled SVG placeholders. Each label names the photo to supply and its size. |
| `scripts/make-placeholders.mjs` | Regenerates the placeholders. |
| `src/components/` | Header, programme tabs and homepage sections. |
| `src/fonts/` | Self-hosted Archivo and Atkinson Hyperlegible Next (SIL Open Font License). |
| `next.config.ts` | Security headers (CSP, HSTS, frame, referrer, permissions). |

## Search engines are blocked by default

Every deployment sends `X-Robots-Tag: noindex`, a `noindex` meta tag and a `Disallow: /` robots.txt,
so previews never compete with the live site in Google or AI search.
Set `ALLOW_INDEXING=true` **only** on the final production launch.

## Environment variables

| Name | Default | Purpose |
| --- | --- | --- |
| `ALLOW_INDEXING` | unset (off) | `true` allows search engines to index. Production launch only. |
| `SITE_URL` | `https://www.sece.ac.in` | Canonical URL and structured data. |

## Swapping in real content

1. Replace values in `src/content/home.ts` with the confirmed homepage content.
2. Put real photos (JPG/WebP, at least the size on each placeholder) in `public/images/` and update the `src` paths. Next.js resizes them and serves AVIF/WebP.
3. Replace `public/images/placeholder/logo.svg` with the college logo SVG.
4. When analytics, the enquiry form or any embed is added, add its exact origins to the CSP in `next.config.ts`.

## Faculty pages and Sanity CMS

- `/faculty` lists every published faculty member, with department filters and search.
- `/faculty/<page address>` shows the profile: headshot, details, biography, achievements and courses.
- Content comes from Sanity project `nh24j5w4` (dataset `production`). Editors use the Studio in
  [`studio/`](studio/README.md).
- Pages are prerendered and refresh from Sanity at most every 60 seconds after an edit is published.
- Headshots are served from Sanity's image CDN, cropped to the editor's hotspot.
- Each profile carries schema.org `Person` structured data for Google and AI search.

Code: `src/sanity/` (client, queries, cached data functions) and `src/components/faculty/`.

**Offline development:** `SANITY_OFFLINE_FIXTURES=1 npm run dev` serves sample data without calling
Sanity. Never set it on Vercel.

## Pages built in the Studio (page builder)

Editors create pages under **Pages** in the Studio and assemble them from sections:
Hero, Text, Key figures, Cards, Photo gallery, Questions and answers, Call to action band,
Faculty highlight. Each page picks a template:

- **Standard:** breadcrumb, page title and intro, then the sections
- **Landing:** starts straight with the first section (use a Hero first)

Pages are served by `src/app/[...slug]/page.tsx` at `/<page address>` (sub-pages like
`/admissions/fees` work). Fixed routes such as `/faculty` win over page addresses.
Section components live in `src/components/sections/`. The Questions and answers section also
outputs schema.org `FAQPage` data for Google and AI search.

To add a new section type: add its schema in `studio/schemaTypes/sections/`, list it in
`PAGE_SECTIONS` (`studio/schemaTypes/documents/page.ts`), add its type in `src/sanity/types.ts`
and a component plus a `case` in `src/components/sections/Sections.tsx`.

## Known POC limits

- CSP allows inline scripts (`'unsafe-inline'`) so the page stays static and cacheable. Before production, move to a nonce-based CSP.
- Links other than the in-page anchors point to `#`.
- Placement figures, accreditation and contact details are dummy values.
