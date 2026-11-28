import { gsap, SplitText, prefersReducedMotion } from './motion';

/**
 * Animations pilotées par attributs HTML, pour garder les composants simples :
 *
 *   data-reveal              → apparition en fondu + légère montée au scroll
 *   data-reveal-delay="0.2"  → délai optionnel (secondes)
 *   data-split="chars"       → titre révélé lettre par lettre au chargement
 *   data-split="words-scroll"→ texte grisé dont chaque mot s'allume au scroll
 */
export function initAnimations(): void {
  if (prefersReducedMotion()) return;

  document.documentElement.classList.add('js-anim');

  // Titres révélés lettre par lettre (hero)
  document.querySelectorAll<HTMLElement>('[data-split="chars"]').forEach((el) => {
    SplitText.create(el, {
      type: 'chars',
      mask: 'chars',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.chars, {
          yPercent: 110,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.03,
          delay: 0.15,
        }),
    });
  });

  // Paragraphe dont les mots s'allument au fil du scroll (profil)
  document.querySelectorAll<HTMLElement>('[data-split="words-scroll"]').forEach((el) => {
    SplitText.create(el, {
      type: 'words',
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
          self.words,
          { opacity: 0.15 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
          },
        ),
    });
  });

  // Apparitions simples au scroll
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'expo.out',
        delay: Number(el.dataset.revealDelay ?? 0),
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      },
    );
  });
}
