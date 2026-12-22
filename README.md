# TIK — تِك · freight & logistics

A fictional freight forwarder, built as a design demonstration: deep navy and mint, sharp corners, a grid-lined editorial layout, a working shipment tracker, six service lines, five regions with lane tables, and a quote request form.

**Live:** https://tik-logistics.vercel.app

> TIK is a fictional company. Lanes, transit times and rates are illustrative and nothing in the site is a real service offer.

## What is in it

- **Hero** with a generated container-terminal photograph, entrance motion, animated counters and a "now in transit" chip.
- **Shipment tracking** — enter a reference and get a status card with route, mode, cargo, weight, ETA, current position and a five-step milestone timeline. Three demo references are listed and clickable (`TIK-4471-8820`, `TIK-2210-9931`, `TIK-8890-1145`); an unknown reference returns an explicit "no shipment" state instead of a fake result.
- **Services** — ocean, air, land, warehousing, cold chain and customs, each with a hand-drawn inline icon and capability chips.
- **Solutions** — e-commerce fulfilment, project and heavy cargo, pharma cold chain, with three generated photographs.
- **Network** — a great-circle lane map drawn from Natural Earth topology (arcs animate on load), five region cards with hubs and transit windows, and a six-row lane table with cut-off times.
- **Numbers** band, then a **quote form** that validates and confirms locally, labelled as a demo.
- Full **Arabic / English** switch (RTL layout, El Messiri) and a **dark / light** theme, both remembered in `localStorage`.

## Screenshots

| Desktop | |
| --- | --- |
| ![Hero](screenshots/tik-desktop-hero.png) | ![Tracking](screenshots/tik-desktop-tracking.png) |
| ![Services](screenshots/tik-desktop-services.png) | ![Network](screenshots/tik-desktop-network.png) |

| Quote | Mobile |
| --- | --- |
| ![Quote](screenshots/tik-desktop-quote.png) | ![Mobile](screenshots/tik-mobile-hero.png) |

![Tracking result](screenshots/tik-track-result.png)

## Stack

Plain HTML, CSS and JavaScript — no framework, no build step needed to run it. Fonts (Archivo, IBM Plex Mono, El Messiri) are bundled locally in `assets/fonts`; images are AI-generated and served from `assets/img`.

```
index.html
assets/styles.css      design system, layout, motion
assets/app.js          i18n dictionary, theme, tracker data, counters, form
assets/fonts.css       self-hosted @font-face rules
assets/map.svg         generated lane map
```

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

`index.html` ships with the lane map already inlined. `dist/` is the deployed copy.

## Notes

- Shipment data lives in a small object in `assets/app.js` — three demo references, no backend, no network calls.
- The lane map is generated with `d3-geo` + `world-atlas` (Natural Earth 110m) and inlined as SVG, so it themes with the page.
- All navigation is in-page anchors; there are no dead links.
