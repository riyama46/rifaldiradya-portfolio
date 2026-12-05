---
change: v2.3.0-basabasi-privacy
app: rifaldiradya.com
tier: full
bump: minor
base_version: 2.2.0
status: in-progress
date: 2026-12-05
---

# Change v2.3.0 — Basabasi: The Game privacy policy page

## Why

Pal's mobile party game **Basabasi: The Game** (Flutter, Android + iOS, published as "Pal Studio") needs a privacy policy at a fixed public URL before it can be submitted to Google Play and the App Store. The app's About screen already links to `https://rifaldiradya.com/id/basabasi/privacy`, so that exact URL must exist. The site's own `/privacy` page (S-03) is about the website (GA4, cookies, CV) and cannot double as the app's policy.

## Scope

- In:
  - A new static public screen S-05 "Basabasi privacy" at `/basabasi/privacy` (EN) and `/id/basabasi/privacy` (ID), in the G2 shell.
  - All copy from `i18n/en.json` and `i18n/id.json` (new `basabasiPrivacy` block + `seo.basabasiPrivacy`).
  - Language toggle (O-01) maps the two routes to each other.
  - Both URLs in `sitemap.xml` with hreflang alternates and their own `lastmod`.
  - `check-deploy.mts`, unit and e2e tests updated for the new routes.
