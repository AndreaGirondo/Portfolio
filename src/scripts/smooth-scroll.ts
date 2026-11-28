import Lenis from 'lenis';
import { gsap, ScrollTrigger, isTouchDevice, prefersReducedMotion } from './motion';

/**
 * Interrupteur global : passer à false pour revenir au scroll natif partout.
 * Rien d'autre à changer, les animations ScrollTrigger fonctionnent dans les deux cas.
 */
export const SMOOTH_SCROLL_ENABLED = true;

let lenis: Lenis | null = null;

export function initSmoothScroll(): Lenis | null {
  // Désactivé sur tactile et pour prefers-reduced-motion : on garde le scroll natif
  if (!SMOOTH_SCROLL_ENABLED || isTouchDevice() || prefersReducedMotion()) return null;

  lenis = new Lenis({
    lerp: 0.1, // réglage léger : lissé mais réactif
    wheelMultiplier: 1,
    anchors: true, // les liens #ancre passent aussi par Lenis
  });

  // Synchronisation Lenis ↔ GSAP ScrollTrigger (config officielle)
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  return lenis;
}

export function getLenis(): Lenis | null {
  return lenis;
}
