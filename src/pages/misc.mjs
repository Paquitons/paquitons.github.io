/* ============================================================
   REVIEWS, PRIVACY, 404
   ============================================================ */

import { html, icon } from '../lib/html.mjs';
import { site } from '../site.mjs';
import { pageHeader, ctaBand, reviewsEmbed, profileLinks, serviceIndex } from '../components.mjs';
import { services } from '../data/services.mjs';
import { breadcrumbSchema } from '../schema.mjs';

/* ------------------------------------------------------------
   REVIEWS  /reviews
   ------------------------------------------------------------ */
export function reviewsPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Reviews' }];
  const main = html`
${pageHeader({
    crumbs,
    eyebrow: 'Reviews',
    title: 'Customer reviews',
    lead: 'Reviews left by customers on our Google Business Profile. If we’ve done work for you, we’d be grateful for yours.',
    actions: html`<div class="button-row button-row--stack-sm">
      <a class="button button--primary button--lg" href="${site.reviewUrl}" target="_blank" rel="noopener noreferrer">Leave a Google review ${icon('external')}</a>
    </div>`,
    variant: 'compact',
  })}

<section class="section" aria-labelledby="reviews-title">
  <div class="container">
    <header class="section-head section-head--split reviews__head">
      <h2 id="reviews-title">From Google</h2>
      <div class="section-head__aside">
        <p>You’ll also find us here:</p>
        ${profileLinks()}
      </div>
    </header>
    ${reviewsEmbed()}
  </div>
</section>

${ctaBand({
    heading: 'Ready to book?',
    body: 'Request an appointment online or call us. You get the price in writing before any work starts.',
  })}
`;
  return {
    path: '/reviews',
    section: 'reviews',
    title: 'Iron Volt Electric Reviews | Greater Houston Electrician',
    description: 'Read Google reviews from Iron Volt Electric customers across Greater Houston, or leave your own. Licensed electrical contractor, TECL #41098.',
    schema: [breadcrumbSchema(crumbs)],
    main,
  };
}

/* ------------------------------------------------------------
   PRIVACY  /privacy
   Policy text unchanged from the original page.
   ------------------------------------------------------------ */
