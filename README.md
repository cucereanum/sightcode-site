# sightcode-site

Public pages for the SightCode game (Android and iOS): the privacy policy, linked from Google Play, the App Store and the app's Settings, and the open-source licences, linked from the policy. Built with [Astro](https://astro.build) and served by GitHub Pages.

| Page | Source | URL |
| --- | --- | --- |
| Home | `src/pages/index.astro` | `https://cucereanum.github.io/sightcode-site/` |
| Privacy policy | `src/pages/privacy.md` | `https://cucereanum.github.io/sightcode-site/privacy/` |
| Open-source licences | `src/pages/licences.astro`, texts in `src/licences/` | `https://cucereanum.github.io/sightcode-site/licences/` |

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

- **iOS:** confirm the "Platform notes" line once the iOS app ships, and that it sends the same events (SightCode `ANALYTICS.md`).

## PostHog project settings the policy relies on

- **Discard client IP data**: on (project setting `anonymize_ips`).
- **GeoIP transformation**: off (Data pipeline → Transformations). Turning it back on stores city, postal code and coordinates; the policy would then have to say so.
- Session replay, autocapture, heatmaps: not used by the apps.

## Keeping it true

The licences page lists what the Android and iOS apps ship. Its texts in `src/licences/` are copies of `app/src/main/assets/licences/` in the Android repo (which also holds `NOTICE.txt`, the Android list), and of `SightCode/Resources/Fonts/OFL-*.txt` and `SightCode/Resources/Licences/` in the iOS repo: when a dependency or font is added or removed, update the app and this page together.

The policy describes what the apps actually send. Source of truth: `ANALYTICS.md` and `app/.../analytics/PostHogTelemetry.kt` in the Android repo, and the iOS telemetry. When an event, property or provider changes, update `privacy.md` and its "Last updated" date, the Play Data safety form and the App Store privacy label together, before that app version ships.
