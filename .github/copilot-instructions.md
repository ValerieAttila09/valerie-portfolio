# Copilot Instructions – Editorial Portfolio

## Build, Test, and Lint

**Development server:**
```bash
npm run dev
```

**Build for production:**
```bash
npm run build
```
The build command runs `astro check` first, then `astro build`. Type-checking errors block the build.

**Preview production build locally:**
```bash
npm run preview
```

**Run Playwright E2E tests:**
```bash
npm test
```

**Run tests in interactive UI mode:**
```bash
npm run test:ui
```

**Debug a specific test:**
```bash
npm run test:debug
```

Tests automatically start the dev server on `http://localhost:3000` and cover bilingual routes, entrance animation, forms, responsive design, and SEO meta tags. See `tests/portfolio.spec.ts` for examples.

**No linter configured** – code is type-checked with Astro strict TypeScript config.

## High-Level Architecture

This is an **Astro + React portfolio site** with bilingual support (EN/ID) and production-ready UI patterns.

### Core Structure
- **Astro for SSG rendering** – All pages are static HTML built to `/dist`
- **React islands** – Interactive components hydrate on demand (lazy-loaded with `client:load`)
- **Tailwind CSS** – Extended config with editorial grid (`editorial: repeat(4, minmax(0, 1fr))`) and zero border-radius design
- **i18n routing** – Dynamic `[lang]` parameter generates `/en/*` and `/id/*` paths; `/` redirects to `/en/`

### Key Directories
- `src/pages/` – Astro route files; `[lang]/` folder creates language-parameterized routes
- `src/components/` – Mixture of `.astro` (static) and `.tsx` (React islands)
- `src/layouts/` – `BaseLayout.astro` wraps all pages with header, metadata, and animations
- `src/i18n/` – Language config, string translations, and helpers
- `src/lib/` – Utilities: GSAP lazy-loader, motion preference detection
- `public/` – Static assets

### Content Data Pattern
Strings are centralized in `src/i18n/ui.ts` as a two-level object: `ui.en` and `ui.id`. Components call `getUi(lang)` to retrieve translations.

## Key Conventions

### Routes and Language Support
- Use `normalizeLang()` to safely coerce route params to `Lang` type ("en" | "id")
- Always pass `lang: Lang` as a prop to layout and section components
- Call `getUi(lang)` once per page and distribute translations via props
- Canonical URLs and hreflang links are handled in `BaseLayout.astro`; do not duplicate

### React Island Lifecycle
- React components must import `client:load` or `client:idle` directive at the call site in `.astro` files (not in the `.tsx` file)
- Use `useEffect` for browser-only setup; always clean up listeners and timers
- Prefer `data-*` attributes for DOM queries over IDs when selecting across component boundaries

### GSAP and Motion
- Lazy-load GSAP via `loadGsap({ scrollTrigger: true })` to minimize bundle
- Always check `prefersReducedMotion()` before animating; skip GSAP setup and remove animation elements if true
- Store animation state in `sessionStorage` to avoid replay on navigation (e.g., entrance animation)

### Tailwind Styling Patterns
- Grid layouts use `container editorial-grid` class for consistent 4-column structure
- Border-radius is **globally zero** – override individual instances only if design requires it
- Color theme uses CSS custom properties: `background`, `foreground`, `border`, `input`, `ring`, `muted`, `accent`, `primary`
- Typography: `font-serif` (Playfair Display) for headings, `font-sans` (Inter) for body; set `letterSpacing: tight` to `0`

### Component Type Patterns
- Astro components (`.astro`) receive `lang: Lang` prop and call `getUi(lang)` internally or receive pre-fetched translations
- React islands (`.tsx`) receive only data via props; no i18n logic inside React components
- UI components in `src/components/ui/` are shadcn-style standalone modules with className composition

### Build and Deployment
- Production URL must be set in `astro.config.mjs` (`site: "https://your-domain.com"`)
- Unsplash images use `auto=format` and explicit dimensions for LCP optimization
- Output directory is `dist/`; configure your host (Vercel/Netlify) to serve from there

## Animation System

The portfolio uses GSAP for scroll-driven and entrance animations. Refer to `ANIMATION_FIXES.md` for detailed architecture.

**Key animations:**
- **Entrance** – Full-screen "AW" initials animate to nav brand on page load (first visit only, stored in sessionStorage)
- **Horizontal scroll** – ExperiencesSection scrolls horizontally as user scrolls vertically
- **Parallax** – Images in experience panels shift ±8% vertically during horizontal scroll for depth effect

**Common issues & solutions:**
- Animation not playing? Clear `sessionStorage.getItem("portfolio-entrance-played")` or check browser console for GSAP load errors
- Horizontal scroll broken? Verify `[data-experience-track]` and `[data-experience-panel]` elements exist
- Parallax stuttering? Test in incognito mode or disable browser extensions that might interfere with scroll events

See `ANIMATION_FIXES.md` for full troubleshooting guide.
