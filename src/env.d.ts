/** True on Netlify deploy previews and local builds, false on the production site (see vite.config.ts). */
declare const __CLINOVA_REVIEW_SAMPLES__: boolean;
/** The Meta Pixel ID from VITE_META_PIXEL_ID at build time, or "" (see vite.config.ts and src/analytics/pixel.ts). */
declare const __META_PIXEL_ID__: string;
/** The Google Ads tag ID from VITE_GOOGLE_ADS_ID at build time, or "" (see vite.config.ts and src/analytics/gtag.ts). */
declare const __GOOGLE_ADS_ID__: string;
/** Last day (YYYY-MM-DD) whose articles are published in this build (see vite.config.ts and src/blog/articles.ts). */
declare const __PUBLISH_UNTIL__: string;
/** The Google Tag Manager container ID from VITE_GTM_ID at build time, or "" (see vite.config.ts and src/analytics/gtm.ts). */
declare const __GTM_ID__: string;
