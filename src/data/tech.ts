import {
  siAstro,
  siDocker,
  siDotnet,
  siElixir,
  siGithub,
  siGitlab,
  siJavascript,
  siJira,
  siKubernetes,
  siLaravel,
  siMeta,
  siNextdotjs,
  siPhp,
  siPostgresql,
  siPrestashop,
  siReact,
  siSocketdotio,
  siSwagger,
  siTailwindcss,
  siTypescript,
  siUnity,
  siVercel,
  siVuedotjs,
  siWordpress,
  type SimpleIcon,
} from 'simple-icons';

export interface Tech {
  name: string;
  path: string; // tracé SVG (viewBox 0 0 24 24)
  brand: string; // couleur de marque, affichée au survol
}

/** Les marques noires prennent la couleur du texte : lisibles en thème jour comme nuit */
const brandColor = (icon: SimpleIcon) => {
  const hex = icon.hex.toLowerCase();
  return ['000000', '181717', '010101'].includes(hex) ? 'var(--color-ink)' : `#${hex}`;
};

const toTech = (icon: SimpleIcon, name = icon.title): Tech => ({
  name,
  path: icon.path,
  brand: brandColor(icon),
});

// Icônes issues de simple-icons (CC0). C# et Azure n'y figurent pas (marques Microsoft).
export const tech = {
  react: toTech(siReact),
  next: toTech(siNextdotjs, 'Next.js'),
  vue: toTech(siVuedotjs, 'Vue.js'),
  typescript: toTech(siTypescript),
  javascript: toTech(siJavascript),
  dotnet: toTech(siDotnet, '.NET'),
  php: toTech(siPhp),
  laravel: toTech(siLaravel),
  elixir: toTech(siElixir),
  docker: toTech(siDocker),
  kubernetes: toTech(siKubernetes),
  github: toTech(siGithub),
  gitlab: toTech(siGitlab),
  jira: toTech(siJira),
  swagger: toTech(siSwagger),
  wordpress: toTech(siWordpress),
} satisfies Record<string, Tech>;

export const allTech: Tech[] = Object.values(tech);

/** Icônes supplémentaires, utilisées seulement sur les visuels de projets (pas dans la bande de compétences) */
const extra = {
  astro: toTech(siAstro),
  tailwind: toTech(siTailwindcss, 'Tailwind CSS'),
  postgresql: toTech(siPostgresql, 'PostgreSQL'),
  unity: toTech(siUnity),
  meta: toTech(siMeta, 'Meta Quest'),
  prestashop: toTech(siPrestashop),
  websocket: toTech(siSocketdotio, 'WebSocket'),
  vercel: toTech(siVercel),
} satisfies Record<string, Tech>;

/** Nom de techno affiché dans cv.ts → icône (les noms sans icône sont ignorés) */
const byName: Record<string, Tech> = {
  'React': tech.react,
  'React Native': tech.react,
  'Next.js': tech.next,
  'Vue.js': tech.vue,
  'TypeScript': tech.typescript,
  'JavaScript': tech.javascript,
  'C#': tech.dotnet,
  '.NET': tech.dotnet,
  '.NET 7': tech.dotnet,
  '.NET 10': tech.dotnet,
  'ASP.NET Core': tech.dotnet,
  'PHP': tech.php,
  'Laravel': tech.laravel,
  'Docker': tech.docker,
  'Swagger': tech.swagger,
  'WordPress': tech.wordpress,
  'GitHub Actions': tech.github,
  'Astro': extra.astro,
  'Tailwind CSS': extra.tailwind,
  'PostgreSQL': extra.postgresql,
  'Unity': extra.unity,
  'Oculus Quest': extra.meta,
  'PrestaShop': extra.prestashop,
  'WebSocket': extra.websocket,
  'Vercel': extra.vercel,
};

/** Icônes d'une stack, sans doublon (ex. C# et .NET → une seule icône .NET) */
export function techIcons(stack: string[], max = 3): Tech[] {
  const icons = stack.map((name) => byName[name]).filter((t): t is Tech => Boolean(t));
  return [...new Set(icons)].slice(0, max);
}
