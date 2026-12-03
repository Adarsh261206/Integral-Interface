(() => {
  const root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* Custom cursor */
  if (finePointer && !reduceMotion) {
    const dot = document.createElement('span');
    dot.className = 'cursor-dot';
    dot.setAttribute('aria-hidden', 'true');

    const ring = document.createElement('span');
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');

    document.body.append(ring, dot);

    const interactiveSelector =
      'a, button, [role="button"], [data-cursor-hover], input[type="button"], input[type="submit"], input[type="reset"]';
    const textSelector =
      'input:not([type="button"]):not([type="submit"]):not([type="reset"]), textarea, select, [contenteditable="true"]';

    let cursorX = 0;
    let cursorY = 0;
    let ringX = 0;
    let ringY = 0;
    let hasPosition = false;
    let cursorFrame = null;

    const setRingPosition = () => {
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
    };

    const renderRing = () => {
      cursorFrame = null;
      ringX += (cursorX - ringX) * 0.2;
      ringY += (cursorY - ringY) * 0.2;
      setRingPosition();

      if (Math.abs(cursorX - ringX) > 0.1 || Math.abs(cursorY - ringY) > 0.1) {
        cursorFrame = requestAnimationFrame(renderRing);
      }
    };

    const scheduleRing = () => {
      if (!cursorFrame) cursorFrame = requestAnimationFrame(renderRing);
    };

    const hideCursor = () => {
      dot.classList.remove('is-visible', 'is-hover', 'is-down');
      ring.classList.remove('is-visible', 'is-hover', 'is-down');
      root.classList.remove('has-custom-cursor', 'cursor-over-input');
      hasPosition = false;

      if (cursorFrame) {
        cancelAnimationFrame(cursorFrame);
        cursorFrame = null;
      }
    };

    document.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch') return;

        const target = event.target instanceof Element ? event.target : null;
        cursorX = event.clientX;
        cursorY = event.clientY;

        dot.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;

        if (!hasPosition) {
          ringX = cursorX;
          ringY = cursorY;
          setRingPosition();
          hasPosition = true;
          root.classList.add('has-custom-cursor');
        }

        dot.classList.add('is-visible');
        ring.classList.add('is-visible');

        const overText = target ? target.closest(textSelector) : null;
        const overInteractive = target ? target.closest(interactiveSelector) : null;

        root.classList.toggle('cursor-over-input', Boolean(overText));
        dot.classList.toggle('is-hover', Boolean(overInteractive));
        ring.classList.toggle('is-hover', Boolean(overInteractive));

        scheduleRing();
      },
      { passive: true }
    );

    document.addEventListener(
      'pointerdown',
      (event) => {
        if (event.pointerType === 'touch') return;
        dot.classList.add('is-down');
        ring.classList.add('is-down');
      },
      { passive: true }
    );

    const releaseCursor = () => {
      dot.classList.remove('is-down');
      ring.classList.remove('is-down');
    };

    document.addEventListener('pointerup', releaseCursor, { passive: true });
    document.addEventListener('pointercancel', releaseCursor, { passive: true });

    document.addEventListener(
      'pointerout',
      (event) => {
        if (!event.relatedTarget) hideCursor();
      },
      { passive: true }
    );

    window.addEventListener('blur', hideCursor);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) hideCursor();
    });
  }

  /* Smooth transitions between internal pages */
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href.startsWith('#')) return;
    if (link.target && link.target !== '_self') return;
    if (link.hasAttribute('download') || link.hasAttribute('data-no-transition')) return;

    let url;
    try {
      url = new URL(link.href, window.location.href);
    } catch (error) {
      return;
    }

    if (url.origin !== window.location.origin) return;
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
    if (url.pathname === window.location.pathname && url.search === window.location.search) return;
    if (reduceMotion) return;
    if (document.body.classList.contains('is-page-leaving')) {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    document.body.classList.add('is-page-leaving');
    window.setTimeout(() => {
      window.location.href = url.href;
    }, 180);
  });

  window.addEventListener('pageshow', () => {
    document.body.classList.remove('is-page-leaving');
  });

  /* Header scroll state */
  const header = document.querySelector('[data-header]');
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 16);
  };
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  /* Reading progress */
  const progressBar = document.querySelector('[data-scroll-progress]');
  if (progressBar) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progressBar.style.width = `${ratio * 100}%`;
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
  }

  /* Gentle depth on interior page imagery */
  const pageHeroImage = document.querySelector('.page-hero__bg img');
  if (pageHeroImage && !reduceMotion) {
    let pageHeroFrame = null;

    const updatePageHero = () => {
      pageHeroFrame = null;
      const drift = Math.min(window.scrollY * 0.075, 64);
      pageHeroImage.style.setProperty('--page-parallax', `${drift.toFixed(2)}px`);
    };

    updatePageHero();
    window.addEventListener(
      'scroll',
      () => {
        if (!pageHeroFrame) pageHeroFrame = requestAnimationFrame(updatePageHero);
      },
      { passive: true }
    );
  }

  /* Gentle desktop parallax for editorial imagery */
  const parallaxFigures = Array.from(document.querySelectorAll('[data-parallax]'));
  if (parallaxFigures.length && finePointer && !reduceMotion) {
    const desktopMedia = window.matchMedia('(min-width: 900px)');
    const parallaxImages = parallaxFigures
      .map((figure) => figure.querySelector('img'))
      .filter(Boolean);
    let parallaxFrame = null;

    const updateParallax = () => {
      parallaxFrame = null;

      if (!desktopMedia.matches) {
        parallaxImages.forEach((image) => image.style.setProperty('--parallax-y', '0px'));
        return;
      }

      parallaxImages.forEach((image) => {
        const figure = image.closest('[data-parallax]');
        if (!figure) return;

        const rect = figure.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const offset = Math.max(-10, Math.min(10, (progress - 0.5) * 20));
        image.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`);
      });
    };

    const scheduleParallax = () => {
      if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', scheduleParallax, { passive: true });
    window.addEventListener('resize', scheduleParallax);
  }

  /* Pointer-driven 3D tilt */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('[data-tilt]').forEach((element) => {
      const strength = Number(element.getAttribute('data-tilt-strength')) || 4;
      let tiltFrame = null;
      let lastPointer = null;

      const resetTilt = () => {
        element.classList.remove('is-tilting');
        element.style.setProperty('--tilt-x', '0deg');
        element.style.setProperty('--tilt-y', '0deg');
        element.style.setProperty('--lift', '0px');
      };

      const updateTilt = () => {
        tiltFrame = null;
        if (!lastPointer) return;

        const rect = element.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = Math.max(-1, Math.min(1, ((lastPointer.clientX - rect.left) / rect.width - 0.5) * 2));
        const y = Math.max(-1, Math.min(1, ((lastPointer.clientY - rect.top) / rect.height - 0.5) * 2));

        element.style.setProperty('--tilt-x', `${(-y * strength).toFixed(2)}deg`);
        element.style.setProperty('--tilt-y', `${(x * strength).toFixed(2)}deg`);
        element.style.setProperty('--lift', '-3px');
        element.style.setProperty('--glare-x', `${(((x + 1) / 2) * 100).toFixed(1)}%`);
        element.style.setProperty('--glare-y', `${(((y + 1) / 2) * 100).toFixed(1)}%`);
      };

      element.addEventListener(
        'pointermove',
        (event) => {
          lastPointer = event;
          element.classList.add('is-tilting');
          if (!tiltFrame) tiltFrame = requestAnimationFrame(updateTilt);
        },
        { passive: true }
      );

      element.addEventListener('pointerleave', resetTilt);
      element.addEventListener('pointercancel', resetTilt);
    });
  }

  /* Make primary actions magnetic across every page */
  if (finePointer && !reduceMotion) {
    document
      .querySelectorAll('.btn, .text-link, .cta__phone')
      .forEach((element) => element.setAttribute('data-magnetic', ''));
  }

  /* Magnetic primary actions */
  if (finePointer && !reduceMotion) {
    document.querySelectorAll('[data-magnetic], .desktop-nav .nav-cta').forEach((element) => {
      let magnetFrame = null;
      let lastPointer = null;

      const resetMagnet = () => {
        element.classList.remove('is-magnetized');
        element.style.setProperty('--magnet-x', '0px');
        element.style.setProperty('--magnet-y', '0px');
      };

      const updateMagnet = () => {
        magnetFrame = null;
        if (!lastPointer) return;

        const rect = element.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const x = (lastPointer.clientX - (rect.left + rect.width / 2)) / rect.width;
        const y = (lastPointer.clientY - (rect.top + rect.height / 2)) / rect.height;
        element.style.setProperty('--magnet-x', `${Math.max(-4, Math.min(4, x * 5)).toFixed(2)}px`);
        element.style.setProperty('--magnet-y', `${Math.max(-3, Math.min(3, y * 4)).toFixed(2)}px`);
      };

      element.addEventListener(
        'pointermove',
        (event) => {
          lastPointer = event;
          element.classList.add('is-magnetized');
          if (!magnetFrame) magnetFrame = requestAnimationFrame(updateMagnet);
        },
        { passive: true }
      );

      element.addEventListener('pointerleave', resetMagnet);
      element.addEventListener('pointercancel', resetMagnet);
    });
  }

  /* Cursor proximity lighting and depth */
  if (finePointer && !reduceMotion) {
    const sectionSelector = '.section, .page-hero, .hero, .services__band, .site-footer, .not-found';
    const cardSelector = [
      '.pillar',
      '.service-row',
      '.testimonial-entry',
      '.testimonial-entry__portrait',
      '.contact-card',
      '.bpm__head',
      '.bpm__body',
      '.history__body',
      '.history__media',
      '.cta__copy',
      '.cta__actions',
      '.cta__aside',
      '.about-cta__main',
      '.about-cta__action',
      '.intro__copy',
      '.intro__media',
      '.section-head',
      '.clients__head',
      '.methodology__head',
      '.testimonial__profile',
      '.testimonial__body',
      '.method-card',
      '.portfolio-card',
      '.logo-card',
      '.services__band-media',
      '.process-step',
      '.sixd',
      '.not-found__inner'
    ].join(',');

    const sectionElements = Array.from(document.querySelectorAll(sectionSelector));
    const cardElements = Array.from(document.querySelectorAll(cardSelector));

    sectionElements.forEach((element) => element.classList.add('proximity-section'));

    cardElements.forEach((element) => {
      element.classList.add('proximity-card');
      if (element.querySelector(':scope > .proximity-card__glow')) return;

      const glow = document.createElement('span');
      glow.className = 'proximity-card__glow';
      glow.setAttribute('aria-hidden', 'true');
      element.prepend(glow);
    });

    const targets = [
      ...sectionElements.map((element) => ({ element, threshold: 180, section: true })),
      ...cardElements.map((element) => ({ element, threshold: 90, section: false }))
    ];

    let pointerX = 0;
    let pointerY = 0;
    let pointerActive = false;
    let proximityFrame = null;

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

    const resetTarget = ({ element, section }) => {
      element.classList.remove('is-near');
      element.style.setProperty('--proximity', '0');
      if (section) {
        element.style.setProperty('--pointer-drift-x', '0px');
        element.style.setProperty('--pointer-drift-y', '0px');
      }
    };

    const resetProximity = () => {
      pointerActive = false;
      targets.forEach(resetTarget);
    };

    const updateProximity = () => {
      proximityFrame = null;
      if (!pointerActive) return;

      targets.forEach(({ element, threshold, section }) => {
        const rect = element.getBoundingClientRect();
        if (!rect.width || !rect.height) return;

        const distanceX = Math.max(rect.left - pointerX, 0, pointerX - rect.right);
        const distanceY = Math.max(rect.top - pointerY, 0, pointerY - rect.bottom);
        const distance = Math.hypot(distanceX, distanceY);
        const proximity = distance >= threshold ? 0 : 1 - distance / threshold;

        if (proximity > 0.002) {
          const x = clamp(((pointerX - rect.left) / rect.width) * 100, 0, 100);
          const y = clamp(((pointerY - rect.top) / rect.height) * 100, 0, 100);

          element.style.setProperty('--pointer-x', `${x.toFixed(2)}%`);
          element.style.setProperty('--pointer-y', `${y.toFixed(2)}%`);
          element.style.setProperty('--proximity', proximity.toFixed(3));
          element.classList.add('is-near');

          if (section && (element.classList.contains('page-hero') || element.classList.contains('hero'))) {
            const driftX = clamp(((pointerX - rect.left) / rect.width - 0.5) * 16, -8, 8);
            const driftY = clamp(((pointerY - rect.top) / rect.height - 0.5) * 10, -5, 5);
            element.style.setProperty('--pointer-drift-x', `${driftX.toFixed(2)}px`);
            element.style.setProperty('--pointer-drift-y', `${driftY.toFixed(2)}px`);
          }
        } else {
          resetTarget({ element, section });
        }
      });
    };

    const scheduleProximity = () => {
      if (!proximityFrame) proximityFrame = requestAnimationFrame(updateProximity);
    };

    document.addEventListener(
      'pointermove',
      (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        pointerActive = true;
        scheduleProximity();
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', resetProximity, { passive: true });
    window.addEventListener('blur', resetProximity);
    window.addEventListener(
      'scroll',
      () => {
        if (pointerActive) scheduleProximity();
      },
      { passive: true }
    );
    window.addEventListener('resize', () => {
      if (pointerActive) scheduleProximity();
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) resetProximity();
    });
  }

  /* Mobile navigation */
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.getElementById('mobile-menu');

  if (toggle && menu) {
    let lastFocus = null;

    // The menu is shown as a static, usable list when JavaScript is unavailable.
    // With JavaScript, it starts closed and inert until the toggle is used.
    menu.setAttribute('aria-hidden', 'true');
    menu.inert = true;

    const focusableItems = () =>
      Array.from(
        menu.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled])'
        )
      ).filter((el) => el.offsetParent !== null);

    const openMenu = () => {
      lastFocus = document.activeElement;
      menu.inert = false;
      menu.setAttribute('aria-hidden', 'false');
      menu.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Close menu');
      document.body.classList.add('menu-open');
      const first = focusableItems()[0];
      if (first) window.setTimeout(() => first.focus(), 60);
    };

    const closeMenu = (restoreFocus = true) => {
      menu.classList.remove('is-open');
      menu.setAttribute('aria-hidden', 'true');
      menu.inert = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open menu');
      document.body.classList.remove('menu-open');
      if (restoreFocus && lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
    };

    toggle.addEventListener('click', () => {
      if (menu.classList.contains('is-open')) closeMenu();
      else openMenu();
    });

    menu.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu(false);
    });

    document.addEventListener('keydown', (event) => {
      if (!menu.classList.contains('is-open')) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== 'Tab') return;
      const items = focusableItems();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && menu.classList.contains('is-open')) {
        closeMenu(false);
      }
    });
  }

  /* Reveal on scroll */
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  /* Contact form */
  const form = document.querySelector('[data-contact-form]');
  if (form) {
    const status = form.querySelector('.form-status');

    const setStatus = (message, isError = false) => {
      if (!status) return;
      status.textContent = message;
      status.classList.toggle('is-error', isError);
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        setStatus('Please complete all required fields.', true);
        return;
      }

      const data = new FormData(form);
      const honeypot = String(data.get('company') || '').trim();

      if (honeypot) {
        setStatus('Thank you. Your message has been received.');
        form.reset();
        return;
      }

      const name = String(data.get('name') || '').trim();
      const phone = String(data.get('phone') || '').trim();
      const email = String(data.get('email') || '').trim();
      const message = String(data.get('message') || '').trim();
      const endpoint = String(form.getAttribute('data-endpoint') || '').trim();

      if (endpoint) {
        setStatus('Sending your message…');
        fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, phone, email, message })
        })
          .then((response) => {
            if (!response.ok) throw new Error('Request failed');
            setStatus('Thank you. Your message has been sent.');
            form.reset();
          })
          .catch(() => {
            setStatus(
              'We could not send your message. Please email shashi@integralinterface.co.in directly.',
              true
            );
          });
        return;
      }

      const subject = `Website enquiry from ${name}`;
      const body = `Name: ${name}\nContact Number: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`;
      const mailto = `mailto:shashi@integralinterface.co.in?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      setStatus('Opening your email app with your message ready to send.');
      window.location.href = mailto;
    });
  }
})();
