/* ============================================================
   COMPONENTS
   Blocks shared by more than one page. Page-specific markup
   lives with the page; if something is used once, it isn't here.
   ============================================================ */

import { html, esc, icon, picture } from './lib/html.mjs';
import { site } from './site.mjs';
import { areas } from './data/areas.mjs';

/* ------------------------------------------------------------
   PAGE HEADER
   Navy. Breadcrumbs, eyebrow, title, lead and the page's two
   actions. With `image`, a job photo bleeds off the right edge
   on wide screens (the same composition as the home hero); with
   `media`, a brand mark sits in the right column; with `facts`,
   a row of label/value pairs runs along the foot.
   variant: 'compact' | 'emergency'
   ------------------------------------------------------------ */
export function pageHeader({ crumbs, eyebrow, title, lead, actions = true, image, media, portrait = false, facts, variant, children = '', requestHref = site.requestHref }) {
  const classes = ['page-header', 'surface-dark'];
  if (image) classes.push('page-header--media');
  if (media) classes.push('page-header--mark');
  if (portrait) classes.push('page-header--portrait');
  if (variant) classes.push(`page-header--${variant}`);

  return html`<section class="${classes.join(' ')}" aria-labelledby="page-title">
  ${image && html`<div class="page-header__photo">${picture(image.key, { alt: image.alt, eager: true, priority: true, sizes: '(min-width: 60em) 42vw, 100vw' })}</div>`}
  <div class="container page-header__inner">
    ${crumbs && breadcrumbs(crumbs)}
    <div class="page-header__grid">
      <div class="page-header__content">
        ${eyebrow && html`<p class="eyebrow${variant === 'emergency' ? ' eyebrow--emergency' : ''}">${eyebrow}</p>`}
        <h1 id="page-title">${title}</h1>
        ${lead && html`<p class="page-header__lead">${lead}</p>`}
        ${children}
        ${actions === true && html`<div class="button-row button-row--stack-sm">
          <a class="button button--primary button--lg" href="${requestHref}">Request service</a>
          <a class="button button--outline-inverse button--lg tnum" href="${site.phoneHref}">${icon('phone')}Call ${site.phone}</a>
        </div>`}
        ${typeof actions === 'string' && actions}
      </div>
      ${media && html`<div class="page-header__mark">${media}</div>`}
    </div>
  </div>
  ${facts && html`<div class="page-header__facts">
    <div class="container">${factList(facts)}</div>
  </div>`}
</section>`;
}

/** Label/value pairs in ruled columns (hero, page headers). */
export function factList(facts) {
  return html`<dl class="facts" style="--facts:${Math.min(facts.length, 4)}">
  ${facts.map(([label, value]) => html`<div><dt>${label}</dt><dd>${value}</dd></div>`)}
</dl>`;
}

export function breadcrumbs(crumbs) {
  return html`<nav class="breadcrumbs" aria-label="Breadcrumb">
  <ol>
    ${crumbs.map((c, i) => i === crumbs.length - 1
      ? html`<li><span aria-current="page">${c.name}</span></li>`
      : html`<li><a href="${c.href}">${c.name}</a></li>`)}
  </ol>
</nav>`;
}

/* ------------------------------------------------------------
   CREDENTIALS
   The four facts a customer checks before calling. Set along
   the foot of the home hero.
   ------------------------------------------------------------ */
export const credentialFacts = [
  ['Texas license', html`<a href="${site.license.verifyUrl}" target="_blank" rel="noopener noreferrer">${site.license.short}<span class="visually-hidden"> (verify with TDLR, opens in a new tab)</span></a>`],
  ['Coverage', 'Licensed, bonded and insured'],
  ['Estimates', 'In writing, before work starts'],
  ['Emergency line', 'Answered 24 hours a day'],
];

/* ------------------------------------------------------------
   PROCESS
   ------------------------------------------------------------ */
