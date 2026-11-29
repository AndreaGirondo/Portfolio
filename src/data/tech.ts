import {
  siDocker,
  siDotnet,
  siElixir,
  siGithub,
  siGitlab,
  siJavascript,
  siJira,
  siKubernetes,
  siLaravel,
  siNextdotjs,
  siPhp,
  siPython,
  siReact,
  siSwagger,
  siTypescript,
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
  python: toTech(siPython),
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
