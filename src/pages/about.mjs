/* ============================================================
   ABOUT  /about
   ============================================================ */

import { html, icon } from '../lib/html.mjs';
import { site } from '../site.mjs';
import { pageHeader, ctaBand } from '../components.mjs';
import { breadcrumbSchema } from '../schema.mjs';

export function aboutPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'About' }];

  const main = html`
${pageHeader({
    crumbs,
    title: 'About Iron Volt Electric',
    lead: `A licensed electrical contractor serving Greater Houston, based in ${site.base}. A new company, built on ${site.experience} of field work.`,
    facts: [
      ['Founded', `January 12, 2026`],
      ['Field experience', `${site.experience}, residential and commercial`],
      ['Based in', site.base],
      ['License', `${site.license.short}, issued by TDLR`],
    ],
    image: { key: 'service-disconnect', alt: 'A meter and service disconnect installed on the exterior wall of a commercial building' },
    actions: false,
  })}

<section class="section" aria-labelledby="story-title">
  <div class="container split split--wide-end">
    <h2 id="story-title">Where the company came from</h2>
    <div class="prose">
      <p class="lead">Iron Volt Electric was founded on January 12, 2026, by a licensed electrician who had spent ${site.experience} working in Houston homes, businesses, parks and community properties.</p>
      <p>That career covered every kind of residential and commercial project: knob-and-tube and aluminum wiring, service upgrades, modern smart systems and storm damage. It is what the company is built on. The LLC is new; the experience behind it is not.</p>
      <p>“Iron” is durability. “Volt” is the electricity. Together they describe what we’re trying to deliver: work that lasts.</p>
      <p>Iron Volt Electric is a local contractor, not a call center or a franchise. We know the local codes, how these houses were built, and what the Houston climate does to an electrical system over twenty years.</p>
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="license-title">
  <div class="container split split--wide-end">
    <header>
      <h2 id="license-title">Licensed, bonded and insured</h2>
      <p class="section-intro">What we carry, and what it protects you against.</p>
      <p class="mt-6"><a class="button button--outline" href="${site.license.verifyUrl}" target="_blank" rel="noopener noreferrer">Verify our license with TDLR ${icon('external')}<span class="visually-hidden"> (opens in a new tab)</span></a></p>
    </header>
    <ul class="credential-list">
      <li><h3>Licensed</h3><p>${site.license.full}, issued and maintained by the ${site.license.issuer}. You can look it up at any time.</p></li>
      <li><h3>Insured</h3><p>General liability and workers’ compensation on every job, with proof provided before work starts.</p></li>
      <li><h3>Bonded</h3><p>A surety bond, for additional protection for customers.</p></li>
      <li><h3>Code compliant</h3><p>Work performed to the current National Electrical Code and local requirements, with permits pulled and inspections booked.</p></li>
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="guarantee-title">
  <div class="container">
    <header class="section-head"><h2 id="guarantee-title">Our guarantee</h2></header>
    <div class="options">
      <div class="options__item">
        <h3>If it isn’t right, we come back</h3>
        <p>If something isn’t right after we’ve finished, contact us and we return to fix it at no additional charge.</p>
      </div>
      <div class="options__item">
        <h3>It passes inspection</h3>
        <p>We pull the permits, book the inspections and make sure the job passes. If it doesn’t, we correct it.</p>
      </div>
    </div>
  </div>
</section>

${ctaBand({
    heading: 'Talk to a licensed electrician',
    body: 'Call or text, or send a request and we’ll call you back within 24 hours to arrange a visit.',
  })}
`;

  return {
    path: '/about',
    section: 'about',
    title: 'About Iron Volt Electric | Licensed Electrical Contractor',
    description: `Iron Volt Electric LLC: a licensed electrical contractor serving Greater Houston, based in Spring, TX, with ${site.experience} of field experience. TECL #41098.`,
    schema: [breadcrumbSchema(crumbs)],
    preload: 'service-disconnect',
    preloadSizes: '(min-width: 60em) 42vw, 100vw',
    main,
  };
}
