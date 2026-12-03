(() => {
  const hero = document.querySelector('.home .hero');
  const background = hero ? hero.querySelector('.hero__bg') : null;
  if (!hero || !background) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopQuery = window.matchMedia('(min-width: 900px)');
  let frame = null;

  const update = () => {
    frame = null;

    if (motionQuery.matches || !desktopQuery.matches) {
      background.style.setProperty('--hero-shift', '0px');
      return;
    }

    const heroHeight = hero.offsetHeight || window.innerHeight;
    const progress = Math.min(1, Math.max(0, window.scrollY / heroHeight));
    const shift = progress * 72;
    background.style.setProperty('--hero-shift', `${shift.toFixed(2)}px`);
  };

  const requestUpdate = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  motionQuery.addEventListener?.('change', requestUpdate);
  desktopQuery.addEventListener?.('change', requestUpdate);
})();

(() => {
  const section = document.querySelector('[data-methodology]');
  const timeline = section ? section.querySelector('[data-methodology-timeline]') : null;
  if (!section || !timeline) return;

  const steps = Array.from(timeline.querySelectorAll('.method-step'));
  const navItems = Array.from(section.querySelectorAll('[data-stage-target]'));
  if (!steps.length) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  let frame = null;

  const setActiveState = (activeIndex) => {
    steps.forEach((step, index) => {
      step.classList.toggle('is-active', index === activeIndex);
      step.classList.toggle('is-passed', index < activeIndex);
    });

    navItems.forEach((item, index) => {
      const isActive = index === activeIndex;
      item.classList.toggle('is-active', isActive);
      item.classList.toggle('is-passed', index < activeIndex);
      if (isActive) {
        item.setAttribute('aria-current', 'step');
      } else {
        item.removeAttribute('aria-current');
      }
    });
  };

  const measureAndUpdate = () => {
    frame = null;

    const timelineRect = timeline.getBoundingClientRect();
    const nodes = steps.map((step) => step.querySelector('.method-step__node') || step);
    const firstRect = nodes[0].getBoundingClientRect();
    const lastRect = nodes[nodes.length - 1].getBoundingClientRect();

    const firstCenterOffset = firstRect.top - timelineRect.top + firstRect.height / 2;
    const lastCenterOffset = lastRect.top - timelineRect.top + lastRect.height / 2;
    const railSpan = Math.max(1, lastCenterOffset - firstCenterOffset);

    section.style.setProperty('--rail-top', `${firstCenterOffset.toFixed(1)}px`);
    section.style.setProperty('--rail-span', `${railSpan.toFixed(1)}px`);

    if (motionQuery.matches) {
      section.style.setProperty('--rail-progress', '1');
      setActiveState(0);
      return;
    }

    const focalY = window.innerHeight * 0.44;
    const firstViewportY = firstRect.top + firstRect.height / 2;
    const lastViewportY = lastRect.top + lastRect.height / 2;
    const progress = clamp((focalY - firstViewportY) / Math.max(1, lastViewportY - firstViewportY), 0, 1);

    section.style.setProperty('--rail-progress', progress.toFixed(4));

    let activeIndex = 0;
    let bestDistance = Infinity;
    nodes.forEach((node, index) => {
      const rect = node.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const distance = Math.abs(center - focalY);
      if (center <= focalY + 36) {
        activeIndex = index;
      } else if (index === 0 && distance < bestDistance) {
        activeIndex = 0;
      }
      bestDistance = Math.min(bestDistance, distance);
    });

    setActiveState(activeIndex);
  };

  const requestMeasure = () => {
    if (!frame) frame = window.requestAnimationFrame(measureAndUpdate);
  };

  navItems.forEach((button) => {
    button.addEventListener('click', () => {
      const targetIndex = Number(button.getAttribute('data-stage-target'));
      const targetStep = steps[targetIndex];
      if (!targetStep) return;

      const rect = targetStep.getBoundingClientRect();
      const targetTop = window.scrollY + rect.top - window.innerHeight * 0.34;
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: motionQuery.matches ? 'auto' : 'smooth'
      });
    });
  });

  measureAndUpdate();
  window.addEventListener('scroll', requestMeasure, { passive: true });
  window.addEventListener('resize', requestMeasure);
  window.addEventListener('load', requestMeasure);
  motionQuery.addEventListener?.('change', requestMeasure);
})();

(() => {
  const marquee = document.querySelector('[data-clients-marquee]');
  if (!marquee) return;

  const prevBtn = marquee.querySelector('[data-marquee-prev]');
  const nextBtn = marquee.querySelector('[data-marquee-next]');
  const tracks = Array.from(marquee.querySelectorAll('.clients-marquee__track'));
  if (!prevBtn || !nextBtn || !tracks.length) return;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let tweenFrame = null;

  const nudgeMarquee = (direction) => {
    if (motionQuery.matches) return;

    const states = tracks
      .map((track) => {
        const anim = track.getAnimations?.()[0];
        if (!anim) return null;
        const duration = Number(anim.effect?.getComputedTiming?.().duration) || 34000;
        const start = Number(anim.currentTime) || 0;
        const delta = direction * 4200;
        return { anim, duration, start, delta };
      })
      .filter(Boolean);

    if (!states.length) return;
    if (tweenFrame) window.cancelAnimationFrame(tweenFrame);

    const startTime = performance.now();
    const tweenMs = 420;

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / tweenMs);
      const eased = 1 - Math.pow(1 - progress, 3);

      states.forEach(({ anim, duration, start, delta }) => {
        const target = start + delta * eased;
        anim.currentTime = ((target % duration) + duration) % duration;
      });

      if (progress < 1) {
        tweenFrame = window.requestAnimationFrame(step);
      } else {
        tweenFrame = null;
      }
    };

    tweenFrame = window.requestAnimationFrame(step);
  };

  prevBtn.addEventListener('click', () => nudgeMarquee(-1));
  nextBtn.addEventListener('click', () => nudgeMarquee(1));
})();