export function privacyPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Privacy policy' }];
  const main = html`
${pageHeader({
    crumbs,
    title: 'Privacy policy',
    eyebrow: 'Legal',
    lead: 'What we collect, what we do with it, and what we never do with it.',
    actions: false,
    variant: 'compact',
  })}

<section class="section">
  <div class="container">
    <div class="prose prose--legal">
      <p class="note"><strong>Last updated:</strong> December 9, 2026</p>

      <p>${site.legalName} (“we,” “us,” or “our”) respects your privacy. This Privacy Policy explains what information we collect when you visit <a href="${site.url}">ironvoltelectric.com</a> or contact us, how we use it, and the steps we take to protect it.</p>

      <h2>Information we collect</h2>
      <p>We only collect information that you voluntarily provide to us through our website forms, phone calls, emails, or text messages. This may include:</p>
      <ul>
        <li>Your name</li>
        <li>Phone number</li>
        <li>Email address</li>
        <li>Property address</li>
        <li>Description of the electrical work you need</li>
        <li>Preferred scheduling dates and times</li>
      </ul>
      <p>We do not collect payment information through our website. Payment is handled separately at the time of service.</p>

      <h2>How we use your information</h2>
      <p>We use the information you provide solely for the purpose of:</p>
      <ul>
        <li>Responding to your inquiries and service requests</li>
        <li>Scheduling appointments and dispatching technicians</li>
        <li>Providing estimates and completing electrical work</li>
        <li>Following up on completed jobs</li>
        <li>Sending appointment confirmations or reminders</li>
      </ul>
      <p>We do not use your information for marketing emails, newsletters, or promotional campaigns unless you explicitly ask us to.</p>

      <h2>Information sharing</h2>
      <p>We do not sell, rent, or trade your personal information to third parties. Period.</p>
      <p>We may share your information only in the following limited situations:</p>
      <ul>
        <li><strong>Service delivery:</strong> With technicians or subcontractors directly involved in completing your electrical work</li>
        <li><strong>Legal requirements:</strong> If required by law, court order, or government regulation</li>
        <li><strong>Business tools:</strong> With service providers that help us operate (such as our email system), who are required to keep your data confidential</li>
      </ul>

      <h2>Cookies and analytics</h2>
      <p>Our website does not currently use analytics or advertising tools of its own. If we add basic analytics in the future (such as Google Analytics) to understand how visitors use the site, they may collect:</p>
      <ul>
        <li>Pages visited and time spent on site</li>
        <li>Browser type and device information</li>
        <li>General geographic location (city-level, not your address)</li>
      </ul>
      <p>We will update this policy if we do. You can disable cookies in your browser settings at any time.</p>

      <h2>Third-party services on this website</h2>
      <p>Some parts of the website are provided by other companies, which may set their own cookies and are governed by their own privacy policies:</p>
      <ul>
        <li><strong>Google reCAPTCHA</strong> on the service request form, to block spam. It loads when you start filling in the form. Google’s <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">terms</a> apply.</li>
        <li><strong>Common Ninja</strong>, which displays our Google reviews on the home and reviews pages.</li>
        <li><strong>Rosie</strong>, the chat assistant that can answer questions and take messages.</li>
        <li>Links to our profiles on Google, Facebook, Instagram, Yelp, Nextdoor and Threads, which take you to those sites.</li>
      </ul>
      <p>Requests you send through our form are delivered to our own booking system, not to these services.</p>

      <h2>Data security</h2>
      <p>We take reasonable measures to protect your information from unauthorized access, loss, or misuse. Our website uses HTTPS encryption, and form submissions are transmitted securely to our systems. However, no method of internet transmission is 100% secure, and we cannot guarantee absolute security.</p>

      <h2>Data retention</h2>
      <p>We retain your information only as long as needed to provide our services and fulfill legal or business obligations. If you would like us to delete your information, contact us and we will do so promptly.</p>

      <h2>Your rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Request a copy of the personal information we have about you</li>
        <li>Ask us to correct inaccurate information</li>
        <li>Ask us to delete your information</li>
        <li>Opt out of any future communications</li>
      </ul>
      <p>To exercise any of these rights, contact us using the information below.</p>

      <h2>Children’s privacy</h2>
      <p>Our website and services are not directed at individuals under the age of 18. We do not knowingly collect information from minors.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated date. We encourage you to review this page periodically.</p>

      <h2>Contact us</h2>
      <p>If you have questions about this Privacy Policy or how we handle your information, reach out to us:</p>
      <ul>
        <li><strong>Phone:</strong> <a href="${site.phoneHref}">${site.phone}</a></li>
        <li><strong>Email:</strong> <a href="mailto:${site.email}">${site.email}</a></li>
        <li><strong>Website:</strong> <a href="${site.url}">ironvoltelectric.com</a></li>
      </ul>
    </div>
  </div>
</section>
`;
  return {
    path: '/privacy',
    title: 'Privacy Policy | Iron Volt Electric',
    description: 'Privacy policy for Iron Volt Electric LLC: what information we collect, how we use it, and how we protect it.',
    schema: [breadcrumbSchema(crumbs)],
    main,
  };
}

/* ------------------------------------------------------------
   TERMS OF USE  /terms
   Plain terms for using the website. They describe how the site
   relates to the written estimate and agreement for a job; they
   make no promise about the work itself. Have the owner (and,
   ideally, an attorney) review before relying on them.
   ------------------------------------------------------------ */
