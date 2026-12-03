const fs = require('fs');
const path = require('path');
const { arrow } = require('./layout');
const { icon } = require('./icons');

const imageSets = {
  office: { widths: [800, 1200, 1600], fallback: 1200, width: 1600, height: 900 },
  city: { widths: [800, 1200, 1600], fallback: 1200, width: 1600, height: 900 },
  workstation: { widths: [800, 1200], fallback: 1200, width: 1280, height: 853 },
  'hero-office': { widths: [600, 900, 1200], fallback: 900, width: 1200, height: 1500 },
  'hero-architecture': { widths: [400, 600, 800], fallback: 600, width: 800, height: 1000 },
  'intro-workspace': { widths: [500, 800, 1000], fallback: 800, width: 1000, height: 1250 },
  'home-environment': { widths: [800, 1200, 1600, 2000], fallback: 1600, width: 2400, height: 1714 },
  'about-office': { widths: [500, 800, 1000], fallback: 800, width: 1000, height: 1250 },
  'portfolio-strategy': { widths: [400, 600, 900], fallback: 600, width: 900, height: 1200 },
  'portfolio-collaboration': { widths: [400, 600, 900], fallback: 600, width: 900, height: 1200 },
  'portfolio-structure': { widths: [400, 600, 900], fallback: 600, width: 900, height: 1200 },
  'portfolio-performance': { widths: [400, 600, 900], fallback: 600, width: 900, height: 1200 },
  'portfolio-card-bpm': { widths: [400, 600, 900], fallback: 600, width: 1200, height: 896 },
  'portfolio-card-reengineering': { widths: [400, 600, 900], fallback: 600, width: 1200, height: 896 },
  'portfolio-card-restructuring': { widths: [400, 600, 900], fallback: 600, width: 1200, height: 896 },
  'portfolio-card-pms': { widths: [400, 600, 900], fallback: 600, width: 1200, height: 896 },
  'services-band': { widths: [600, 900, 1200], fallback: 900, width: 1200, height: 750 },
  'hero-glass-sunset': { widths: [800, 1200, 1600, 2000, 2400], fallback: 1600, width: 2400, height: 1631 }
};

function picture({
  name,
  alt = '',
  className = '',
  imgClass = '',
  sizes = '100vw',
  loading = 'lazy',
  fetchpriority = '',
  widths = [800, 1200, 1600],
  fallbackWidth = 1200,
  width = 1600,
  height = 900
}) {
  const base = `/assets/images/optimized/${name}`;
  const hasWebp = fs.existsSync(
    path.join(__dirname, '..', 'assets', 'images', 'optimized', `${name}-${fallbackWidth}.webp`)
  );
  const webpSet = widths.map((w) => `${base}-${w}.webp ${w}w`).join(', ');
  const jpgSet = widths.map((w) => `${base}-${w}.jpg ${w}w`).join(', ');
  const priority = fetchpriority ? ` fetchpriority="${fetchpriority}"` : '';
  const webpSource = hasWebp
    ? `\n        <source type="image/webp" srcset="${webpSet}" sizes="${sizes}">`
    : '';
  return `<picture class="${className}">${webpSource}
        <img class="${imgClass}" src="${base}-${fallbackWidth}.jpg" srcset="${jpgSet}" sizes="${sizes}" width="${width}" height="${height}" alt="${alt}" loading="${loading}" decoding="async"${priority}>
      </picture>`;
}

function sectionMarker(number, light = false) {
  return `<div class="section-marker${light ? ' section-marker--light' : ''}" aria-hidden="true"><span>${number}</span><i></i></div>`;
}

function pageHero({
  eyebrow,
  title,
  subtitle = '',
  subtitleTag = 'p',
  lede = '',
  image = null,
  pageClass = '',
  children = ''
}) {
  const set = image ? imageSets[image] : null;
  const background = set
    ? `<div class="page-hero__bg" aria-hidden="true">
          ${picture({
            name: image,
            alt: '',
            sizes: '100vw',
            loading: 'eager',
            fetchpriority: 'high',
            widths: set.widths,
            fallbackWidth: set.fallback,
            width: set.width,
            height: set.height
          })}
        </div>
        <div class="page-hero__veil" aria-hidden="true"></div>`
    : '';
  const subtitleMarkup = subtitle
    ? `<${subtitleTag} class="page-hero__subtitle">${subtitle}</${subtitleTag}>`
    : '';
  const ledeMarkup = lede ? `<p class="page-hero__lede">${lede}</p>` : '';
  return `<section class="page-hero ${pageClass}" aria-labelledby="page-title">
      ${background}
      <div class="container page-hero__inner">
        <div class="page-hero__content">
          <p class="eyebrow page-hero__eyebrow">${eyebrow}</p>
          <h1 id="page-title">${title}</h1>
          ${subtitleMarkup}
          ${ledeMarkup}
          ${children}
        </div>
      </div>
    </section>`;
}

function cta({
  title,
  text = '',
  phone,
  phoneHref = 'tel:+919967060567',
  linkLabel = 'Lets Connect',
  linkHref = '/contact/',
  variant = 'gold'
}) {
  const isNavy = variant === 'navy';
  const buttonClass = isNavy ? 'btn btn--gold' : 'btn btn--navy';
  const linkClass = isNavy ? 'text-link text-link--light' : 'text-link';
  return `<section class="section cta cta--${variant}" aria-labelledby="cta-title">
      <div class="container cta__inner">
        <div class="cta__copy reveal">
          <h2 id="cta-title">${title}</h2>
          ${text ? `<p>${text}</p>` : ''}
        </div>
        <div class="cta__actions reveal" style="--d:.1s">
          <a class="${buttonClass}" href="${phoneHref}">${phone} ${arrow}</a>
          <a class="${linkClass}" href="${linkHref}">${linkLabel} ${arrow}</a>
        </div>
      </div>
    </section>`;
}

function serviceRow({ id, num, iconName, title, lead, detail }) {
  return `<article class="service-row reveal" id="${id}">
        <div class="service-row__meta">
          <span class="service-row__num" aria-hidden="true">${num}</span>
          ${icon(iconName, 'service-row__icon')}
        </div>
        <div class="service-row__main">
          <h3>${title}</h3>
          <p class="service-row__lead">${lead}</p>
        </div>
        <div class="service-row__detail">
          <p><em>${detail}</em></p>
        </div>
      </article>`;
}

module.exports = { picture, sectionMarker, pageHero, cta, serviceRow, imageSets, icon, arrow };
