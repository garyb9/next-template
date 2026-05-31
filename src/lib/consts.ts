// ─── Site config ─────────────────────────────────────────────────────────────

export const SITE_CONFIG = {
  name: 'My App',
  tagline: 'A short tagline for your project.',
  description: 'A longer description used in meta tags and SEO.',
  url: 'https://example.com',
  ogImage: '/og-image.png',
};

// ─── SEO ─────────────────────────────────────────────────────────────────────

export const SEO = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
};

// ─── Navigation ───────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { href: '#section-1', label: 'Section One' },
  { href: '#section-2', label: 'Section Two' },
] as const;
