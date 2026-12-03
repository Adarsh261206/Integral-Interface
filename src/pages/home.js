const { picture, icon, arrow, imageSets } = require('../components');

const stages = [
  {
    num: '01',
    iconName: 'analysis',
    title: 'Analyzing',
    text: 'Understand Organizations Goals &amp; Current Strategies. Understand the Quantitative &amp; Qualitiative Gaps and challenges in processes and people.'
  },
  {
    num: '02',
    iconName: 'development',
    title: 'Development',
    text: 'Redesign or Develop New Processes and parameters to overcome challenges or gaps and to meet the organisational Goals and Objectives.'
  },
  {
    num: '03',
    iconName: 'implementation',
    title: 'Implementation',
    text: 'The designed (or redesigned) process to be implemented. Implementation may be performed either systemically or non-systemically.'
  },
  {
    num: '04',
    iconName: 'monitoring',
    title: 'Monitoring',
    text: 'Implement processes are Tracked , and constantly measured f . Inputs are gathered on the effectiveness of each processes / strategy.'
  },
  {
    num: '05',
    iconName: 'training',
    title: 'Training',
    text: 'Resources are trained on the strategy and also on the skills required to effectively implement and follow the processes.'
  },
  {
    num: '06',
    iconName: 'optimizing',
    title: 'Optimizing',
    text: 'Processes outputs are monitored and analysed consistently. Improvement activities (in process / Resources) are done to ensure efficiency.'
  }
];

const stageNavItems = stages
  .map(
    (stage, index) => `<li>
                <button type="button" class="methodology__nav-item${index === 0 ? ' is-active' : ''}" data-stage-target="${index}" aria-controls="stage-${stage.num}">
                  <span class="methodology__nav-num" aria-hidden="true">${stage.num}</span>
                  <span class="methodology__nav-label">${stage.title}</span>
                </button>
              </li>`
  )
  .join('\n              ');

const stageCards = stages
  .map(
    (stage, index) => `<li id="stage-${stage.num}" class="method-step reveal${index === 0 ? ' is-active' : ''}" data-stage-index="${index}" style="--d:${(index * 0.04).toFixed(2)}s">
              <div class="method-step__node" aria-hidden="true">
                <span class="method-step__halo"></span>
                <span class="method-step__badge">
                  <span class="method-step__num">${stage.num}</span>
                </span>
              </div>
              <article class="method-card">
                <div class="method-card__top">
                  <span class="method-card__num" aria-hidden="true">Stage ${stage.num}</span>
                  ${icon(stage.iconName, 'method-card__icon')}
                </div>
                <h3>${stage.title}</h3>
                <p>${stage.text}</p>
              </article>
            </li>`
  )
  .join('\n            ');

const portfolioCards = [
  {
    image: 'portfolio-card-bpm',
    num: '01',
    tag: 'Operations',
    title: 'Business Process Management',
    summary:
      'Turnkey process alignment and continuous monitoring to build efficiency and lasting cost discipline.',
    href: '/services/#bpm-title',
    delay: '.05s'
  },
  {
    image: 'portfolio-card-reengineering',
    num: '02',
    tag: 'Workflows',
    title: 'Process ReEngineering',
    summary:
      'Identifying operational bottlenecks and redesigning workflows for faster, result-oriented execution.',
    href: '/services/#process-reengineering',
    delay: '.15s'
  },
  {
    image: 'portfolio-card-restructuring',
    num: '03',
    tag: 'Structure',
    title: 'Organisational Restructuring',
    summary:
      'Establishing clear roles, responsibilities, and reporting lines so every function scales smoothly.',
    href: '/services/#organizational-setup',
    delay: '.25s'
  },
  {
    image: 'portfolio-card-pms',
    num: '04',
    tag: 'Performance',
    title: 'Performance Management System',
    summary:
      'Measurable targets and structured review cadences to align teams with organizational goals.',
    href: '/services/#performance-management',
    delay: '.35s'
  }
];

