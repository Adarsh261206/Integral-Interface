const { icon } = require('./icons');

const SITE = 'https://integralinterface.co.in';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/' },
  { label: 'Testimonials', href: '/testimonials/' },
  { label: 'Lets Connect', mobileLabel: 'Connect With Us…', href: '/contact/', cta: true }
];

const footerServices = [
  { id: 'process-reengineering', label: 'Process ReEngineering' },
  { id: 'organizational-setup', label: 'Organizational Setup' },
  { id: 'performance-management', label: 'Performance Management' },
  { id: 'business-consolidation', label: 'Business Consolidation' },
  { id: 'business-skill-enhancement-training', label: 'Business Skill Enhancement Training' },
  { id: 'bespoke-solutions', label: 'Bespoke Solutions' }
];

const arrow = `<svg class="icon icon--arrow" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 24h34"/><path d="M31 14l10 10-10 10"/></svg>`;

function head({ title, description, path, image = '/assets/images/optimized/office-1200.jpg', schema = false, noindex = false, styles = [] }) {
  const canonical = `${SITE}${path}`;
  const ogImage = `${SITE}${image}`;
  const schemaBlock = schema
    ? `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Integral Interface Management Consultancy Pvt Ltd. (IIMCPL)",
  "alternateName": "IIMC",
  "url": "https://integralinterface.co.in/",
  "logo": "https://integralinterface.co.in/assets/images/optimized/logo-640.png",
  "email": "shashi@integralinterface.co.in",
  "telephone": "+91 996 7060 567",
  "foundingDate": "2008",
  "founder": {
    "@type": "Person",
    "name": "Shashi Nair",
    "jobTitle": "CEO"
  },
  "description": "IIMC undertakes turnkey projects of organizational transformation, right from studying and analyzing gaps, developing and implementing processes."
}
</script>`
    : '';

  const fontHref = styles.includes('/assets/css/home.css')
    ? 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=Manrope:wght@300;400;500;600;700&display=swap'
    : styles.includes('/assets/css/testimonials.css')
      ? 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Manrope:wght@400;500;600&display=swap'
      : 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&display=swap';

  return `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${description}">
  ${noindex ? '' : `<link rel="canonical" href="${canonical}">`}
  <meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}">
  <meta name="theme-color" content="#182B42">
  <meta name="color-scheme" content="light">

  <link rel="icon" href="/assets/images/favicon.jpg" sizes="32x32">
  <link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.jpg">
  <link rel="manifest" href="/site.webmanifest">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="IIMC">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${ogImage}">
  <meta property="og:image:alt" content="Integral Interface Management Consultancy">
  <meta property="og:locale" content="en_US">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${ogImage}">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="${fontHref}" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/styles.css">
  ${styles.map((href) => `<link rel="stylesheet" href="${href}">`).join('\n  ')}
  <script>document.documentElement.classList.replace('no-js','js');</script>
  <noscript>
    <style>
      @media (max-width: 900px) {
        .site-header { position: static; }
        .menu-toggle { display: none; }
        .mobile-menu { position: static; inset: auto; opacity: 1; visibility: visible; transform: none; padding-top: 1.5rem; display: block; }
        .mobile-menu__inner { padding-bottom: 1.5rem; }
        .hero { padding-top: 0; }
        .page-hero { padding-top: 3.5rem; }
      }
    </style>
  </noscript>
  ${schemaBlock}
</head>`;
}

function header(active) {
  const links = navItems
    .map((item) => {
      const current = item.href === active;
      const classes = [item.cta ? 'nav-cta' : '', current ? 'is-active' : ''].filter(Boolean).join(' ');
      return `<a class="${classes}" href="${item.href}"${current ? ' aria-current="page"' : ''}>${item.label}</a>`;
    })
    .join('\n        ');

  return `<header class="site-header" data-header>
  <div class="header__inner container">
    <a class="brand" href="/" aria-label="IIMC — Integral Interface home">
      <img src="/assets/images/optimized/logo-640.png" width="640" height="238" alt="IIMC — Integral Interface">
    </a>

    <nav class="desktop-nav" aria-label="Primary navigation">
        ${links}
    </nav>

    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu" data-menu-toggle>
      <span></span>
      <span></span>
    </button>
  </div>
  <span class="header__progress" data-scroll-progress aria-hidden="true"></span>
</header>`;
}