export function processList(steps, { headingLevel = 3 } = {}) {
  const h = `h${headingLevel}`;
  return html`<ol class="process process--${Math.min(steps.length, 4)}">
  ${steps.map((s) => html`<li class="process__step"><${h}>${s.title}</${h}><p>${s.body}</p></li>`)}
</ol>`;
}

/* ------------------------------------------------------------
   FAQ
   ------------------------------------------------------------ */
export function faqList(items, name = 'faq') {
  return html`<div class="faq">
  ${items.map((f, i) => html`<details class="faq__item" name="${name}"${i === 0 ? ' open' : ''}>
    <summary class="faq__question">${f.q}<span class="faq__marker" aria-hidden="true"></span></summary>
    <div class="faq__answer"><p>${f.a}</p></div>
  </details>`)}
</div>`;
}

export function faqSection({ id = 'faq', heading = 'Questions we get asked', intro, items, alt = true, eyebrow = 'FAQ' }) {
  return html`<section class="section${alt ? ' section--alt' : ''}" id="${id}" aria-labelledby="${id}-title">
  <div class="container faq-layout">
    <header class="faq-layout__head">
      ${eyebrow && html`<p class="eyebrow">${eyebrow}</p>`}
      <h2 id="${id}-title">${heading}</h2>
      ${intro && html`<p class="note">${intro}</p>`}
    </header>
    ${faqList(items, id)}
  </div>
</section>`;
}

/* ------------------------------------------------------------
   EMERGENCY PANEL
   ------------------------------------------------------------ */
/* ------------------------------------------------------------
   "How do estimates work?"
   One answer, used by the home page and every town page, so the
   estimate wording can't drift from the free estimate policy.
   ------------------------------------------------------------ */
export const estimateFaq = {
  q: 'How do estimates work?',
  a: `For standard electrical work, a complimentary estimate may be available: a technician looks at the job in person and gives you a written price before anything starts, with no obligation. We don’t quote over the phone, because an accurate number needs someone to see the job. Pricing for an insurance claim, a property sale, a failed inspection or another third party needs a paid professional evaluation instead. <a href="${site.estimatePolicyHref}">Our free estimate policy</a> explains the difference.`,
};

export const hazards = [
  'Sparks or arcing from an outlet, switch or panel',
  'A burning or hot-plastic smell',
  'An outlet, switch or panel that’s hot to the touch',
  'Power out to part of the house',
  'A breaker that trips every time it’s reset',
  'Storm or tree damage to the wiring on your house',
];

/* An open section, set like the rest of the site: heading and one
   action on the left, the list on the right. Red is used once, on
   the call button and the rule above the list; nothing is boxed. */
export function emergencyPanel({ id, alt = false } = {}) {
  return html`<section class="section emergency${alt ? ' section--alt' : ''}"${id ? ` id="${id}"` : ''} aria-labelledby="emergency-title">
  <div class="container split">
    <div class="emergency__intro">
      <p class="eyebrow eyebrow--emergency">24/7 emergency line</p>
      <h2 id="emergency-title">Electrical emergency?</h2>
      <p class="section-intro">Call right away if you notice any of these. The line is answered 24 hours a day. If there is smoke or fire, get everyone out and call 911 first.</p>
      <div class="button-row button-row--stack-sm">
        <a class="button button--emergency button--lg" href="${site.phoneHref}">${icon('phone')}Call ${site.phone}</a>
      </div>
      <p class="emergency__more"><a class="link-arrow" href="/services/emergency#wait-title">What to do while you wait ${icon('arrow')}</a></p>
    </div>
    <ul class="rule-list rule-list--columns rule-list--emergency">
      ${hazards.map((h) => html`<li>${h}</li>`)}
    </ul>
  </div>
</section>`;
}

/* ------------------------------------------------------------
   CTA BAND
   ------------------------------------------------------------ */
