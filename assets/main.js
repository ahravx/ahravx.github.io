(() => {
  const layers = [...document.querySelectorAll('[data-depth]')];
  const hello = document.getElementById('hello');
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let tx = 0, ty = 0;
  let cx = 0, cy = 0;

  const aim = (x, y) => {
    tx = (x / innerWidth - 0.5) * 2;
    ty = (y / innerHeight - 0.5) * 2;
    root.style.setProperty('--mx', x + 'px');
    root.style.setProperty('--my', y + 'px');
  };

  addEventListener('mousemove', e => aim(e.clientX, e.clientY));
  addEventListener('touchmove', e => aim(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
  document.addEventListener('mouseleave', () => { tx = 0; ty = 0; });

  if (reduce) return;

  (function tick() {
    cx += (tx - cx) * 0.07;
    cy += (ty - cy) * 0.07;

    for (const el of layers) {
      const d = parseFloat(el.dataset.depth);
      el.style.transform = `translate3d(${-cx * d * 40}px, ${-cy * d * 40}px, 0)`;
    }
    hello.style.transform =
      `translate3d(${cx * 14}px, ${cy * 10}px, 0) rotateY(${cx * 9}deg) rotateX(${-cy * 9}deg)`;

    requestAnimationFrame(tick);
  })();
})();
