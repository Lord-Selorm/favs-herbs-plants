# FAVs HERBS/PLANTs website

Static catalog and plant-care site. The root HTML files, `sitemap.xml`, `robots.txt` and `assets/js/data.js` are generated and should be committed.

## Source of truth

- `src/data/plants.js` — plant catalog, featured plant keys and category order
- `src/config.js` — site name, URLs, phone numbers, category labels and FAQ copy
- `src/render.js` — shared HTML renderers
- `src/partials/` — shared header, footer, sprite, drawer and mobile bar
- `src/pages/` — page templates
- `assets/js/main.js` — browser behaviour (filtering, search, order list, navigation)
- `assets/css/styles.css` — styles
- `assets/images/logo.jpg` — logo supplied by the site owner

## Commands

```bash
npm run build    # regenerate HTML, plant pages, data.js, sitemap.xml and robots.txt
npm run check    # validate data, images, links, JSON-LD and generated files
npm run verify   # build then check
```

No npm dependencies are required.

## Canonical URL

Canonical, Open Graph and sitemap URLs default to `https://favsherbsplants.vercel.app`. For a custom domain, set `SITE_URL` before building:

```bash
SITE_URL=https://your-domain.example npm run build
```

GitHub Actions runs `npm run verify` and fails if generated files are stale.

## Plant pages

Each plant has a static page, for example `plant-basil.html`. `plant.html?plant=basil` remains as a backward-compatible, JavaScript-rendered fallback.