export function ctaBand({ heading, body, emergency = false, email = false, requestHref = site.requestHref } = {}) {
  // Reason on the left; the two ways to act on the right, the same
  // pair as the page header. An emergency page offers the call only.
  const call = html`<a class="button ${emergency ? 'button--emergency' : 'button--outline-inverse'} button--lg tnum" href="${site.phoneHref}">${icon('phone')}Call ${site.phone}</a>`;
  const first = emergency
    ? ''
    : email
      ? html`<a class="button button--primary button--lg" href="mailto:${site.email}">${icon('mail')}Email us</a>`
      : html`<a class="button button--primary button--lg" href="${requestHref}">Request service</a>`;
  return html`<section class="cta-band surface-dark${emergency ? ' cta-band--emergency' : ''}" aria-labelledby="cta-title">
  <div class="container cta-band__inner">
    <div class="cta-band__body">
      <h2 id="cta-title">${heading}</h2>
      ${body && html`<p>${body}</p>`}
    </div>
    <div class="button-row button-row--stack-sm cta-band__actions">
      ${first}
      ${call}
    </div>
  </div>
</section>`;
}

/* ------------------------------------------------------------
   REVIEWS
   The Common Ninja widget shows the business's Google reviews.
   Its script is attached by main.js when the section comes near
   the viewport, so it costs nothing on first paint.
   ------------------------------------------------------------ */
export function reviewsEmbed() {
  return html`<div class="reviews__embed" data-lazy-embed="https://cdn.commoninja.com/sdk/latest/commonninja.js">
  <div class="commonninja_component ${site.embeds.commonNinjaReviews}"></div>
  <p class="reviews__more"><a class="link-arrow" href="https://g.page/r/CXlaNGHGERuGEBM" target="_blank" rel="noopener noreferrer">Read all our reviews on Google ${icon('external')}<span class="visually-hidden"> (opens in a new tab)</span></a></p>
</div>`;
}

export function profileLinks({ inline = false } = {}) {
  if (inline) {
    const l = (name) => html`<a href="${site.social.find((s) => s.name === name).href}" target="_blank" rel="noopener noreferrer">${name}<span class="visually-hidden"> (opens in a new tab)</span></a>`;
    return html`${l('Yelp')}, ${l('Nextdoor')} and ${l('Facebook')}`;
  }
  const links = [
    { label: 'Leave a Google review', href: site.reviewUrl },
    { label: 'Yelp', href: site.social.find((s) => s.name === 'Yelp').href },
    { label: 'Nextdoor', href: site.social.find((s) => s.name === 'Nextdoor').href },
    { label: 'Facebook', href: site.social.find((s) => s.name === 'Facebook').href },
  ];
  return html`<ul class="profile-links">
  ${links.map((l) => html`<li><a href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label}${icon('external')}<span class="visually-hidden"> (opens in a new tab)</span></a></li>`)}
</ul>`;
}

/* ------------------------------------------------------------
   TOWN LINKS
   ------------------------------------------------------------ */
export function townLinks(currentSlug) {
  return html`<ul class="town-links">
  ${areas.map((a) => html`<li><a href="/service-area/${a.slug}"${a.slug === currentSlug ? ' aria-current="page"' : ''}>${a.name}${icon('arrow')}</a></li>`)}
  <li><a href="/service-area/">All areas${icon('arrow')}</a></li>
</ul>`;
}

/* ------------------------------------------------------------
   SERVICE INDEX
   ------------------------------------------------------------ */
export function serviceIndex(services, { columns = false } = {}) {
  return html`<ul class="service-index${columns ? ' service-index--columns' : ''}">
  ${services.map((s) => html`<li class="service-index__item">
    <a class="service-index__link" href="/services/${s.slug}">
      <span class="service-index__name">${s.name}</span>
      <span class="service-index__desc">${s.summary}</span>
      ${icon('arrow')}
    </a>
  </li>`)}
</ul>`;
}

/* ------------------------------------------------------------
   REQUEST FORM
   The service request form on /contact. Only what we
   need to call someone back is shown; scheduling preferences
   are optional and tucked into a disclosure. The required fields
   and their rules are the booking server's (lib/booking-fields.js
   in ironvolt-server); js/form.js checks the same ones first.
   ------------------------------------------------------------ */
