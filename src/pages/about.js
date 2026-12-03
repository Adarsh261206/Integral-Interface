const { picture, pageHero, arrow } = require('../components');
const { icon } = require('../icons');

const processSteps = [
  {
    num: '01',
    iconName: 'analysis',
    title: 'Discover',
    text: 'Analyze Organisations current processes and practices to identify challenges and Gaps. Discover areas and scope for Improvement andchanges.'
  },
  {
    num: '02',
    iconName: 'setup',
    title: 'Define',
    text: 'Define the Problems specifically and its impact on Business and profitability. Define methodology of approach to mitigate the same.'
  },
  {
    num: '03',
    iconName: 'development',
    title: 'Design',
    text: 'Design Concepts , Processes and procedures with definitive timeline and resultant impact on the future business practices.'
  },
  {
    num: '04',
    iconName: 'implementation',
    title: 'Develop',
    text: 'Develop working pland and detailled Action plans for implementation of the new processes and procedures.'
  },
  {
    num: '05',
    iconName: 'arrowUpRight',
    title: 'Deploy',
    text: 'Rollout the project with appropriate education and training to all stakeholders and track the impact.'
  },
  {
    num: '06',
    iconName: 'optimizing',
    title: 'Drive',
    text: 'Drive the changes with consistency and dedication to ensure the desired result in the long term.'
  }
];

const processStep = (step, index) => `
          <li class="process-step reveal" style="--d:${(index * 0.05).toFixed(2)}s">
            <div class="process-step__visual">
              <span class="process-step__icon" aria-hidden="true">${icon(step.iconName)}</span>
              <span class="process-step__num" aria-hidden="true">${step.num}</span>
            </div>
            <div class="process-step__copy">
              <h3>${step.title}</h3>
              <p>${step.text}</p>
            </div>
          </li>`;

const body = `
    ${pageHero({
      eyebrow: 'IIMC',
      title: 'About Us',
      subtitle: 'Welcome to IIMCPL Space',
      subtitleTag: 'h2',
      image: 'office',
      pageClass: 'page-hero--about',
      children: `<p class="sixd reveal" style="--d:.16s">
            <span class="sixd__words">Discover <i aria-hidden="true">–</i> Define <i aria-hidden="true">–</i> Design <i aria-hidden="true">–</i> Develop <i aria-hidden="true">–</i> Deploy <i aria-hidden="true">–</i> Drive</span>
            <span class="sixd__subject">Business Process Management Systems</span>
          </p>`
    })}

    <section class="section pillars-section" aria-label="About Integral Interface">
      <div class="container">
        <div class="pillars">
          <article class="pillar reveal">
            <span class="pillar__num" aria-hidden="true">01</span>
            <h2>Who Are We</h2>
            <p>IIMCPL as a company undertakes turnkey projects of organisational transformation, right from studying and analysing till developing processes</p>
            <a class="pillar__arrow" href="#history" aria-label="Read our history">${arrow}</a>
          </article>
          <article class="pillar reveal">
            <span class="pillar__num" aria-hidden="true">02</span>
            <h2>Our Mission</h2>
            <p>To foresee every organization and resource within it, to be most efficient and globally competitive.</p>
            <a class="pillar__arrow" href="#process" aria-label="Explore our 6-D process">${arrow}</a>
          </article>
          <article class="pillar reveal">
            <span class="pillar__num" aria-hidden="true">03</span>
            <h2>What We Do</h2>
            <p>Business Process Re-engineering, Organisational Re-structuring and Process Enhancement for operational efficiency enrichment, Productivity enhancement and optimization of resource utilization.</p>
            <a class="pillar__arrow" href="/services/" aria-label="Explore our services">${arrow}</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section history" id="history" aria-labelledby="history-title">
      <div class="container history__grid">
        <div class="history__media-wrap reveal">
          <figure class="history__media" data-parallax>
            ${picture({
              name: 'about-history',
              alt: 'Professionals reviewing project documents in a bright office',
              sizes: '(min-width: 900px) 42vw, 100vw',
              widths: [500, 800, 1000],
              fallbackWidth: 800,
              width: 1000,
              height: 1250
            })}
          </figure>
          <span class="history__frame" aria-hidden="true"></span>
        </div>
        <div class="history__body reveal" style="--d:.1s">
          <div class="history__heading">
            <div>
              <p class="eyebrow">Our story</p>
              <h2 id="history-title">Our history</h2>
            </div>
            <p class="history__founded" aria-label="Founded in 2008">
              <span>2008</span>
              <small>Founded</small>
            </p>
          </div>
          <p>Integral Interface Management Consultancy Pvt Ltd. (IIMCPL) is an organisation focusing on developing and re-engineering different organisations’ business processes and principles to improve their efficiency, productivity and customer satisfaction ratio. Founded in 2008, IIMCPL has worked with various firms to invoke fundamental re-orientation in the way businesses operate and functions , from top level to the ground level processes.</p>
          <div class="history__leadership">
            <h3>Leadership</h3>
            <p>Integral Interface Management Consultancy Pvt Ltd. is spearheaded by Shashi Nair – CEO. He is a Management graduate with over 18 years of professional working experience across different MNC’s and leading Indian companies. Having expertise in Marketing, Business Development and Operations during his career has provided him with the versatility to engage in various industries.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section process section--dark" id="process" aria-labelledby="process-title">
      <div class="process__pattern" aria-hidden="true"></div>
      <div class="process__aura" aria-hidden="true"></div>
      <div class="container process__inner">
        <header class="process__head reveal">
          <div class="process__heading">
            <p class="process__eyebrow">How We Work</p>
            <h2 id="process-title">Our <span class="nowrap">6-D</span> Process</h2>
          </div>
          <p class="process__lede">A proven six-stage framework that takes organisations from discovery to lasting, measurable change.</p>
        </header>
        <ol class="process__list">
          ${processSteps.map(processStep).join('')}
        </ol>
      </div>
    </section>

    <section class="section about-cta" aria-labelledby="about-cta-title">
      <div class="about-cta__ambient" aria-hidden="true"></div>
      <div class="container about-cta__grid">
        <div class="about-cta__main reveal">
          <p class="eyebrow">Let’s work together</p>
          <h2 id="about-cta-title">Have a vision?<br>Let’s make it happen.</h2>
          <p>Connect with us to explore our services and success stories.</p>
        </div>
        <div class="about-cta__action reveal" style="--d:.1s">
          <p class="eyebrow">Ready to begin?</p>
          <h3>Let’s start a conversation.</h3>
          <a class="btn btn--navy about-cta__button" href="/contact/">
            Let’s Connect ${icon('arrowUpRight', 'about-cta__arrow')}
          </a>
          <a class="about-cta__email" href="mailto:shashi@integralinterface.co.in">shashi@integralinterface.co.in</a>
        </div>
      </div>
    </section>
`;

module.exports = {
  title: 'About – IIMC',
  description: 'Integral Interface Management Consultancy Pvt Ltd. (IIMCPL) is an organisation focusing on developing and re-engineering different organisations’ business processes and principles to improve their efficiency, productivity and customer satisfaction ratio.',
  path: '/about/',
  active: '/about/',
  image: '/assets/images/optimized/office-1200.jpg',
  body
};
