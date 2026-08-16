# artofcorr

A cinematic portfolio site for Corrina Lichthardt built with Vite, React, TypeScript, Tailwind CSS, and `react-intl`.

## Overview

The project is structured around:

- atomic design components
- route-based pages with `react-router-dom`
- lightweight internationalization with `react-intl`
- theme-driven styling in `src/styles/theme.css`
- component-level test coverage with Vitest and Testing Library

The current homepage features a fullscreen hero with:

- a centered moon-phase navigation that collapses into a mobile path menu
- side page-link rails on desktop where appropriate
- mobile social links placed inline near the hero content
- English/German language switching from the final moon phase

Interior pages share a reusable page header with a centered route title, a logo-triggered dropdown navigation, and page-specific dark or inverse styling.

The app also includes a subtle desktop custom cursor: an ivory ring with a gold center that expands over interactive elements. It is disabled for touch/coarse pointers, reduced-motion users, and environments without `matchMedia`.

## Tech Stack

- Vite
- React 19
- TypeScript
- Tailwind CSS
- React Router
- React Intl
- React Icons
- Vitest
- Testing Library
- ESLint
- Prettier

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run test
npm run format
npm run format:check
npm run fallow
npm run fallow:audit:md
```

## Fallow

Fallow is installed as a dev dependency for codebase audits, dead-code checks, duplication checks, and maintainability review.

Common commands:

```bash
npm run fallow
npm run fallow:audit
npm run fallow:audit:md
npm run fallow:audit:pr
npm run fallow:dead-code
npm run fallow:dupes
npm run fallow:health
npm run fallow:review
npm run fallow:fix:dry
```

- `npm run fallow` runs the default combined analysis.
- `npm run fallow:audit:md` writes the markdown report to [fallow-audit.md](/C:/Users/corri/Documents/Projects/artofcorr/fallow-audit.md).
- `npm run fallow:audit` runs Fallow's changed-file audit once the repo has a valid git base.
- `npm run fallow:audit:pr` runs the changed-file audit against `main`, useful once the project has an initial commit and branch history.
- `.fallow/` is ignored because it contains local Fallow cache files.
- The current generated audit reports no issues, no code duplication, no circular dependencies, and no dead exports.

## Firebase Hosting

The live site is deployed with classic Firebase Hosting as a static Vite single-page app.

Firebase project config:

- [firebase.json](/C:/Users/corri/Documents/Projects/artofcorr/firebase.json) deploys the generated `dist/` folder.
- [.firebaserc](/C:/Users/corri/Documents/Projects/artofcorr/.firebaserc) stores the default Firebase project alias.
- `.firebase/`, `.agents/`, and `skills-lock.json` are local tooling/cache files and are ignored.

Initial setup on a new machine:

```bash
npm install
npm install -g firebase-tools
firebase login
firebase use
```

Deploy flow:

```bash
npm run lint
npm run test
npm run build
firebase deploy --only hosting
```

Local production preview with Firebase Hosting:

```bash
npm run build
firebase emulators:start --only hosting
```

The Firebase Hosting config includes a catch-all rewrite to `/index.html` so direct visits to routes such as `/photography`, `/videography`, and `/contact` work after deployment.

## Project Structure

```text
src/
  assets/
  common/
    constants.ts
    socialLinks.ts
    utils.ts
  components/
    atoms/ | molecules/ | organisms/
      ComponentName/
        __tests__/
        hooks/
        utils/
        ComponentName.tsx
        index.ts
        types.ts
  contexts/
    LanguageContext/
  i18n/
    locales/
      en.json
      de.json
  pages/
    AboutPage/
    ContactPage/
    HomePage/
    PhotographyPage/
    ServicesPage/
    ShopPage/
    VideographyPage/
    WebsitesPage/
  router/
    navigation.ts
    routes.ts
  styles/
  test/
  types/
```

## Component Conventions

- Component folders use PascalCase, for example `BrandLogo`, `MoonPhaseNavigation`, and `HomeHero`.
- Each component lives in its own folder with an `index.ts` export.
- Shared component types live in `types.ts` when needed.
- Component-owned hooks live in a colocated `hooks/` folder.
- Component-owned pure helpers live in a colocated `utils/` folder.
- Page-specific pure helper functions can live in colocated utility files such as `photographyPageUtils.ts` or `videographyPageUtils.ts`.
- Broadly reusable helpers live in `src/common/utils.ts`.
- Shared constants and data used across components live in focused files under `src/common/`, such as `constants.ts` and `socialLinks.ts`.
- Tests live in a sibling `__tests__` folder.
- Components are placed at the smallest sensible atomic level: `atoms`, `molecules`, or `organisms`.

## Pages

Current routed pages:

- `/`
- `/photography`
- `/videography`
- `/websites`
- `/services`
- `/about`
- `/contact`
- `/shop`

## Internationalization

Translations are stored in:

- [src/i18n/locales/en.json](/C:/Users/corri/Documents/Projects/artofcorr/src/i18n/locales/en.json)
- [src/i18n/locales/de.json](/C:/Users/corri/Documents/Projects/artofcorr/src/i18n/locales/de.json)

The language provider lives in:

- [src/contexts/LanguageContext/LanguageProvider.tsx](/C:/Users/corri/Documents/Projects/artofcorr/src/contexts/LanguageContext/LanguageProvider.tsx)

The final moon phase on the homepage toggles between English and German.

When adding user-facing copy, update both locale files together.

## Styling

- Global theme styles live in [src/styles/theme.css](/C:/Users/corri/Documents/Projects/artofcorr/src/styles/theme.css)
- Tailwind utility classes are used directly in components
- The site intentionally uses `Pirata One` for brand/display text and Arial for sans text.
- The custom cursor styles also live in `src/styles/theme.css` and are mounted through `src/components/atoms/CustomCursor/`.
- Imported UI assets and route-specific media live in `src/assets/`
- Static site-level files such as the favicon and homepage background live in `public/`
- The photography gallery currently imports images from `src/assets/photography/`
- Large portfolio media is intentionally ignored by git and should be restored locally before building or deploying from a fresh clone.

## Navigation

- Route-to-component mapping lives in [src/router/routes.ts](/C:/Users/corri/Documents/Projects/artofcorr/src/router/routes.ts).
- Moon and side navigation metadata lives in [src/router/navigation.ts](/C:/Users/corri/Documents/Projects/artofcorr/src/router/navigation.ts).
- Keeping navigation metadata separate from route components avoids router/page/component import cycles.

## Testing

The project uses Vitest with Testing Library.

Testing expectations in this repo:

- every component should have a test
- tests should cover observable behavior
- tests should stay small and deterministic

Shared test providers live in:

- [src/test/TestProviders.tsx](/C:/Users/corri/Documents/Projects/artofcorr/src/test/TestProviders.tsx)
- [src/test/renderWithProviders.ts](/C:/Users/corri/Documents/Projects/artofcorr/src/test/renderWithProviders.ts)

## Notes

- The homepage background currently expects the image in `public/background_image.jpg`.
- Photography assets are numbered in gallery order as `src/assets/photography/1_website.*` through `56_website.*`.
- The app includes a custom animated loader, shown on first site entry and slower media-heavy transitions.
- The app includes a custom cursor for fine-pointer desktop users.
- The project follows strict TypeScript rules and does not allow `any`.
- Folder naming for components, contexts, and pages now follows PascalCase for consistency.
