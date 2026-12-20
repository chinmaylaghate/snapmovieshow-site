// SnapMovieShow site motion: parallax, reveals and the scroll story.
// Progressive enhancement: the page is complete without this file.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sticky story: activate the step nearest the middle of the viewport
  const steps = [...document.querySelectorAll('.story-step')];
  const shots = [...document.querySelectorAll('.story-sticky .device-shot')];
  if (steps.length && 'IntersectionObserver' in window) {
    const so = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const i = Number(e.target.dataset.screen);
        steps.forEach(s => s.classList.toggle('is-active', s === e.target));
        shots.forEach((s, j) => s.classList.toggle('is-active', j === i));
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(s => so.observe(s));
  }

  // Feature card spotlight
  document.querySelectorAll('.feature').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  if (reduce) return;

  // Layered parallax: scroll moves each layer by its depth; pointer adds a gentle tilt on desktop
  const layers = [...document.querySelectorAll('[data-depth]')];
  const hero = document.querySelector('.hero');
  let px = 0, py = 0, ticking = false;
  const fine = matchMedia('(pointer: fine)').matches;

  const update = () => {
    ticking = false;
    const y = Math.min(window.scrollY, hero.offsetHeight * 1.2);
    for (const el of layers) {
      const d = parseFloat(el.dataset.depth);
      const ty = -y * d + py * d * 60;
      const tx = px * d * 60;
      el.style.setProperty('--py', `${ty.toFixed(1)}px`);
      el.style.translate = `${tx.toFixed(1)}px 0`;
    }
  };
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', request, { passive: true });
  if (fine && hero) {
    hero.addEventListener('pointermove', e => {
      const r = hero.getBoundingClientRect();
      px = (e.clientX - r.left) / r.width - 0.5;
      py = (e.clientY - r.top) / r.height - 0.5;
      request();
    });
    hero.addEventListener('pointerleave', () => { px = py = 0; request(); });
  }
  update();
})();