export function termsPage() {
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Terms of use' }];
  const main = html`
${pageHeader({
    crumbs,
    eyebrow: 'Legal',
    title: 'Terms of use',
    lead: 'The terms for using this website, and how it relates to the written estimate for your job.',
    actions: false,
    variant: 'compact',
  })}

<section class="section">
  <div class="container">
    <div class="prose prose--legal">
      <p class="note"><strong>Last updated:</strong> December 9, 2026</p>

      <p>This website, <a href="${site.url}">ironvoltelectric.com</a>, is operated by ${site.legalName} (“we,” “us,” or “our”). By using it, you agree to these terms. If you don’t agree, please don’t use the site.</p>

      <h2>Information on this website</h2>
      <p>The website describes our services and offers general information about electrical systems and safety. It is not a substitute for an assessment of your property by a licensed electrician, and it is not advice about your particular situation. We work to keep it accurate and current, and we may change it at any time without notice.</p>
      <p>If you have an electrical emergency, call us on <a href="${site.phoneHref}">${site.phone}</a>. If there is smoke, fire or a downed line, get clear and call 911 first.</p>

      <h2>Estimates and service agreements</h2>
      <p>Nothing on this website is a quote, an offer or a contract for work. The scope and price of a job are set out in a written estimate after the work has been seen in person, and the work is governed by that written estimate or agreement. Any prices shown on the website are general ranges for illustration, not a quote for your job.</p>
      <p>Whether an estimate is complimentary or requires a paid professional evaluation is explained in our <a href="${site.estimatePolicyHref}">free estimate policy</a>.</p>

      <h2>Service requests</h2>
      <p>Sending a request through the website does not book an appointment. We contact you to confirm the details and arrange a time. Please don’t use the online form for emergencies; call instead.</p>

      <h2>Licensing</h2>
      <p>${site.legalName} holds ${site.license.full} (${site.license.short}), issued by the ${site.license.issuer}. You can <a href="${site.license.verifyUrl}" target="_blank" rel="noopener noreferrer">verify it with TDLR</a>.</p>
      <p>${site.tdlrNotice}</p>

      <h2>Third-party content and links</h2>
      <p>The website shows content provided by others, such as customer reviews from Google, and links to other websites. We don’t control those services and are not responsible for their content or practices. Reviews are the opinions of the people who wrote them.</p>

      <h2>Our name, logo and photographs</h2>
      <p>The Iron Volt Electric name, logo and the photographs of our work on this website belong to ${site.legalName}. Please don’t copy or use them without our written permission. Our <a href="/branding">brand guidelines</a> explain how the logo may be used by partners and suppliers.</p>

      <h2>Use of the website</h2>
      <p>The website is provided “as is.” To the extent permitted by law, we are not liable for any loss arising from use of the website itself, or from it being unavailable. Nothing in these terms limits any rights you have under Texas law, or our responsibilities under a written agreement for work.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of Texas.</p>

      <h2>Changes to these terms</h2>
      <p>We may update these terms from time to time. Changes are posted on this page with a new date.</p>

      <h2>Contact us</h2>
      <ul>
        <li><strong>Phone:</strong> <a href="${site.phoneHref}">${site.phone}</a></li>
        <li><strong>Email:</strong> <a href="mailto:${site.email}">${site.email}</a></li>
      </ul>
      <p>See also our <a href="/privacy">privacy policy</a>.</p>
    </div>
  </div>
</section>
`;
  return {
    path: '/terms',
    title: 'Terms of Use | Iron Volt Electric',
    description: 'Terms of use for the Iron Volt Electric LLC website, including how website information relates to written estimates. Texas Electrical Contractor License TECL #41098.',
    schema: [breadcrumbSchema(crumbs)],
    main,
  };
}

/* ------------------------------------------------------------
   404
   GitHub Pages serves /404.html for any missing path, at that
   path, so every URL in it must be root-relative (it is).
   ------------------------------------------------------------ */
export function notFoundPage() {
  const main = html`
${pageHeader({
    title: 'Page not found',
    lead: `That page doesn’t exist, or it has moved. If you were looking for something specific, call ${site.phone} and we’ll point you at it.`,
    variant: 'compact',
  })}

<section class="section">
  <div class="container split">
    <div>
      <h2>Services</h2>
      <div class="mt-6">${serviceIndex(services)}</div>
    </div>
    <div>
      <h2>Everything else</h2>
      <ul class="service-index mt-6">
        ${[
          ['/', 'Home', 'Start from the beginning'],
          ['/service-area/', 'Service area', 'Every Greater Houston town we cover'],
          ['/about', 'About', 'Who we are, and what we’re licensed for'],
          ['/reviews', 'Reviews', 'What customers say about the work'],
          ['/contact', 'Contact', 'Call, text, email or send a request'],
        ].map(([href, name, desc]) => html`<li class="service-index__item"><a class="service-index__link" href="${href}"><span class="service-index__name">${name}</span><span class="service-index__desc">${desc}</span>${icon('arrow')}</a></li>`)}
      </ul>
    </div>
  </div>
</section>
`;
  return {
    path: '/404',
    title: 'Page Not Found | Iron Volt Electric',
    description: 'The page you were looking for doesn’t exist. Find Iron Volt Electric’s services, service area or contact details.',
    noindex: true,
    main,
  };
}
