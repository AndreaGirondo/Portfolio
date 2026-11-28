export const languages = {
  fr: 'Français',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

/** Libellés d'interface (le contenu du CV est dans src/data/cv.ts) */
export const ui = {
  fr: {
    'meta.title': 'Andréa Girondo · Ingénieur logiciel Full Stack',
    'meta.description':
      'Portfolio de Andréa Girondo, ingénieur logiciel full stack : React / TypeScript, .NET, PHP, API REST, micro-services.',
    'nav.profile': 'Profil',
    'nav.experience': 'Expérience',
    'nav.skills': 'Compétences',
    'nav.projects': 'Projets',
    'nav.contact': 'Contact',
    'section.profile': 'Profil',
    'section.experience': 'Expérience',
    'section.skills': 'Compétences',
    'section.projects': 'Projets',
    'section.education': 'Formation',
    'section.contact': 'Contact',
    'contact.cta': 'Travaillons ensemble',
    'contact.cv': 'Télécharger le CV',
    'lang.switch': 'English',
  },
  en: {
    'meta.title': 'Andréa Girondo · Full Stack Software Engineer',
    'meta.description':
      'Portfolio of Andréa Girondo, full stack software engineer: React / TypeScript, .NET, PHP, REST APIs, microservices.',
    'nav.profile': 'About',
    'nav.experience': 'Experience',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'section.profile': 'About',
    'section.experience': 'Experience',
    'section.skills': 'Skills',
    'section.projects': 'Projects',
    'section.education': 'Education',
    'section.contact': 'Contact',
    'contact.cta': "Let's work together",
    'contact.cv': 'Download résumé',
    'lang.switch': 'Français',
  },
} as const;

export type UiKey = keyof (typeof ui)[typeof defaultLang];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** URL de la même page dans l'autre langue */
export function altLangPath(lang: Lang): string {
  return lang === 'fr' ? '/en/' : '/';
}
