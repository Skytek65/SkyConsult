document.documentElement.classList.add('js');

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const masthead = document.querySelector('.masthead');

if (masthead) {
  const updateMasthead = () => masthead.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', updateMasthead, { passive: true });
  updateMasthead();
}

const els = document.querySelectorAll('.reveal');

if (reduced || !('IntersectionObserver' in window)) {
  els.forEach(el => el.classList.add('in'));
} else {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: .15, rootMargin: '0px 0px -6% 0px' });

  const siblingCounts = new Map();
  for (const el of els) {
    const parent = el.parentElement;
    const index = siblingCounts.get(parent) ?? 0;
    el.style.setProperty('--d', Math.min(index * 80, 240) + 'ms');
    siblingCounts.set(parent, index + 1);
    observer.observe(el);
  }
}

const frame = document.querySelector('.browser');

if (frame && !reduced) {
  let ticking = false;

  function update() {
    const r = frame.getBoundingClientRect();
    const vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * .92 - r.top) / (vh * .75)));
    const tilt = (1 - p) * 13;
    frame.style.transform = 'rotateX(' + tilt.toFixed(2) + 'deg)';
    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  addEventListener('scroll', requestUpdate, { passive: true });
  addEventListener('resize', requestUpdate);
  requestUpdate();
}
