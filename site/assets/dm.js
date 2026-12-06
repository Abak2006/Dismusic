// Page motion that the kit does not cover: a light on the hero panel that follows the pointer.
// Pointer devices only; reduced motion keeps the light at rest.
const media = document.querySelector('.hero__media');
const fine = matchMedia('(hover: hover) and (pointer: fine)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
if (media && fine.matches && !reduced.matches) {
  let raf = 0, x = 0.7, y = 0.3;
  media.addEventListener('pointermove', (e) => {
    const r = media.getBoundingClientRect();
    x = (e.clientX - r.left) / r.width; y = (e.clientY - r.top) / r.height;
    if (!raf) raf = requestAnimationFrame(() => {
      raf = 0;
      media.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      media.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    });
  });
  media.addEventListener('pointerleave', () => { media.style.removeProperty('--mx'); media.style.removeProperty('--my'); });
}
