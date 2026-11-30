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
    'project.work': 'Mission en entreprise',
    'project.school': "Projet d'école",
    'project.personal': 'Projet personnel',
    'project.wip': 'En cours',
    'project.code': 'Voir le code',
    'diagram.label': 'Principe de BlindSpend : vos données restent sur le serveur, l’IA ne reçoit qu’un total arrondi',
    'diagram.data': 'Vos données',
    'diagram.stays': 'Serveur',
    'diagram.total': 'Total exact',
    'diagram.ai': 'Ce que reçoit l’IA',
    'diagram.hidden': 'Transactions invisibles pour l’IA',
    'project.tests': 'tests automatisés',
    'project.ci': 'Statut de l’intégration continue (GitHub Actions)',
    'section.profile.title': 'En quelques mots',
    'section.profile.projects': 'projets présentés',
    'section.experience.title': "Où j'ai travaillé",
    'section.experience.intro': 'Plus de trois ans en entreprise, de la banque privée à la start-up.',
    'section.skills.title': 'Ma boîte à outils',
    'section.skills.intro': "Les technologies que j'utilise, du front-end au déploiement.",
    'section.projects.title': "Ce que j'ai construit",
    'section.projects.intro': 'Missions en entreprise, projets d’école et projets personnels : du code en production aux expériences en réalité mixte.',
    'section.education': 'Formation',
    'section.education.title': "Où j'ai appris",
    'section.education.intro': 'Un parcours en alternance : la théorie à l’école, la pratique en entreprise.',
    'section.languages': 'Langues',
    'education.level': 'Niveau atteint',
    'section.interests': "Centres d'intérêt",
    'section.contact': 'Contact',
    'contact.cta': 'Travaillons ensemble',
    'contact.cv': 'Télécharger le CV',
    'contact.copy': 'Copier mon email',
    'contact.copied': 'Email copié !',
    'contact.mail': 'Envoyer un email',
    'lang.switch': 'English',
    'consent.title': 'Statistiques de visite',
    'consent.text':
      "J'utilise Google Analytics pour savoir combien de personnes visitent ce site. Rien n'est chargé sans ton accord.",
    'consent.accept': 'Accepter',
    'consent.refuse': 'Refuser',
    'consent.manage': 'Cookies',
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
    'project.work': 'Company project',
    'project.school': 'School project',
    'project.personal': 'Personal project',
    'project.wip': 'In progress',
    'project.code': 'View the code',
    'diagram.label': 'How BlindSpend works: your data stays on the server, the AI only receives a rounded total',
    'diagram.data': 'Your data',
    'diagram.stays': 'Server',
    'diagram.total': 'Exact total',
    'diagram.ai': 'What the AI receives',
    'diagram.hidden': 'Transactions hidden from the AI',
    'project.tests': 'automated tests',
    'project.ci': 'Continuous integration status (GitHub Actions)',
    'section.profile.title': 'In a few words',
    'section.profile.projects': 'projects featured',
    'section.experience.title': "Where I've worked",
    'section.experience.intro': 'Over three years in industry, from private banking to start-ups.',
    'section.skills.title': 'My toolbox',
    'section.skills.intro': 'The technologies I use, from front end to deployment.',
    'section.projects.title': "Things I've built",
    'section.projects.intro': 'Company projects, school projects and personal projects: from production code to mixed reality experiences.',
    'section.education': 'Education',
    'section.education.title': 'Where I learned',
    'section.education.intro': 'A work-study path: theory at school, practice in industry.',
    'section.languages': 'Languages',
    'education.level': 'Level reached',
    'section.interests': 'Interests',
    'section.contact': 'Contact',
    'contact.cta': "Let's work together",
    'contact.cv': 'Download résumé',
    'contact.copy': 'Copy my email',
    'contact.copied': 'Email copied!',
    'contact.mail': 'Send an email',
    'lang.switch': 'Français',
    'consent.title': 'Visitor statistics',
    'consent.text': 'I use Google Analytics to see how many people visit this site. Nothing is loaded without your consent.',
    'consent.accept': 'Accept',
    'consent.refuse': 'Decline',
    'consent.manage': 'Cookies',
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
