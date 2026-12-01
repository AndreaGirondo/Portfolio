import type { Lang } from '@/i18n/ui';

export interface Experience {
  period: string;
  role: string;
  company: string;
  context: string;
  points: string[];
  /** Expérience hors développement : affichée en version compacte */
  minor?: boolean;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

/** 'work' = mission en entreprise, 'school' = projet d'école, 'personal' = projet personnel (icône + légende sur le site) */
export type ProjectKind = 'work' | 'school' | 'personal';

export interface Project {
  title: string;
  period: string;
  description: string;
  stack: string[];
  /** Type de projet (optionnel) : icône entreprise / école / personnel à côté de la date */
  kind?: ProjectKind;
  /** Projet en cours de développement : affiche un badge « En cours » */
  inProgress?: boolean;
  /** Projet phare : carte entourée d'une aura animée */
  featured?: boolean;
  /** Schéma affiché à la place des logos dans le visuel de la carte (optionnel) */
  diagram?: 'privacy';
  /** Workflow GitHub Actions (optionnel) : affiche le badge CI en direct sur la carte */
  ciWorkflow?: string;
  /** Nombre de tests automatisés à mettre en avant (optionnel), ex. '180+' */
  tests?: string;
  /** Lien du dépôt GitHub (optionnel) : affiche une icône GitHub sur la carte */
  github?: string;
}

export interface Education {
  title: string;
  school: string;
  period: string;
  level?: string;
  /** Précision affichée sous le diplôme (optionnelle) */
  detail?: string;
}

export interface CV {
  name: string;
  role: string;
  location: string;
  mobility: string;
  available: string;
  email: string;
  github: string;
  linkedin: string;
  profile: string;
  /** Chiffres clés affichés sous le profil */
  highlights: { value: string; label: string }[];
  skills: SkillGroup[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  languages: string[];
  interests: string;
}

const common = {
  name: 'Andréa Girondo',
  email: 'andreagirondo@gmail.com',
  github: 'https://github.com/AndreaGirondo',
  linkedin: 'https://www.linkedin.com/in/andrea-girondo/',
};

const fr: CV = {
  ...common,
  role: 'Ingénieur logiciel Full Stack',
  location: 'Paris, France',
  mobility: 'Mobile · Paris / Île-de-France',
  available: 'Disponible immédiatement',
  profile:
    "Ingénieur logiciel full stack : 5 ans de développement, dont plus de 3 ans en entreprise, sur des applications web de bout en bout (React / TypeScript, .NET et PHP, API REST, micro-services, temps réel). Banque privée et start-up, au plus près des utilisateurs : recueil des besoins, sprints Agile, résolution rapide des incidents.",
  highlights: [
    { value: '5 ans', label: 'de développement' },
    { value: '3+ ans', label: 'en entreprise' },
    { value: 'Bac+5', label: 'MSc Epitech' },
  ],
  skills: [
    { label: 'Front-end', items: ['React', 'Next.js', 'Vue.js', 'Astro', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML / CSS'] },
    { label: 'Back-end & données', items: ['C#', '.NET Core', '.NET Framework', 'EF Core', 'PHP', 'Laravel', 'Elixir', 'SQL', 'PostgreSQL'] },
    { label: 'API & architecture', items: ['API REST', 'Swagger / OpenAPI', 'WebSocket', 'Micro-services', 'Clean Architecture'] },
    { label: 'DevOps & cloud', items: ['Azure', 'Docker', 'Kubernetes', 'CI/CD GitLab & GitHub'] },
    { label: 'Qualité & IA', items: ['Tests unitaires et fonctionnels', 'xUnit', 'Agents IA pour automatiser les tests'] },
    { label: 'Méthodes', items: ['Agile / Scrum', 'Jira', 'Recueil et analyse des besoins'] },
  ],
  experience: [
    {
      period: '2024 – 2026',
      role: 'Développeur Full Stack',
      company: 'Stromfy',
      context: 'Alternance, 1 an 5 mois · Start-up de services IT · Nice',
      points: [
        "Conception et développement d'API REST pour des projets clients et des outils internes.",
        'Refactoring de micro-services PHP pour faciliter leur maintenance et leur évolution.',
        "Développement d'une application de chat en temps réel (WebSocket) pour un client.",
        'Fonctionnalités de bout en bout en équipe de trois : besoins client, dev, livraison, support.',
        "Réalisation du site de l'entreprise (WordPress), création et maintenance de sites clients.",
      ],
    },
    {
      period: '2023 – 2024',
      role: 'Développeur Full Stack',
      company: 'CFM Indosuez',
      context: 'Alternance, 1 an · Banque privée · Monaco',
      points: [
        "Développement et maintenance d'applications internes en C# / .NET Framework.",
        'Environnement réglementé : sécurité, confidentialité et conformité strictes.',
      ],
    },
    {
      period: '2023',
      role: "Développeur d'applications",
      company: 'Shenron',
      context: 'Stage, 3 mois · PME · Nice',
      points: ['Projets web React / Laravel en méthode Agile, conception d’API REST.'],
    },
    {
      period: '2022 – 2023',
      role: 'Employé rayon fruit et légumes (job étudiant)',
      company: 'Super U',
      context: 'CDI week-end, 1 ans · Plascassier',
      minor: true,
      points: ['Job étudiant tenu chaque week-end en parallèle des études et du stage : autonomie, travail en équipe.'],
    },
    {
      period: '2022',
      role: 'Conseiller de vente & technicien',
      company: 'LDLC',
      context: 'Stage, 3 mois · ETI · Grasse',
      minor: true,
      points: ['Conseil et vente en magasin, montage et réparation de PC pour les clients.'],
    },
  ],
  projects: [
    {
      title: 'BlindSpend',
      period: '2026',
      kind: 'personal',
      inProgress: true,
      featured: true,
      description:
        "Application de budget avec IA, pensée pour la vie privée : on pose ses questions en langage naturel (« Combien j'ai dépensé en restaurants ce mois-ci ? ») et l'IA répond à partir des vraies données bancaires, sans jamais les voir. Elle ne peut appeler que des fonctions C# typées et ne reçoit que des totaux arrondis, tous tracés dans un journal de transparence.",
      stack: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Docker', 'Microsoft.Extensions.AI', 'Ollama', 'ML.NET', 'React', 'TypeScript', 'xUnit', 'Azure'],
      github: 'https://github.com/AndreaGirondo/BrindSpend',
      ciWorkflow: 'https://github.com/AndreaGirondo/BrindSpend/actions/workflows/ci.yml',
      tests: '180+',
      diagram: 'privacy',
    },
    {
      title: 'Stromfy',
      period: '2024 – 2026',
      kind: 'work',
      description:
        'Missions variées en start-up de services IT : refactoring de micro-services PHP, conception d’API REST, création et maintenance de sites WordPress.',
      stack: ['PHP', 'JavaScript', 'Micro-services', 'WebSocket', 'API REST', 'WordPress'],
    },
    {
      title: 'CFM Indosuez',
      period: '2023 – 2024',
      kind: 'work',
      description:
        "Application interne de concaténation de fichiers, développée dans l'environnement très restreint d'une banque privée : sécurité, confidentialité et conformité strictes.",
      stack: ['C#', '.NET 7', 'ASP.NET Core', 'EF Core', 'SQL', 'JavaScript', 'CSS'],
    },
    {
      title: 'Shenron',
      period: '2023',
      kind: 'work',
      description:
        "Développement d'applications web en Laravel et React, et création d'extensions PrestaShop.",
      stack: ['Laravel', 'React', 'JavaScript', 'Tailwind CSS', 'PHP', 'PrestaShop'],
    },
    {
      title: 'Site vitrine portfolio',
      period: '2026',
      kind: 'personal',
      description:
        'Ce site : un CV en ligne bilingue, animé et accessible, avec thèmes jour / nuit et statistiques respectueuses du consentement. Développé avec Astro et TypeScript, déployé sur Vercel.',
      stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Lenis', 'Vercel', 'Google Analytics'],
      github: 'https://github.com/AndreaGirondo/Portfolio',
    },
    {
      title: 'Gnomeo',
      period: '2025',
      kind: 'school',
      description:
        "Plateforme qui génère un monde 3D jouable à partir d'une simple phrase (« un château dans le désert ») grâce à l'IA. J'ai développé le launcher et son API, la gestion des assets selon la demande envoyée à l'IA, puis le lancement et l'intégration dans Unity : on arrive dans un monde déjà construit, avec un personnage que l'on peut déplacer.",
      stack: ['React', 'TypeScript', 'Next.js', 'Unity', 'SQL', 'Docker', 'Tailwind CSS', 'API REST', 'Oculus Quest', 'Swagger'],
    },
    {
      title: "L'Invasion de l'Étage",
      period: '2025',
      kind: 'school',
      description:
        "Jeu en réalité mixte sur Oculus Quest : le joueur explore l'étage réel de son école pour retrouver les 6 morceaux d'une arme antique, guidé par des PNJ qui posent des quiz ou donnent des indices. Une fois l'arme assemblée sur un totem, des hordes de zombies envahissent l'étage : il faut survivre.",
      stack: ['Oculus Quest', 'Réalité mixte'],
    },
    {
      title: 'Korvalan',
      period: '2023 – 2024',
      kind: 'personal',
      description:
        'Ma première application web : un organisateur de tournois de jeux vidéo, avec gestion des matchs et classements. Front-end React / TypeScript, back-end Laravel et base de données SQL.',
      stack: ['React', 'TypeScript', 'Laravel', 'SQL', 'Docker', 'Tailwind CSS', 'API REST', 'Traefik', 'Swagger'],
    },
    {
      title: 'LittleMarket',
      period: '2023',
      kind: 'personal',
      description:
        "Application mobile de simulation de courses : on recherche de vrais produits alimentaires et on remplit son panier comme en magasin, directement sur son téléphone. Développée en React Native et connectée à l'API Open Food Facts pour les données produits.",
      stack: ['React Native', 'Tailwind CSS', 'API REST', 'Docker'],
    },
  ],
  education: [
    { title: "MSc Architecture des Systèmes d'Information", school: 'Epitech, Nice', period: '2024 – 2026', level: 'Bac+5 (niveau 7)' },
    {
      title: "Concepteur Développeur d'Applications (CDA)",
      school: 'My Digital School, Nice',
      period: '2023 – 2024',
      level: 'Titre RNCP · Bac+3 (niveau 6)',
      detail: 'Une année entièrement consacrée au titre CDA, en alternance chez CFM Indosuez.',
    },
    { title: 'Marketing digital & développement web', school: 'My Digital School, Nice', period: '2021 – 2023' },
  ],
  languages: [
    'Français · langue maternelle',
    'Anglais · lecture courante, oral en progression (immersion à Cork en 2026)',
  ],
  interests: 'Voile, plongée, golf, e-sport en équipe (tournois internationaux remportés, 2019 – 2022)',
};

const en: CV = {
  ...common,
  role: 'Full Stack Software Engineer',
  location: 'Paris, France',
  mobility: 'Open to relocation · Paris area',
  available: 'Available now',
  profile:
    'Full stack software engineer: 6 years of development, including 3+ years in industry, building end-to-end web applications (React / TypeScript, .NET and PHP, REST APIs, microservices, real-time). Private banking and start-up experience, working closely with users: gathering requirements, Agile sprints, fast incident resolution.',
  highlights: [
    { value: '6 years', label: 'of development' },
    { value: '3+ years', label: 'in industry' },
    { value: 'MSc', label: 'Epitech, EQF 7' },
  ],
  skills: [
    { label: 'Front end', items: ['React', 'Next.js', 'Vue.js', 'Astro', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML / CSS'] },
    { label: 'Back end & data', items: ['C#', '.NET Core', '.NET Framework', 'EF Core', 'PHP', 'Laravel', 'Elixir', 'SQL', 'PostgreSQL'] },
    { label: 'APIs & architecture', items: ['REST APIs', 'Swagger / OpenAPI', 'WebSocket', 'Microservices', 'Clean Architecture'] },
    { label: 'DevOps & cloud', items: ['Azure', 'Docker', 'Kubernetes', 'CI/CD GitLab & GitHub'] },
    { label: 'Quality & AI', items: ['Unit and functional testing', 'xUnit', 'AI agents to automate tests'] },
    { label: 'Methods', items: ['Agile / Scrum', 'Jira', 'Requirements gathering and analysis'] },
  ],
  experience: [
    {
      period: '2024 – 2026',
      role: 'Full Stack Developer',
      company: 'Stromfy',
      context: 'Work-study, 1 year 5 months · IT services start-up · Nice',
      points: [
        'Designed and built REST APIs for client projects and internal tools.',
        'Refactored PHP microservices to make them easier to maintain and evolve.',
        'Built a real-time chat application (WebSocket) for a client.',
        'Delivered features end to end in a team of three: client needs, development, delivery, support.',
        'Built the company website (WordPress), created and maintained client websites.',
      ],
    },
    {
      period: '2023 – 2024',
      role: 'Full Stack Developer',
      company: 'CFM Indosuez',
      context: 'Work-study, 1 year · Private bank · Monaco',
      points: [
        'Developed and maintained internal applications in C# / .NET Framework.',
        'Regulated environment: strict security, confidentiality and compliance.',
      ],
    },
    {
      period: '2023',
      role: 'Application Developer',
      company: 'Shenron',
      context: 'Internship, 3 months · SME · Nice',
      points: ['React / Laravel web projects using Agile methods, REST API design.'],
    },
    {
      period: '2022 – 2023',
      role: 'Store Associate (student job)',
      company: 'Super U',
      context: 'Permanent weekend contract, 10 months · Plascassier',
      minor: true,
      points: ['Student job held every weekend alongside my studies and internship: autonomy, teamwork.'],
    },
    {
      period: '2022',
      role: 'Sales Advisor & Technician',
      company: 'LDLC',
      context: 'Internship, 3 months · Mid-sized company · Grasse',
      minor: true,
      points: ['In-store advice and sales, PC assembly and repair for customers.'],
    },
  ],
  projects: [
    {
      title: 'BlindSpend',
      period: '2026',
      kind: 'personal',
      inProgress: true,
      featured: true,
      description:
        'Privacy-first AI budgeting app: ask questions in plain language ("How much did I spend on restaurants this month?") and the AI answers from real bank data without ever seeing it. It can only call typed C# functions and only receives rounded totals, all recorded in a transparency log.',
      stack: ['C#', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Docker', 'Microsoft.Extensions.AI', 'Ollama', 'ML.NET', 'React', 'TypeScript', 'xUnit', 'Azure'],
      github: 'https://github.com/AndreaGirondo/BrindSpend',
      ciWorkflow: 'https://github.com/AndreaGirondo/BrindSpend/actions/workflows/ci.yml',
      tests: '180+',
      diagram: 'privacy',
    },
    {
      title: 'Stromfy',
      period: '2024 – 2026',
      kind: 'work',
      description:
        'Various missions at an IT services start-up: refactoring PHP microservices, designing REST APIs, building and maintaining WordPress websites.',
      stack: ['PHP', 'JavaScript', 'Microservices', 'WebSocket', 'REST API', 'WordPress'],
    },
    {
      title: 'CFM Indosuez',
      period: '2023 – 2024',
      kind: 'work',
      description:
        "Internal file concatenation application, built in a private bank's highly restricted environment: strict security, confidentiality and compliance.",
      stack: ['C#', '.NET 7', 'ASP.NET Core', 'EF Core', 'SQL', 'JavaScript', 'CSS'],
    },
    {
      title: 'Shenron',
      period: '2023',
      kind: 'work',
      description: 'Web application development with Laravel and React, and PrestaShop extension development.',
      stack: ['Laravel', 'React', 'JavaScript', 'Tailwind CSS', 'PHP', 'PrestaShop'],
    },
    {
      title: 'Portfolio website',
      period: '2026',
      kind: 'personal',
      description:
        'This website: a bilingual, animated and accessible online résumé, with light / dark themes and consent-based analytics. Built with Astro and TypeScript, deployed on Vercel.',
      stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Lenis', 'Vercel', 'Google Analytics'],
      github: 'https://github.com/AndreaGirondo/Portfolio',
    },
    {
      title: 'Gnomeo',
      period: '2025',
      kind: 'school',
      description:
        'Platform that turns a simple sentence ("a castle in the desert") into a playable 3D world using AI. I built the launcher and its API, the asset management based on the prompt sent to the AI, and the launch and integration into Unity: you land in a ready-made world with a character you can move around.',
      stack: ['React', 'TypeScript', 'Next.js', 'Unity', 'SQL', 'Docker', 'Tailwind CSS', 'REST API', 'Oculus Quest', 'Swagger'],
    },
    {
      title: 'Floor Invasion',
      period: '2025',
      kind: 'school',
      description:
        'Mixed reality game on Oculus Quest: the player explores their real school floor to find the 6 pieces of an ancient weapon, guided by NPCs who ask quizzes or give clues. Once the weapon is assembled on a totem, zombie hordes invade the floor and the player must survive.',
      stack: ['Oculus Quest', 'Mixed reality'],
    },
    {
      title: 'Korvalan',
      period: '2023 – 2024',
      kind: 'personal',
      description:
        'My first web application: a video game tournament organiser with match management and rankings. React / TypeScript front end, Laravel back end and SQL database.',
      stack: ['React', 'TypeScript', 'Laravel', 'SQL', 'Docker', 'Tailwind CSS', 'REST API', 'Traefik', 'Swagger'],
    },
    {
      title: 'LittleMarket',
      period: '2023',
      kind: 'personal',
      description:
        'Mobile grocery shopping simulator: search real food products and fill your cart just like in a store, right on your phone. Built with React Native and connected to the Open Food Facts API for product data.',
      stack: ['React Native', 'Tailwind CSS', 'REST API', 'Docker'],
    },
  ],
  education: [
    { title: 'MSc Information Systems Architecture', school: 'Epitech, Nice', period: '2024 – 2026', level: 'Master’s level (EQF 7)' },
    {
      title: 'Application Designer & Developer (CDA)',
      school: 'My Digital School, Nice',
      period: '2023 – 2024',
      level: 'French national certification · Bachelor’s level (EQF 6)',
      detail: 'A year entirely dedicated to the CDA certification, as a work-study at CFM Indosuez.',
    },
    { title: 'Digital marketing & web development', school: 'My Digital School, Nice', period: '2021 – 2023' },
  ],
  languages: ['French · native', 'English · fluent reading, speaking improving (immersion in Cork, 2026)'],
  interests: 'Sailing, scuba diving, golf, team e-sports (international tournament wins, 2019 – 2022)',
};

export const cv: Record<Lang, CV> = { fr, en };
