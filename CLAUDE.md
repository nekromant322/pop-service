# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A static marketing site for "ПОПС Сервис" (sandblasting/painting service for heavy equipment, Moscow), deployed via GitHub Pages to the custom domain попсервис.рф (`CNAME` = punycode `xn--b1afkvebige.xn--p1ai`). No build step, no package.json, no framework — plain HTML/CSS/JS served as-is.

## Running locally

Serve over HTTP, not `file://` (the contact form and messenger links break under `file://`):

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

There is no test suite, linter, or build command. When editing JS, sanity-check with `node --check script.js` (and `works.js`, `works-data.js`) since there's no other safety net.

## Pages and structure

- `index.html` + `script.js` + `styles.css` / `mobile.css` — the landing page (hero, services, process, contact form).
- `works.html` + `works.js` + `works-data.js` + `works.css` — the portfolio/gallery page, a separate SPA-like view (not routed via a framework, just a second HTML entry point).
- `assets/allimages/<category>/` — portfolio photos, one directory per category. Category slugs and display labels are defined in two places that must stay in sync: `categoryOrder` / `sectionLabels` in `works.js` and the `category` / `categoryLabel` fields on each entry in `works-data.js`.
- `assets/images/` — hero rotation images and service-card images referenced directly by `index.html` / `script.js`.
- `assets/slide_show/` — additional images used in the homepage hero rotation (`heroImages` array in `script.js`).

## works-data.js

`works-data.js` defines `worksItems`, a flat array where each entry describes one photo: `id`, `name`, `fileName`, `src` (relative path under `assets/allimages/...`), `alt`, `project`, `stage`/`step`, `category`, `categoryLabel`, `tags`. `works.js` builds the filterable gallery, pagination, and lightbox entirely from this array — there's no server or CMS behind it. Adding photos means adding both the image file under `assets/allimages/<category>/` and a corresponding entry in `worksItems`.

`worksCases` (also in `works-data.js`, currently empty) is for grouped "before/after" case series, rendered by the `works-cases` section in `works.js`.

Optional, not-yet-present enhancement files (site works fine without them, `works.js` just skips missing data):
- `gallery-groups/<category>.json` — groups multiple photos into a single before/after block for that category.
- `gallery-sections/descriptions.json` — text description shown above a section's gallery.

## Portfolio deep-linking

`works.html?section=<category>` (or `#<category>`) opens the gallery pre-filtered to that category — see `getRequestedSection()` in `works.js`. Category slugs used in links/filters must match `categoryOrder` exactly.

## Contact form

The form on `index.html` posts to Formspree (`action="https://formspree.io/f/xvzyvjvr"`). Git history shows this was swapped to a Cloudflare Worker + Telegram integration and then reverted back to Formspree — don't re-introduce the Worker integration without checking with the user first, it was deliberately backed out.

## Analytics

Yandex.Metrika is embedded inline in the `<head>` of both `index.html` and `works.html` (counter id `110449423`, kept identical in both files).

## Deployment

Plain GitHub Pages from this repo's default branch — pushing to `master` deploys directly, there is no CI build. `CNAME` and `.nojekyll` must both stay at the repo root for the custom domain / non-Jekyll serving to keep working.
