# James Shivak | Engineering portfolio

Personal engineering portfolio showcasing FPGA design, embedded controls, robotics, machine learning and hardware/software integration.

**[View the live portfolio](https://james-shivak-portfolio.vercel.app)**

![Engineering portfolio social preview](public/social-preview.png)

The React 19 and Vite site presents four engineering case studies and five additional projects. Production builds include prerendered HTML for each route, route-specific metadata and client-side navigation with real links.

## Run and verify

Use a version of Node compatible with Vite 7. On a clean checkout, install the locked packages with `npm ci`.

```sh
npm ci
npm run dev
npm run verify
npm run build
node scripts/verify.mjs --dist
npm run preview
```

For an offline preview, run `npm run offline` after building and open `dist/preview.html` in a browser. Keep the generated media folders beside the file. For browser checks, use a Python environment with Playwright and Chromium and run `python scripts/browser_check.py` after generating the offline preview. It intercepts a local test origin and serves the built files directly without publishing or contacting remote sites.

## Editing the site

- `src/App.jsx` contains the homepage, professional experience, skills, contact, and route selection.
- `src/profile.js` holds profile links. The resume remains at `public/resume.pdf`.
- `src/caseStudies.js` lists the featured projects in display order. `src/additional.js` preserves the existing additional work.
- `src/Projects.jsx` contains the shared cards, project pages, metrics, tags, and media viewer.
- `src/Diagrams.jsx` defines the technical diagrams. `public/board.svg` is an illustrative development board.
- `src/routes.js` defines URLs and metadata. Update the production origin there and in `index.html` together if the domain changes.
- `scripts/render.mjs` adds route-specific HTML after Vite builds the client. The existing Vercel fallback handles other paths.
- `PORTFOLIO_REVIEW.md` records asset provenance, missing evidence and details to check before publishing.

Do not put private reports, unreleased employer files, game ROMs, or confidential schematics in `public/`.
