import type { Lang } from '@/i18n/ui';

export interface Experience {
  period: string;
  role: string;
  company: string;
  context: string;
  points: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Project {
  title: string;
  period: string;
  description: string;
  stack: string[];
}

export interface Education {
  title: string;
  school: string;
  period: string;
  level?: string;
}

export interface CV {
  name: string;
  role: string;
  location: string;
  mobility: string;
  available: string;
  email: string;
  profile: string;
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
};

const fr: CV = {
  ...common,
  role: 'Ingénieur logiciel Full Stack',
  location: 'Nice, France',
  mobility: 'Mobile · Paris / Île-de-France',
  available: 'Disponible immédiatement',
  profile:
    "Ingénieur logiciel full stack : 5 ans de développement, dont plus de 3 ans en entreprise, sur des applications web de bout en bout (React / TypeScript, .NET et PHP, API REST, micro-services, temps réel). Banque privée et start-up, au plus près des utilisateurs : recueil des besoins, sprints Agile, résolution rapide des incidents.",
  skills: [
    { label: 'Front-end', items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML / CSS'] },
    { label: 'Back-end', items: ['C#', '.NET Core', '.NET Framework', 'PHP', 'Laravel', 'Python', 'Elixir'] },
    { label: 'API & architecture', items: ['API REST', 'Swagger / OpenAPI', 'WebSocket', 'Micro-services'] },
    { label: 'Données', items: ['Bases de données SQL'] },
    { label: 'DevOps & qualité', items: ['Azure', 'Docker', 'Kubernetes', 'CI/CD GitLab & GitHub', 'Tests unitaires et fonctionnels'] },
    { label: 'IA', items: ['Agents IA pour l’écriture et l’automatisation des tests'] },
    { label: 'Méthodes', items: ['Agile / Scrum', 'Jira', 'Recueil et analyse des besoins'] },
  ],
  experience: [
    {
      period: '2025 – 2026',
      role: 'Développeur Full Stack',
      company: 'Stromfy',
      context: 'Alternance, 18 mois · Start-up de services IT · Nice',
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
      period: '2022 – 2023',
      role: "Développeur d'applications",
      company: 'Shenron',
      context: 'Nice',
      points: ['Projets web React / Laravel en méthode Agile, conception d’API REST.'],
    },
    {
      period: '2022 – 2023',
      role: 'Conseiller de vente & technicien',
      company: 'LDLC',
      context: 'Grasse',
      points: ['Conseil et vente en magasin, montage et réparation de PC pour les clients.'],
    },
  ],
  projects: [
    {
      title: "Projets d'équipe Epitech",
      period: '2024 – 2026',
      description:
        'Nombreux projets, souvent en chef de projet : conception, répartition des tâches, sprints. Tests unitaires et fonctionnels (≥ 90 % de couverture).',
      stack: ['React', 'Next.js', 'Vue.js', 'Python', 'Elixir', 'Docker', 'CI/CD'],
    },
  ],
  education: [
    { title: "MSc Architecture des Systèmes d'Information", school: 'Epitech, Nice', period: '2024 – 2026', level: 'Bac+5 (niveau 7)' },
    { title: "Concepteur Développeur d'Applications (CDA)", school: 'Titre RNCP', period: '2023 – 2024', level: 'Bac+3 (niveau 6)' },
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
  location: 'Nice, France',
  mobility: 'Open to relocation · Paris area',
  available: 'Available now',
  profile:
    'Full stack software engineer: 5 years of development, including 3+ years in industry, building end-to-end web applications (React / TypeScript, .NET and PHP, REST APIs, microservices, real-time). Private banking and start-up experience, working closely with users: gathering requirements, Agile sprints, fast incident resolution.',
  skills: [
    { label: 'Front-end', items: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML / CSS'] },
    { label: 'Back-end', items: ['C#', '.NET Core', '.NET Framework', 'PHP', 'Laravel', 'Python', 'Elixir'] },
    { label: 'API & architecture', items: ['REST APIs', 'Swagger / OpenAPI', 'WebSocket', 'Microservices'] },
    { label: 'Data', items: ['SQL databases'] },
    { label: 'DevOps & quality', items: ['Azure', 'Docker', 'Kubernetes', 'CI/CD GitLab & GitHub', 'Unit and functional testing'] },
    { label: 'AI', items: ['AI agents for writing and automating tests'] },
    { label: 'Methods', items: ['Agile / Scrum', 'Jira', 'Requirements gathering and analysis'] },
  ],
  experience: [
    {
      period: '2025 – 2026',
      role: 'Full Stack Developer',
      company: 'Stromfy',
      context: 'Work-study, 18 months · IT services start-up · Nice',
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
      period: '2022 – 2023',
      role: 'Application Developer',
      company: 'Shenron',
      context: 'Nice',
      points: ['React / Laravel web projects using Agile methods, REST API design.'],
    },
    {
      period: '2022 – 2023',
      role: 'Sales Advisor & Technician',
      company: 'LDLC',
      context: 'Grasse',
      points: ['In-store advice and sales, PC assembly and repair for customers.'],
    },
  ],
  projects: [
    {
      title: 'Epitech team projects',
      period: '2024 – 2026',
      description:
        'Many projects, often as project lead: design, task allocation, sprints. Unit and functional testing (≥ 90% coverage).',
      stack: ['React', 'Next.js', 'Vue.js', 'Python', 'Elixir', 'Docker', 'CI/CD'],
    },
  ],
  education: [
    { title: 'MSc Information Systems Architecture', school: 'Epitech, Nice', period: '2024 – 2026', level: 'Master’s level (EQF 7)' },
    { title: 'Application Designer & Developer (CDA)', school: 'French national certification (RNCP)', period: '2023 – 2024', level: 'Bachelor’s level (EQF 6)' },
    { title: 'Digital marketing & web development', school: 'My Digital School, Nice', period: '2021 – 2023' },
  ],
  languages: ['French · native', 'English · fluent reading, speaking improving (immersion in Cork, 2026)'],
  interests: 'Sailing, scuba diving, golf, team e-sports (international tournament wins, 2019 – 2022)',
};

export const cv: Record<Lang, CV> = { fr, en };