export function requestForm({ id = 'request', headingId } = {}) {
  const f = (name) => `${id}-${name}`;
  const err = (name) => html`<p class="field__error" id="${f(name)}-error"></p>`;

  return html`<div class="request" data-request>
  <div class="form-success" data-form-success hidden tabindex="-1">
    ${icon('check')}
    <h2>Request received</h2>
    <p>We’ll call you within 24 hours to confirm the details and arrange a visit. If it’s urgent, call <a href="${site.phoneHref}" class="tnum">${site.phone}</a> rather than waiting on us.</p>
    <p data-form-success-copy hidden></p>
    <a class="button button--outline" href="/">Back to home</a>
  </div>

  <form class="form-grid" data-request-form method="POST" action="${site.embeds.bookingEndpoint}" novalidate${headingId ? ` aria-labelledby="${headingId}"` : ''}>
    <div class="hp-field" aria-hidden="true">
      <label for="${f('website')}">Website</label>
      <input type="text" id="${f('website')}" name="website" tabindex="-1" autocomplete="off">
    </div>

    <div class="form-alert" data-form-alert role="alert">
      ${icon('alert')}<span data-form-alert-text></span>
    </div>

    <div class="form-grid form-grid--2">
      <div class="field field--full">
        <label class="field__label" for="${f('name')}">Name <span class="req" aria-hidden="true">*</span></label>
        <input class="field__control" type="text" id="${f('name')}" name="name" required maxlength="200" autocomplete="name" aria-describedby="${f('name')}-error">
        ${err('name')}
      </div>
      <div class="field">
        <label class="field__label" for="${f('phone')}">Phone <span class="req" aria-hidden="true">*</span></label>
        <input class="field__control" type="tel" id="${f('phone')}" name="phone" required maxlength="40" autocomplete="tel" inputmode="tel" aria-describedby="${f('phone')}-error">
        ${err('phone')}
      </div>
      <div class="field">
        <label class="field__label" for="${f('email')}">Email <span class="opt">(optional)</span></label>
        <input class="field__control" type="email" id="${f('email')}" name="email" maxlength="200" autocomplete="email" aria-describedby="${f('email')}-error">
        ${err('email')}
      </div>
      <div class="field field--full">
        <label class="field__label" for="${f('address')}">Address where the work is needed <span class="req" aria-hidden="true">*</span></label>
        <input class="field__control" type="text" id="${f('address')}" name="address" required maxlength="300" autocomplete="street-address" aria-describedby="${f('address')}-error">
        ${err('address')}
      </div>
      <div class="field">
        <label class="field__label" for="${f('serviceType')}">What do you need? <span class="req" aria-hidden="true">*</span></label>
        <select class="field__control" id="${f('serviceType')}" name="serviceType" required aria-describedby="${f('serviceType')}-error">
          <option value="">Choose a service</option>
          <optgroup label="Residential">
            <option value="res-repairs">Electrical repair</option>
            <option value="res-panel">Panel or breaker upgrade</option>
            <option value="res-wiring">Wiring repair or rewiring</option>
            <option value="res-ev">EV charger installation</option>
            <option value="res-lighting">Lighting</option>
            <option value="res-generator">Generator</option>
            <option value="res-surge">Surge protection</option>
            <option value="res-outlets">Outlets and switches</option>
            <option value="res-fan">Ceiling fan</option>
            <option value="res-circuit">Dedicated circuit</option>
          </optgroup>
          <optgroup label="Commercial">
            <option value="com-repairs">Commercial repair</option>
            <option value="com-lighting">Commercial lighting</option>
            <option value="com-panel">Commercial panel or service upgrade</option>
            <option value="com-buildout">Tenant build-out</option>
            <option value="com-equipment">Equipment hookup</option>
            <option value="com-code">Inspection or code corrections</option>
          </optgroup>
          <option value="other">Something else, or not sure</option>
        </select>
        ${err('serviceType')}
      </div>
      <div class="field">
        <label class="field__label" for="${f('urgency')}">How soon? <span class="opt">(optional)</span></label>
        <select class="field__control" id="${f('urgency')}" name="urgency">
          <option value="">Choose one</option>
          <option value="emergency">Today, it’s urgent (please call too)</option>
          <option value="urgent">Within a day or two</option>
          <option value="normal">Within the week</option>
          <option value="flexible">Whenever suits</option>
        </select>
      </div>
      <div class="field field--full">
        <label class="field__label" for="${f('description')}">What’s going on? <span class="req" aria-hidden="true">*</span></label>
        <textarea class="field__control" id="${f('description')}" name="description" rows="4" required maxlength="2000" aria-describedby="${f('description')}-hint ${f('description')}-error"></textarea>
        <p class="field__hint" id="${f('description')}-hint">A sentence or two is plenty: what’s happening, and where in the property.</p>
        ${err('description')}
      </div>
    </div>

    <details class="form-more">
      <summary><span>Add a preferred date and details <span class="opt">(optional)</span></span>${icon('chevron')}</summary>
      <div class="form-more__body form-grid form-grid--2">
        <div class="field">
          <label class="field__label" for="${f('preferredDate')}">Preferred date</label>
          <input class="field__control" type="date" id="${f('preferredDate')}" name="preferredDate">
        </div>
        <div class="field">
          <label class="field__label" for="${f('preferredTime')}">Preferred time</label>
          <select class="field__control" id="${f('preferredTime')}" name="preferredTime">
            <option value="">Any time</option>
            <option value="8am-10am">8am to 10am</option>
            <option value="10am-12pm">10am to 12pm</option>
            <option value="12pm-2pm">12pm to 2pm</option>
            <option value="2pm-4pm">2pm to 4pm</option>
            <option value="4pm-6pm">4pm to 6pm</option>
          </select>
        </div>
        <div class="field">
          <label class="field__label" for="${f('altDate')}">Second choice of date</label>
          <input class="field__control" type="date" id="${f('altDate')}" name="altDate">
        </div>
        <div class="field">
          <label class="field__label" for="${f('propertyType')}">Property type</label>
          <select class="field__control" id="${f('propertyType')}" name="propertyType">
            <option value="">Choose one</option>
            <option value="residential-house">House</option>
            <option value="residential-apartment">Apartment or condo</option>
            <option value="commercial-office">Office</option>
            <option value="commercial-retail">Retail</option>
            <option value="commercial-warehouse">Warehouse or industrial</option>
            <option value="commercial-restaurant">Restaurant or food service</option>
            <option value="other">Something else</option>
          </select>
        </div>
        <div class="field field--full">
          <label class="field__label" for="${f('notes')}">Anything else we should know?</label>
          <textarea class="field__control" id="${f('notes')}" name="notes" rows="2" maxlength="1000" placeholder="Gate code, where to park, dogs in the yard"></textarea>
        </div>
      </div>
    </details>

    <div class="form-actions">
      <!-- Before the button, so it is read before sending, not after. -->
      <p class="form-policy">Estimates for standard electrical work may be complimentary. Requests for insurance, real estate, failed inspections or other third-party purposes need a paid professional evaluation, with any fee agreed before we start. <a href="${site.estimatePolicyHref}">Free estimate policy</a></p>
      <button type="submit" class="button button--primary button--lg button--block">
        <span class="spinner" aria-hidden="true" hidden></span>
        <span data-button-label>Send request</span>
      </button>
      <p class="form-note">By sending this you agree we can contact you about it. We reply within 24 hours; for an emergency, call instead. Protected by reCAPTCHA: Google’s <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">terms</a> apply.</p>
    </div>
  </form>
</div>`;
}

/** Script tags a page with a request form needs. */
export const formScripts = (assets) => [`<script src="${assets.form}" defer></script>`];

export { esc };
