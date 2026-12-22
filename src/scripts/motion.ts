/**
 * Nonessential motion. Loaded only when the visitor has not asked for
 * reduced motion. Scroll reveals run once. A section's animations wait
 * while it is off-screen. Pointer depth is event-driven, not a continuous
 * render.
 */
export {};

const reveals = document.querySelectorAll<HTMLElement>('.reveal');

if (reveals.length > 0 && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
  );

  for (const node of reveals) {
    if (node.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
    node.classList.add('reveal--wait');
    observer.observe(node);
  }
}

/*
 * The drawings move for a few seconds and stop. Hold each section's
 * animations while it is off-screen, so they play when it is seen.
 */
const regions = document.querySelectorAll<HTMLElement>('main section, .site-footer');

if (regions.length > 0 && 'IntersectionObserver' in window) {
  const visibility = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        entry.target.classList.toggle('is-offscreen', !entry.isIntersecting);
      }
    },
    { rootMargin: '200px 0px' },
  );
  for (const region of regions) visibility.observe(region);
}

/*
 * Depth: inside a `[data-scene]`, each `[data-depth="x y"]` layer moves up to
 * that far (px, or drawing units inside an SVG) as the pointer goes from the
 * middle to an edge; negative goes against the pointer. Transforms are
 * written on the layers themselves: a custom property on an ancestor would
 * restyle everything under it on every move.
 */
const canMove = window.matchMedia(
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
);

for (const scene of document.querySelectorAll<HTMLElement>('[data-scene]')) {
  const layers = Array.from(scene.querySelectorAll<HTMLElement | SVGElement>('[data-depth]'), (node) => {
    const [dx = 0, dy = 0] = (node.dataset.depth ?? '').split(' ').map(Number);
    return { node, dx, dy };
  });
  let x = 0;
  let y = 0;
  let frame = 0;

  const draw = (): void => {
    frame = 0;
    for (const { node, dx, dy } of layers) {
      node.style.transform =
        x === 0 && y === 0 ? '' : `translate(${(x * dx).toFixed(2)}px, ${(y * dy).toFixed(2)}px)`;
    }
  };

  /** Pointer position from the middle of the scene: -1 to 1 on each axis. */
  const aim = (nextX: number, nextY: number): void => {
    x = nextX;
    y = nextY;
    if (frame === 0) frame = window.requestAnimationFrame(draw);
  };

  const rest = (): void => aim(0, 0);

  scene.addEventListener(
    'pointermove',
    (event) => {
      if (!canMove.matches) return rest();
      const box = scene.getBoundingClientRect();
      aim(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        ((event.clientY - box.top) / box.height) * 2 - 1,
      );
    },
    { passive: true },
  );
  scene.addEventListener('pointerleave', rest);
}