const portfolioItems = portfolioCards
  .map((card) => {
    const set = imageSets[card.image];
    return `<div class="portfolio-item reveal" style="--d:${card.delay}">
            <a class="portfolio-card" href="${card.href}">
              <figure class="portfolio-card__media" aria-hidden="true">
                ${picture({
                  name: card.image,
                  alt: '',
                  sizes: '(min-width: 1080px) 23vw, (min-width: 640px) 46vw, 100vw',
                  widths: set.widths,
                  fallbackWidth: set.fallback,
                  width: set.width,
                  height: set.height
                })}
                <span class="portfolio-card__badge">${card.num}</span>
                <span class="portfolio-card__sheen"></span>
              </figure>
              <div class="portfolio-card__body">
                <span class="portfolio-card__tag">${card.tag}</span>
                <h3>${card.title}</h3>
                <p class="portfolio-card__desc">${card.summary}</p>
                <div class="portfolio-card__footer">
                  <span class="portfolio-card__cta">Explore Service</span>
                  <span class="portfolio-card__arrow" aria-hidden="true">${arrow}</span>
                </div>
              </div>
            </a>
          </div>`;
  })
  .join('\n          ');

const clientLogos = [
  { src: '/assets/images/client-kjsb.png', width: 285, height: 177, alt: 'KJSB Bank' },
  { src: '/assets/images/client-ace.png', width: 225, height: 150, alt: 'ACE' },
  { src: '/assets/images/client-anjali.jpg', width: 200, height: 200, alt: 'Anjali' },
  { src: '/assets/images/client-bitsy.png', width: 146, height: 58, alt: 'Bitsy Infotech' },
  { src: '/assets/images/client-gnp.png', width: 300, height: 182, alt: 'GNP' },
  { src: '/assets/images/client-indus.png', width: 180, height: 180, alt: 'Indus Health' },
  { src: '/assets/images/client-shriraj.png', width: 300, height: 125, alt: 'ShriRaj' },
  { src: '/assets/images/client-unimax.png', width: 280, height: 180, alt: 'Unimax' }
];

const renderLogoCards = (logos) =>
  logos
    .map(
      (logo) =>
        `<div class="logo-card"><img src="${logo.src}" width="${logo.width}" height="${logo.height}" alt="${logo.alt}" loading="lazy" decoding="async"></div>`
    )
    .join('\n                ');

const starIcon = `<svg class="testimonial-card__star" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1.6l2.54 5.15 5.68.83-4.11 4 0.97 5.66L10 14.57l-5.08 2.67 0.97-5.66-4.11-4 5.68-.83L10 1.6z"/></svg>`;
const fiveStars = Array(5).fill(starIcon).join('');
const quoteMark = `<svg class="testimonial-card__quote-mark" viewBox="0 0 28 22" fill="currentColor" aria-hidden="true"><path d="M11.6 0H4.8L0 11.4V22h11.2V11.2H5.6L11.6 0zm16 0h-6.8L16 11.4V22h11.2V11.2h-5.6L27.6 0z"/></svg>`;

