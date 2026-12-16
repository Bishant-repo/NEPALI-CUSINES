# Nepal Food Explorer

**A digital culinary archive and editorial publication exploring the traditional dishes, Newari heritage, street food, regional cuisines, festivals, and native ingredients of Nepal.**

Built as a **100% static** React + Vite website optimized for the **Cloudflare Pages free tier**—with zero backend servers, zero databases, zero Workers/Functions, and zero external runtime image dependencies.

## Highlights

- **10-Section Editorial Homepage**: Cinematic full-bleed hero, interactive 5-pillar cuisine index, asymmetric popular dishes spread, interactive SVG culinary geography map of Nepal, dedicated deep-forest-green Newari Food Heritage feature, 6-festival culinary calendar, native Nepali pantry showcase, random dish discovery, and long-form cultural essays.
- **33 Researched Nepali Dishes**: Dedicated monograph pages (`/dish/:slug`) with Devanagari & English titles, cultural/historical background, regional origins, interactive LocalStorage ingredient checklists, traditional preparation methods, serving suggestions, festival connections, interesting facts, lightbox photography inspection, and related dishes.
- **Interactive Features (100% Client-Side)**:
  - Instant search across dish names (English & Devanagari), regions, and ingredients (`⌘K` / Search modal + Explore page).
  - Multi-filter dish catalog by category, region, and saved favorites.
  - Interactive SVG Nepal map covering 3 ecological belts (Himalayan, Mid-Hills, Terai) and 7 culinary regions.
  - LocalStorage-persisted Saved Dishes drawer, Recipe ingredient checklists, and Cultural Heritage Quiz best score.
  - Dedicated Kitchen Ledger (`/recipes`), Regions dossier (`/regions`), Food Culture & Quiz (`/culture`), and About manifesto (`/about`).

## Tech Stack

- **React 19 + Vite 8** (static build output in `dist/`)
- **React Router DOM 7** (SPA routing backed by `public/_redirects`)
- **Framer Motion** (restrained editorial motion with full `prefers-reduced-motion` support)
- **Vanilla CSS Editorial Design System** (`src/styles/editorial.css`)
- **Local JSON Archives** (`src/data/`) & **Local Responsive WebP Assets** (`public/images/`)

## Local Development & Production Build

```bash
npm install
npm run dev      # Local dev server
npm run lint     # Oxlint check
npm run build    # Static production bundle in dist/
npm run preview  # Preview dist/ locally
```

## Deploying to Cloudflare Pages (Free Tier)

1. Connect this GitHub repository (`Bishant-repo/NEPALI-CUSINES`) in **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Use these build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
3. SPA fallback routing is handled natively by Cloudflare (no `404.html` or `_redirects` loop rule needed), while immutable static asset caching (`public/_headers`), `public/robots.txt`, and `public/sitemap.xml` are bundled into `dist/`.

## Adding More Dish Photographs

Every dish with a locally bundled WebP photo renders responsive `srcSet` images (`640w` + full resolution). Dishes currently represented with museum-style archival culinary SVG plates can be upgraded anytime by placing `<slug>.webp` and `<slug>-640.webp` into `public/images/` and setting `"image"` / `"imageSmall"` in `src/data/dishesCore.json` or `src/data/dishesStreetSweetsRegional.json`.
