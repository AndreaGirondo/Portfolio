<div align="center">

# Andréa Girondo

**Ingénieur logiciel Full Stack · Portfolio**

Un CV en ligne épuré, animé et bilingue, pensé comme un site vitrine.

[![Astro](https://img.shields.io/badge/Astro-7-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GSAP](https://img.shields.io/badge/GSAP-3-0AE448?style=flat-square&logo=greensock&logoColor=black)](https://gsap.com)
[![Vercel](https://img.shields.io/badge/Vercel-deploy-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com)

**[🌐 Voir le site](https://www.andreagirondo.com)** · **[✉️ Me contacter](#-contact)**

</div>

<!-- TODO : ajouter une capture du site
<p align="center"><img src="./docs/preview.png" alt="Aperçu du portfolio" width="100%" /></p>
-->

---

## ✦ Le projet

Un site d'une seule page qui présente mon parcours, mes compétences et mes projets.
L'objectif : un rendu **design et moderne**, tout en restant **sobre, rapide et accessible**.

- 🌍 **Bilingue** : français sur `/`, anglais sur `/en/`
- 🌗 **Thèmes jour / nuit / système** : palette chaude le jour, vert-bleuté la nuit, bascule animée en cercle
- 🎞️ **Animations** : révélations de texte, icônes flottantes, lucioles et lueurs en fond, cartes en dégradé avec halo
- 🧈 **Scroll fluide** discret avec Lenis, désactivé sur mobile
- 🎠 **Carrousel** de projets avec Splide
- ♿ **Accessible** : animations coupées si `prefers-reduced-motion` est activé
- ⚡ **Léger et fluide** : site statique, animations limitées à `transform` et `opacity`
- 🔎 **SEO** : balises `hreflang`, Open Graph et URL canoniques
- 🍪 **Statistiques respectueuses** : Google Analytics chargé uniquement après consentement
- 🔒 **En-têtes de sécurité** : CSP, HSTS, X-Frame-Options… via `vercel.json`

## ✦ Stack

| | Outil | Rôle |
|---|---|---|
| 🚀 | [Astro](https://astro.build) | Framework, génération du site statique |
| 🟦 | [TypeScript](https://www.typescriptlang.org) | Typage strict de tout le code |
| 🎨 | [Tailwind CSS](https://tailwindcss.com) | Styles et design tokens des deux thèmes |
| 🎬 | [GSAP](https://gsap.com) | Animations (ScrollTrigger, SplitText) |
| 🧈 | [Lenis](https://lenis.darkroom.engineering) | Scroll fluide |
| 🎠 | [Splide](https://splidejs.com) | Carrousel |
| 🧩 | [Simple Icons](https://simpleicons.org) | Logos des technologies |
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
├── config.ts              → réglages du site (ID Google Analytics)
├── data/
│   ├── cv.ts              → tout le contenu du CV (FR + EN)
│   └── tech.ts            → icônes des technologies
├── i18n/ui.ts             → libellés d'interface et helpers de langue
├── layouts/Layout.astro   → <head>, SEO, Open Graph, thème avant affichage
├── components/
│   ├── Home.astro         → sections de la page
│   ├── Header.astro       → navigation (pilule en verre dépoli au scroll)
│   ├── SectionHeader.astro → grand en-tête numéroté des sections
│   ├── SocialLinks.astro  → liens GitHub / LinkedIn
│   ├── ProjectKindIcon.astro → icône entreprise / école / personnel
│   ├── ThemeToggle.astro  → sélecteur jour / système / nuit
│   ├── Background.astro   → lueurs et lucioles animées
│   ├── TechTile.astro     → case d'icône en dégradé
│   └── CookieBanner.astro → bannière de consentement
├── pages/                 → /  (fr)  et  /en/
├── scripts/
│   ├── main.ts            → point d'entrée JavaScript
│   ├── theme.ts           → thèmes et bascule animée
│   ├── header.ts          → état de la navigation, section en cours
│   ├── motion.ts          → GSAP, plugins et helpers
│   ├── smooth-scroll.ts   → Lenis synchronisé avec ScrollTrigger
│   ├── animations.ts      → animations pilotées par attributs data-*
│   ├── interactions.ts    → icônes flottantes, parallaxe, halo des cartes
│   ├── carousels.ts       → carrousels Splide
│   ├── analytics.ts       → Google Analytics après consentement
│   └── copy-email.ts      → bouton « copier mon email »
└── styles/global.css      → Tailwind et couleurs des deux thèmes
public/
├── og.png                 → image d'aperçu des partages (1200×630)
└── cv/                    → CV au format PDF (le bouton s'affiche seulement si le fichier existe)
vercel.json                → en-têtes de sécurité
```

**Modifier le contenu :** tout se passe dans [`src/data/cv.ts`](src/data/cv.ts), il n'y a pas besoin de toucher aux composants.
**Modifier les couleurs :** les deux thèmes sont définis en haut de [`src/styles/global.css`](src/styles/global.css).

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
| `data-float` | Flottement continu |
| `data-depth="0.6"` | Parallaxe qui suit la souris |
| `data-spotlight` | Halo qui suit la souris dans une carte |

Pour couper le scroll fluide partout, passer `SMOOTH_SCROLL_ENABLED` à `false` dans [`src/scripts/smooth-scroll.ts`](src/scripts/smooth-scroll.ts).

## ✦ Statistiques

Google Analytics 4 n'est chargé **qu'après un clic sur « Accepter »** dans la bannière (règles CNIL). Le choix est modifiable via le lien « Cookies » du pied de page.
L'identifiant se règle dans [`src/config.ts`](src/config.ts) ; une chaîne vide désactive Google Analytics et la bannière.

## ✦ Déploiement

Le site est hébergé sur **Vercel** et servi sur **[www.andreagirondo.com](https://www.andreagirondo.com)**.
Chaque `git push` sur `main` le redéploie automatiquement.

## ✉ Contact

```text
andreagirondo@gmail.com
```

[LinkedIn](https://www.linkedin.com/in/andrea-girondo/) · [GitHub](https://github.com/AndreaGirondo)

---

<div align="center">
<sub>Portfolio · <b>2026</b></sub>
</div>
