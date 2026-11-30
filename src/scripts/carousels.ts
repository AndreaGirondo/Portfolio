import Splide from '@splidejs/splide';
// Le CSS minimal de Splide est importé dans src/styles/global.css
import { prefersReducedMotion } from './motion';

/** Monte tous les carrousels marqués .splide[data-carousel] */
export function initCarousels(): void {
  document.querySelectorAll<HTMLElement>('.splide[data-carousel]').forEach((el) => {
    // Empêche Lenis d'intercepter le glisser horizontal du carrousel
    el.setAttribute('data-lenis-prevent-touch', '');

    const splide = new Splide(el, {
      type: 'slide',
      perPage: 1, // une diapositive = deux projets empilés (voir Home.astro)
      gap: '1.5rem',
      // La paire suivante dépasse à droite : on voit plus de 2 projets, l'envie de faire défiler est naturelle
      padding: { right: '22%' },
      breakpoints: { 1023: { padding: { right: '12%' } } },
      arrows: true,
      pagination: false,
      drag: 'free',
      snap: true,
      speed: prefersReducedMotion() ? 0 : 700,
      easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
      // Libellés lus par les lecteurs d'écran sur les flèches
      i18n:
        document.documentElement.lang === 'fr'
          ? { prev: 'Projet précédent', next: 'Projet suivant', first: 'Premier projet', last: 'Dernier projet' }
          : { prev: 'Previous project', next: 'Next project', first: 'First project', last: 'Last project' },
    });

    splide.mount();
  });
}
