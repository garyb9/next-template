# AGENTS.md — next-template

Guidelines for AI agents and contributors working in this repo.

---

## What this is

A general-purpose Next.js 15 starter. It is intentionally minimal — the skeleton you clone and build on, not a finished product. Strip out placeholder content and replace it with your own.

---

## Tech conventions

### Styling

- **styled-components only** — no Tailwind, no CSS modules, no inline styles (except trivial one-off `style` props).
- Import `theme` from `@/styles/theme` for all colors, spacing, fonts, and breakpoints. **Never hardcode hex values or pixel sizes outside `theme.ts`.**
- Responsive: use `@media (max-width: ${theme.breakpoints.md})` consistently.

### Component structure

```tsx
import React from 'react';
import styled from 'styled-components';
import { theme } from '@/styles/theme';

const StyledThing = styled.div`
  /* use theme tokens */
`;

interface ThingProps {
  children: React.ReactNode;
}

const Thing: React.FC<ThingProps> = ({ children }) => (
  <StyledThing>{children}</StyledThing>
);

export default Thing;
```

### Content

**All strings live in `src/lib/consts.ts`** — site name, nav links, copy, config. Do not hardcode content inside components.

### Animations

- Scroll reveals: wrap content in `<ScrollReveal delay={n}>` (n in ms, e.g. 0, 80, 160 for staggered grids).
- Keyframes are defined in `GlobalStyles.ts` (`fadeInUp`, `float`, `scroll-bounce`). Add new keyframes there.
- Do not use `Math.random()` in render-path code — causes SSR hydration mismatches.

### SEO

- Global meta lives in `pages/_document.tsx`.
- Per-page overrides use `<Head>` inside the page component.
- One `<h1>` per page.

---

## Adding a page

1. Create `pages/my-page.tsx`.
2. Wrap in `<Layout>` (optionally pass `title` and `description` if you extend Layout to accept them).
3. Add a nav link to `NAV_LINKS` in `src/lib/consts.ts` if needed.

## Adding a component

1. Create `src/components/MyComponent.tsx` following the pattern above.
2. Add any content data to `src/lib/consts.ts`.
3. Export from `src/components/index.ts`.

## Adding types

Create `src/lib/types.ts` for shared TypeScript interfaces and import from there.

## Adding context

Create `src/contexts/MyContext.tsx` and wrap `<Component>` in `pages/_app.tsx`.

---

## What NOT to do

- Do not add Tailwind, SASS, or CSS modules.
- Do not add backend code or `getServerSideProps` unless the project actually needs it.
- Do not hardcode strings in components — add them to `consts.ts`.
- Do not commit `.next/`, `out/`, or `coverage/` directories.
- Do not use `Math.random()` in render paths.

---

## Testing

- Tests live in `tests/` (or co-located `*.test.tsx` files).
- Use `@testing-library/react` and `jest`.
- Run: `yarn test`.
- Coverage thresholds: 80% branches/functions/lines/statements.

## Docker

- Dev: `docker compose up` — hot reload via volume mounts.
- Production image uses `output: 'standalone'` and runs `node server.js`.

## Deployment

- Vercel: import repo, framework = Next.js, no extra config.
- Docker: `docker build -t my-app . && docker run -p 3000:3000 my-app`.
