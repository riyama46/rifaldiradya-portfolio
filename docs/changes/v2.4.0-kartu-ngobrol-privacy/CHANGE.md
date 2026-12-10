---
change: v2.4.0-kartu-ngobrol-privacy
app: rifaldiradya.com
tier: full
bump: minor
base_version: 2.3.1
status: approved
date: 2026-12-10
---

# Change v2.4.0 — Kartu Ngobrol privacy policy page

## Why

Google Play needs a live privacy policy URL before Kartu Ngobrol: Lebih Dekat (published as Anyam Studio) can be reviewed.

## Scope

- In: a new static public screen S-06 at `/kartu-ngobrol/privacy` (EN) and `/id/kartu-ngobrol/privacy` (ID), same layout, shell, sitemap and language toggle rules as S-05 (v2.3.0). Copy: `kartuNgobrolPrivacy` and `seo.kartuNgobrolPrivacy`. Contact: `anyamstudio.id@gmail.com`.
- In: S-05 and S-06 share `components/site/AppPrivacy.tsx`; S-05 looks and reads the same as before.
- Out: a `/kartu-ngobrol` landing page (stays 404), links from the bar, footer or other screens.

## Delta

- PRD / APP_FLOW / SDD: add S-06 and its two URLs next to S-05; the sitemap lists 10 URLs; `siteConfig.kartuNgobrolPrivacyUpdated` is its `lastmod`.

## Acceptance checks

- AC-1: both URLs return 200 in the right language; `/kartu-ngobrol` returns 404.
- AC-2: the language toggle maps the two URLs to each other.
- AC-3: the sitemap lists both with hreflang alternates.
- AC-4: every statement matches the app: no data collected, local storage only, one store-handled purchase, no analytics or ads.
