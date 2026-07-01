# Editorial Portfolio

Astro + React + TypeScript portfolio scaffold with Tailwind CSS, shadcn-style UI components, GSAP ScrollTrigger parallax, and bilingual i18n routes for English and Indonesian.

## Stack

- Astro with React islands and TypeScript
- Tailwind CSS with a custom four-column editorial grid and `borderRadius: 0`
- shadcn-style local UI components for buttons, inputs, labels, textareas, and modal dialog
- GSAP ScrollTrigger lazy-loaded in the parallax island
- `react-i18next` with fallback language `en`
- Astro sitemap with localized URLs and page-level `hreflang`

## Routes

- `/en/` and `/id/` home
- `/en/works/` and `/id/works/`
- `/en/about/` and `/id/about/`
- `/` redirects to `/en/`

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deployment

### Vercel

1. Import the repository in Vercel.
2. Use `npm run build` as the build command.
3. Use `dist` as the output directory.
4. Set the production site URL in `astro.config.mjs` by replacing `https://example.com`.

### Netlify

1. Import the repository in Netlify.
2. Use `npm run build` as the build command.
3. Use `dist` as the publish directory.
4. Set the production site URL in `astro.config.mjs` by replacing `https://example.com`.

## Notes

- Images use Unsplash `auto=format` URLs with AVIF/WebP-capable delivery and explicit dimensions for LCP-sensitive media.
- Motion respects `prefers-reduced-motion` and skips GSAP setup when reduced motion is requested.
- Replace the demo name, contact links, copy, and imagery with production content before launch.
