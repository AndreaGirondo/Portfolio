import { gsap, prefersReducedMotion } from './motion';

type Preference = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'theme';
const THEME_COLOR = { light: '#f8f1e7', dark: '#070b0c' } as const;
const systemQuery = window.matchMedia('(prefers-color-scheme: light)');

function readPreference(): Preference {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'light' || v === 'dark' ? v : 'system';
  } catch {
    return 'system';
  }
}

function savePreference(pref: Preference): void {
  try {
    if (pref === 'system') localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, pref);
  } catch {
    /* stockage indisponible (navigation privée…) : le choix vaut pour la page en cours */
  }
}

/** Thème réellement affiché */
function resolve(pref: Preference): 'light' | 'dark' {
  if (pref !== 'system') return pref;
  return systemQuery.matches ? 'light' : 'dark';
}

function apply(pref: Preference): void {
  const root = document.documentElement;
  if (pref === 'system') delete root.dataset.theme;
  else root.dataset.theme = pref;

  // Barre d'adresse mobile
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    m.content = THEME_COLOR[resolve(pref)];
  });

  // État des boutons
  document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((group) => {
    group.dataset.active = pref;
    group.querySelectorAll<HTMLButtonElement>('[data-theme-value]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.themeValue === pref));
    });
  });
}

/** Bascule avec un cercle qui s'ouvre depuis le bouton cliqué */
function switchTo(pref: Preference, origin: HTMLElement): void {
  const root = document.documentElement;
  const changesLook = resolve(pref) !== resolve(readPreference());
  savePreference(pref);

  // Coupe transitions CSS et animations de fond le temps de la bascule (voir global.css)
  root.classList.add('theme-switching');
  const done = () => root.classList.remove('theme-switching');

  if (!changesLook || prefersReducedMotion() || !document.startViewTransition) {
    apply(pref);
    requestAnimationFrame(() => requestAnimationFrame(done));
    return;
  }

  const r = origin.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  const transition = document.startViewTransition(() => apply(pref));
  transition.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      // démarrage doux : masque la première image, la plus lourde (recalcul du thème)
      { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' },
    );
  });
  transition.finished.finally(done);
}

export function initTheme(): void {
  apply(readPreference());

  document.querySelectorAll<HTMLButtonElement>('[data-theme-value]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pref = btn.dataset.themeValue as Preference;
      if (pref === readPreference()) return;

      // Petit tour de l'icône : le soleil pivote, la lune se balance
      const icon = btn.querySelector('svg');
      if (icon && !prefersReducedMotion()) {
        gsap.fromTo(icon, { rotate: pref === 'light' ? -90 : pref === 'dark' ? 40 : 0, scale: 0.6 }, { rotate: 0, scale: 1, duration: 0.7, ease: 'back.out(2)' });
      }

      switchTo(pref, btn);
    });
  });

  // En mode « système », on suit les changements du PC en direct
  systemQuery.addEventListener('change', () => {
    if (readPreference() === 'system') apply('system');
  });
}
