<div align="center">

# Andréa Girondo

**Ingénieur logiciel Full Stack · Portfolio**

Un CV en ligne épuré, animé et bilingue, pensé comme un site vitrine.

[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/GSAP-3-0AE448?style=flat-square&logo=greensock&logoColor=black)](https://gsap.com)
[![Vercel](https://img.shields.io/badge/Vercel-deploy-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com)

[Voir le site](#) · [Me contacter](mailto:andreagirondo@gmail.com)

</div>

---

## ✦ Le projet

Un site d'une seule page qui présente mon parcours, mes compétences et mes projets.
L'objectif : un rendu **design et moderne**, tout en restant **sobre, rapide et accessible**.

- 🌍 **Bilingue** : français sur `/`, anglais sur `/en/`
- 🎞️ **Animations** au scroll et révélations de texte avec GSAP
- 🧈 **Scroll fluide** discret avec Lenis, désactivé sur mobile
- 🎠 **Carrousel** de projets avec Splide
- ♿ **Accessible** : animations coupées si `prefers-reduced-motion` est activé
- ⚡ **Léger** : site statique, environ 64 Ko de JavaScript compressé
- 🔎 **SEO** : balises `hreflang`, Open Graph et URL canoniques

## ✦ Stack

| | Outil | Rôle |
|---|---|---|
| 🚀 | [Astro](https://astro.build) | Framework, génération du site statique |
| 🟦 | [TypeScript](https://www.typescriptlang.org) | Typage strict de tout le code |
| 🎨 | [Tailwind CSS](https://tailwindcss.com) | Styles et design tokens |
| 🎬 | [GSAP](https://gsap.com) | Animations (ScrollTrigger, SplitText) |
| 🧈 | [Lenis](https://lenis.darkroom.engineering) | Scroll fluide |
| 🎠 | [Splide](https://splidejs.com) | Carrousel |
| ▲ | [Vercel](https://vercel.com) | Hébergement et déploiement continu |

## ✦ Démarrer

> Prérequis : **Node.js 22.23 ou plus récent**

```bash
npm install
npm run dev
```

Le site tourne sur **http://localhost:4321**.

| Commande | Action |
|---|---|
| `npm run dev` | Serveur de développement avec rechargement automatique |
| `npm run build` | Vérification des types, puis build dans `dist/` |
| `npm run preview` | Prévisualise le build de production |
| `npm run check` | Vérification des types seule |

<details>
<summary><b>Windows : erreur « running scripts is disabled on this system »</b></summary>

<br />

PowerShell bloque `npm.ps1` par défaut. Au choix :

```powershell
# une seule fois, pour ton compte utilisateur
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

ou utiliser `npm.cmd` à la place de `npm`.

</details>

## ✦ Structure

```text
src/
├── data/cv.ts             → tout le contenu du CV (FR + EN)
├── i18n/ui.ts             → libellés d'interface et helpers de langue
├── layouts/Layout.astro   → <head>, SEO, Open Graph, script global
├── components/            → Header, Home (sections de la page)
├── pages/                 → /  (fr)  et  /en/
├── scripts/
│   ├── main.ts            → point d'entrée JavaScript
│   ├── motion.ts          → GSAP, plugins et helpers
│   ├── smooth-scroll.ts   → Lenis synchronisé avec ScrollTrigger
│   ├── animations.ts      → animations pilotées par attributs data-*
│   └── carousels.ts       → carrousels Splide
└── styles/global.css      → Tailwind et design tokens
public/
└── cv/                    → CV au format PDF
```

**Modifier le contenu :** tout se passe dans [`src/data/cv.ts`](src/data/cv.ts), il n'y a pas besoin de toucher aux composants.

## ✦ Animations

Les animations s'ajoutent directement dans le HTML, avec un attribut :

```html
<p data-reveal>Apparaît en fondu au scroll</p>
<p data-reveal data-reveal-delay="0.2">Avec un délai</p>
<h1 data-split="chars">Révélé lettre par lettre</h1>
<p data-split="words-scroll">Les mots s'allument au fil du scroll</p>
```

| Attribut | Effet |
|---|---|
| `data-reveal` | Fondu et légère montée à l'entrée dans l'écran |
| `data-reveal-delay="0.2"` | Délai en secondes |
| `data-split="chars"` | Texte révélé lettre par lettre |
| `data-split="words-scroll"` | Mots qui s'allument au fil du scroll |

Pour couper le scroll fluide partout, passer `SMOOTH_SCROLL_ENABLED` à `false` dans [`src/scripts/smooth-scroll.ts`](src/scripts/smooth-scroll.ts).

## ✦ Déploiement

1. Pousser le dépôt sur GitHub.
2. Sur [vercel.com](https://vercel.com) : **Add New Project**, puis importer le dépôt. Le preset Astro est détecté automatiquement.
3. Renseigner l'URL finale dans `site`, dans [`astro.config.mjs`](astro.config.mjs).

Chaque `git push` sur la branche principale redéploie ensuite le site.

---

<div align="center">
<sub>Conçu et développé par <b>Andréa Girondo</b> · Nice, France</sub>
</div>