- Out (non-goals):
  - No link to S-05 from the bar, footer, Home or Work: it is reached from the app, the stores and the sitemap.
  - No Basabasi landing page, project row, screenshots or store badges (a Basabasi project row, if wanted, is content added in the admin, not part of this change).
  - No change to S-03, the cookies, GA4 or O-03 behavior.
  - No terms of service / EULA page (the stores' standard EULA applies).

## Decisions

- DEC-045 — Lane MINOR, v2.3.0. A new page; no route, navigation, layout or data is removed or restructured. Rollback = revert the merge. Alternatives rejected: PATCH (it adds a page, which the CHANGELOG defines as MINOR).
- DEC-046 — Route `/[lang]/basabasi/privacy`, nested under a `basabasi` segment with no page of its own (`/basabasi` stays a 404). Context: the URL is already fixed in the app. Alternatives rejected: a top-level `/basabasi-privacy` (does not match the shipped app link); adding a `/basabasi` landing page now (out of scope, can come later without moving this URL).
- DEC-047 — S-05 uses the same G2 shell as S-03 (bar, footer, O-02, O-03, GA4 with consent). Context: one site, one look; store reviewers and players get a page that clearly belongs to the developer's site. Consequence: the page itself can set the site's consent cookie; one sentence in the policy points to S-03 for how this website handles cookies. Alternatives rejected: a bare page without the shell (looks like a throwaway, needs a second layout).
- DEC-048 — The page is indexed and listed in the sitemap (no `noindex`). Context: a public policy page, harmless to index, and the sitemap is how it is "reachable" per the task. Its `lastmod` comes from a new `siteConfig.basabasiPrivacyUpdated` date, the same pattern as `privacyUpdated`.
- DEC-049 — Content states only what the Basabasi specs guarantee (Basabasi `TECH_SPEC.md` §1 and §8, `PRD.md`): local `shared_preferences` only; no backend, no account, no analytics, no ads; one non-consumable purchase through Google Play Billing / StoreKit with restore; no microphone (penalties are tapped by players). If the app later adds analytics or ads (deferred to Basabasi v1.1+), this page must be updated before that build ships.

## Delta: PRD

### ADDED

- §9 (SEO / URLs): public URLs now include `/basabasi/privacy` and `/id/basabasi/privacy`; the sitemap lists 8 URLs (4 public pages + 2 site privacy pages + 2 Basabasi privacy pages).
- New sub-section under F8 (privacy): "Basabasi privacy policy. A static, bilingual privacy policy for the Basabasi: The Game mobile app, required by Google Play and the App Store. It is written simply and honestly, not as a legal template, and only states what the app actually does."
- Copy (EN; the ID column lives in `i18n/id.json`), key `basabasiPrivacy`:

| Key | EN |
| --- | --- |
| `title` | Basabasi: The Game Privacy Policy |
| `updated` | Last updated: 5 December 2026 |
| `intro` | Basabasi: The Game is a party game by Pal Studio (Rifaldi Radya Pratama) for Android and iOS. It collects no personal data. This page explains what the app keeps on your phone and what it never sends anywhere. |
| `collectTitle` / `collectBody` | What we collect / Nothing. The app has no account or login and no server of its own. We don't receive your name, contacts, location, device ID or anything you say while playing. The app doesn't use the microphone or camera. |
| `deviceTitle` / `deviceIntro` / `deviceItems[]` / `deviceOutro` | What stays on your phone / To make the game work offline, the app saves a few things in its own storage on your device: / player names you type in; your last session, so you can play it again; which topics have come up, so they don't repeat too soon; your settings (sound on or off) and whether Premium is active. / This data never leaves your device and is not sent to us or anyone else. Uninstalling the app or clearing its data deletes all of it. |
| `purchaseTitle` / `purchaseBody` | Premium purchase / Premium is a one-time purchase handled entirely by Google Play or the App Store. They process the payment under their own privacy policies; we never see your card or payment details. The app only saves on your phone that Premium is active, and asks the store again when you restore a purchase. |
| `thirdTitle` / `thirdBody` | Analytics, ads and third parties / None. The app has no analytics, no ads and no tracking, and shares no data with third parties. |
| `childrenTitle` / `childrenBody` | Children / The app collects no personal data from anyone, children included. |
| `websiteTitle` / `websiteBody` / `websiteLink` | This website / This page is on rifaldiradya.com. How the website itself uses cookies and analytics is explained in {link}. / the website’s privacy policy |
| `changeTitle` / `changeBody` | Changes to this policy / If the app ever starts collecting data, this page will be updated before that version is released, and the date at the top will change. |
| `contactTitle` / `contactBody` | Contact / Questions about this policy: {email}. |

- `seo.basabasiPrivacy`: title "Basabasi: The Game Privacy Policy", description "Privacy policy for the Basabasi: The Game mobile app: no personal data collected, everything stays on your phone, no ads or analytics."
- ID copy is written in natural Indonesian by the builder and reviewed by Pal on devstaging (title "Kebijakan Privasi Basabasi: The Game").

### MODIFIED

- §9 sitemap line: "Automatic `sitemap.xml`: 4 public pages + 2 site privacy pages + 2 Basabasi privacy pages, each with hreflang alternates; `lastmod` from the last project update, `privacyUpdated` or `basabasiPrivacyUpdated`." Previously: "4 public pages + 2 privacy pages … `lastmod` from the last project update". Why: two new URLs.
- Public URL list. Previously: `/`, `/work`, `/privacy`, `/id`, `/id/work`, `/id/privacy`. Why: S-05.

### REMOVED

None.

## Delta: APP_FLOW

### ADDED

- §2 Screen inventory row: `S-05 | /basabasi/privacy | /id/basabasi/privacy | Public | Static | Privacy policy of the Basabasi: The Game mobile app | F8`. The intro line becomes "10 public screens (5 per language)".
- §4 `### S-05 Basabasi privacy (/basabasi/privacy, /id/basabasi/privacy)`: G2 shell. H1 `[basabasiPrivacy.title]`, updated date, intro, then sections in this order: What we collect · What stays on your phone (a `<ul>`) · Premium purchase · Analytics, ads and third parties · Children · This website (link to S-03 in the same locale) · Changes to this policy · Contact (mailto `hello@rifaldiradya.com`, plain `mailto:` with no subject, not one of the 4 funnel kinds). No dynamic data, no Cookie settings button (that lives on S-03). Not linked from the bar, footer or other screens; entry points are the Basabasi app's About screen, the store listings and the sitemap.
- §3 Navigation note: S-05 → S-03 (link in "This website"); no screen links to S-05.

### MODIFIED

- §4 O-01: matching paths add `/basabasi/privacy` ↔ `/id/basabasi/privacy`. Previously: only `/`, `/work`, `/privacy` pairs. Why: S-05 exists in both locales.
- §2 intro: "There are 10 public screens (5 per language)". Previously: "8 public screens (4 per language)". Why: S-05.

### REMOVED

None.

## Delta: DESIGN_SPEC

No change. There is no separate design spec (D-28); S-05 reuses the S-03 layout exactly: `max-w-[65ch]` article, `text-display` H1, `text-small` muted date, `text-lead` intro, `Section` blocks with `text-card` H2 and muted body, accent-underline links. The device list uses a plain bulleted `<ul>` in the body color of the section.

## Delta: TECH_SPEC (SDD.md)

### ADDED

- §4 structure: `app/[lang]/basabasi/privacy/page.tsx  # S-05`. No `app/[lang]/basabasi/page.tsx`.
- `lib/site-config.ts`: `basabasiPrivacyUpdated: "2026-12-05"`.
- Rendering table: `/[lang]/basabasi/privacy` — fully static, no data.

### MODIFIED

- `i18n/index.ts` `publicRoutes`: `["/", "/work", "/privacy", "/basabasi/privacy"]`. Previously without the last entry. Why: sitemap and O-01 `altPath` both read this list.
- §(SEO) `app/sitemap.ts`: "8 URLs (home, work, privacy, Basabasi privacy × 2 languages)". Previously: "6 URLs". `lastModified` for `/basabasi/privacy` = `basabasiPrivacyUpdated`.
- `scripts/check-deploy.mts`: also expects `/basabasi/privacy` and `/id/basabasi/privacy` → 200, and `/basabasi` → 404.

### REMOVED

None.

## Impact checklist

- [ ] Screens/routes affected: new S-05 (2 routes); O-01 mapping; nothing else changes.
- [ ] Components reused vs replaced: reuses `SiteBar`, `Footer`, `Container`, the S-03 `Section` pattern (extract to a shared component only if it is copied verbatim; otherwise keep local).
- [ ] URLs/SEO/redirects affected: 2 new URLs in the sitemap with hreflang; `/en/basabasi/privacy` → 301 to `/basabasi/privacy` and trailing slash removal already follow from the existing proxy rules (covered by a unit test); `/basabasi` stays 404. Breaking? No.
- [ ] Content/copy to write: the `basabasiPrivacy` and `seo.basabasiPrivacy` blocks in EN and ID.
- [ ] Data/API/storage affected: none.
- [ ] Docs on release: PRD §9, APP_FLOW §2/§3/§4, SDD §4/rendering/sitemap, CHANGELOG 2.3.0 (the Unreleased MIT entry is released with it), DECISIONS DEC-045..DEC-049.

## Acceptance checks

- AC-1 — Given the release is on `main`, when `https://rifaldiradya.com/id/basabasi/privacy` is opened, then it returns 200, `<html lang="id">`, and the H1 is the ID title. Same for `/basabasi/privacy` in EN.
- AC-2 — Given S-05 in either locale, when the language toggle is clicked, then it goes to the same page in the other locale.
- AC-3 — Given `/sitemap.xml`, then it lists both Basabasi URLs with `en`, `id` and `x-default` alternates and `lastmod` 2026-12-05.
- AC-4 — Given S-05, then every statement matches DEC-049 (no data collected, local-only storage listing names/last session/topic history/settings/premium flag, store-handled one-time purchase, no analytics/ads/third parties), the contact link is `mailto:hello@rifaldiradya.com`, and the website link goes to S-03 in the same locale.
- AC-5 — No hardcoded UI text in the page (all from the dictionaries); EN and ID dictionaries have the same keys (existing unit test).
- AC-6 — `npm run lint`, `typecheck`, `format:check`, `test`, `test:e2e`, `build` pass; `check-deploy.mts` passes against devstaging and production.
- AC-7 — Pal reads both language versions on devstaging and approves the wording before `staging` → `main`.
