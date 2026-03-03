/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly STRAPI_API_URL: string;
  readonly STRAPI_API_TOKEN: string;
  readonly SITE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
