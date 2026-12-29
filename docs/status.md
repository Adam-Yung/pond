# Pond

Pond starts a new Git history from [Adam-Yung/chevron at 7894710](https://github.com/Adam-Yung/chevron/tree/78947108331088b45e2bd4cbe5dae5c86b66deca). The original MIT license applies. Earlier decisions in this directory document the inherited code.

The default pond has a touch dock, a swipe-driven site catalog and a keyboard-aware search panel. Search uses a filled bookmark and a trigger badge for pinned macros. The other layouts share search, settings and saved sites. Stored IDs and old edition links remain valid.

Run `npm ci` with Node 22.12+ and `npm run dev` to work locally. Run `npm test` for unit tests. After `npm run build`, run `node scripts/e2e/run.mjs "pond ›"` for touch and desktop coverage. Set `E2E_CHROMIUM` to the local Chromium executable when needed.

The portable build embeds its assets in `dist/index.html`. The Pages workflow targets `main` and builds the hosted app with `VITE_BASE=/pond/`. It also serves the portable file at `/pond/halo/`. The deployment requires GitHub Pages to use GitHub Actions.