function mobileMenu(active) {
  const links = navItems
    .map((item, i) => {
      const current = item.href === active;
      const label = item.mobileLabel || item.label;
      return `<li>
        <a href="${item.href}"${current ? ' aria-current="page"' : ''}>
          <span class="mobile-menu__num" aria-hidden="true">0${i + 1}</span>
          <span>${label}</span>
        </a>
      </li>`;
    })
    .join('\n        ');

  return `<div class="mobile-menu" id="mobile-menu">
  <div class="mobile-menu__inner container">
    <p class="eyebrow mobile-menu__eyebrow">IIMC</p>
    <nav aria-label="Mobile navigation">
      <ol class="mobile-menu__nav">
        ${links}
      </ol>
    </nav>
    <div class="mobile-menu__contact">
      <a href="mailto:shashi@integralinterface.co.in">shashi@integralinterface.co.in</a>
      <a href="tel:+919967060567">+91 996 7060 567</a>
    </div>
  </div>
</div>`;
}

function footer() {
  const links = navItems
    .filter((item) => item.label !== 'Services')
    .map((item) => `<a href="${item.href}">${item.label}</a>`)
    .join('\n          ');

  const serviceLinks = footerServices
    .map((service) => `<a href="/services/#${service.id}">${service.label}</a>`)
    .join('\n          ');

  return `<footer class="site-footer" id="footer">
  <div class="container">
    <div class="footer__top">
      <div class="footer__brand">
        <a class="footer__logo" href="/" aria-label="IIMC — Integral Interface home">
          <img src="/assets/images/optimized/logo-640.png" width="640" height="238" alt="IIMC — Integral Interface">
        </a>
        <p class="footer__intro">IIMC undertakes turnkey projects of organizational transformation, right from studying and analyzing gaps, developing and implementing processes.</p>
        <p class="footer__legal">Integral Interface Management Consultancy Pvt Ltd. (IIMCPL)</p>
        <div class="footer__actions">
          <a class="footer__action" href="mailto:shashi@integralinterface.co.in" aria-label="Email IIMC">
            ${icon('mail', 'footer__action-icon')}
          </a>
          <a class="footer__action" href="tel:+919967060567" aria-label="Call IIMC">
            ${icon('phone', 'footer__action-icon')}
          </a>
        </div>
      </div>

      <nav class="footer__nav" aria-label="Footer navigation">
        <h2>Navigate</h2>
        ${links}
      </nav>

      <nav class="footer__services" aria-label="Footer services">
        <h2>Services</h2>
        ${serviceLinks}
      </nav>

      <div class="footer__contact">
        <h2>Contact</h2>
        <a href="mailto:shashi@integralinterface.co.in">shashi@integralinterface.co.in</a>
        <a href="tel:+919967060567">+91 996 7060 567</a>
      </div>
    </div>

    <div class="footer__bottom">
      <p>Copyright © 2026 IIMC | Powered by <a href="https://wpastra.com" target="_blank" rel="noopener">Astra WordPress Theme</a></p>
      <a class="footer__top-link" href="#top">Back to top <span aria-hidden="true">↑</span></a>
    </div>
  </div>
</footer>`;
}

function page({
  title,
  description,
  path,
  active,
  body,
  image,
  schema = false,
  bodyClass = '',
  noindex = false,
  styles = [],
  scripts = []
}) {
  const extraScripts = scripts.map((src) => `<script src="${src}" defer></script>`).join('\n  ');
  return `<!doctype html>
<html lang="en-US" class="no-js">
${head({ title, description, path, image, schema, noindex, styles })}
<body id="top" class="${bodyClass}">
  <a class="skip-link" href="#main">Skip to content</a>
  ${header(active)}
  ${mobileMenu(active)}
  <main id="main" tabindex="-1">
${body}
  </main>
  ${footer()}
  <script src="/assets/js/main.js" defer></script>
  ${extraScripts}
</body>
</html>`;
}

module.exports = { page, navItems, arrow, SITE };