const body = `
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero__bg" aria-hidden="true">
        <div class="hero__bg-inner" data-hero-parallax>
          ${picture({
            name: 'hero-glass-sunset',
            alt: '',
            sizes: '100vw',
            loading: 'eager',
            fetchpriority: 'high',
            widths: [800, 1200, 1600, 2000, 2400],
            fallbackWidth: 1600,
            width: 2400,
            height: 1631
          })}
        </div>
      </div>
      <div class="hero__overlay" aria-hidden="true"></div>

      <div class="container hero__inner">
        <div class="hero__content">
          <p class="eyebrow hero__eyebrow">IIMC</p>
          <h1 id="hero-title">
            <span class="hero__line"><span class="hero__title-line">INTEGRAL</span></span>
            <span class="hero__line"><span class="hero__title-line">INTERFACE</span></span>
            <em class="hero__title-em">Management Consultancy</em>
          </h1>
          <p class="hero__sub">Business Process Management And Consulting Services</p>
          <div class="hero__actions">
            <a class="btn btn--gold" href="/contact/">CONNECT WITH US ${arrow}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section intro" id="intro" aria-labelledby="intro-title">
      <div class="intro__bg" aria-hidden="true">
        ${picture({
          name: 'home-environment',
          alt: '',
          sizes: '100vw',
          widths: [800, 1200, 1600, 2000],
          fallbackWidth: 1600,
          width: 2400,
          height: 1714
        })}
        <span class="intro__veil"></span>
      </div>
      <div class="container intro__inner">
        <div class="intro__copy">
          <h2 id="intro-title" class="reveal">BUSINESS EFFICIENCY, PRODUCTIVITY &amp; PROFITABILITY ENHANCEMENT SERVICES</h2>
          <div class="intro__body reveal" style="--d:.08s">
            <p>IIMC undertakes turnkey projects of organizational transformation, right from studying and analyzing gaps, developing and implementing processes. Re-engineering operations in-order to optimize business processes with the objective of achieving higher productivity, enhanced customer satisfaction and enrichment in employee motivation &amp; performance.</p>
            <a class="text-link" href="/about/">About ${arrow}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section methodology section--dark" aria-labelledby="methodology-title" data-methodology>
      <div class="methodology__ambient" aria-hidden="true"></div>
      <div class="container methodology__layout">
        <aside class="methodology__aside reveal">
          <div class="methodology__aside-inner">
            <h2 id="methodology-title" class="methodology__title">Methodology</h2>
            <div class="methodology__meter" aria-hidden="true">
              <span class="methodology__meter-fill" data-methodology-meter></span>
            </div>
            <ol class="methodology__nav" aria-label="Methodology stages">
              ${stageNavItems}
            </ol>
            <div class="methodology__actions">
              <a class="btn methodology__cta" href="/services/">Services ${arrow}</a>
            </div>
          </div>
        </aside>

        <div class="methodology__timeline" data-methodology-timeline>
          <div class="methodology__rail" aria-hidden="true" data-methodology-rail>
            <span class="methodology__rail-track"></span>
            <span class="methodology__rail-progress" data-methodology-progress></span>
          </div>
          <ol class="methodology__steps">
            ${stageCards}
          </ol>
        </div>
      </div>
    </section>

    <section class="section portfolio" aria-labelledby="portfolio-title">
      <div class="container">
        <div class="section-head portfolio__head reveal">
          <h2 id="portfolio-title">Portfolio</h2>
          <span class="section-head__rule" aria-hidden="true"></span>
        </div>
        <div class="portfolio__grid">
          ${portfolioItems}
        </div>
      </div>
    </section>

    <section class="section clients" aria-labelledby="clients-title" data-clients-marquee>
      <div class="container">
        <div class="section-head clients__head reveal">
          <div class="clients__heading">
            <p class="eyebrow clients__eyebrow">Our Clients</p>
            <h2 id="clients-title">BUSINESSES THAT WE SERVED ...</h2>
          </div>
          <span class="section-head__rule" aria-hidden="true"></span>
        </div>

        <div class="clients-marquee reveal" style="--d:.08s">
          <button type="button" class="clients-marquee__btn clients-marquee__btn--prev" data-marquee-prev aria-label="Scroll client logos backward">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
          </button>

          <div class="clients-marquee__viewport">
            <div class="clients-marquee__row clients-marquee__row--left" data-marquee-row="left">
              <div class="clients-marquee__track">
                <div class="clients-marquee__group">
                  ${renderLogoCards(clientLogos)}
                </div>
                <div class="clients-marquee__group" aria-hidden="true">
                  ${renderLogoCards(clientLogos)}
                </div>
              </div>
            </div>
          </div>

          <button type="button" class="clients-marquee__btn clients-marquee__btn--next" data-marquee-next aria-label="Scroll client logos forward">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>
    </section>

    <section class="section testimonial section--dark" aria-labelledby="testimonial-title">
      <div class="testimonial__bg" aria-hidden="true">
        ${picture({
          name: 'office',
          alt: '',
          sizes: '100vw',
          widths: [800, 1200, 1600],
          fallbackWidth: 1200,
          width: 1600,
          height: 900
        })}
        <span class="testimonial__veil"></span>
      </div>

      <div class="container testimonial__inner">
        <div class="testimonial__left reveal">
          <h2 id="testimonial-title" class="testimonial__title">What Clients <em>Say</em></h2>
          <a class="btn btn--gold testimonial__cta" href="/testimonials/">View More Testimonials ${arrow}</a>
        </div>

        <div class="testimonial-item testimonial-item--single reveal" style="--d:.1s">
          <article class="testimonial-card testimonial-card--single is-featured">
            <div class="testimonial-card__top">
              ${quoteMark}
              <div class="testimonial-card__stars" role="img" aria-label="Rated 5 out of 5">
                ${fiveStars}
              </div>
            </div>
            <blockquote class="testimonial-card__quote">
              <p>Your analysis of our prevailing work process, structure and performance helped us to recognize the areas and processes that would require improvements. After the revised process as suggested by Integral Interface was implemented, there was an instantaneous change in the efficiency and performance of the employees. These changes have resulted in growth of the organization and enhanced Services to the customer.</p>
            </blockquote>
            <footer class="testimonial-card__author testimonial-card__author--split">
              <div class="testimonial-card__person">
                <figure class="testimonial-card__avatar">
                  ${picture({
                    name: 'testimonial-satish',
                    alt: 'Satish Villait',
                    sizes: '64px',
                    widths: [240, 480],
                    fallbackWidth: 240,
                    width: 480,
                    height: 480
                  })}
                </figure>
                <div class="testimonial-card__meta">
                  <cite>Satish Villait</cite>
                  <span>DIRECTOR- BITSY NFOTECH</span>
                </div>
              </div>
              <img class="testimonial-card__brand" src="/assets/images/client-bitsy.png" width="146" height="58" alt="Bitsy Infotech" loading="lazy" decoding="async">
            </footer>
          </article>
        </div>
      </div>
    </section>

    <section class="section home-cta" aria-labelledby="home-cta-title">
      <div class="home-cta__backdrop" aria-hidden="true">
        <span class="home-cta__orbit home-cta__orbit--one"></span>
        <span class="home-cta__orbit home-cta__orbit--two"></span>
        <span class="home-cta__orbit home-cta__orbit--three"></span>
        <span class="home-cta__spark home-cta__spark--one"></span>
        <span class="home-cta__spark home-cta__spark--two"></span>
        <span class="home-cta__spark home-cta__spark--three"></span>
      </div>

      <div class="container home-cta__inner">
        <p class="eyebrow home-cta__eyebrow reveal">Connect With Us…</p>
        <h2 class="home-cta__title reveal" id="home-cta-title" style="--d:.05s">
          Would you like to start a <em>project</em> with us?
        </h2>
        <p class="home-cta__lede reveal" style="--d:.1s">Reachout to us to know How we could work with you to Enhance your Business</p>

        <div class="home-cta__actions reveal" style="--d:.15s">
          <a class="btn btn--gold" href="/contact/" data-magnetic>Lets Connect ${arrow}</a>
        </div>

        <div class="home-cta__cards reveal" style="--d:.2s">
          <a class="home-cta__card" href="mailto:shashi@integralinterface.co.in" data-tilt data-tilt-strength="3">
            <span class="home-cta__card-icon" aria-hidden="true">${icon('mail')}</span>
            <span class="home-cta__card-copy">
              <span class="home-cta__card-label">Email</span>
              <span class="home-cta__card-value">shashi@integralinterface.co.in</span>
            </span>
            <span class="home-cta__card-arrow" aria-hidden="true">${icon('arrowUpRight')}</span>
          </a>

          <a class="home-cta__card" href="tel:+919967060567" data-tilt data-tilt-strength="3">
            <span class="home-cta__card-icon" aria-hidden="true">${icon('phone')}</span>
            <span class="home-cta__card-copy">
              <span class="home-cta__card-label">Call Us</span>
              <span class="home-cta__card-value">+91 996 7060 567</span>
            </span>
            <span class="home-cta__card-arrow" aria-hidden="true">${icon('arrowUpRight')}</span>
          </a>
        </div>
      </div>
    </section>
`;

module.exports = {
  title: 'IIMC – The BPM Company',
  description: 'IIMC undertakes turnkey projects of organizational transformation, right from studying and analyzing gaps, developing and implementing processes.',
  path: '/',
  active: '/',
  image: '/assets/images/optimized/og-home.jpg',
  schema: true,
  bodyClass: 'home',
  styles: ['/assets/css/home.css'],
  scripts: ['/assets/js/home.js'],
  body
};
