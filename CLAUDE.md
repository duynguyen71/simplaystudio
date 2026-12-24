# CLAUDE.md

## Content contracts

- `README.md` is a visitor-facing introduction to Simplay Studio and its games. Keep development and deployment instructions out of it.
- Homepage game thumbnails live in `public/images/`, remain square, and render on a black media background.

## Logo and brand

- The site logo is `public/images/simplay-logo.svg`, for dark backgrounds: SIM `#d40000`, PLAY `#ffffff`, STUDIO `#c3c3c3`. On light backgrounds use PLAY `#000000` and STUDIO `#3d3d3d`.
- Keep the SVG text as outlined paths. Live text falls back to another font on devices without Arial Black (SIMPLAY) and Arial Bold (STUDIO).
- Tab, touch and share images use the full logo on black, not a cropped letter: `public/favicon.ico` (16, 32, 48), `public/app-icon64.png`, `public/app-icon180.png`, `public/og-image.png` (1200x630).
- When an icon file changes, raise its `?v=` number in `public/index.html` so browsers load the new one.
- The same SVG is copied to two other repositories; change all three together: `public/simplay-logo.svg` in `fireworksplay.com`, `assets/simplay-logo.svg` in `fireworks-play-show-simulator` (fireworksshowsimulator.com).

## Navigation

- Navbar logo and its size: `src/components/NavBar.js`.
- Homepage layout: `src/RootLayout.js` -> `src/pages/HomePage.js` -> `src/components/Hero.js` and `src/components/GameCard.js`.
- Homepage game content and assets: `src/data/game.js` -> `src/hooks/index.js` -> `public/images/`.
- Footer layout and branding: `src/components/FooterV2.js`.

## Validation

- Run `npm run build` before committing website changes.
