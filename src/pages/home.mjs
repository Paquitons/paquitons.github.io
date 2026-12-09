/* ============================================================
   HOME
   Ordered by the questions someone asks before calling an
   electrician: who are you, where do you work, what do you do,
   how do I reach you, why should I trust you.
   ============================================================ */

import { html, icon, picture } from '../lib/html.mjs';
import { site } from '../site.mjs';
import { serviceBySlug } from '../data/services.mjs';
import {
  credentialFacts, factList, processList, faqSection, ctaBand, emergencyPanel,
  reviewsEmbed, profileLinks, townLinks, estimateFaq,
} from '../components.mjs';
import { faqSchema, websiteSchema } from '../schema.mjs';

const faq = [
  { q: 'Are you licensed and insured to work in Texas?', a: `Yes. We hold ${site.license.full} and carry general liability insurance and workers’ compensation. You can verify the license at any time through the <a href="${site.license.verifyUrl}" target="_blank" rel="noopener noreferrer">Texas Department of Licensing and Regulation</a>. We provide proof of insurance before any work begins.` },
  estimateFaq,
  { q: 'How quickly can you respond to an emergency?', a: `Our line at ${site.phone} is answered 24/7. Sparks, burning smells, complete power loss and breakers that trip repeatedly are prioritized and dispatched as fast as we can get there. <a href="/services/emergency">What counts as an electrical emergency</a>.` },
  { q: 'Do you pull permits?', a: 'Yes. Panel upgrades, new circuits, generator installs and major rewiring normally need permits and inspections, and we handle that as part of the job. Be wary of any electrician offering to skip the permit: unpermitted work can void your homeowner’s insurance and cause problems when you sell.' },
  { q: 'Do I need a panel upgrade?', a: 'Signs point that way if breakers trip often, lights dim when an appliance starts, you have a 100A panel in a modern house, you want to add an EV charger or large appliance, or the panel is 25 years old or more. We’ll assess it and give you an honest answer. Not every house needs one, and we’ll say so if yours doesn’t. <a href="/services/panel-upgrades">More on panel upgrades</a>.' },
  { q: 'Which areas do you serve?', a: 'All of Greater Houston: The Woodlands and Conroe to the north; Spring, Tomball, Cypress and Klein to the northwest; Humble, Kingwood and Atascocita to the northeast; Katy and Cinco Ranch to the west; plus Houston itself, Memorial, Bellaire, Sugar Land and the communities in between. See the <a href="/service-area/">full service area</a>, or call to check your address.' },
];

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
  { title: 'Tell us what’s going on', body: 'Call, text or send a request. We call back within 24 hours to confirm the address and arrange a visit. Emergencies are answered around the clock.' },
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
      <p class="hero__tagline">Wired right. <span>Done right.</span></p>
      <h1 id="hero-title">Residential and commercial electrical services across Greater Houston</h1>
      <p class="hero__lead">Repairs, panel upgrades, EV chargers, generators and commercial build-outs from a licensed Texas electrical contractor. Permitted where required, and priced in writing before work begins.</p>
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
    <header class="section-head section-head--split">
      <div>
        <p class="eyebrow">Services</p>
        <h2 id="services-title">Electrical work for homes and businesses</h2>
      </div>
      <div class="section-head__aside">
        <p>Every job is done to the National Electrical Code by a licensed contractor, permitted where it needs to be, and priced in writing first.</p>
        <a class="link-arrow" href="/services/">All services ${icon('arrow')}</a>
      </div>
    </header>

    <div class="segments">
      <article class="segment" aria-labelledby="residential-title">
        <a class="segment__media" href="/services/#residential" tabindex="-1" aria-hidden="true">
          ${picture('generator-brick-home', { alt: '', sizes: '(min-width: 60em) 45vw, 100vw' })}
        </a>
        <div class="segment__body">
          <p class="eyebrow">Residential</p>
          <h3 class="segment__title" id="residential-title"><a href="/services/#residential">For homeowners</a></h3>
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
          <p class="eyebrow">Commercial</p>
          <h3 class="segment__title" id="commercial-title"><a href="/services/commercial">For businesses and property managers</a></h3>
          <p>Retail, offices, warehouses and restaurants across ${site.counties}, with shutdowns planned around your hours.</p>
          <ul class="link-list">
            ${commercial.map(([label, href]) => html`<li><a href="${href}">${label}${icon('arrow')}</a></li>`)}
          </ul>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="process-title">
  <div class="container">
    <header class="section-head section-head--split">
      <div>
        <p class="eyebrow">How we work</p>
        <h2 id="process-title">What happens when you get in touch</h2>
      </div>
      <p class="section-head__aside">The same four steps on every job, from a single outlet to a commercial service. You know the price before we start, and you know what we did before we leave.</p>
    </header>
    ${processList(steps)}
  </div>
</section>

<section class="section surface-dark" aria-labelledby="company-title">
  <div class="container company">
    <div class="company__body">
      <p class="eyebrow">Company</p>
      <h2 id="company-title">A licensed local contractor, not a call center</h2>
      <p>${site.legalName} was founded in ${site.foundedLabel} by a licensed electrician with ${site.experience} of field experience in Houston homes, businesses, parks and community properties. We’re not a franchise, and we’re not a lead service passing your number along: the people you speak to are the people who do the work.</p>
      <a class="link-arrow" href="/about">About Iron Volt Electric ${icon('arrow')}</a>
    </div>
    <dl class="stats">
      <div><dt>Years of field experience behind the company, in Houston homes and businesses</dt><dd class="tnum">26</dd></div>
      <div><dt>The year Iron Volt Electric LLC was founded</dt><dd class="tnum">2026</dd></div>
      <div><dt>Counties served: Harris, Montgomery and Fort Bend</dt><dd class="tnum">3</dd></div>
      <div><dt>Emergency line, answered every day of the year</dt><dd class="tnum">24/7</dd></div>
    </dl>
  </div>
</section>

<section class="section" aria-labelledby="reviews-title">
  <div class="container">
    <header class="section-head section-head--split reviews__head">
      <div>
        <p class="eyebrow">Reviews</p>
        <h2 id="reviews-title">What customers say</h2>
      </div>
      <div class="section-head__aside">
        <p>Reviews left by customers on our Google Business Profile. We’re also on ${profileLinks({ inline: true })}.</p>
      </div>
    </header>
    ${reviewsEmbed()}
  </div>
</section>

${emergencyPanel({ alt: true })}

<section class="section" aria-labelledby="area-title">
  <div class="container split split--center">
    <div class="area-map">
      ${picture('service-area-map', { alt: 'Map of Greater Houston with pins marking the towns Iron Volt Electric covers, from Conroe in the north to Sugar Land in the southwest and Baytown in the east', sizes: '(min-width: 60em) 45vw, 100vw' })}
    </div>
    <div>
      <p class="eyebrow">Service area</p>
      <h2 id="area-title">Serving Greater Houston</h2>
      <p class="section-intro">From Conroe in the north to Sugar Land in the southwest and Baytown in the east, for homes and businesses in ${site.counties}.</p>
      <div class="mt-6">${townLinks()}</div>
    </div>
  </div>
</section>

${faqSection({ id: 'faq', items: faq })}

${ctaBand({
    heading: 'Tell us what’s going on',
    body: 'Call and describe the problem, or send a request online. A licensed electrician looks at the job and gives you a written price before any work starts.',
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
    schema: [websiteSchema(), faqSchema(faq)],
    main,
  };
}
