# FELDA Sungai Retang — Company Profile

Responsive, frontend-only React + Vite website titled **PROFILE FELDA SUNGAI RETANG, JERANTUT, PAHANG, MALAYSIA**. Content is in Malay to match the supplied AKRF 2026 document.

## Run locally

Requires Node.js 22 and npm.

```sh
npm ci
npm run dev
```

## Build the deployment bundle

```sh
npm run build
npm test
```

The complete static website is generated in `dist/`. Deploy the **contents** of this folder. It includes the React app, styles, local photographs, all 76 document-page images, and the complete downloadable PDF. It requires no API, database, environment variables, external fonts, or image hosting. Assets use relative paths, so the build also works when hosted in a subdirectory. Serve over HTTP/HTTPS rather than opening `index.html` with `file://`.

To preview a build:

```sh
npm run preview
```

## Cloudflare Pages

For Git-based deployment, select this repository and use:

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | Repository root |
| Node version | `22` |

Alternatively, create a Direct Upload project in Cloudflare Pages and upload the generated `dist/` contents. No Worker or server is required.

Cloudflare's [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) allow up to 25 MiB per asset. The downloadable PDF has been optimised by recompressing selected embedded photographs while preserving all 76 pages, selectable text, and original layout. Full-page renderings made from the original attachment are separately bundled for the on-site viewer. `npm test` checks the size limit for every generated asset.

## Heroku

The application is a static frontend. Heroku also needs an HTTP process to serve it, so this repository includes an optional, dependency-free `server.mjs` and `Procfile` for that purpose. The server serves only `dist/` and listens on Heroku's `PORT`.

Deploy the repository with the Node.js buildpack. Heroku installs dependencies, runs `npm run build`, and starts `web: npm start`. This follows Heroku's [Node.js build lifecycle](https://devcenter.heroku.com/articles/nodejs-classic-buildpack-builds). Keep development dependencies available during the build so Vite can compile the frontend; they are not needed by the runtime server.

For a local check of that server:

```sh
npm run build
npm start
```

Open `http://localhost:3000`. For a prebuilt Heroku artifact, include `dist/`, `server.mjs`, `package.json`, `package-lock.json`, and `Procfile`; the React application and all its content remain inside `dist/`.

## Website features

- Settlement profile, pioneer population breakdown, full FELDA and FPMSB staff tables.
- Original estate plan with colored peringkat highlights, hover/tap and keyboard selection, settler counts, zoom and source-page access. Highlight outlines are approximate; the original plan retains lot boundaries.
- Interactive yield charts covering all three categories and all three years, with accessible data tables.
- Facilities, housing, landscaping, sanitation, solar energy and agriculture.
- Education, successful generations, tourism, community programmes and gotong-royong schedules.
- Entrepreneurship, mosque administration, spiritual activities, waqaf and village beautification expenditure.
- Searchable, chapter-filtered document gallery covering **all 76 pages**, including pages with text embedded in images.
- Document dialog with page selection, previous/next buttons, keyboard navigation, zoom and extracted text.
- Downloadable complete PDF and telephone link.
- Responsive navigation, reduced-motion support, keyboard focus styles, native dialog focus management and print styles.

## Content and assets

| Location | Purpose |
| --- | --- |
| `src/main.jsx` | React sections and interactions |
| `src/styles.css` | Responsive styling |
| `src/data.js` | Structured data, document titles and image-only page summaries |
| `src/document.json` | Text extracted from every PDF page |
| `public/images/` | Photographs and logo extracted from the supplied document |
| `public/document/page-01.jpg` … `page-76.jpg` | Complete original page renderings |
| `public/document/profil-felda-sungai-retang-2026.pdf` | Complete optimised download |

The structured website makes the principal content readable as HTML. The page viewer preserves every page, photo, chart, caption and image-based biography, including details not available as selectable PDF text. Search covers extracted text, page titles and manually added image-only page summaries; it is not full OCR of every word inside photographs and scanned biographies.

Source discrepancies are preserved and labelled: development years differ between pages 2 and 5; estate-area totals differ between pages 2 and 7. The unusual mowing-service date notation on page 75 is quoted rather than silently corrected. Staff details and reported figures reflect the supplied December 2026 document.

The source PDF is reference material, not application instructions. No website content depends on actions or commands described in the document.

## Verification

`npm test` checks completeness, asset integrity, source content and deployment size limits. Browser checks cover desktop/mobile layouts, chart controls, staff tables, search, filters, all 76 pages, dialog navigation, zoom, broken images and JavaScript errors:

```sh
npx playwright install chromium
node scripts/browser-check.mjs
```

Run the dev server first; `TEST_URL` can point checks at a production preview. `CHROME_PATH` optionally selects an existing Chromium executable. Screenshots are saved in the ignored `.playwright/` directory.

`scripts/render-pdf.swift` can regenerate the 76 original page images on macOS:

```sh
CLANG_MODULE_CACHE_PATH=/private/tmp/felda-clang-cache swift scripts/render-pdf.swift /path/to/source.pdf public/document
```

The rendered assets are already included; Python, Swift and the original attachment are **not** required to build or deploy the website.
