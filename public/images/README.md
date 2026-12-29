# Images

Drop optimized `.webp` files here using these exact names. Until a file exists, the slot shows a neutral gradient (no broken icons).

| File | Used on | Size | Subject idea |
|---|---|---|---|
| hero.webp | Home hero | 1920x1080 | Warm hotel lobby |
| franchise-hero.webp | Franchise hero | 1920x1080 | Owner at a front desk |
| staffing.webp, operations.webp, restaurant.webp, housekeeping.webp, franchise-service.webp | Service cards + Services page | 1200x800 | One per service |
| approach.webp, franchise.webp, about.webp | Home / Franchise / About | 1200x900 | Team, dining room, meeting |
| og.jpg | Social sharing preview | 1200x630 | Brand image |

Guidelines: compress to ~80 KB (hero ~200 KB) with Squoosh or `cwebp -q 78`. Use licensed or owned photos only
(Unsplash/Pexels licenses allow commercial use; real photos of Victorium's own work are best). Update `alt` text in `build.mjs` to match.
