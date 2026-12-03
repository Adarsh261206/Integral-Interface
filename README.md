# Integral Interface — Website Redesign

A premium, responsive redesign of the Integral Interface Management Consultancy
(IIMC) website. The public URLs and all original editorial content are preserved.

## Pages

| Page | URL |
| --- | --- |
| Home | `/` |
| About | `/about/` |
| Services | `/services/` |
| Testimonials | `/testimonials/` |
| Lets Connect | `/contact/` |
| Not found | `/404.html` |

The previous testimonials URL, `/blog/`, is retained as a lightweight redirect
to `/testimonials/`.

## Content preservation

- Every original heading, paragraph, service description, methodology stage,
  portfolio title, client name, testimonial, name/designation, phone number,
  email address, navigation label and footer detail is retained.
- Original wording, punctuation, capitalisation, typos and inconsistent phone
  formats are intentionally left unchanged. For example, `NFOTECH`, `Tracked ,`,
  `measured f .`, `Reachout`, and the different phone-number spacing are original.
- The original logo, client logos and testimonial photographs are retained. The
  homepage hero uses a licensed Pexels architectural photograph by `wal_172619`
  (photo `37319857`); the homepage intro environment uses a licensed Pexels
  photograph by `ranamatloob567` (photo `34823913`), and the contact page hero
  uses a licensed Pexels photograph by `liuuu` (photo `34549322`). No client
  logos, testimonials, statistics or proof points were invented.
- The hidden WPForms plumbing (nonce/time-token/page fields) and the broken
  stray label that rendered as `* Number Email` were not carried over. They were
  not visible fields. The four visible fields — Name, Contact Number, Email and
  Message — are preserved with their original labels and placeholders.
- HTML collapses repeated spaces, so invisible whitespace is normalized; wording,
  punctuation, capitalisation and original typos are preserved.
- The original footer credit is retained exactly:
  `Copyright © 2026 IIMC | Powered by Astra WordPress Theme`.

## Design system

### Homepage

- Deep Navy `#172B40`
- Charcoal `#242629`
- Warm Ivory `#F5F2EC`
- Champagne Gold `#C2A477`
- Soft Beige `#D9C9AD`
- White `#FFFFFF`
- Display headings: Cormorant Garamond
- Italic accent: Cormorant Garamond italic
- Body and UI: Manrope

The homepage is a full-bleed architectural editorial layout: a cinematic
sunset-glass facade hero with a transparent-overlay navigation, a full-bleed
office-environment About section with a soft ivory light veil and overlaid text,
a numbered six-stage methodology grid, a two-column portfolio, all eight client
logos, one featured client testimonial with a link to the full testimonials page,
one closing CTA and a refined navy footer. Motion is deliberately restrained: a
continuous cinematic pan-and-zoom on the hero image, gentle scroll parallax on
desktop, pointer-proximity lighting on sections and cards, staggered entrance
and scroll reveals, hover transitions, animated gradient washes and smooth
internal page transitions. Heavy parallax is disabled below 900 px and all
motion is disabled for `prefers-reduced-motion: reduce`.

### Other pages

The existing interior-page design system is retained and extended for the
redesigned services and testimonials pages:

- Warm Ivory `#F7F6F2`
- Midnight Navy `#182B42`
- Slate Blue `#263B50`
- Champagne Gold `#B39A70`
- Soft Grey `#DCDDD9`
- Headings: Libre Baskerville
- Body and UI: Inter

The services page uses a light editorial capability grid with an animated
ivory/champagne gradient wash, numbered cards and full service detail. The
testimonials page presents all three client stories in full on a dark,
image-led stage, with the centre story featured by default and a champagne
hover treatment; the homepage carries only the featured Satish Villait story.
The Home and Testimonials closing calls to action are intentionally distinct:
the Home version is a cinematic dark stage with magnetic actions and tilting
contact cards, while Testimonials closes with an ivory editorial panel and a
circular magnetic action. Shared motion includes scroll reveals, restrained
tilt/magnetic effects, smooth page entrance and outbound transitions, and the
custom ring cursor.

The site uses a framework-free static build with shared layout/components, a
responsive navigation, editorial layouts, scroll reveals, hover states, focus
styles, reduced-motion support and a no-JavaScript navigation fallback.

## Local development

Requirements: Node.js 18 or newer. There are no runtime dependencies.

