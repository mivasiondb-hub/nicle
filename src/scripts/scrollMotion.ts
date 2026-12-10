function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

declare global {
  interface Window {
    __nicleMotion?: boolean;
  }
}

if (window.__nicleMotion) {
  // already initialized
} else {
  window.__nicleMotion = true;
  bootMotion();
}

function bootMotion() {
  initStaggerGroups();
  initHashFocus();
  initDetailsMotion();
  // Prepare reveals before motionReady so above-fold content never flashes white
  initRevealObserver();
}

function isCoarsePointer(): boolean {
  return window.matchMedia('(pointer: coarse)').matches;
}

function isNearViewport(el: Element): boolean {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight || document.documentElement.clientHeight;
  // Treat as above-the-fold if any part sits in (or just under) the viewport
  return rect.top < vh * 0.97 && rect.bottom > 0;
}

function revealElement(el: HTMLElement) {
  el.classList.add('scrollRevealed');
  if (el.hasAttribute('data-stagger')) {
    el.classList.add('staggerActive');
  }
}

function isMobileViewport(): boolean {
  return window.matchMedia('(max-width: 900px)').matches || isCoarsePointer();
}

function initRevealObserver() {
  const revealEls = document.querySelectorAll<HTMLElement>('[data-scroll-reveal]');
  if (!revealEls.length) {
    document.documentElement.classList.add('motionReady');
    return;
  }

  // Mobile / touch: show everything immediately — no white flash while scrolling
  if (prefersReducedMotion() || isMobileViewport()) {
    revealEls.forEach((el) => revealElement(el));
    document.documentElement.classList.add('motionReady');
    return;
  }

  // Mark above-the-fold content revealed BEFORE enabling hide styles,
  // so write-ups never flash white on first paint.
  revealEls.forEach((el) => {
    if (isNearViewport(el)) revealElement(el);
  });

  document.documentElement.classList.add('motionReady');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target as HTMLElement;
        revealElement(el);
        observer.unobserve(el);
      });
    },
    // Reveal early so content is visible as it enters the viewport
    { threshold: 0.01, rootMargin: '120px 0px 80px 0px' }
  );

  revealEls.forEach((el) => {
    if (!el.classList.contains('scrollRevealed')) observer.observe(el);
  });
}

function initStaggerGroups() {
  document.querySelectorAll('[data-stagger]').forEach((group) => {
    const children = group.querySelectorAll(':scope > *');
    children.forEach((child, i) => {
      const node = child as HTMLElement;
      if (!node.style.getPropertyValue('--staggerIndex')) {
        node.style.setProperty('--staggerIndex', String(i));
      }
    });
  });
}

function initHashFocus() {
  const hash = window.location.hash;
  if (!hash) return;

  const target = document.querySelector(hash);
  if (!target) return;

  const reduce = prefersReducedMotion();

  window.requestAnimationFrame(() => {
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    target.classList.add('hashFocus');
    window.setTimeout(() => target.classList.remove('hashFocus'), 1600);
  });
}

function initDetailsMotion() {
  if (prefersReducedMotion()) return;

  document.querySelectorAll('details').forEach((details) => {
    details.classList.add('motionDetails');
  });
}
