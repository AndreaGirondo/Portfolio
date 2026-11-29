/**
 * Google Analytics 4 avec consentement préalable (mode « basique ») :
 * le script Google n'est téléchargé QUE si le visiteur a cliqué sur « Accepter ».
 */

type Choice = 'granted' | 'denied';
const STORAGE_KEY = 'analytics-consent';

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

function saveChoice(choice: Choice): void {
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    /* stockage indisponible : la bannière réapparaîtra à la prochaine visite */
  }
}

let loaded = false;

function loadGoogleAnalytics(id: string): void {
  if (loaded) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', id);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

/** Retrait du consentement : suppression des cookies _ga posés par Google */
function clearGoogleCookies(): void {
  const domains = ['', location.hostname, `.${location.hostname.split('.').slice(-2).join('.')}`];
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0]?.trim();
    if (!name?.startsWith('_ga')) return;
    for (const d of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
    }
  });
}

export function initAnalytics(): void {
  const banner = document.querySelector<HTMLElement>('[data-consent]');
  const id = banner?.dataset.gaId;
  if (!banner || !id) return; // pas d'identifiant configuré : rien à faire

  const open = () => {
    banner.hidden = false;
    requestAnimationFrame(() => banner.setAttribute('data-open', ''));
  };
  const close = () => {
    banner.removeAttribute('data-open');
    setTimeout(() => (banner.hidden = true), 500);
  };

  const choice = readChoice();
  if (choice === 'granted') loadGoogleAnalytics(id);
  else if (choice === null) setTimeout(open, 1500); // laisse le hero s'animer d'abord

  banner.querySelectorAll<HTMLButtonElement>('[data-consent-choice]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const c = btn.dataset.consentChoice as Choice;
      const wasGranted = readChoice() === 'granted';
      saveChoice(c);
      close();
      if (c === 'granted') loadGoogleAnalytics(id);
      else if (wasGranted) {
        clearGoogleCookies();
        location.reload(); // décharge proprement le script Google déjà chargé
      }
    });
  });

  // Lien « Cookies » du pied de page : rouvre la bannière
  document.querySelectorAll<HTMLElement>('[data-consent-open]').forEach((el) => {
    el.hidden = false;
    el.addEventListener('click', open);
  });
}