```bash
npm run build   # regenerate the static HTML, sitemap, robots.txt, manifest and headers
npm run dev     # preview at http://localhost:3000
```

`npm start` is an alias for `npm run dev`. The preview server is intentionally
small and is not intended as a production application server.

## Project structure

```text
build.js                 Static page/sitemap/manifest generator
server.js                Local preview server
src/layout.js            Shared head, header, mobile menu, footer and SEO
src/components.js        Picture, page hero, CTA and service-row components
src/icons.js             Inline SVG icon set
src/pages/*.js           Page content and metadata
assets/css/styles.css    Shared design system and responsive styles
assets/css/home.css      Homepage-only architectural editorial styles
assets/css/services.css  Services page capability grid and gradient motion
assets/css/testimonials.css  Testimonials stage, story cards and closing CTA
assets/js/main.js        Navigation, reveals, proximity/magnetic motion, page transitions and form behaviour
assets/js/home.js        Homepage hero scroll parallax
assets/images/           Original masters for the images currently in use
assets/images/optimized/ Responsive WebP/JPG production variants
```

Edit files in `src/` and `assets/`, then run `npm run build` to regenerate the
HTML. The generated HTML files at the project root and in the page folders are
the deployable output.

## Contact form

The form currently has two delivery modes:

1. **Default: `mailto:` fallback.** The form validates the four required fields,
   opens the visitor's email application with the message pre-filled, and shows a
   status message.
2. **Endpoint mode.** Set `data-endpoint` on the `<form>` in `src/pages/contact.js`
   to a URL that accepts a JSON `POST`:

```json
{
  "name": "Visitor name",
  "phone": "Visitor phone",
  "email": "visitor@example.com",
  "message": "Visitor message"
}
```

A `2xx` response is treated as success. A non-`2xx` response or network error
shows a fallback message with the direct email address. A hidden honeypot field
is included. The endpoint must allow requests from the deployed origin (CORS).
If the existing WPForms endpoint expects a WordPress nonce or cookies, point
`data-endpoint` at a small server-side proxy instead of calling it directly.

### Production integration note

This workspace did not contain a WordPress installation, PHP runtime, WPForms
configuration/credentials or a deployment target. As a result, the original
WPForms email delivery could not be connected or tested against production.

To preserve the existing WPForms/CMS integration, either:

- connect `data-endpoint` to a server-side handler that forwards submissions to
  the existing WPForms/CRM workflow, or
- port these templates into the existing WordPress theme and keep the WPForms
  form shortcode/configuration, or
- use the static output as a headless front end with a form API.

Do not assume the `mailto:` fallback provides server-side delivery. It is a
functional client-side fallback, not a replacement for WPForms.

## Accessibility and quality checks

The built site was checked with Playwright and axe-core:

- All five pages return HTTP 200; the not-found page returns HTTP 404.
- No console errors on the five public pages. The 404 page reports its own 404
  resource status, which is expected.
- No horizontal overflow at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px.
- All images load successfully after scrolling, including lazy-loaded images.
- Mobile menu opens, closes with Escape, restores focus, traps Tab focus and
  updates `aria-expanded`/`aria-hidden`/`inert`.
- Contact form success, endpoint failure and honeypot paths were tested with a
  mock endpoint.
- Reduced-motion mode leaves all content visible and disables smooth scrolling.
- No-JavaScript mode exposes a static mobile navigation and all reveal content.
- axe-core reports no WCAG A/AA violations on any page at desktop or mobile size.
  A full axe scan (including best-practice rules) is also clean.

## Deployment

The site is plain static output and can be hosted on any static host. Preserve
the directory structure so the existing URLs continue to work.

1. Run `npm run build`.
2. Upload the generated HTML files, `assets/`, `sitemap.xml`, `robots.txt`,
   `site.webmanifest`, `_headers` and `404.html`.
3. Configure the host to serve `404.html` for missing paths.
4. Confirm the canonical domain is `https://integralinterface.co.in` and enable
   HTTPS.
5. `_headers` is written for hosts such as Netlify or Cloudflare Pages. For
   Apache/Nginx, translate those cache/security headers into the server config.
6. Connect the contact form endpoint before launch, or retain the `mailto:`
   fallback with the client's approval.

The original WordPress site and its WPForms/CMS backend were not available in
this workspace, so no production deployment, WordPress theme integration,
WPForms email test or CMS migration has been performed.
# Integral-Interface
