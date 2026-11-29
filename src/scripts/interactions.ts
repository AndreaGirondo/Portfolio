import { gsap, isTouchDevice, prefersReducedMotion } from './motion';

/**
 * Effets « vivants » :
 *   data-float        → l'élément flotte doucement en boucle
 *   data-float-in     → apparition en pop au chargement
 *   data-depth="0.6"  → parallaxe qui suit la souris (plus la valeur est grande, plus ça bouge)
 *   data-spotlight    → halo lumineux qui suit la souris dans une .card
 */
export function initInteractions(): void {
  initSpotlight(); // purement CSS au survol : gardé même en reduced motion

  if (prefersReducedMotion()) return;

  // Apparition des icônes du hero, après le nom
  gsap.fromTo(
    '[data-float-in]',
    { opacity: 0, scale: 0.6, y: 30 },
    { opacity: 1, scale: 1, y: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08, delay: 0.7 },
  );

  // Flottement continu, chaque icône à son propre rythme
  gsap.utils.toArray<HTMLElement>('[data-float]').forEach((el) => {
    gsap.to(el, {
      y: gsap.utils.random(-16, 16),
      x: gsap.utils.random(-8, 8),
      rotation: `+=${gsap.utils.random(-6, 6)}`,
      duration: gsap.utils.random(3, 6),
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: gsap.utils.random(0, 1.5),
    });
  });

  // Parallaxe à la souris (inutile sur écran tactile)
  if (isTouchDevice()) return;
  const layers = gsap.utils.toArray<HTMLElement>('[data-depth]').map((el) => ({
    depth: Number(el.dataset.depth ?? 0.5),
    x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3.out' }),
    y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3.out' }),
  }));
  if (!layers.length) return;

  window.addEventListener('pointermove', (e) => {
    const dx = e.clientX / window.innerWidth - 0.5;
    const dy = e.clientY / window.innerHeight - 0.5;
    for (const l of layers) {
      l.x(dx * -40 * l.depth);
      l.y(dy * -40 * l.depth);
    }
  });
}

function initSpotlight(): void {
  document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}
