/* ============================================================
   HOME
   Ordered by the questions someone asks before calling an
   electrician: what do you do, what if it's urgent, what
   happens when I call, who are you, what do others say, do you
   cover my area. Each is answered once.
   ============================================================ */

import { html, icon, picture } from '../lib/html.mjs';
import { site } from '../site.mjs';
import { serviceBySlug } from '../data/services.mjs';
import {
  credentialFacts, factList, processList, ctaBand, emergencyStrip,
  reviewsEmbed, profileLinks, townLinks,
} from '../components.mjs';
import { websiteSchema } from '../schema.mjs';

const residential = ['electrical-repairs', 'panel-upgrades', 'rewiring', 'ev-chargers', 'lighting', 'generators', 'surge-protection', 'storm-damage', 'installations']
  .map((slug) => serviceBySlug[slug]);

/* What a business can hire us for, each pointing at the page that
   covers it. */
const commercial = [
  ['Tenant build-outs and finish-outs', '/services/commercial'],
  ['200A to 400A and three-phase service', '/services/commercial'],
  ['LED, warehouse and site lighting', '/services/commercial'],
  ['Kitchen, HVAC and machinery hookups', '/services/commercial'],
  ['Inspection prep and code corrections', '/services/inspections'],
  ['Emergency commercial repairs', '/services/emergency'],
];

/* How every job runs, start to finish. This is also the answer to
   "what happens after I send a request?" */
const steps = [
  { title: 'Call, text or send a request', body: 'Requests get a call back within 24 hours to confirm the address and arrange a visit. Emergencies are answered around the clock.' },
  { title: 'Assessment on site', body: 'A licensed electrician looks at the job in person. We don’t quote over the phone, because an accurate price needs someone to see the work.' },
  { title: 'A written price', body: `You get the scope and price in writing before anything starts, with no obligation to go ahead. <a href="${site.estimatePolicyHref}">How estimates work</a>.` },
  { title: 'Permitted, inspected, explained', body: 'Work is done to the National Electrical Code, with permits and inspections handled where required. We test, label and walk you through what changed.' },
];

