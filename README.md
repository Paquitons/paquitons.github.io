# Iron Volt Electric

The website for Iron Volt Electric LLC, a licensed electrical contractor (TECL #41098)
based in Spring, Texas and serving Greater Houston. Served from GitHub Pages at
[www.ironvoltelectric.com](https://www.ironvoltelectric.com).

## What the site is for

Someone who needs an electrician lands here and decides, in under a minute, whether
to call. Every page is built to answer their questions in the order they ask them:

1. **Who are you?** A licensed electrical contractor, residential and commercial.
2. **Where do you work?** Spring and Greater Houston, with the towns named.
3. **What do you do?** Services, each with its own page.
4. **How do I reach you?** Phone number visible on every screen; request form two clicks away.
5. **Why should I trust you?** License number with a link to verify it, insurance, written
   estimates, real job photos, Google reviews.

If a change doesn't help with one of those, it doesn't belong. The same goes for repetition: each fact appears once per screen. Section labels that repeat their heading, fact strips that repeat the header, a footer that repeats the band above it, all came out for that reason.

## How it's built

Plain HTML, CSS and JavaScript. The HTML is **generated** from `src/` by a small Node
script with no dependencies, and the output is committed, so GitHub Pages serves static
files with no build step on its side.

```sh
npm run build     # or: node scripts/build.mjs
npm run serve     # build, then serve on http://localhost:8000
```

`npm run serve` resolves URLs the way GitHub Pages does (`/about` serves `about.html`,
`/services/` serves `services/index.html`, a missing path serves `404.html`), so every
link works locally as it will in production.

**Edit `src/`, not the generated `.html` files.** Each generated file says so in its
`<head>`. The build also checks every internal link and `#anchor` and fails if one is
broken.

```
src/
  site.mjs              Business facts: phone, email, license, hours, towns. One place.
  data/services.mjs     Content for each service page
  data/areas.mjs        Content for each town page
  layout.mjs            <head>, utility bar, header, footer, mobile action bar
  components.mjs        Blocks used on more than one page (page header, FAQ, CTA, form…)
  schema.mjs            JSON-LD structured data, built from site.mjs
  templates/service.mjs One service page
  templates/area.mjs    One town page
  pages/*.mjs           Home, services hub, service-area hub, about, contact,
                        reviews, privacy, 404
  lib/html.mjs          Template helper, responsive <picture>, icon set
scripts/
  build.mjs             Renders the site, writes sitemap.xml and robots.txt, checks links
  lastmod.json          Content hash and last-changed date per page, for the sitemap (commit it)
  optimize-images.py    Makes WebP derivatives of photos (needs Pillow)
  brand-assets.py       Makes the /branding logo previews, downloads and type crops
                        from the brand folder (needs Pillow)
css/styles.css          The design system. The only stylesheet.
js/main.js              Navigation, mobile action bar, lazy reviews embed, chat-widget fix,
                        deferred chat-widget loading
js/form.js              Request form validation and submission
fonts/                  Archivo variable, self-hosted and subset
```

### Pages

| URL | Source |
|---|---|
| `/` | `src/pages/home.mjs` |
| `/services/` and `/services/<service>` | `pages/services-index.mjs`, `templates/service.mjs` + `data/services.mjs` |
| `/service-area/` and `/service-area/<town>` | `pages/service-area-index.mjs`, `templates/area.mjs` + `data/areas.mjs` |
| `/about`, `/contact`, `/reviews`, `/privacy`, `/terms`, `/404` | `src/pages/` (privacy and terms are in `misc.mjs`) |
| `/branding` | `src/pages/branding.mjs`: brand guidelines, from the `ironvoltbranding` repository. Images in `images/brand/` come from `python3 scripts/brand-assets.py <path to ironvoltbranding>`. Rules the brand files don't support are tagged “Recommended standard”. |
| `/booking` | Redirect to the request form on `/contact#request`, kept for old links |
| `/servicearea` | Redirect to `/service-area/`, kept for old links |
| `/review` | Redirect to the Google review form (hand-written, not generated) |

The old single-page anchors (`/services#panels`, `#ev`, `#repairs`…) still land on the
matching row of the services hub.

### Common edits

- **Phone, email, hours, license:** `src/site.mjs`, then build.
- **A service's copy:** its entry in `src/data/services.mjs`. A page renders only the
  blocks its entry provides (signs, options, table, gallery, safety, FAQ…), so services
  don't all look the same. Section backgrounds alternate automatically.
- **A new town page:** add an entry to `src/data/areas.mjs` and a `slug` to that town in
  `regions` in `src/site.mjs`. A town page has to say something true about that town
  that isn't true of the next one; if the copy would still read correctly with the name
  swapped, don't publish it.
- **A new photo:** add it under `images/`, give it a key in `scripts/optimize-images.py`,
  run `npm run images`, then use `picture('key', { alt: '…' })`. The build refuses an
  image without alt text.

## Content rules

**Location.** The company is *based in* Spring, TX; its *service area* is Greater Houston.
Keep the two apart: say "Greater Houston" wherever the site talks about who we serve
(headings, titles, descriptions), and "based in Spring, TX" only where it talks about
where the company is, which is only on the About page. Never "Spring and Greater
Houston". Spring still has its own town page, like the other towns.

The business is new (founded January 2026); the lead electrician's 26 years of field
experience is not. Always say both, and never let "26 years" read as the age of the
company.

Nothing is published that the business hasn't supplied or that isn't general, verifiable
electrical practice: no invented review counts, ratings, awards, statistics, customer
names or prices. The only prices on the site are the recessed-lighting figures the
business provided. Structured data carries no ratings.

Copy is American English, direct, and specific. "Written estimate before work starts" is
a claim; "unmatched quality" is not.

## Design system

The `/branding` page is the source of truth; the site follows it. Everything is a custom
property at the top of `css/styles.css`, organized in cascade layers (`reset, tokens,
base, layout, components, utilities`). Components use semantic tokens
(`--color-text-muted`, `--color-accent`), never raw palette values.

**Color.** The website palette is the brand standard: Night Navy `#060E1A` and Website
Gold `#E8A020`, with shades of the same navy for depth (`#04090F` utility bar, footer and
fact rows; `#0E1A2C` closing band). The page is warm cream `#FAF8F5` with stone `#F2EFE9`
alternate bands. Gold marks action (buttons, link underlines); red
`#C62828` marks emergency only. Links on light are navy, underlined in gold; where gold
has to be text on light, use `--gold-600` (`#8A5B0D`, 5.9:1). Dark sections are
`.surface-dark`, which re-points the text, border and accent tokens, so components don't
need dark variants. The logo artwork uses a lighter navy (`#19214C`) and a yellower gold
(`#EBC81A`); it is the logo that is off and is to be recolored, not the site.

**Type.** Archivo only, self-hosted as one variable file (weights 400–900, widths
75–100%). Headings are bold (700) at 88% width in sentence case, tight tracking. Buttons
and links are sentence case too. Only small data labels (fact rows, table headers, menu
groups) are condensed capitals, echoing the logo's lettering. Body copy is regular width. The tagline is set upright, never italic, and is never a page
headline.

**Space and shape.** 4px spacing scale, fluid section spacing, one column gap
(`--split-gap`) for every two-column layout. Corners are 2px. Content is separated with
rules, not shadows; shadows are only for things that float (menu, mobile bar). No
gradients, no rounded cards, no cards inside cards.

**Restraint.** A section opens with its heading and at most one short line under it: no
labels or eyebrows above headings, no big-number stats bands, no numbering unless the
order matters (job steps), and each message said once per page. These are the patterns
that make a site read as a template; keep them out.

**Breakpoints.** 30em, 45em, 60em and 75em (480, 720, 960, 1200px). Nothing else.

**Motion.** Hover changes color or an underline; arrows nudge 3px; the mega menu fades in.
No scroll animations, carousels or tickers. Everything is disabled under
`prefers-reduced-motion`, and nothing depends on it.

### Components

Named for what they do. There is deliberately no generic "card".

| Component | Use |
|---|---|
| `.utility-bar` | License number, office hours, link to the 24/7 emergency page. |
| `.site-header`, `.site-nav`, `.mega` | Header with the phone number and Request service at every width. The services menu is a full-width panel: residential (two columns), commercial, and an emergency column with the phone. Below 1200px the nav is a drawer. |
| `.site-footer` | Logo, tagline and contact block; four link columns; a legal floor with the license, the TDLR consumer notice, legal links and social links. |
| `.section-head` | Heading and an optional short line under it. `--row` puts one link at the far end of the heading row. |
| `.hero` | Home only. Headline, two actions and a real job photo bleeding to the right edge, with `.facts` on a darker floor. |
| `.facts` | Label/value pairs in ruled columns (`factList()`; `credentialFacts` for license, coverage, estimates, emergency line). |
| `.page-header` | Inner pages: breadcrumbs, h1, lead, actions; optional photo bleeding right (`image`), a mark (`media`) and a facts floor (`facts`). Variants `--portrait`, `--compact`, `--emergency`. |
| `.segments`, `.link-list` | Home services: residential and commercial side by side, each a photo, a short intro and a ruled list of links. |
| `.company`, `.profile` | Home company band: a short statement beside the company profile (founded, experience, license, service area) in ruled rows. |
| `.service-directory` | Services hub: name, summary, scope, link. |
| `.service-index` | A ruled list of services with a one-line summary (town pages, 404). |
| `.credential-list` | About page: licensed, insured, bonded, code compliant. |
| `.emergency-strip` | One band: what counts as an emergency, the red call button, a link to the emergency page. |
| `.process` | Job steps (`<ol>`), each under a heavy rule and labeled "Step 1" and so on. |
| `.options` | Two-way comparison. |
| `.callout` | Safety information: a left rule (red for `--emergency`), a heading, text or a list. |
| `.rule-list` | The only bullet-list style: heavy rule on top, hairline rows, no markers. `--columns`, `--emergency`. |
| `.data-table` | Tables (generator sizing). |
| `.gallery` | Real job photos, plain grid. |
| `.focus-list` | Three short points under heavy rules (town pages). |
| `.town-links`, `.region-grid` | Service area. Town links come from `townLinks()` and are in the same order everywhere. |
| `.faq` | Native `<details name>`: an exclusive accordion without JavaScript. |
| `.cta-band` | Page close on raised navy: reason on the left, Request service then Call on the right. |
| `.form-panel`, `.field`, `.form-more` | The request form. Optional fields live in a disclosure. |
| `.mobile-actions` | Call / Request bar on phones; call only on `/contact`, where the form already is. |
| `.button` | `--primary`, `--outline`, `--outline-inverse`, `--emergency`; `--lg`, `--block`. Minimum 48px tall. |

## Free estimate policy

The policy lives on `/contact#estimate-policy` (`src/pages/contact.mjs`), with its
wording in one place there. Everything else links to it through `site.estimatePolicyHref`:
the notice above the request form's Send button, the shared "How do estimates work?"
answer (`estimateFaq` in `src/components.mjs`, used on the home page and every town
page), the inspections page and the footer.

Don't describe estimates as free anywhere without that qualification: write "may be
complimentary" or "may be available" for standard work, and say that insurance, real
estate, inspection and other third-party pricing needs a paid professional evaluation.

## Behaviour

- **Mobile action bar** appears only after the page header's own buttons scroll away,
  hides while the footer is on screen and while someone is typing in a form, and pads the
  page so it never covers content.
- **Request form** (on `/contact`; every "Request service" button links to
  `site.requestHref`) posts to the booking endpoint. Required: name, a 10-digit phone number,
  the street address, the service and a description of at least 10 characters; email
  is optional but checked if given. These are the booking server's rules
  (`lib/booking-fields.js` in ironvolt-server) with the same messages, so change both
  together. It sends `name`, plus `firstName`/`lastName` for the older server. It
  carries `novalidate`; `js/form.js` is the only browser-side validation, with
  messages tied to fields through `aria-describedby` and `aria-invalid`, and a summary
  in a `role="alert"` region. reCAPTCHA v3 loads on first interaction with the form,
  not on page load; its badge is hidden because the required notice is printed under
  the submit button.
- **Reviews** use the existing Common Ninja widget (Google reviews). Its script loads when
  the section nears the viewport. If the widget hasn't drawn anything after ten seconds,
  the reserved space collapses to a link to the Google profile.
- **Rosie chat widget** fixes itself bottom-right over the mobile action bar. The element
  that carries the fixed position is inside the widget's shadow root, so `js/main.js`
  reaches in and moves it up on phones. A plain CSS rule on `<rosie-widget>` does nothing.

## Accessibility

Skip link; one `<h1>` per page and no skipped heading levels; landmarks for everything;
one visible `:focus-visible` style; disclosure buttons with `aria-expanded`; Escape
closes menus and returns focus; touch targets at least 44px; every text color clears
WCAG AA on its background; meaningful alt text on every photo (the build enforces it);
reduced motion respected.

## SEO

**Metadata.** Every page has its own title and description. Titles lead with what
people search for and name the area: `<Service> in Greater Houston | Iron Volt Electric`,
`Electrician in <Town>, TX | Iron Volt Electric`. Keep titles under about 70 characters
and descriptions at 160 or fewer; check new pages before publishing. Canonical URLs,
`robots` with `max-image-preview:large`, Open Graph and Twitter cards (with image alt)
come from `layout.mjs`. Pages with `noindex: true` (404, `/branding`) carry no canonical
and stay out of the sitemap; the redirect pages are `noindex` too.

**One page per search intent.** Each service has one page and each core town has one
page, and they link to each other. Don't add a page that would compete with an existing
one (a "panel replacement" page next to `/services/panel-upgrades`), and don't add
town × service pages: they would be the same page with the name swapped.

**Structured data** (`src/schema.mjs`), linked by `@id`:
- `Electrician` (`/#business`, a LocalBusiness and so an Organization) on every page:
  license credential, office hours, a 24/7 emergency `ContactPoint`, counties and towns
  served, an `OfferCatalog` pointing at every service page, profiles. The street address
  is not published (service-area business), matching the Google Business Profile.
- `WebSite` (`/#website`) on the home page.
- `Service` on every service page (`<url>#service`) and on every town page.
- `BreadcrumbList` on inner pages, `FAQPage` where the page shows FAQs.

No ratings, review counts or prices in structured data.

**Sitemap.** `<lastmod>` is when a page's content last changed, tracked by hash in
`scripts/lastmod.json`, not the build date. Each URL lists its photos for image search.

**Request links.** A service page's "Request service" buttons go to
`site.requestHrefFor(formValue)`, e.g. `/contact?service=res-ev#request`, and `js/form.js`
picks that service in the form. `formValue` must be an option value in the form.

**Speed.** The chat widget loads on first interaction or a few seconds after the page
has loaded (`<template data-deferred-script>` in `layout.mjs`, loaded by `js/main.js`),
not during first paint.

## Images

Photos are job photos supplied by the business. Keep the sources at full resolution: the
site's photos were once replaced by 900px copies, and the originals (1,300 to 2,240px)
were restored from the repository history in December 2026. Don't downsize a source;
the script makes the small versions. `scripts/optimize-images.py` writes WebP copies at
480, 800, 1200 and 1600px (never wider than the source) to `images/opt/` plus a manifest
the build reads, so
every image is a `<picture>` with `srcset`, `sizes`, `width` and `height`. Only the
first-screen image loads eagerly. `images/og-iron-volt-electric.jpg` is the social share
card, cropped from the standby generator job.

Two rules for photos:

- **No faces.** The hero photo (`panel-test-hands`) is a crop of `images/Untitled-4.jpg`
  (1477×1969) that keeps the hands, meter and panel; the face is at the bottom left, outside the crop. Crops are defined in the image script, which
  writes a cropped JPEG fallback too, so the uncropped original is never served.
- **Nothing staged or edited.** No mock-ups or stock photos, including on social cards.
  The mocked-up van photo and the unused stock and collage images have been deleted
  from the repository so they can't be picked up again.

## Third-party services

- Common Ninja reviews embed (`/`, `/reviews`)
- Rosie chat widget (every page, deferred until interaction or shortly after load)
- reCAPTCHA v3 (`/contact`, on interaction)
- Booking endpoint: `https://ironvolt.omnemarchy.online/booking`
