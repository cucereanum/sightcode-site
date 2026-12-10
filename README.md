# sightcode-site

Public pages for the SightCode game (Android and iOS): the privacy policy, linked from Google Play, the App Store and the app's Settings. Built with [Astro](https://astro.build) and served by GitHub Pages.

| Page | Source | URL |
| --- | --- | --- |
| Home | `src/pages/index.astro` | `https://cucereanum.github.io/sightcode-site/` |
| Privacy policy | `src/pages/privacy.md` | `https://cucereanum.github.io/sightcode-site/privacy/` |

## Run

```sh
npm install
npm run dev       # http://localhost:4321/sightcode-site/
npm run build     # static site in dist/
npm run preview
```

## Publish

1. Create the GitHub repo `sightcode-site` (public; Pages on a private repo needs a paid plan), add it as `origin` and push `main`.
2. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes `dist/`.

If the repo gets another name, change `base` in `astro.config.mjs`. With a custom domain, set `site` to the domain, `base` to `'/'`, and add `public/CNAME`.

## Before the first release

- Fill the placeholders in `src/pages/privacy.md`: `[DATE]`, `[DEVELOPER NAME]`, `[CONTACT EMAIL]`, the optional postal address.
- **Location:** the PostHog project currently stores city, postal code and coordinates from the IP (`$geoip_*`). Turn the GeoIP transformation off or limit it to country (PostHog → Data pipeline → Transformations) and delete `[AND CITY — see README]`; or keep city-level data and write "country and city".
- **iOS:** confirm the "Platform notes" line once the iOS app ships, and that it sends the same events (SightCode `ANALYTICS.md`).

## Keeping it true

The policy describes what the apps actually send. Source of truth: `ANALYTICS.md` and `app/.../analytics/PostHogTelemetry.kt` in the Android repo, and the iOS telemetry. When an event, property or provider changes, update `privacy.md` and its "Last updated" date, the Play Data safety form and the App Store privacy label together, before that app version ships.
