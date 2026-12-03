// Safe to edit by hand
// The brand colours and display font for the generated share images (og-default.png and the
// per-page cards). scripts/lib/render-og.mjs is PORTABLE, so a fork's brand goes in through its
// `theme` option from here, never edited into render-og's DEFAULTS (that reports DRIFT in
// sync-check). `npm run apply-brand` rewrites the values below from brand/brand.config.json by
// regex: keep the two-space indent and single quotes, or a rebrand fails on this file.
export const OG_THEME = {
  bg: '#F1E9DD', // --background (light)
  primary: '#A8434F', // --color-primary
  primaryDark: '#8F3540', // --color-primary-dark
  accent: '#2A2420', // --color-accent
  taupe: '#DFE7DF', // --color-secondary
  fontDisplay: 'Marcellus, Trajan Pro, Georgia, Times New Roman, serif',
};
