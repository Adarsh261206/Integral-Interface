const { pageHero, picture, arrow } = require('../components');
const { icon } = require('../icons');

const services = [
  {
    id: 'process-reengineering',
    num: '01',
    iconName: 'process',
    title: 'Process ReEngineering',
    lead: 'Analyzing Existing process and Developing Process that are more efficient and relevant in the current Business Environment. To Enhance Business Productivity.',
    detail: 'This involves studying how work is currently being done, identifying gaps, delays, and inefficiencies, and redesigning workflows to make them faster, smoother, and more result-oriented. The focus is on reducing wastage of time and effort while improving output quality.'
  },
  {
    id: 'organizational-setup',
    num: '02',
    iconName: 'setup',
    title: 'Organizational Setup',
    lead: 'Setting up Organisations (Startups / In business) . Setting up processes and procedures to meet operational standards for bigger goals.',
    detail: 'This includes creating a clear structure of roles, responsibilities, and reporting systems. It ensures that every function in the business operates with clarity and discipline, enabling the organization to scale and handle larger opportunities effectively.'
  },
  {
    id: 'performance-management',
    num: '03',
    iconName: 'performance',
    title: 'Performance Management',
    lead: 'Developing Performance / Productivity Management Systems to evaluate and monitor performances at all levels of hierarchy.',
    detail: 'This focuses on setting measurable targets, tracking progress, and reviewing performance regularly. It helps individuals and teams stay aligned with business goals and ensures accountability across the organization.'
  },
  {
    id: 'business-consolidation',
    num: '04',
    iconName: 'consolidation',
    title: 'Business Consolidation',
    lead: 'Analyze, Reposition and Consolidate your Business for better Focus and Faster Growth with higher profitability.',
    detail: 'This involves reviewing current business activities, identifying what is working and what is not, and realigning efforts towards high-potential areas. The aim is to streamline operations, eliminate distractions, and drive stronger financial performance.'
  },
  {
    id: 'business-skill-enhancement-training',
    num: '05',
    iconName: 'training',
    title: 'Business Skill Enhancement Training',
    lead: 'Training Need Analysis , Custom Development of Training for Enhancement of Productivity and Business Growth.',
    detail: 'This includes identifying skill gaps within the team and designing practical training programs to address them. The focus is on improving employee capability, confidence, and efficiency to support overall business growth.'
  },
  {
    id: 'bespoke-solutions',
    num: '06',
    iconName: 'bespoke',
    title: 'Bespoke Solutions',
    lead: 'Solutions to Challenges (Business/ People) within the organization to enhance Business and Productivity.',
    detail: 'This covers addressing specific issues unique to the organization—whether related to processes, people, or decision-making. Tailored solutions are designed to resolve bottlenecks and enable smoother, more effective operations.'
  }
];

const serviceCard = (service, index) => `
      <div class="svc-card-reveal reveal" style="--d:${(index * 0.06).toFixed(2)}s">
        <article class="svc-card" id="${service.id}">
          <div class="svc-card__top">
            <span class="svc-card__icon" aria-hidden="true">${icon(service.iconName)}</span>
            <span class="svc-card__num" aria-hidden="true">${service.num}</span>
          </div>
          <h3>${service.title}</h3>
          <p class="svc-card__lead">${service.lead}</p>
          <p class="svc-card__detail">${service.detail}</p>
          <div class="svc-card__footer">
            <a class="svc-card__link" href="/contact/" aria-label="Discuss this service — ${service.title}">Discuss this service ${arrow}</a>
          </div>
        </article>
      </div>`;

const body = `
    ${pageHero({
      eyebrow: 'Services',
      title: 'IIMC delivers end-to-end Business Process Management solutions',
      lede: 'Our expertise lies in identifying internal and external organizational challenges and co-creating structured processes and solutions to address them, ensuring long-term sustainability and performance.',
      image: 'hero-architecture',
      pageClass: 'page-hero--services'
    })}

    <section class="section svc-bpm" aria-labelledby="bpm-title">
      <div class="svc-bpm__bg" aria-hidden="true">
        ${picture({
          name: 'services-bpm',
          alt: '',
          sizes: '100vw',
          widths: [800, 1200, 1600, 1920],
          fallbackWidth: 1600,
          width: 1920,
          height: 1281
        })}
      </div>
      <span class="svc-bpm__veil" aria-hidden="true"></span>
      <div class="container svc-bpm__inner">
        <div class="svc-bpm__copy">
          <h2 id="bpm-title" class="reveal">Enabling Efficiency, Growth, and Sustainability</h2>
          <div class="svc-bpm__body reveal" style="--d:.08s">
            <p>Business Process Management is the in thing today as the Global Business scenario is changing very dynamically.Successful businesses are adopting multi processes and dynamic monitoring. A robust Business Process Management helps organizations to be efficient and manage costs in the long run. A good BPM with Re-skillng of workforce helps the organization achieve its objective faster and effortlessly.</p>
            <a class="text-link" href="#svc-list">Explore our services ${arrow}</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section svc-services" id="svc-list" aria-labelledby="svc-title">
      <div class="container">
        <header class="svc-head">
          <div class="svc-head__main">
            <p class="eyebrow reveal">Our Services</p>
            <h2 id="svc-title" class="reveal" style="--d:.06s">Strategic Solutions for Complex Challenges</h2>
          </div>
          <p class="svc-head__note reveal" style="--d:.1s">Our expertise lies in identifying internal and external organizational challenges and co-creating structured processes and solutions to address them, ensuring long-term sustainability and performance.</p>
        </header>

        <div class="svc-grid">
          ${services.map(serviceCard).join('\n          ')}
        </div>
      </div>
    </section>

    <section class="section cta cta--navy cta--services" aria-labelledby="services-cta-title">
      <div class="container cta__inner cta__inner--split">
        <div class="cta__copy reveal">
          <h2 id="services-cta-title">Let’s Co-Create Success, together…</h2>
          <p class="cta__sub">Tell us about your project.</p>
          <a class="btn btn--gold" href="/contact/" data-magnetic>Reach Out to us ${arrow}</a>
        </div>
        <div class="cta__aside reveal" style="--d:.1s">
          <p>Let us explore the Opportunity to Co-Create a growing organisation for you…</p>
          <a class="cta__phone" href="tel:+919967060567">+91 9967060567</a>
        </div>
      </div>
    </section>
`;

module.exports = {
  title: 'Services – IIMC',
  description: 'IIMC delivers end-to-end Business Process Management solutions. Our expertise lies in identifying internal and external organizational challenges and co-creating structured processes and solutions to address them, ensuring long-term sustainability and performance.',
  path: '/services/',
  active: '/services/',
  image: '/assets/images/optimized/workstation-1200.jpg',
  bodyClass: 'services-page',
  styles: ['/assets/css/services.css'],
  body
};
