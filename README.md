# XCSS — Interactive CSS Effects Library

A responsive, bilingual (English / فارسی) interactive CSS effects playground with local persistence and a structured 10,400-record catalog. The project is dependency-free and can be served as a static website.

## Run locally

**Option A — Python (already included with most development environments):**

```bash
cd xcss-project
python -m http.server 8000
```

Then open <http://localhost:8000>.

**Option B — VS Code:** install/use the Live Server extension, right-click `index.html`, and select **Open with Live Server**.

The app uses no backend. Saved effects, recent searches, local ratings, and the theme/language preferences are stored in the current browser's `localStorage`.

## Catalog design

`js/catalog.js` defines 50 original effect families and composes them from 10 style palettes, 5 animation profiles, and 4 directional treatments (10,000 original records). `js/new-effects.js` adds 40 separately authored interface patterns, each with 10 distinct interaction/motion treatments, for exactly **400 NEW records**. The resulting catalog contains **10,400 unique records** with unique IDs, slugs, names, and independently generated code. The full dataset is built into `window.XCSS.catalog` at startup. Each record includes structured categories/tags, difficulty, HTML, CSS, optional JavaScript, browser support, seeded sample rating metadata, and preview metadata.

The original 10,000 records are systematic, working combinations of authored families and variation axes. The 400 NEW records are separate authored component patterns with their own markup, CSS, previews, and selected scoped JavaScript interactions. CSS and preview rendering are data-driven to keep the project maintainable and avoid rendering all 10,000 previews at once. Ratings displayed before a visitor votes are explicitly **sample/demo values**; a visitor's rating is only stored locally on their device.

## Verify the catalog

Requires Node.js; no npm packages are needed.

```bash
node scripts/validate-catalog.cjs
```

The script checks the 10,400 record count, preservation of the 10,000-record base catalog, exactly 400 NEW records across 40 families, unique IDs/slugs/names, distinct NEW CSS, categories, required fields, CSS/HTML presence, and basic CSS brace balance. The browser console also exposes `window.XCSSValidation` and `window.XCSS.validate()`.

## Project structure

```text
xcss-project/
├── index.html
├── styles.css
├── js/
│   ├── app.js
│   ├── catalog.js
│   └── new-effects.js
└── scripts/
    └── validate-catalog.cjs
```

## Included features

- Live HTML/CSS/JS previews across 90 component families (50 original families + 40 NEW interface-pattern families).
- 10,400 unique structured records across 90 families and 65 categories, including 400 NEW effects across 40 practical interface patterns; 24/36/48 items per page.
- Instant search over names, descriptions, categories, tags, techniques, motion profiles, and difficulty, with recent-search persistence and suggestions.
- Combinable category/style/difficulty/motion/CSS-only/interactive/3D filters and data-driven sorting.
- Saved effects and ratings persisted in local storage.
- Detail modal with HTML/CSS/JS tabs, copy actions, `.css`/`.html` downloads, and a generated `.zip` package.
- Dark/light themes, Persian/English language toggle, RTL/LTR layout, responsive views, keyboard focus states, reduced-motion support, and a canvas particle hero.
- Footer attribution: **Built by Xamir**.

## Notes

- External Google Fonts are a progressive enhancement. If offline or blocked, system-font fallbacks are used.
- The current version is frontend-only: saves and ratings do not sync across devices or users. The initial rating values are generated demo/sample metadata and should not be represented as verified community ratings.
- This is a static site and can be deployed to GitHub Pages, Vercel static hosting, Netlify, or any standard web host.
