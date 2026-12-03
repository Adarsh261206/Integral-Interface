const { picture, arrow } = require('../components');

const testimonials = [
  {
    id: 'atul-khirwadkar',
    index: '01',
    name: 'Mr. Atul Khirwadkar',
    role: 'CEO – KJSB BANK',
    portrait: 'testimonial-atul',
    portraitAlt: 'Mr. Atul Khirwadkar',
    logo: '/assets/images/client-kjsb.png',
    logoAlt: 'KJSB Bank',
    logoWidth: 285,
    logoHeight: 177,
    quote: `<p>We were looking for a dedicated coaching which will bring in the desired changes where by converting an “employee” to a Leader in the organisation. Your organization and your goodself have taken pains and efforts to reach the desired objective of the Management. We are proud to proclaim that due to your coaching the flame of performance is ignited amongst the officers who underwent the coaching exercise. The management desires to place on record its gratitude to you and your organisation. We look forward to have continued association with your organisation for long time to come .</p>`
  },
  {
    id: 'kanchan-naikwadi',
    index: '02',
    name: 'Mrs. Kanchan Naikwadi',
    role: 'DIRECTOR – INDUS HEALTH',
    portrait: 'testimonial-kanchan',
    portraitAlt: 'Mrs. Kanchan Naikwadi',
    logo: '/assets/images/client-indus.png',
    logoAlt: 'Indus Health',
    logoWidth: 180,
    logoHeight: 180,
    featured: true,
    quote: `<p>On Behalf of the Indus Health Plus Family I would like to thank you for the generous efforts you made for special training programs. It certainly helped us develop and our soft skills as well as Technical Knowledge.</p>
                <p>We are sure these programs will help us in every walk of our life .</p>
                <p>Your outstanding Contribution to the success of Indus Health Pvt. Ltd. is greatly appreciated.</p>`
  },
  {
    id: 'satish-villait',
    index: '03',
    name: 'Mr. Satish Villait',
    role: 'DIRECTOR – BITSY INFOTECH',
    portrait: 'testimonial-satish',
    portraitAlt: 'Mr. Satish Villait',
    logo: '/assets/images/client-bitsy.png',
    logoAlt: 'Bitsy Infotech',
    logoWidth: 146,
    logoHeight: 58,
    quote: `<p>Your analysis of our prevailing work process, structure and performance helped us to recognise the areas and processes that would require improvements. After the revised process as suggested by Integral Interface was implemented, there was an instantaneous change in the efficiency and performance of the employees. These changes have resulted in growth of the organisation and enhanced Services to the customer.</p>`
  }
];

const testimonialCard = (testimonial) => `<article class="testi-card${testimonial.featured ? ' testi-card--featured' : ''}" id="${testimonial.id}">
        <div class="testi-card__top">
          <span class="testi-card__mark" aria-hidden="true">“</span>
          <span class="testi-card__index" aria-hidden="true">${testimonial.index} / 03</span>
        </div>
        <blockquote class="testi-card__quote">
          ${testimonial.quote}
        </blockquote>
        <footer class="testi-card__footer">
          <figure class="testi-card__avatar">
            ${picture({
              name: testimonial.portrait,
              alt: testimonial.portraitAlt,
              sizes: '64px',
              widths: [240, 480],
              fallbackWidth: 240,
              width: 480,
              height: 480
            })}
          </figure>
          <div class="testi-card__identity">
            <cite>${testimonial.name}</cite>
            <span>${testimonial.role}</span>
          </div>
          <img class="testi-card__logo" src="${testimonial.logo}" width="${testimonial.logoWidth}" height="${testimonial.logoHeight}" alt="${testimonial.logoAlt}" loading="lazy" decoding="async">
        </footer>
      </article>`;

const body = `
    <section class="testi-stage" aria-labelledby="testi-title">
      <div class="testi-stage__bg" aria-hidden="true">
        ${picture({
          name: 'about-history',
          alt: '',
          sizes: '100vw',
          widths: [800, 1000],
          fallbackWidth: 1000,
          width: 1000,
          height: 1250
        })}
      </div>
      <span class="testi-stage__veil" aria-hidden="true"></span>

      <div class="container testi-stage__inner">
        <header class="testi-stage__head">
          <div class="testi-stage__intro reveal">
            <p class="eyebrow testi-stage__eyebrow">Testimonials</p>
            <h1 id="testi-title">What Clients Say</h1>
            <p class="testi-stage__lede">The clearest measure of our work is the confidence our clients place in us.</p>
          </div>

          <dl class="testi-stage__stats reveal" style="--d:.08s" aria-label="IIMC at a glance">
            <div class="testi-stage__stat">
              <dt>Transforming businesses since</dt>
              <dd>2008</dd>
            </div>
            <div class="testi-stage__stat">
              <dt>Leadership &amp; consulting depth</dt>
              <dd>18+ Yrs</dd>
            </div>
            <div class="testi-stage__stat">
              <dt>Turnkey 6-D BPM framework</dt>
              <dd>6-Stage</dd>
            </div>
          </dl>
        </header>

        <div class="testi-stories__head reveal" style="--d:.12s">
          <p class="eyebrow testi-stage__eyebrow">Client stories</p>
          <h2 id="testi-stories-title">Stories of trust and transformation.</h2>
        </div>

        <div class="testi-grid reveal" id="testi-stories" style="--d:.16s" aria-labelledby="testi-stories-title">
          ${testimonials.map(testimonialCard).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section testi-cta" aria-labelledby="testi-cta-title">
      <span class="testi-cta__quote" aria-hidden="true">“</span>
      <div class="container testi-cta__inner">
        <div class="testi-cta__copy reveal">
          <h2 id="testi-cta-title">Would you like to start a project with us?</h2>
          <p>Reachout to us to know How we could work with you to Enhance your Business</p>
        </div>

        <div class="testi-cta__action reveal" style="--d:.1s">
          <a class="testi-cta__orb" href="/contact/" data-magnetic>
            <span class="testi-cta__orb-label">Lets Connect</span>
            <span class="testi-cta__orb-arrow" aria-hidden="true">${arrow}</span>
          </a>
          <a class="testi-cta__phone" href="tel:+919967060567">+91 9967060567</a>
        </div>
      </div>
    </section>
`;

module.exports = {
  title: 'Testimonials – IIMC',
  description: 'Client testimonials for Integral Interface Management Consultancy Pvt Ltd. (IIMCPL).',
  path: '/testimonials/',
  active: '/testimonials/',
  image: '/assets/images/optimized/office-1200.jpg',
  bodyClass: 'testimonials-page',
  styles: ['/assets/css/testimonials.css'],
  body
};
