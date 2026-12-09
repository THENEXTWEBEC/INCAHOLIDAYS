// Native horizontal rails with a stable photo stage and independent controls.
document.querySelectorAll('[data-andes-carousel]').forEach(carousel => {
  const track = carousel.querySelector('[data-andes-track]');
  const slides = [...track.querySelectorAll('.andes-carousel__slide')];
  const prev = carousel.querySelector('[data-andes-prev]');
  const next = carousel.querySelector('[data-andes-next]');
  const counter = carousel.querySelector('[data-andes-count]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0, requested = 0, moving = false, frame = 0, settleTimer;
  const leftOf = index => slides[index].offsetLeft - slides[0].offsetLeft;
  const nearest = () => slides.reduce((best, slide, index) =>
    Math.abs(leftOf(index) - track.scrollLeft) < Math.abs(leftOf(best) - track.scrollLeft) ? index : best, 0);
  const sync = () => {
    frame = 0;
    active = nearest();
    const index = moving ? requested : active;
    if (prev) prev.disabled = index === 0;
    if (next) next.disabled = index === slides.length - 1;
    if (counter) counter.textContent = String(active + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
    slides.forEach((slide, index) => { slide.querySelector('button').tabIndex = index === active ? 0 : -1; });
  };
  const settled = () => { clearTimeout(settleTimer); moving = false; requested = nearest(); sync(); };
  const go = index => {
    requested = Math.max(0, Math.min(slides.length - 1, index));
    moving = true;
    track.scrollTo({ left: leftOf(requested), behavior: reduced.matches ? 'instant' : 'smooth' });
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settled, 200);
    sync();
  };
  prev?.addEventListener('click', () => go((moving ? requested : active) - 1));
  next?.addEventListener('click', () => go((moving ? requested : active) + 1));
  track.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    go(event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : (moving ? requested : active) + (event.key === 'ArrowRight' ? 1 : -1));
  });
  track.addEventListener('pointerdown', () => { moving = false; });
  track.addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(sync);
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settled, 160);
  }, { passive: true });
  track.addEventListener('scrollend', settled);
  if ('ResizeObserver' in window) {
    let width = track.clientWidth;
    new ResizeObserver(() => {
      if (Math.abs(track.clientWidth - width) < 1) return;
      width = track.clientWidth;
      const index = moving ? requested : active;
      track.scrollTo({ left: leftOf(index), behavior: 'instant' });
      settled();
    }).observe(track);
  }
  sync();
});
