(() => {
  const { gsap, ScrollTrigger } = window;
  if (!gsap || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const hero = document.querySelector('#home');
  if (hero) {
    const heroIntro = gsap.timeline({ defaults: { ease: 'power3.out' } });
    heroIntro
      .fromTo(hero.querySelector('.hero-title'), { autoAlpha: 0, y: 26 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8
      })
      .fromTo(hero.querySelector('.hero-description'), { autoAlpha: 0, y: 18 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.65
      }, '-=0.45')
      .fromTo(hero.querySelectorAll('.hero-actions a'), { autoAlpha: 0, y: 14 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.12
      }, '-=0.35')
      .fromTo(hero.querySelector('.hero-visual'), { autoAlpha: 0, y: 18, scale: 0.985 }, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        duration: 0.8
      }, '-=0.7');

    const backgroundVideo = hero.querySelector('[data-hero-background]');
    if (backgroundVideo) {
      gsap.to(backgroundVideo, {
        scale: 1.045,
        xPercent: 1.2,
        yPercent: -1,
        duration: 28,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true
      });
    }

    const heroTrust = hero.querySelector('[data-hero-trust]');
    if (ScrollTrigger && heroTrust) {
      gsap.fromTo(heroTrust, { autoAlpha: 0, y: 12 }, {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: heroTrust,
          start: 'top 92%',
          once: true
        }
      });
    }
  }

  if (ScrollTrigger) {
    const revealTargets = document.querySelectorAll(
      'main > section:not(#home) h2, main > section:not(#home) h2 + p, .portfolio-card-shell, #packages .packages-comparison, #packages .packages-contact, #faq-accordion .faq-trigger'
    );

    revealTargets.forEach((target) => {
      gsap.fromTo(target, {
        autoAlpha: 0,
        y: 28
      }, {
        autoAlpha: 1,
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: target,
          start: 'top 88%',
          end: 'top 60%',
          scrub: 0.6,
          invalidateOnRefresh: true
        }
      });
    });
  }

  const platformMarquee = document.querySelector('.platform-marquee');
  const platformTrack = platformMarquee?.querySelector('.platform-marquee-track');
  if (platformMarquee && platformTrack) {
    let lastScrollY = window.scrollY;
    let direction = 1;
    const marqueeTween = gsap.to(platformTrack, {
      xPercent: -50,
      duration: 36,
      ease: 'none',
      repeat: -1
    });
    platformMarquee.classList.add('is-animated');
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY === lastScrollY) return;
      direction = currentScrollY > lastScrollY ? 1 : -1;
      marqueeTween.timeScale(direction);
      lastScrollY = currentScrollY;
    }, { passive: true });
  }
})();
