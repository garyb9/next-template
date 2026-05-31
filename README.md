# next-template

A general-purpose Next.js starter. Styled-components, TypeScript, ESLint/Prettier, Jest, and Docker — ready to clone and build on.

## Stack

- **Next.js 15** (pages router, `output: 'standalone'`)
- **React 18**, **TypeScript 5.2**
- **styled-components 6** — no Tailwind, no CSS modules
- **Fonts:** Inter + Space Grotesk (Google Fonts) — swap in `pages/_document.tsx`
- **Testing:** Jest + Testing Library
- **Docker:** dev (`Dockerfile.dev`) + production (`Dockerfile`) + `docker-compose.yml`

## Getting started

```bash
yarn install
yarn dev      # localhost:3000
```

## Scripts

```bash
yarn dev          # development server
yarn build        # production build
yarn build:ci     # CI build (CI=true)
yarn start        # start production server
yarn type-check   # TypeScript check only
yarn lint         # ESLint
yarn format       # Prettier
yarn test         # Jest (coverage included)
yarn verify       # format + lint + type-check
yarn prep         # verify + build
```

## Docker

```bash
# Development (hot reload, volume-mounted)
docker compose up

# Production image
docker build -t my-app .
docker run -p 3000:3000 my-app
```

## Structure

```text
├── src/
│   ├── pages/
│   │   ├── _app.tsx          # minimal app wrapper
│   │   ├── _document.tsx     # styled-components SSR, fonts, SEO meta, OG tags
│   │   └── index.tsx         # home page — replace with your content
│   ├── components/
│   │   ├── Layout.tsx        # page wrapper: GlobalStyles + Navigation + main
│   │   ├── Navigation.tsx    # fixed nav, scroll-aware frosted glass
│   │   └── ScrollReveal.tsx  # IntersectionObserver fade-in wrapper
│   ├── lib/
│   │   └── consts.ts     # site config, SEO, nav links — single source of truth
│   └── styles/
│       ├── theme.ts      # color tokens, typography, spacing, breakpoints
│       └── GlobalStyles.ts  # global reset + scroll-reveal + keyframes
├── tests/
│   └── setup.ts          # jest + testing-library setup
├── public/
│   └── favicon.ico       # replace with your favicon
├── Dockerfile            # multi-stage production build (standalone output)
├── Dockerfile.dev        # development image
├── docker-compose.yml    # dev compose with volume mounts
├── jest.config.js
├── next.config.js
├── tsconfig.json
├── eslint.config.js
└── .prettierrc
```

## Customising

### 1. Site identity
Edit `src/lib/consts.ts` — set `SITE_CONFIG.name`, `tagline`, `description`, `url`, and update `NAV_LINKS`. Everything propagates from there.

### 2. Colors and fonts
Edit `src/styles/theme.ts` for tokens. Update the Google Fonts `<link>` in `pages/_document.tsx` to match any font changes.

### 3. Adding pages
Create `pages/about.tsx` (or any route), wrap it in `<Layout>`, done. For per-page SEO use a `<Head>` block inside the page.

### 4. Adding components
Create `src/components/MyComponent.tsx`, add its data to `consts.ts`, export from `src/components/index.ts`.

### 5. OG image
Drop a `1200×630` PNG at `public/og-image.png` before deploying.

## Color scheme (dark theme defaults)

| Role | Color | Token |
| ---- | ----- | ----- |
| Background | `#0a0a0a` | `theme.colors.background` |
| Text | `#f0f0f0` | `theme.colors.text` |
| Accent | `#BC002D` | `theme.colors.accent` |
| Border | `#2a2a2a` | `theme.colors.border` |

Swap `theme.colors.accent` in `theme.ts` to change the primary accent across the entire app.

## Deploy to Vercel

1. Import the repo on [vercel.com](https://vercel.com)
2. Framework: **Next.js** (default)
3. No extra config needed — `next build` runs automatically
4. Update `SITE_CONFIG.url` and `public/sitemap.xml` once a custom domain is set
