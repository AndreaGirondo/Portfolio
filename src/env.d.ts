interface ImportMetaEnv {
  /** Identifiant de mesure Google Analytics 4 (G-XXXXXXXXXX). Absent → pas d'analytics ni de bannière. */
  readonly PUBLIC_GA_ID?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
