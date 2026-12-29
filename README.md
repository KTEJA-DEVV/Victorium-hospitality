# Victorium Hospitality website

Static site (no framework, no runtime dependencies). A small Node script generates 5 pages plus sitemap, robots and 404 into `dist/`. Chosen over Next.js because content changes rarely; it ships almost no JavaScript and hosts free on any CDN.

## Run
```
npm run build      # outputs dist/
npm start          # build + preview at http://localhost:3000
```

## Before launch (checklist)
1. **Email**: edit `site.config.mjs` -> `email` (currently `inquiries@example.com`). The form posts to FormSubmit, which emails that address. The first submission sends a one-time confirmation link to it; click it once. To use Formspree, Netlify Forms or your own API instead, set `formEndpointOverride`.
2. **Domain**: set `url` in `site.config.mjs` (canonical URLs, sitemap, social tags).
3. **Phone / address**: optional; filled values appear in the footer and Contact page automatically.
4. **Images**: photos load live from the Unsplash CDN (`remoteImages` in `site.config.mjs`), with local illustrations as fallback. Preview every page and swap any photo that doesn't fit by pasting a new Unsplash path. To use real photos, follow `public/images/README.md`.
5. **About copy**: replace the placeholder paragraph in `build.mjs` (marked `PLACEHOLDER COPY`) with the real story.
6. Franchise page states no fees or numbers. Add them only once Victorium confirms them (and check franchise disclosure rules in your jurisdiction).

## Deploy
- **Netlify**: connect the repo. `netlify.toml` sets build command, `dist` folder and cache headers.
- **Vercel / Cloudflare Pages**: build command `npm run build`, output `dist` (`vercel.json` included).
All three serve from a global CDN. CSS/JS filenames are content-hashed and cached for a year.

## Structure
```
site.config.mjs   business details (edit here)
build.mjs         page templates + copy
src/styles.css    all styling (~6 KB)
src/main.js       menu + form submit (~1 KB)
public/           favicon, images (copied as-is)
```

## SEO / performance notes
One H1 per page, unique title and meta description, canonical, Open Graph, Organization JSON-LD, sitemap.xml, robots.txt. No web fonts, no third-party scripts, images lazy-loaded except the hero (high priority), with width/height set to avoid layout shift.

## Tests
`npm test` builds the site with a mock form endpoint, serves it, then checks every page (status, one H1, title, description, canonical), all internal links and assets, service anchors, sitemap/robots/404, and a form submission to the endpoint. It needs no dependencies.

## Environment overrides
Set `CONTACT_EMAIL`, `SITE_URL` and `FORM_ENDPOINT` as build-time variables in Netlify or Vercel instead of editing code.
