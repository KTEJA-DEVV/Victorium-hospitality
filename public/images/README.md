# Images

Photos load live from the Unsplash CDN (see `remoteImages` in `site.config.mjs`). The generated illustrations here (`*.svg`, from `node scripts/make-art.mjs`) are the fallback if a photo fails. To self-host photos instead, set `remoteImages: {}` and:
To use real photos:

1. Add compressed `.webp` files with the same base names (`hero.webp`, `staffing.webp`, ...).
2. Set `imageExt: 'webp'` in `site.config.mjs`.
3. Optional: add `og.jpg` (1200x630) and set `ogImage: '/images/og.jpg'`.

| Name | Used on | Size | Subject idea |
|---|---|---|---|
| hero | Home hero | 1920x1080 | Warm hotel lobby |
| franchise-hero | Franchise hero | 1920x1080 | Owner at a front desk |
| staffing, operations, restaurant, housekeeping, franchise-service | Service cards + Services page | 1200x800 | One per service |
| approach, franchise, about | Home / Franchise / About | 1200x800 | Team, dining room, meeting |

Compress to about 80 KB (hero about 200 KB) with Squoosh or `cwebp -q 78`. Use licensed or owned photos only. Update `alt` text in `build.mjs` to match.
