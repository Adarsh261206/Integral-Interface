const { arrow } = require('../components');
const { icon } = require('../icons');

const body = `
    <section class="contact-hero" aria-labelledby="page-title">
      <div class="contact-hero__ambient" aria-hidden="true"></div>
      <div class="container contact-hero__inner">
        <p class="eyebrow contact-hero__eyebrow reveal">Connect With Us…</p>
        <h1 class="contact-hero__title reveal" id="page-title">Contact Us</h1>
        <h2 class="contact-hero__subtitle reveal" style="--d:.05s">Contact for Premium Business Services</h2>
        <p class="contact-hero__lede reveal" style="--d:.1s">Connect with us for your Organizational Growth Challenges and Resource DevelopmentTrainings</p>
      </div>
    </section>

    <section class="section contact" aria-labelledby="contact-form-title">
      <div class="container">
        <div class="contact-panel">
          <div class="contact-panel__form-wrap reveal">
            <h2 class="contact-panel__title">Lets have a no commitment discussion...</h2>
            <p class="contact-panel__intro">Profitability. Growth. Quality. Exceeding customer expectations. These are not examples of values. These are examples of strategies being converted to values for your Employees &amp; Customers …. resulting into the above.</p>

            <form class="contact-form" action="mailto:shashi@integralinterface.co.in" method="post" enctype="text/plain" data-contact-form data-endpoint="">
              <div class="form-grid">
                <div class="form-field">
                  <label for="name">Name *</label>
                  <input id="name" name="name" type="text" placeholder="Your name*" autocomplete="name" required>
                </div>
                <div class="form-field">
                  <label for="phone">Contact Number *</label>
                  <input id="phone" name="phone" type="tel" placeholder="Contact Number*" autocomplete="tel" inputmode="tel" required>
                </div>
                <div class="form-field form-field--full">
                  <label for="email">Email *</label>
                  <input id="email" name="email" type="email" placeholder="Your email*" autocomplete="email" required>
                </div>
                <div class="form-field form-field--full">
                  <label for="message">Message *</label>
                  <textarea id="message" name="message" rows="5" placeholder="Your message*" required></textarea>
                </div>
                <div class="hp" aria-hidden="true">
                  <label for="company">Company</label>
                  <input id="company" name="company" type="text" tabindex="-1" autocomplete="off">
                </div>
              </div>
              <div class="contact-panel__actions">
                <button class="btn btn--navy" type="submit" data-magnetic>Submit ${arrow}</button>
              </div>
              <p class="form-status" role="status" aria-live="polite"></p>
            </form>
          </div>

          <aside class="contact-panel__info reveal" style="--d:.1s" aria-label="Contact details">
            <p class="eyebrow">CONTACT US</p>
            <h2 class="contact-panel__info-title" id="contact-form-title">Get In Touch</h2>

            <div class="contact-cards">
              <a class="contact-card contact-card--email" href="mailto:shashi@integralinterface.co.in">
                <span class="contact-card__icon" aria-hidden="true">${icon('mail')}</span>
                <span class="contact-card__copy">
                  <span class="contact-card__label">EMAIL</span>
                  <span class="contact-card__value">shashi@integralinterface.co.in</span>
                </span>
                <span class="contact-card__arrow" aria-hidden="true">${icon('arrowUpRight')}</span>
              </a>

              <a class="contact-card contact-card--phone" href="tel:+919967060567">
                <span class="contact-card__icon" aria-hidden="true">${icon('phone')}</span>
                <span class="contact-card__copy">
                  <span class="contact-card__label">CALL US AT</span>
                  <span class="contact-card__value">+91 996 7060 567</span>
                </span>
                <span class="contact-card__arrow" aria-hidden="true">${icon('arrowUpRight')}</span>
              </a>

              <div class="contact-card contact-card--brand">
                <span class="contact-card__monogram" aria-hidden="true">IIMC</span>
                <span class="contact-card__copy">
                  <span class="contact-card__value contact-card__value--brand">Integral Interface Management Consultancy Pvt Ltd.</span>
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
`;

module.exports = {
  title: 'Connect With Us… – IIMC',
  description: 'Connect with us for your Organizational Growth Challenges and Resource DevelopmentTrainings.',
  path: '/contact/',
  active: '/contact/',
  image: '/assets/images/optimized/office-1200.jpg',
  bodyClass: 'contact-page',
  body
};