export function homePage() {
  const main = html`
<section class="hero surface-dark" aria-labelledby="hero-title">
  <div class="hero__media">
    ${picture('panel-test-hands', {
      alt: 'An electrician’s hands testing wiring inside an exterior panel with a clamp meter',
      eager: true,
      priority: true,
      sizes: '(min-width: 60em) 42vw, 100vw',
    })}
  </div>
  <div class="container hero__inner">
    <div class="hero__content">
      <h1 id="hero-title">Residential and commercial electrical services across Greater Houston</h1>
      <p class="hero__lead">Repairs, panel upgrades, EV chargers, generators and commercial build-outs from a licensed Texas electrical contractor, with permits and inspections handled where the work requires them.</p>
      <div class="hero__actions button-row button-row--stack-sm">
        <a class="button button--primary button--lg" href="${site.requestHref}">Request service</a>
        <a class="button button--outline-inverse button--lg tnum" href="${site.phoneHref}">${icon('phone')}Call ${site.phone}</a>
      </div>
    </div>
  </div>
  <div class="hero__facts-wrap">
    <div class="container">${factList(credentialFacts)}</div>
  </div>
</section>

<section class="section" aria-labelledby="services-title">
  <div class="container">
    <header class="section-head section-head--row">
      <h2 id="services-title">Services</h2>
      <a class="link-arrow" href="/services/">View all services ${icon('arrow')}</a>
    </header>

    <div class="segments">
      <article class="segment" aria-labelledby="residential-title">
        <a class="segment__media" href="/services/#residential" tabindex="-1" aria-hidden="true">
          ${picture('generator-brick-home', { alt: '', sizes: '(min-width: 60em) 45vw, 100vw' })}
        </a>
        <div class="segment__body">
          <h3 class="segment__title" id="residential-title"><a href="/services/#residential">Residential</a></h3>
          <p>From a breaker that won’t stay on to a full service upgrade, standby generator or rewire.</p>
          <ul class="link-list link-list--2col">
            ${residential.map((s) => html`<li><a href="/services/${s.slug}">${s.name}${icon('arrow')}</a></li>`)}
          </ul>
        </div>
      </article>

      <article class="segment" aria-labelledby="commercial-title">
        <a class="segment__media" href="/services/commercial" tabindex="-1" aria-hidden="true">
          ${picture('service-rack', { alt: '', sizes: '(min-width: 60em) 45vw, 100vw' })}
        </a>
        <div class="segment__body">
          <h3 class="segment__title" id="commercial-title"><a href="/services/commercial">Commercial</a></h3>
          <p>Retail, offices, warehouses and restaurants, with shutdowns planned around your hours.</p>
          <ul class="link-list">
            ${commercial.map(([label, href]) => html`<li><a href="${href}">${label}${icon('arrow')}</a></li>`)}
          </ul>
        </div>
      </article>
    </div>
  </div>
</section>

${emergencyStrip()}

<section class="section" aria-labelledby="process-title">
  <div class="container">
    <header class="section-head">
      <h2 id="process-title">How a job runs</h2>
      <p>The same four steps on every job, from a single outlet to a commercial service.</p>
    </header>
    ${processList(steps)}
  </div>
</section>

<section class="section surface-dark" aria-labelledby="company-title">
  <div class="container company">
    <div class="company__body">
      <h2 id="company-title">About Iron Volt Electric</h2>
      <p>${site.legalName} was founded in ${site.foundedLabel} by a licensed electrician with ${site.experience} of field experience in Houston homes, businesses, parks and community properties. It is independent, not a franchise, and doesn’t sell leads: the people you speak to are the people who do the work.</p>
      <a class="link-arrow" href="/about">More about the company ${icon('arrow')}</a>
    </div>
    <dl class="profile">
      <div><dt>Founded</dt><dd>${site.foundedLabel}</dd></div>
      <div><dt>Field experience</dt><dd>${site.experience}, residential and commercial</dd></div>
      <div><dt>Texas license</dt><dd><a href="${site.license.verifyUrl}" target="_blank" rel="noopener noreferrer">${site.license.short}<span class="visually-hidden"> (verify with TDLR, opens in a new tab)</span></a>, issued by TDLR</dd></div>
      <div><dt>Service area</dt><dd>${site.counties}</dd></div>
    </dl>
  </div>
</section>

<section class="section" aria-labelledby="reviews-title">
  <div class="container">
    <header class="section-head">
      <h2 id="reviews-title">Customer reviews</h2>
      <p>From our Google Business Profile. We’re also on ${profileLinks({ inline: true })}.</p>
    </header>
    ${reviewsEmbed()}
  </div>
</section>

<section class="section section--alt" aria-labelledby="area-title">
  <div class="container split split--center">
    <div class="area-map">
      ${picture('service-area-map', { alt: 'Map of Greater Houston with pins marking the towns Iron Volt Electric covers, from Conroe in the north to Sugar Land in the southwest and Baytown in the east', sizes: '(min-width: 60em) 45vw, 100vw' })}
    </div>
    <div>
      <h2 id="area-title">Service area</h2>
      <p class="section-intro">Homes and businesses across Greater Houston, from Conroe in the north to Sugar Land in the southwest and Baytown in the east.</p>
      <div class="mt-6">${townLinks()}</div>
    </div>
  </div>
</section>

${ctaBand({
    heading: 'Talk to a licensed electrician',
    body: 'Call or text, or send a request and we’ll call you back within 24 hours to arrange a visit.',
  })}
`;

  return {
    path: '/',
    section: 'home',
    title: 'Licensed Electrician in Greater Houston | Iron Volt Electric',
    ogTitle: 'Iron Volt Electric | Licensed Electrician, Greater Houston',
    description: `Residential and commercial electrician serving Greater Houston. Repairs, panel replacement, EV chargers, generators. 24/7 emergency line: ${site.phone}.`,
    preload: 'panel-test-hands',
    preloadSizes: '(min-width: 60em) 42vw, 100vw',
    schema: [websiteSchema()],
    main,
  };
}
