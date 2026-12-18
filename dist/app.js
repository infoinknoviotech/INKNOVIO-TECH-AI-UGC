(() => {
  const cursorGlow = document.querySelector('.cursor-glow');
  if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.2;
    let currentX = targetX;
    let currentY = targetY;
    let animationFrame = 0;
    const renderGlow = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      cursorGlow.style.setProperty('--cursor-x', `${currentX}px`);
      cursorGlow.style.setProperty('--cursor-y', `${currentY}px`);
      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        animationFrame = requestAnimationFrame(renderGlow);
      } else {
        animationFrame = 0;
      }
    };
    const handlePointerMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursorGlow.classList.add('is-visible');
      if (!animationFrame) animationFrame = requestAnimationFrame(renderGlow);
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pagehide', () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
    }, { once: true });
  }

  const nicheSubcategories = {
    'Beauty & Personal Care': [],
    'Fashion & Apparel': [],
    Gadgets: [],
    Fitness: []
  };
  const nicheStructure = document.getElementById('niche-subcategories');
  const navigation = document.querySelector('header nav');
  const siteHeader = document.querySelector('.site-header');
  let lastNavbarScrollY = window.scrollY;
  const updateNavbarVisibility = () => {
    if (!siteHeader) return;
    const currentScrollY = window.scrollY;
    const mobileMenuOpen = document.getElementById('mobile-menu-toggle')?.getAttribute('aria-expanded') === 'true';
    const modalOpen = document.body.classList.contains('modal-open');
    const videoPlaying = document.body.classList.contains('video-playing');
    const scrollDelta = currentScrollY - lastNavbarScrollY;
    if (videoPlaying && !mobileMenuOpen) {
      siteHeader.classList.add('navbar-hidden');
      lastNavbarScrollY = currentScrollY;
      return;
    }
    if (currentScrollY <= 80 || mobileMenuOpen || modalOpen) {
      siteHeader.classList.remove('navbar-hidden');
      lastNavbarScrollY = currentScrollY;
      return;
    }
    if (Math.abs(scrollDelta) >= 6) {
      siteHeader.classList.toggle('navbar-hidden', scrollDelta > 0);
      lastNavbarScrollY = currentScrollY;
    }
  };
  if (navigation) {
    navigation.querySelector('a[data-path="about"]')?.remove();
    if (!navigation.querySelector('a[data-path="packages"]')) {
      const packagesLink = document.createElement('a');
      packagesLink.className = 'font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors';
      packagesLink.dataset.path = 'packages';
      packagesLink.href = '#packages';
      packagesLink.textContent = 'Packages';
      navigation.append(packagesLink);
    }
    ['home', 'services', 'work', 'packages', 'facts', 'contact'].forEach((path) => {
      const link = navigation.querySelector(`a[data-path="${path}"]`);
      if (!link) return;
      if (path === 'contact') {
        link.textContent = 'Contact Us';
        link.href = '#get-started';
      }
      if (path === 'facts') link.textContent = 'Hacks';
      navigation.append(link);
    });
  }
  document.querySelectorAll('#services a[href="#work"]').forEach((link) => {
    link.href = '#work';
  });
  document.querySelectorAll('a[data-path="contact"]').forEach((link) => {
    link.textContent = 'Contact Us';
    link.href = '#get-started';
  });
  const footerServices = [...document.querySelectorAll('footer span')].find((item) => item.textContent.trim() === 'Creative Services');
  footerServices?.parentElement?.querySelectorAll('a[href="#"]').forEach((link) => {
    link.href = '#work';
  });
  if (navigation) {
    const headerInner = navigation.parentElement;
    const headerActions = headerInner?.lastElementChild;
    if (headerInner && headerActions && !document.getElementById('mobile-menu-toggle')) {
      const mobileMenuToggle = document.createElement('button');
      mobileMenuToggle.id = 'mobile-menu-toggle';
      mobileMenuToggle.className = 'mobile-menu-toggle xl:hidden';
      mobileMenuToggle.type = 'button';
      mobileMenuToggle.setAttribute('aria-label', 'Open navigation menu');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      mobileMenuToggle.innerHTML = '<span class="material-symbols-outlined" aria-hidden="true">menu</span>';

      const mobileMenu = document.createElement('div');
      mobileMenu.id = 'mobile-site-menu';
      mobileMenu.className = 'mobile-site-menu xl:hidden';
      mobileMenu.setAttribute('aria-hidden', 'true');
      ['home', 'services', 'work', 'packages', 'facts', 'contact'].forEach((path, index) => {
        const source = headerInner.querySelector(`a[data-path="${path}"]`);
        if (!source) return;
        const link = source.cloneNode(true);
        link.classList.remove('hidden', 'sm:inline-flex');
        link.className += ' mobile-site-menu-link';
        link.style.setProperty('--menu-index', index);
        link.addEventListener('click', (event) => {
          const target = document.getElementById(link.getAttribute('href').slice(1));
          if (!target) return;
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        mobileMenu.append(link);
      });
      const mobileAuthLinks = document.createElement('div');
      mobileAuthLinks.className = 'mobile-auth-links';
      ['login', 'sign-up'].forEach((path) => {
        const source = headerActions.querySelector(`a[data-path="${path}"]`);
        if (!source) return;
        const link = source.cloneNode(true);
        link.classList.remove('hidden', 'sm:inline-flex');
        link.classList.add('mobile-auth-link');
        mobileAuthLinks.append(link);
      });
      if (mobileAuthLinks.childElementCount) mobileMenu.append(mobileAuthLinks);
      headerInner.append(mobileMenuToggle);
      headerInner.parentElement.append(mobileMenu);

      const closeMobileMenu = () => {
        mobileMenu.classList.remove('is-open');
        mobileMenu.setAttribute('aria-hidden', 'true');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileMenuToggle.setAttribute('aria-label', 'Open navigation menu');
        mobileMenuToggle.querySelector('.material-symbols-outlined').textContent = 'menu';
      };
      mobileMenuToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('is-open');
        mobileMenu.setAttribute('aria-hidden', String(!isOpen));
        mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
        mobileMenuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
        mobileMenuToggle.querySelector('.material-symbols-outlined').textContent = isOpen ? 'close' : 'menu';
      });
      mobileMenu.addEventListener('click', (event) => {
        const link = event.target.closest('a');
        if (!link) return;
        window.setTimeout(closeMobileMenu, 0);
      });
    }
    const responsiveStyles = document.createElement('style');
    responsiveStyles.textContent = '.mobile-menu-toggle{position:relative;z-index:2;display:inline-flex;align-items:center;justify-content:center;width:2.75rem;height:2.75rem;border:1px solid rgba(132,148,143,.45);border-radius:.75rem;background:rgba(28,31,40,.8);color:#e0e2ee;touch-action:manipulation}.mobile-menu-toggle:hover{border-color:#00f0d0;color:#00f0d0}.mobile-site-menu{position:absolute;top:100%;left:0;right:0;z-index:1;display:grid;gap:.25rem;padding:.75rem 1rem 1rem;border-top:1px solid rgba(132,148,143,.2);background:rgba(16,19,28,.98);box-shadow:0 18px 30px rgba(0,0,0,.28)}.mobile-site-menu.hidden{display:none}.mobile-site-menu-link{display:block;padding:.75rem 1rem;border-radius:.5rem;color:#b9cac4;font-size:.95rem}.mobile-site-menu-link:hover,.mobile-site-menu-link:focus{background:#262a33;color:#00f0d0}.mobile-auth-links{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem;margin-top:.5rem;padding-top:.75rem;border-top:1px solid rgba(132,148,143,.2)}.mobile-auth-link{display:block!important;margin:0;text-align:center}.mobile-auth-link[data-path="login"]{background:#262a33;color:#e0e2ee}.mobile-auth-link[data-path="sign-up"]{background:#00f0d0;color:#00382f;font-weight:700}.account-section-top{margin-top:68px;padding-top:1rem;padding-bottom:1rem}.account-section-top .account-hero{margin-bottom:1rem;padding:1.25rem;background:rgba(28,31,40,.82);border:1px solid rgba(0,240,208,.18);border-radius:1rem;box-shadow:0 14px 36px rgba(0,0,0,.2)}.account-section-top .account-welcome{font-size:clamp(1.5rem,4vw,2.6rem);line-height:1.1}.account-section-top .account-email{margin-top:.5rem;font-size:.95rem;color:#b9cac4}.account-section-top .account-intro{margin-top:.5rem;font-size:.9rem;line-height:1.5}.account-section-top .account-record{padding:1rem}@media(min-width:768px){.account-section-top{margin-top:72px}}@media(min-width:1024px){.account-section-top{margin-top:84px}}@media(min-width:1280px){header>div>div:first-child{grid-column:1;grid-row:1;justify-self:start}header>div>nav{grid-column:2;grid-row:1;justify-self:center}header>div>div:nth-of-type(2){grid-column:3;grid-row:1;justify-self:end;width:auto}.mobile-menu-toggle{display:none!important}.mobile-site-menu{display:none!important}}@media(max-width:639px){.brand-logo-header{width:160px;height:60px}.mobile-menu-toggle{margin-left:auto}header > div > div:last-child{display:none}}@media(max-width:359px){.brand-logo-header{width:140px;height:54px}}@media(min-width:640px) and (max-width:1279px){.mobile-site-menu{left:1rem;right:1rem;border:1px solid rgba(132,148,143,.2);border-radius:.75rem}}html{overflow-x:hidden;overflow-y:auto}body{overflow-x:visible;overflow-y:visible}';
    document.head.append(responsiveStyles);
    const menuAnimationStyles = document.createElement('style');
    menuAnimationStyles.textContent = '.mobile-site-menu{opacity:0;visibility:hidden;transform:translateY(-.75rem) scale(.98);transform-origin:top;pointer-events:none;transition:opacity .2s ease,transform .2s ease,visibility .2s ease}.mobile-site-menu.is-open{opacity:1;visibility:visible;transform:translateY(0) scale(1);pointer-events:auto}.mobile-site-menu-link{opacity:0;transform:translateY(-.35rem);transition:opacity .2s ease,transform .2s ease;transition-delay:calc(var(--menu-index, 0) * 35ms)}.mobile-site-menu.is-open .mobile-site-menu-link{opacity:1;transform:translateY(0)}';
    document.head.append(menuAnimationStyles);
    const trustStyles = document.createElement('style');
    trustStyles.textContent = '.trust-strip{position:relative;isolation:isolate;border-top:1px solid rgba(0,240,208,.08);border-bottom:1px solid rgba(0,240,208,.08);background:linear-gradient(90deg,rgba(11,14,22,.98),rgba(24,27,36,.98),rgba(11,14,22,.98));box-shadow:0 10px 32px rgba(0,0,0,.18),inset 0 1px 0 rgba(255,255,255,.025)}.trust-strip::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 28% 50%,rgba(0,240,208,.1),transparent 34%),radial-gradient(ellipse at 76% 50%,rgba(98,235,215,.07),transparent 38%);pointer-events:none}.trust-strip > div{position:relative}.trust-strip > div::after{content:"";position:absolute;left:12%;right:12%;bottom:-1.5rem;height:3rem;background:rgba(0,240,208,.08);filter:blur(24px);opacity:.65;pointer-events:none}.trust-strip [class*="opacity-80"]{opacity:.95}';
    document.head.append(trustStyles);
  }
  if (navigation) {
    const activeClasses = (navigation.dataset.activeClasses || 'nav-link-active').split(/\s+/).filter(Boolean);
    const navigationTargets = [...navigation.querySelectorAll('a[data-path]')]
      .map((link) => ({ path: link.dataset.path, target: document.getElementById(link.getAttribute('href').slice(1)) }))
      .filter((item) => item.target);
    const navigationLinks = document.querySelectorAll('header nav a[data-path], #mobile-site-menu .mobile-site-menu-link[data-path]');
    const updateActiveNavigation = () => {
      if (!navigationTargets.length) return;
      const headerHeight = document.querySelector('header')?.getBoundingClientRect().height || 0;
      const activationLine = headerHeight + 48;
      let activeTarget = navigationTargets[0];
      navigationTargets.forEach((item) => {
        if (item.target.getBoundingClientRect().top <= activationLine) activeTarget = item;
      });
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        activeTarget = navigationTargets[navigationTargets.length - 1];
      }
      navigationLinks.forEach((link) => {
        const isActive = link.dataset.path === activeTarget.path;
        activeClasses.forEach((className) => link.classList.toggle(className, isActive));
        link.classList.toggle('text-on-surface-variant', !isActive);
        link.classList.toggle('hover:text-on-surface', !isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    let activeNavigationFrame = 0;
    const scheduleActiveNavigationUpdate = () => {
      if (activeNavigationFrame) return;
      activeNavigationFrame = window.requestAnimationFrame(() => {
        activeNavigationFrame = 0;
        updateActiveNavigation();
        updateNavbarVisibility();
      });
    };
    updateActiveNavigation();
    updateNavbarVisibility();
    window.addEventListener('scroll', scheduleActiveNavigationUpdate, { passive: true });
    window.addEventListener('resize', scheduleActiveNavigationUpdate);
    window.addEventListener('hashchange', scheduleActiveNavigationUpdate);
  }
  const clickSound = new Audio('assets/sounds/clickEffect.mp3');
  clickSound.preload = 'auto';
  clickSound.volume = 0.35;
  document.addEventListener('click', (event) => {
    if (!event.isTrusted || !(event.target instanceof Element)) return;
    const control = event.target.closest('button, a[href], [role="button"], input[type="button"], input[type="submit"]');
    if (!control || control.matches(':disabled, [aria-disabled="true"]')) return;
    clickSound.currentTime = 0;
    clickSound.play().catch((error) => {
      if (error.name !== 'AbortError') console.warn('Could not play the UI click sound.', error);
    });
  }, true);
  if (nicheStructure) {
    const nicheSubcategoryStyles = document.createElement('style');
    nicheSubcategoryStyles.textContent = '#niche-subcategories{width:100%;min-width:0;max-width:100%}.niche-subcategory-viewport{width:100%;overflow-x:auto;overflow-y:hidden;padding:.25rem 0 .5rem}.niche-subcategory-tabs{display:grid;grid-template-columns:minmax(0,1fr) minmax(32px,1fr) minmax(0,1fr) minmax(32px,1fr) minmax(0,1fr);align-items:center;width:100%;max-width:900px;margin:0 auto}.niche-subcategory-item{display:flex;align-items:center;min-width:0}.niche-subcategory-item .subcategory-tab{position:relative;display:inline-flex;align-items:center;justify-content:center;width:100%;padding:.5rem .75rem;font-size:.875rem;line-height:1.25rem}.niche-subcategory-item .subcategory-tab::before{content:"";width:6px;height:6px;flex:0 0 auto;margin-right:.5rem;border:1px solid currentColor;border-radius:9999px;opacity:.8;transition:background-color .25s ease,box-shadow .25s ease}.niche-subcategory-item .subcategory-tab[aria-selected="true"]::before{background:#00f0d0;box-shadow:0 0 10px rgba(0,240,208,.55)}.niche-subcategory-connector{height:1px;width:100%;background:linear-gradient(90deg,rgba(0,240,208,.45),rgba(132,148,143,.35),rgba(0,240,208,.45));opacity:.7;transition:opacity .25s ease}.niche-subcategory-viewport::-webkit-scrollbar{display:none}@media (max-width:640px){.niche-subcategory-tabs{min-width:560px;margin:0}.niche-subcategory-item .subcategory-tab{padding-inline:.5rem;font-size:.8125rem}.niche-subcategory-connector{min-width:24px}}';
    document.head.append(nicheSubcategoryStyles);
  }
  const videoCards = [...document.querySelectorAll('[data-video-container^="portfolio-"]')];
  const heroVideoCard = document.querySelector('[data-video-container="hero-ad"]');
  const heroVideo = heroVideoCard?.querySelector('video');
  const heroBackgroundVideo = document.querySelector('[data-hero-background]');
  const webpCanvas = document.createElement('canvas');
  const supportsWebp = webpCanvas.toDataURL('image/webp').startsWith('data:image/webp');
  function loadPortfolioPoster(card) {
    const video = card.querySelector('video');
    if (!video) return;
    const poster = supportsWebp
      ? video.dataset.posterWebp || video.dataset.poster
      : video.dataset.poster;
    if (!poster) return;
    video.poster = poster;
    delete video.dataset.poster;
    delete video.dataset.posterWebp;
  }
  const portfolioPosterObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        loadPortfolioPoster(entry.target);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '400px 0px' })
    : null;
  videoCards.forEach((card) => {
    if (portfolioPosterObserver) portfolioPosterObserver.observe(card);
    else loadPortfolioPoster(card);
  });
  function loadPortfolioVideo(card, video) {
    const source = card.dataset.videoSrc;
    if (!source) return false;
    loadPortfolioPoster(card);
    const sourceUrl = new URL(source, document.baseURI).href;
    if (video.src !== sourceUrl) {
      video.src = sourceUrl;
      video.load();
    }
    return true;
  }
  const heroVideoPlaylist = [
    heroVideoCard?.dataset.videoSrc,
    ...videoCards.map((card) => card.dataset.videoSrc)
  ].filter((source, index, sources) => Boolean(source) && sources.indexOf(source) === index);
  const videoLightbox = document.getElementById('video-lightbox');
  const videoModalPlayer = document.getElementById('video-modal-player');
  const videoModalSource = document.getElementById('video-modal-source');
  const closeVideoModal = document.getElementById('close-video-modal');

  const updateVideoNavbarVisibility = (isPlaying) => {
    document.body.classList.toggle('video-playing', isPlaying);
    if (!siteHeader) return;
    siteHeader.classList.toggle('navbar-hidden', isPlaying);
    if (isPlaying) lastNavbarScrollY = window.scrollY;
  };
  videoModalPlayer?.addEventListener('play', () => updateVideoNavbarVisibility(true));
  videoModalPlayer?.addEventListener('pause', () => updateVideoNavbarVisibility(false));
  videoModalPlayer?.addEventListener('ended', () => updateVideoNavbarVisibility(false));
  const portfolioPreviewTimers = new WeakMap();
  document.querySelectorAll('video:not(#video-modal-player)').forEach((video) => {
    const portfolioCard = video.closest('[data-video-container^="portfolio-"]');
    if (portfolioCard) {
      video.muted = true;
      video.defaultMuted = true;
      video.preload = 'none';
    } else if (video === heroBackgroundVideo) {
      video.muted = true;
      video.defaultMuted = true;
      video.autoplay = false;
      video.loop = true;
      video.preload = 'none';
    } else if (video === heroVideo) {
      video.muted = true;
      video.defaultMuted = true;
      video.autoplay = true;
      video.loop = false;
      video.preload = 'auto';
    } else {
      video.removeAttribute('muted');
      video.muted = false;
    }
  });
  let heroIsVisible = true;
  let heroBackgroundPlaybackTimer = 0;
  function playHeroBackground() {
    if (!heroBackgroundVideo || heroBackgroundPlaybackTimer || !heroBackgroundVideo.paused) return;
    heroBackgroundPlaybackTimer = window.setTimeout(() => {
      heroBackgroundPlaybackTimer = 0;
      heroBackgroundVideo.play().catch((error) => {
        if (error.name !== 'AbortError') console.warn('Could not autoplay the hero background video.', error);
      });
    }, 1200);
  }
  playHeroBackground();
  let heroVideoIndex = 0;
  function playHeroPlaylistItem(index) {
    if (!heroVideo || !heroVideoCard) return;
    const source = heroVideoPlaylist[index];
    if (!source) return;
    heroVideoIndex = index;
    heroVideoCard.dataset.videoSrc = source;
    const sourceUrl = new URL(source, document.baseURI).href;
    if (heroVideo.src !== sourceUrl) {
      heroVideo.src = sourceUrl;
      heroVideo.load();
    }
    heroVideo.muted = true;
    heroVideo.play().catch((error) => {
      if (error.name !== 'AbortError') console.warn('Could not play the hero video playlist.', error);
    });
  }
  if (heroVideo && heroVideoPlaylist.length) {
    heroVideo.addEventListener('ended', () => {
      if (heroIsVisible && !document.hidden) {
        playHeroPlaylistItem((heroVideoIndex + 1) % heroVideoPlaylist.length);
      }
    });
    playHeroPlaylistItem(heroVideoIndex);
  }
  function updateHeroPlayback() {
    const shouldPlay = heroIsVisible && !document.hidden;
    if (!shouldPlay) {
      if (heroBackgroundPlaybackTimer) {
        window.clearTimeout(heroBackgroundPlaybackTimer);
        heroBackgroundPlaybackTimer = 0;
      }
      heroBackgroundVideo?.pause();
      heroVideo?.pause();
      return;
    }
    playHeroBackground();
    if (heroVideo?.paused) playHeroPlaylistItem(heroVideoIndex);
  }
  const heroSection = document.querySelector('#home');
  if ('IntersectionObserver' in window && heroSection) {
    const heroVisibilityObserver = new IntersectionObserver(([entry]) => {
      heroIsVisible = entry.isIntersecting;
      updateHeroPlayback();
    }, { threshold: 0.05 });
    heroVisibilityObserver.observe(heroSection);
  }
  document.addEventListener('visibilitychange', updateHeroPlayback);
  function stopPortfolioPreview(card) {
    const timer = portfolioPreviewTimers.get(card);
    if (timer) window.clearTimeout(timer);
    portfolioPreviewTimers.delete(card);
    card.classList.remove('is-previewing');
    const video = card.querySelector('video');
    if (!video) return;
    video.pause();
    if (video.readyState > 0) video.currentTime = 0;
    if (video.hasAttribute('src')) {
      video.removeAttribute('src');
      video.load();
    }
  }

  function schedulePortfolioPreview(card, event) {
    if (event.pointerType !== 'mouse') return;
    const timer = window.setTimeout(() => {
      portfolioPreviewTimers.delete(card);
      const video = card.querySelector('video');
      if (!video || !card.matches(':hover') || card.classList.contains('hidden')) return;
      if (!loadPortfolioVideo(card, video)) return;
      video.muted = true;
      video.volume = 0;
      video.play().then(() => {
        if (card.matches(':hover')) card.classList.add('is-previewing');
        else stopPortfolioPreview(card);
      }).catch((error) => {
        if (error.name !== 'AbortError') console.warn('Could not play the portfolio video preview.', error);
      });
    }, 800);
    portfolioPreviewTimers.set(card, timer);
  }
  const portfolioSliderStyles = document.createElement('style');
  portfolioSliderStyles.textContent = '.portfolio-slider{position:relative;overflow:hidden}.portfolio-slider-track{display:flex;gap:1.5rem;transition:transform .35s ease;touch-action:pan-y;user-select:none}.portfolio-card-shell{flex:0 0 calc((100% - (var(--slides-per-view) - 1) * 1.5rem) / var(--slides-per-view));max-width:calc((100% - (var(--slides-per-view) - 1) * 1.5rem) / var(--slides-per-view));}.portfolio-slider-control{display:inline-flex;align-items:center;justify-content:center;width:2.5rem;height:2.5rem;border-radius:9999px;background:rgba(28,31,40,.9);border:1px solid rgba(0,240,208,.25);color:#e0e2ee;transition:all .2s ease}.portfolio-slider-control:hover{background:rgba(0,240,208,.12);border-color:rgba(0,240,208,.5);transform:translateY(-1px)}.portfolio-slider-control:disabled{opacity:.35;cursor:not-allowed}.portfolio-slider-control:disabled:hover{transform:none}.video-modal-open{overflow:hidden}.video-lightbox{opacity:0;transition:opacity .2s ease}.video-lightbox.flex{opacity:1}.video-lightbox-panel{transform:translateY(12px) scale(.98);opacity:0;transition:transform .25s ease,opacity .25s ease}.video-lightbox.flex .video-lightbox-panel{transform:translateY(0) scale(1);opacity:1}@media (max-width:768px){.portfolio-card-shell{flex-basis:100%;max-width:100%}}';
  document.head.append(portfolioSliderStyles);
  const allSlider = document.querySelector('.portfolio-slider[data-slider="all"]');
  const allTrack = allSlider?.querySelector('.portfolio-slider-track');
  document.querySelectorAll('#fashion-apparel .portfolio-card-shell, #fitness .portfolio-card-shell').forEach((card) => {
    if (allTrack) allTrack.append(card);
  });
  if (allTrack) {
    const featuredAllOrder = ['portfolio-fashion-1', 'portfolio-beauty-3', 'portfolio-fitness-2'];
    const dessertCard = allTrack.querySelector('[data-video-container="portfolio-beauty-1"]');
    dessertCard?.setAttribute('data-exclude-from-all', 'true');
    dessertCard?.classList.add('hidden');
    [...allTrack.querySelectorAll('.portfolio-card-shell')]
      .sort((firstCard, secondCard) => {
        const firstRank = featuredAllOrder.indexOf(firstCard.dataset.videoContainer);
        const secondRank = featuredAllOrder.indexOf(secondCard.dataset.videoContainer);
        if (firstRank !== -1 || secondRank !== -1) return (firstRank === -1 ? featuredAllOrder.length : firstRank) - (secondRank === -1 ? featuredAllOrder.length : secondRank);
        return 0;
      })
      .forEach((card) => allTrack.append(card));
  }
  document.querySelector('#fashion-apparel')?.remove();
  document.querySelector('#fitness')?.remove();
  const portfolioSliders = allSlider ? [allSlider] : [];
  const nicheAliases = {
    'beauty & skincare': 'Beauty & Personal Care',
    technology: 'Gadgets',
    'health & wellness': 'Fitness'
  };
  function releaseModalScrollLock() {
    if (document.querySelector('.auth-backdrop, #strategy-modal.flex, #video-lightbox.flex')) return;
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
  }
  function closeVideoPlayer() {
    if (videoModalPlayer) {
      videoModalPlayer.pause();
      videoModalPlayer.muted = false;
      videoModalPlayer.removeAttribute('src');
      if (videoModalSource) videoModalSource.removeAttribute('src');
      videoModalPlayer.load();
    }
    if (videoLightbox) {
      videoLightbox.classList.add('hidden');
      videoLightbox.classList.remove('flex');
      videoLightbox.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('video-modal-open');
    updateVideoNavbarVisibility(false);
    releaseModalScrollLock();
    updateHeroPlayback();
  }
  function openVideoPlayer(card) {
    if (!card || !videoModalPlayer || !videoLightbox) return;
    const videoPath = card.dataset.videoSrc;
    if (!videoPath) return;
    heroBackgroundVideo?.pause();
    heroVideo?.pause();
    const videoUrl = new URL(videoPath, document.baseURI).href;
    const handleVideoError = () => {
      videoModalPlayer.removeEventListener('loadedmetadata', startPlayback);
      videoModalPlayer.controls = true;
      videoModalPlayer.setAttribute('aria-label', 'Video playback failed. Please try again.');
    };
    const startPlayback = () => {
      videoModalPlayer.removeEventListener('error', handleVideoError);
      videoModalPlayer.muted = false;
      videoModalPlayer.volume = 1;
      videoModalPlayer.play().catch(() => {
        videoModalPlayer.controls = true;
      });
    };
    videoModalPlayer.pause();
    videoModalPlayer.removeAttribute('src');
    if (videoModalSource) videoModalSource.removeAttribute('src');
    videoModalPlayer.muted = false;
    videoModalPlayer.volume = 1;
    videoModalPlayer.removeEventListener('loadedmetadata', startPlayback);
    videoModalPlayer.removeEventListener('error', handleVideoError);
    videoModalPlayer.addEventListener('loadedmetadata', startPlayback, { once: true });
    videoModalPlayer.addEventListener('error', handleVideoError, { once: true });
    videoModalPlayer.src = videoUrl;
    videoModalPlayer.controls = true;
    videoLightbox.classList.remove('hidden');
    videoLightbox.classList.add('flex');
    videoLightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('video-modal-open');
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    videoModalPlayer.load();
    startPlayback();
  }
  if (closeVideoModal) {
    closeVideoModal.addEventListener('click', closeVideoPlayer);
  }
  if (videoLightbox) {
    videoLightbox.addEventListener('click', (event) => {
      if (event.target === videoLightbox) closeVideoPlayer();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && videoLightbox?.classList.contains('flex')) closeVideoPlayer();
  });

  const portfolioSlidesPerView = () => window.innerWidth <= 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  function updatePortfolioSliders() {
    portfolioSliders.forEach((slider) => {
      const cards = [...slider.querySelectorAll('.portfolio-card-shell:not(.hidden)')];
      if (!cards.length) return;
      const visible = portfolioSlidesPerView();
      slider.style.setProperty('--slides-per-view', String(visible));
      const maxIndex = Math.max(0, cards.length - visible);
      const current = Math.min(Number(slider.dataset.index || '0'), maxIndex);
      const activeDotIndex = Math.min(Number(slider.dataset.activeDot || current), cards.length - 1);
      slider.dataset.index = String(current);
      slider.dataset.activeDot = String(activeDotIndex);
      const track = slider.querySelector('.portfolio-slider-track');
      if (!track) return;
      const offset = (cards[0].offsetWidth + 24) * current;
      track.style.transform = `translateX(-${offset}px)`;
      const prev = slider.querySelector('[data-slide="prev"]');
      const next = slider.querySelector('[data-slide="next"]');
      if (prev) prev.disabled = current === 0;
      if (next) next.disabled = current >= maxIndex;

      const dots = slider.querySelector('[data-slider-dots]');
      if (dots) {
        const cardsKey = cards.map((card) => card.dataset.videoContainer).join('|');
        if (dots.dataset.cards !== cardsKey) {
          dots.replaceChildren();
          cards.forEach((card, index) => {
            const videoName = card.querySelector('.video-trigger')?.getAttribute('aria-label')
              ?.replace(/^Play\s+/i, '') || `video ${index + 1}`;
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'portfolio-slider-dot';
            dot.dataset.slideTo = String(index);
            dot.setAttribute('aria-label', `Show ${videoName}`);
            dot.title = videoName;
            dot.addEventListener('click', () => {
              const targetIndex = Number(dot.dataset.slideTo);
              const maxSlideIndex = Math.max(0, cards.length - portfolioSlidesPerView());
              slider.dataset.index = String(Math.min(targetIndex, maxSlideIndex));
              slider.dataset.activeDot = String(targetIndex);
              updatePortfolioSliders();
              schedulePortfolioAutoplay();
            });
            dots.append(dot);
          });
          dots.dataset.cards = cardsKey;
        }
        dots.querySelectorAll('.portfolio-slider-dot').forEach((dot, index) => {
          if (index === activeDotIndex) dot.setAttribute('aria-current', 'true');
          else dot.removeAttribute('aria-current');
        });
      }
    });
  }

  let portfolioAutoplayTimer;
  function schedulePortfolioAutoplay() {
    window.clearTimeout(portfolioAutoplayTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    portfolioAutoplayTimer = window.setTimeout(() => {
      if (
        document.hidden
        || allSlider?.matches(':hover')
        || allSlider?.contains(document.activeElement)
        || videoLightbox?.classList.contains('flex')
      ) {
        schedulePortfolioAutoplay();
        return;
      }
      const cards = [...(allSlider?.querySelectorAll('.portfolio-card-shell:not(.hidden)') || [])];
      const visible = portfolioSlidesPerView();
      const maxIndex = Math.max(0, cards.length - visible);
      if (maxIndex > 0 && allSlider) {
        const current = Number(allSlider.dataset.index || '0');
        const nextIndex = current >= maxIndex ? 0 : current + 1;
        allSlider.dataset.index = String(nextIndex);
        allSlider.dataset.activeDot = String(nextIndex);
        updatePortfolioSliders();
      }
      schedulePortfolioAutoplay();
    }, 1700);
  }

  portfolioSliders.forEach((slider) => {
    const track = slider.querySelector('.portfolio-slider-track');
    if (!track) return;
    slider.dataset.index = '0';
    slider.dataset.activeDot = '0';
    slider.querySelectorAll('[data-slide]').forEach((button) => {
      button.addEventListener('click', () => {
        const cards = [...slider.querySelectorAll('.portfolio-card-shell:not(.hidden)')];
        const current = Number(slider.dataset.index || '0');
        const visible = portfolioSlidesPerView();
        const maxIndex = Math.max(0, cards.length - visible);
        const direction = button.dataset.slide === 'next' ? 1 : -1;
        const nextIndex = Math.min(maxIndex, Math.max(0, current + direction));
        slider.dataset.index = String(nextIndex);
        slider.dataset.activeDot = String(nextIndex);
        updatePortfolioSliders();
        schedulePortfolioAutoplay();
      });
    });
    let startX = 0;
    track.addEventListener('pointerdown', (event) => {
      startX = event.clientX;
    });
    track.addEventListener('pointerup', (event) => {
      const distance = event.clientX - startX;
      if (Math.abs(distance) < 40) return;
      const cards = [...slider.querySelectorAll('.portfolio-card-shell:not(.hidden)')];
      const current = Number(slider.dataset.index || '0');
      const visible = portfolioSlidesPerView();
      const maxIndex = Math.max(0, cards.length - visible);
      const direction = distance < 0 ? 1 : -1;
      const nextIndex = Math.min(maxIndex, Math.max(0, current + direction));
      slider.dataset.index = String(nextIndex);
      slider.dataset.activeDot = String(nextIndex);
      updatePortfolioSliders();
      schedulePortfolioAutoplay();
    });
  });

  window.addEventListener('resize', updatePortfolioSliders);
  updatePortfolioSliders();
  schedulePortfolioAutoplay();

  videoCards.forEach((card) => {
    const category = card.querySelector('span[class*="uppercase"]')?.textContent.trim().toLowerCase() || '';
    const wrapper = card.closest('.group');
    if (wrapper) {
      wrapper.dataset.niche = nicheAliases[category] || wrapper.dataset.niche || '';
      wrapper.dataset.subcategory = wrapper.dataset.subcategory || '';
      card.addEventListener('pointerenter', (event) => schedulePortfolioPreview(card, event));
      card.addEventListener('pointerleave', () => stopPortfolioPreview(card));
    }
  });

  const form = document.getElementById('lead-form');
  const success = document.getElementById('form-success');

  document.querySelectorAll('#portfolio-filters .filter-btn').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.textContent.trim();
      if (nicheStructure) {
        const subcategories = nicheSubcategories[filter] || [];
        nicheStructure.innerHTML = filter === 'All' || !subcategories.length ? '' : `<div class="niche-subcategory-viewport"><div class="niche-subcategory-tabs" role="tablist" aria-label="${filter} subcategories">${subcategories.map((subcategory, index) => `${index > 0 ? '<span class="niche-subcategory-connector" aria-hidden="true"></span>' : ''}<div class="niche-subcategory-item"><button type="button" class="subcategory-tab font-label-sm text-xs transition-colors ${index === 0 ? 'text-primary-container' : 'text-on-surface-variant hover:text-on-surface'}" data-subcategory="${subcategory}" role="tab" aria-selected="${index === 0}">${subcategory}</button></div>`).join('')}</div></div>`;
        nicheStructure.querySelectorAll('.subcategory-tab').forEach((tab) => {
          tab.addEventListener('click', () => {
            nicheStructure.querySelectorAll('.subcategory-tab').forEach((item) => {
              item.classList.toggle('text-primary-container', item === tab);
              item.classList.toggle('border-b', item === tab);
              item.classList.toggle('border-primary-container', item === tab);
              item.classList.toggle('text-on-surface-variant', item !== tab);
              item.setAttribute('aria-selected', item === tab ? 'true' : 'false');
            });
            filterVideos(filter, tab.dataset.subcategory);
          });
        });
      }
      filterVideos(filter);
    });
  });

  function filterVideos(niche, subcategory) {
    document.querySelectorAll('#portfolio-filters .filter-btn').forEach((item) => {
      item.classList.toggle('active', item.textContent.trim() === niche);
      item.classList.toggle('bg-primary-container', item.textContent.trim() === niche);
      item.classList.toggle('text-on-primary-container', item.textContent.trim() === niche);
      item.classList.toggle('bg-surface-container', item.textContent.trim() !== niche);
      item.classList.toggle('text-on-surface-variant', item.textContent.trim() !== niche);
    });

    videoCards.forEach((card) => {
      const wrapper = card.closest('.group');
      const visible = niche === 'All'
        ? wrapper?.dataset.excludeFromAll !== 'true'
        : (wrapper?.dataset.niche === niche && (!subcategory || wrapper.dataset.subcategory === subcategory));
      if (wrapper) {
        wrapper.classList.toggle('hidden', !visible);
        if (!visible) stopPortfolioPreview(wrapper);
      }
    });
    if (allSlider) {
      allSlider.dataset.index = '0';
      allSlider.dataset.activeDot = '0';
      updatePortfolioSliders();
    }
    schedulePortfolioAutoplay();
  }

  document.addEventListener('click', (event) => {
    const card = event.target.closest('[data-video-src].video-card');
    if (!card || !videoModalPlayer || !videoLightbox) return;
    event.preventDefault();
    event.stopPropagation();
    stopPortfolioPreview(card);
    openVideoPlayer(card);
  });
  document.querySelectorAll('[data-video-src].video-card .video-trigger').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const card = trigger.closest('[data-video-src].video-card');
      if (card) stopPortfolioPreview(card);
      openVideoPlayer(card);
    });
  });
  document.querySelector('.hero-video-trigger')?.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    openVideoPlayer(document.querySelector('[data-video-container="hero-ad"]'));
  });

  const authLinks = document.querySelectorAll('a[data-path="login"]:not([data-mobile-auth]), a[data-path="sign-up"]:not([data-mobile-auth])');
  const authStyles = document.createElement('style');
  authStyles.textContent = '.authenticated-user{color:#00f0d0!important;font-weight:700;text-shadow:0 0 14px rgba(0,240,208,.28)}.auth-backdrop{position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:20px;background:rgba(5,8,16,.78);backdrop-filter:blur(12px)}.auth-modal{width:min(100%,460px);padding:28px;border:1px solid rgba(0,240,208,.28);border-radius:16px;background:#1c1f28;color:#e0e2ee;box-shadow:0 24px 80px rgba(0,0,0,.55)}.auth-modal h2{margin:0;color:#e0e2ee}.auth-modal label{display:grid;gap:6px;color:#b9cac4;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.08em}.auth-modal input{width:100%;padding:13px 15px;border:1px solid #3a4a46;border-radius:8px;background:#0b0e16;color:#e0e2ee;font:inherit}.auth-modal input:focus{outline:2px solid rgba(0,240,208,.45);outline-offset:1px;border-color:#00f0d0}.auth-modal form{display:grid;gap:14px;margin-top:20px}.auth-error{min-height:20px;color:#ffb4ab;font-size:13px}.auth-success{color:#00f0d0;font-size:13px}.auth-close{float:right;background:transparent;color:#b9cac4;padding:4px 8px;font-size:20px}.auth-close:hover{color:#00f0d0}.auth-submit{width:100%;padding:13px 16px;border:0;border-radius:999px;background:#00f0d0;color:#00382f;font-weight:700;cursor:pointer;box-shadow:0 0 20px rgba(0,240,208,.35);transition:transform .2s ease,box-shadow .2s ease,opacity .2s ease}.auth-submit:hover:not(:disabled){background:#30fddd;box-shadow:0 0 28px rgba(0,240,208,.55);transform:translateY(-1px)}.auth-submit:disabled{opacity:.8;cursor:wait}.password-wrap{position:relative}.password-wrap input{padding-right:52px}.password-toggle{position:absolute;right:8px;top:50%;transform:translateY(-50%);padding:7px;background:transparent;color:#84948f}.password-toggle:hover{color:#00f0d0}.auth-link{padding:0;background:transparent;color:#00f0d0;font-size:13px;text-align:right;cursor:pointer}.auth-link:hover{text-decoration:underline}.auth-actions{display:flex;justify-content:space-between;align-items:center;gap:12px}.auth-countdown{color:#b9cac4;font-size:13px}.auth-hint{color:#b9cac4;font-size:13px;line-height:1.5}.password-strength{color:#b9cac4;font-size:12px}.account-record{border:1px solid rgba(0,240,208,.18);background:rgba(28,31,40,.78);border-radius:12px;padding:18px}.account-status{color:#00f0d0;text-transform:capitalize}.account-hero{position:relative;overflow:hidden;border:1px solid rgba(0,240,208,.22);border-radius:20px;padding:clamp(24px,5vw,56px);background:linear-gradient(135deg,rgba(38,42,51,.98),rgba(16,19,28,.96));box-shadow:0 24px 70px rgba(0,0,0,.28)}.account-hero::after{content:"";position:absolute;right:-90px;top:-120px;width:300px;height:300px;border:1px solid rgba(0,240,208,.16);border-radius:50%;box-shadow:0 0 0 28px rgba(0,240,208,.035),0 0 0 56px rgba(0,240,208,.025);pointer-events:none}.account-welcome{position:relative;z-index:1;max-width:760px;font-size:clamp(2.2rem,5vw,4.8rem);line-height:1.02;letter-spacing:-.02em}.account-welcome-name{color:#00f0d0}.account-intro{position:relative;z-index:1;max-width:620px}.account-email{overflow-wrap:anywhere}';
  document.head.append(authStyles);

  function closeAuthBackdrop(backdrop) {
    backdrop.remove();
    releaseModalScrollLock();
  }

  function updateAuthenticatedNav(user) {
    document.querySelectorAll('a[data-path="login"]').forEach((loginLink) => {
      loginLink.textContent = user ? `Welcome ${user.name}` : 'Login';
      loginLink.classList.toggle('authenticated-user', Boolean(user));
      loginLink.title = user ? `Signed in as ${user.name}` : '';
      loginLink.href = user ? '#account' : '#';
      loginLink.dataset.authenticated = user ? 'true' : 'false';
    });
    document.querySelectorAll('a[data-path="sign-up"]').forEach((signupLink) => {
      signupLink.textContent = user ? 'Log out' : 'Sign Up';
      signupLink.href = '#';
      signupLink.dataset.authenticated = user ? 'true' : 'false';
      signupLink.dataset.action = user ? 'logout' : 'signup';
      signupLink.classList.remove('hidden');
    });
  }

  function maskEmail(email) {
    const [localPart, domain] = String(email || '').split('@');
    if (!localPart || !domain) return '';
    const visibleCharacters = Math.min(6, Math.max(2, Math.ceil(localPart.length / 2)));
    return `${localPart.slice(0, visibleCharacters)}***@${domain}`;
  }

  async function loadAccount(user) {
    updateAuthenticatedNav(user);
    const target = document.querySelector('main section');
    if (!target) return;
    document.getElementById('account')?.remove();
    const accountSection = document.createElement('section');
    accountSection.id = 'account';
    accountSection.className = 'account-section-top py-space-lg bg-surface relative';
    accountSection.innerHTML = '<div class="max-w-[1240px] mx-auto px-gutter-desktop"><div class="account-hero mb-space-xl"><span class="relative z-10 font-label-sm text-label-sm text-primary uppercase tracking-widest">YOUR CLIENT PORTAL</span><h2 class="account-welcome text-on-surface mt-space-md">Welcome back, <span class="account-welcome-name"></span>.</h2><p class="account-intro font-body-lg text-body-lg text-on-surface-variant mt-space-md">You are securely signed in to your personal INKNOVIO TECH workspace. Your account and project activity are ready whenever you are.</p></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-space-lg"><div class="account-record lg:col-span-1"><span class="font-label-sm text-primary uppercase tracking-wider">Account</span><h3 class="font-headline-sm text-on-surface mt-space-sm account-email"></h3><p class="font-body-sm text-on-surface-variant mt-space-xs">Member since <span class="account-date"></span></p></div><div class="account-record lg:col-span-2"><div class="flex items-center justify-between gap-space-md"><div><span class="font-label-sm text-primary uppercase tracking-wider">Client activity</span><h3 class="font-headline-sm text-on-surface mt-space-sm">Projects and requests</h3></div><span class="account-status font-label-sm"></span></div><div class="account-projects grid gap-space-sm mt-space-md"></div></div></div></div>';
    target.parentNode.insertBefore(accountSection, target);
    const accountEmail = accountSection.querySelector('.account-email');
    accountSection.querySelector('.account-welcome')?.insertAdjacentElement('afterend', accountEmail);
    accountSection.querySelector('.account-welcome-name').textContent = user.name;
    accountSection.querySelector('.account-email').textContent = maskEmail(user.email);
    const accountResponse = await fetch('/api/account');
    if (!accountResponse.ok) return;
    const account = await accountResponse.json();
    accountSection.querySelector('.account-welcome-name').textContent = account.user.name;
    accountSection.querySelector('.account-email').textContent = maskEmail(account.user.email);
    accountSection.querySelector('.account-date').textContent = new Date(account.user.createdAt).toLocaleDateString();
    accountSection.querySelector('.account-status').textContent = account.projects.length ? `${account.projects.length} record${account.projects.length === 1 ? '' : 's'}` : 'New client';
    const projects = accountSection.querySelector('.account-projects');
    projects.innerHTML = account.projects.length ? account.projects.map((project) => `<div class="flex items-center justify-between gap-space-md account-record"><div><strong class="text-on-surface">${project.name}</strong><p class="font-body-sm text-on-surface-variant">${project.service}</p></div><span class="account-status font-label-sm">${project.status}</span></div>`).join('') : '<p class="font-body-md text-on-surface-variant">No previous projects or activity yet. Your first project will appear here after you get started.</p>';
  }

  async function requestAuthApi(path, options) {
    let response;
    try {
      response = await fetch(path, options);
    } catch {
      throw new Error('Unable to connect to the authentication server. Please try again.');
    }
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'The authentication service is temporarily unavailable.');
    return result;
  }

  function openPasswordRecovery() {
    document.querySelector('.auth-backdrop')?.remove();
    const backdrop = document.createElement('div');
    backdrop.className = 'auth-backdrop';
    backdrop.innerHTML = '<section class="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title"><button class="auth-close" type="button" aria-label="Close">&times;</button><div class="auth-body"></div></section>';
    document.body.append(backdrop);
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    const body = backdrop.querySelector('.auth-body');
    let countdownTimer;
    const close = () => { clearInterval(countdownTimer); closeAuthBackdrop(backdrop); };
    backdrop.querySelector('.auth-close').addEventListener('click', close);
    backdrop.addEventListener('click', (event) => { if (event.target === backdrop) close(); });
    const setBusy = (button, busyText, busy) => { if (!button) return; if (busy) { button.dataset.originalText = button.textContent; button.textContent = busyText; } else { button.textContent = button.dataset.originalText || button.textContent; } button.disabled = busy; };
    const wirePasswordToggles = () => backdrop.querySelectorAll('.password-toggle').forEach((toggle) => toggle.addEventListener('click', () => {
      const input = toggle.previousElementSibling;
      const visible = input.type === 'text';
      input.type = visible ? 'password' : 'text';
      toggle.setAttribute('aria-label', `${visible ? 'Show' : 'Hide'} password`);
    }));
    const renderIdentifier = () => {
      clearInterval(countdownTimer);
      body.innerHTML = '<span class="font-label-sm text-primary uppercase tracking-widest">Account recovery</span><h2 id="auth-title" class="font-headline-lg text-on-surface">Forgot Password?</h2><p class="font-body-sm text-on-surface-variant">Enter your registered email address. We will send a verification code if an account matches.</p><form novalidate><div class="auth-error" role="alert"></div><label>Email<input name="identifier" type="email" autocomplete="email" required placeholder="you@example.com"></label><button class="auth-submit" type="submit">Send verification code</button></form>';
      const form = body.querySelector('form');
      const error = body.querySelector('.auth-error');
      form.querySelector('input').focus();
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        error.textContent = '';
        const button = form.querySelector('.auth-submit');
        setBusy(button, 'Sending code...', true);
        try {
          const result = await requestAuthApi('/api/auth/password-reset/request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifier: form.identifier.value }) });
          renderVerify(result.challengeId, result.expiresAt);
        } catch (recoveryError) {
          error.textContent = recoveryError.message;
          setBusy(button, '', false);
        }
      });
    };
    const renderVerify = (challengeId, expiresAt) => {
      clearInterval(countdownTimer);
      body.innerHTML = '<span class="font-label-sm text-primary uppercase tracking-widest">Verification</span><h2 id="auth-title" class="font-headline-lg text-on-surface">Enter your code</h2><p class="auth-hint">Enter the six-digit verification code sent to your registered email. Your code expires in 3 minutes.</p><form novalidate><div class="auth-error" role="alert"></div><label>Verification code<input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required></label><div class="auth-actions"><span class="auth-countdown" aria-live="polite"></span><button class="auth-link" type="button" data-resend>Resend code</button></div><button class="auth-submit" type="submit">Verify code</button></form>';
      const form = body.querySelector('form');
      const error = body.querySelector('.auth-error');
      const countdown = body.querySelector('.auth-countdown');
      const resend = body.querySelector('[data-resend]');
      let expiresAtMs = Number(expiresAt);
      let resendAvailableAt = Date.now() + 60 * 1000;
      const updateCountdown = () => {
        const secondsLeft = Math.max(0, Math.ceil((expiresAtMs - Date.now()) / 1000));
        const minutes = Math.floor(secondsLeft / 60);
        const seconds = String(secondsLeft % 60).padStart(2, '0');
        countdown.textContent = secondsLeft ? `Code expires in ${minutes}:${seconds}` : 'Code expired. Request a new code.';
        resend.disabled = Date.now() < resendAvailableAt;
      };
      updateCountdown();
      countdownTimer = setInterval(updateCountdown, 1000);
      form.querySelector('input').focus();
      resend.addEventListener('click', async () => {
        error.textContent = '';
        setBusy(resend, 'Sending...', true);
        try {
          const result = await requestAuthApi('/api/auth/password-reset/resend', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ challengeId }) });
          expiresAtMs = Number(result.expiresAt);
          resendAvailableAt = Date.now() + 60 * 1000;
          updateCountdown();
        } catch (resendError) {
          error.textContent = resendError.message;
        } finally {
          setBusy(resend, '', false);
        }
      });
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        error.textContent = '';
        const button = form.querySelector('.auth-submit');
        setBusy(button, 'Verifying...', true);
        try {
          await requestAuthApi('/api/auth/password-reset/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ challengeId, code: form.code.value }) });
          renderReset();
        } catch (verifyError) {
          error.textContent = verifyError.message;
          setBusy(button, '', false);
        }
      });
    };
    const renderReset = () => {
      clearInterval(countdownTimer);
      body.innerHTML = '<span class="font-label-sm text-primary uppercase tracking-widest">New credentials</span><h2 id="auth-title" class="font-headline-lg text-on-surface">Create New Password</h2><p class="font-body-sm text-on-surface-variant">Use 8-72 characters with uppercase, lowercase, number, and symbol.</p><form novalidate><div class="auth-error" role="alert"></div><label>New password<span class="password-wrap"><input name="password" type="password" autocomplete="new-password" required minlength="8" maxlength="72"><button class="password-toggle" type="button" aria-label="Show password">&#128065;</button></span></label><label>Confirm new password<span class="password-wrap"><input name="confirmPassword" type="password" autocomplete="new-password" required minlength="8" maxlength="72"><button class="password-toggle" type="button" aria-label="Show password">&#128065;</button></span></label><div class="password-strength">Password must include uppercase, lowercase, number, and symbol.</div><button class="auth-submit" type="submit">Reset password</button></form>';
      wirePasswordToggles();
      const form = body.querySelector('form');
      const error = body.querySelector('.auth-error');
      form.querySelector('input').focus();
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        error.textContent = '';
        const button = form.querySelector('.auth-submit');
        setBusy(button, 'Updating password...', true);
        try {
          await requestAuthApi('/api/auth/password-reset/reset', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: form.password.value, confirmPassword: form.confirmPassword.value }) });
          clearInterval(countdownTimer);
          body.innerHTML = '<span class="font-label-sm text-primary uppercase tracking-widest">Complete</span><h2 id="auth-title" class="font-headline-lg text-on-surface">Password updated successfully.</h2><p class="font-body-sm text-on-surface-variant">Your password has been changed. You can now log in with your new password.</p><button class="auth-submit" type="button" data-continue-login>Continue to Login</button>';
          body.querySelector('[data-continue-login]').addEventListener('click', () => { closeAuthBackdrop(backdrop); openAuth('login'); });
        } catch (resetError) {
          error.textContent = resetError.message;
          setBusy(button, '', false);
        }
      });
    };
    renderIdentifier();
  }

  function openAuth(mode) {
    document.querySelector('.auth-backdrop')?.remove();
    const signup = mode === 'signup';
    const backdrop = document.createElement('div');
    backdrop.className = 'auth-backdrop';
    const passwordField = (name, autocomplete, label) => `<label>${label}<span class="password-wrap"><input name="${name}" type="password" autocomplete="${autocomplete}" required${signup ? ' minlength="8" maxlength="72"' : ''}><button class="password-toggle" type="button" aria-label="Show ${label.toLowerCase()}">&#128065;</button></span></label>`;
    backdrop.innerHTML = `<section class="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title"><button class="auth-close" type="button" aria-label="Close">&times;</button><span class="font-label-sm text-primary uppercase tracking-widest">${signup ? 'Create your account' : 'Welcome back'}</span><h2 id="auth-title" class="font-headline-lg text-on-surface">${signup ? 'Join INKNOVIO TECH' : 'Log in to your workspace'}</h2><p class="font-body-sm text-on-surface-variant">${signup ? 'Create an account to manage your creative projects.' : 'Use your registered account credentials.'}</p><form novalidate><div class="auth-error" role="alert"></div>${signup ? '<label>Full name<input name="name" autocomplete="name" required minlength="2" maxlength="80"></label>' : ''}<label>Email address<input name="email" type="email" autocomplete="email" required></label>${signup ? '<label>Mobile number <span class="font-body-sm text-on-surface-variant">(optional, international format)</span><input name="phone" type="tel" autocomplete="tel" placeholder="+1 555 123 4567"></label>' : ''}${passwordField('password', signup ? 'new-password' : 'current-password', 'Password')}${signup ? passwordField('confirmPassword', 'new-password', 'Confirm password') : '<button class="auth-link" type="button" data-forgot-password>Forgot Password?</button>'}<button class="auth-submit" type="submit">${signup ? 'Create account' : 'Log in'}</button></form></section>`;
    document.body.append(backdrop);
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    const formElement = backdrop.querySelector('form');
    const error = backdrop.querySelector('.auth-error');
    let signupVerificationTimer;
    const closeAuthModal = () => {
      clearInterval(signupVerificationTimer);
      closeAuthBackdrop(backdrop);
    };
    backdrop.querySelector('.auth-close').addEventListener('click', closeAuthModal);
    backdrop.addEventListener('click', (event) => { if (event.target === backdrop) closeAuthModal(); });
    backdrop.querySelector('[data-forgot-password]')?.addEventListener('click', openPasswordRecovery);
    backdrop.querySelectorAll('.password-toggle').forEach((toggle) => {
      toggle.addEventListener('click', () => {
        const input = toggle.previousElementSibling;
        const visible = input.type === 'text';
        input.type = visible ? 'password' : 'text';
        toggle.setAttribute('aria-label', `${visible ? 'Show' : 'Hide'} ${input.name === 'confirmPassword' ? 'confirm password' : 'password'}`);
      });
    });
    const renderSignupVerification = (challengeId, expiresAt, email) => {
      const modal = backdrop.querySelector('.auth-modal');
      modal.innerHTML = '<button class="auth-close" type="button" aria-label="Close">&times;</button><span class="font-label-sm text-primary uppercase tracking-widest">Email verification</span><h2 id="auth-title" class="font-headline-lg text-on-surface">Check your inbox</h2><p class="font-body-sm text-on-surface-variant">Enter the six-digit code sent to <strong class="signup-verification-email"></strong>. It expires in 3 minutes.</p><form novalidate><div class="auth-error" role="alert"></div><label>Verification code<input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]{6}" required></label><div class="auth-actions"><span class="auth-countdown" aria-live="polite"></span><button class="auth-link" type="button" data-resend>Resend code</button></div><button class="auth-submit" type="submit">Verify &amp; create account</button></form>';
      modal.querySelector('.signup-verification-email').textContent = email;
      modal.querySelector('.auth-close').addEventListener('click', closeAuthModal);
      const verificationForm = modal.querySelector('form');
      const verificationError = modal.querySelector('.auth-error');
      const countdown = modal.querySelector('.auth-countdown');
      const resend = modal.querySelector('[data-resend]');
      let expiresAtMs = Number(expiresAt);
      let resendAvailableAt = Date.now() + 60 * 1000;
      const updateCountdown = () => {
        const secondsLeft = Math.max(0, Math.ceil((expiresAtMs - Date.now()) / 1000));
        const minutes = Math.floor(secondsLeft / 60);
        const seconds = String(secondsLeft % 60).padStart(2, '0');
        countdown.textContent = secondsLeft ? `Code expires in ${minutes}:${seconds}` : 'Code expired. Request a new one.';
        resend.disabled = Date.now() < resendAvailableAt;
      };
      updateCountdown();
      signupVerificationTimer = window.setInterval(updateCountdown, 1000);
      verificationForm.querySelector('input').focus();
      resend.addEventListener('click', async () => {
        verificationError.textContent = '';
        resend.disabled = true;
        resend.textContent = 'Sending...';
        resendAvailableAt = Date.now() + 60 * 1000;
        updateCountdown();
        try {
          const result = await requestAuthApi('/api/auth/signup/resend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ challengeId })
          });
          expiresAtMs = Number(result.expiresAt);
        } catch (resendError) {
          verificationError.textContent = resendError.message;
        } finally {
          resend.textContent = 'Resend code';
          updateCountdown();
        }
      });
      verificationForm.addEventListener('submit', async (event) => {
        event.preventDefault();
        verificationError.textContent = '';
        const code = verificationForm.code.value.trim();
        if (!/^\d{6}$/.test(code)) {
          verificationError.textContent = 'Enter the six-digit verification code.';
          return;
        }
        const button = verificationForm.querySelector('button[type="submit"]');
        button.disabled = true;
        button.textContent = 'Verifying code...';
        try {
          const result = await requestAuthApi('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ challengeId, code })
          });
          closeAuthModal();
          await loadAccount(result.user);
        } catch (verifyError) {
          verificationError.textContent = verifyError.message;
          button.disabled = false;
          button.textContent = 'Verify & create account';
        }
      });
    };
    formElement.querySelector('input').focus();
    formElement.addEventListener('submit', async (event) => {
      event.preventDefault();
      error.textContent = '';
      const data = Object.fromEntries(new FormData(formElement));
      if (signup && data.name.trim().length < 2) return error.textContent = 'Please enter your full name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return error.textContent = 'Please enter a valid email address.';
      if (signup && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,72}$/.test(data.password)) return error.textContent = 'Use 8-72 characters with uppercase, lowercase, number, and symbol.';
      if (signup && data.password !== data.confirmPassword) return error.textContent = 'Passwords do not match.';
      const button = formElement.querySelector('button[type="submit"]');
      const originalText = button.textContent;
      button.disabled = true;
      button.textContent = signup ? 'Sending verification code...' : 'Logging in...';
      if (signup) {
        try {
          const challenge = await requestAuthApi('/api/auth/signup/request-code', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: data.name,
              email: data.email,
              phone: data.phone,
              password: data.password
            })
          });
          renderSignupVerification(challenge.challengeId, challenge.expiresAt, data.email.trim().toLowerCase());
        } catch (authError) {
          error.textContent = authError.message;
          button.textContent = originalText;
          button.disabled = false;
        }
        return;
      }
      try {
        const response = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || 'Authentication failed.');
        closeAuthBackdrop(backdrop);
        await loadAccount(result.user);
      } catch (authError) {
        error.textContent = authError.message;
        button.textContent = originalText;
        button.disabled = false;
      }
    });
  }

  authLinks.forEach((link) => link.addEventListener('click', async (event) => {
    event.preventDefault();
    if (link.dataset.action === 'logout') {
      await fetch('/api/auth/logout', { method: 'POST' });
      document.getElementById('account')?.remove();
      updateAuthenticatedNav(null);
      return;
    }
    if (link.dataset.authenticated === 'true') {
      document.getElementById('account')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    openAuth(link.dataset.path === 'sign-up' ? 'signup' : 'login');
  }));

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.matches('[data-path="login"], [data-path="sign-up"], .brand-logo-link')) return;
    const targetId = link.getAttribute('href').slice(1);
    if (!targetId) return;
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  fetch('/api/auth/me').then((response) => response.json()).then(({ user }) => { if (user) loadAccount(user); });
})();
