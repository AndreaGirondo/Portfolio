import Splide from '@splidejs/splide';
// Le CSS minimal de Splide est importé dans src/styles/global.css
import { prefersReducedMotion } from './motion';

/** Monte tous les carrousels marqués .splide[data-carousel] */
export function initCarousels(): void {
  document.querySelectorAll<HTMLElement>('.splide[data-carousel]').forEach((el) => {
    // Empêche Lenis d'intercepter le glisser horizontal du carrousel
    el.setAttribute('data-lenis-prevent-touch', '');

    new Splide(el, {
      type: 'slide',
      perPage: 1,
      gap: '1.5rem',
      padding: { right: '12%' },
      arrows: true,
      pagination: false,
      drag: 'free',
      snap: true,
      speed: prefersReducedMotion() ? 0 : 700,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      mediaQuery: 'min',
      breakpoints: {
        768: { perPage: 2 },
      },
    }).mount();
  });
}
