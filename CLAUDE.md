# CLAUDE.md
<!-- Navigation: ~/html/datavis/poems/flow/CLAUDE.md -->
<!-- Parent: ~/html/datavis/poems/CLAUDE.md -->
<!-- Map: ~/CLAUDE_MAP.md -->

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

6 data poem visualizations of global trade flows — each rendering the same dataset through a different visual metaphor (flow fields, curl noise, edge bundling, chord diagrams, route maps, vortex hubs).

Data source: CEPII Gravity dataset — 198 countries, 5,444 bilateral trade flows.

Live at: https://dr.eamer.dev/datavis/poems/flow/

## Files

| File | Title | Technique |
|------|-------|-----------|
| `index.html` | Flow Field | Canvas particle flow field with directional streams |
| `bundling.html` | Hierarchical Edge Bundling | Canvas radial layout with bundled connection arcs |
| `chord.html` | Chord Diagram | Canvas chord diagram with quadratic curves |
| `curl.html` | Curl Noise | Canvas curl noise particles following trade routes |
| `routes.html` | Route Flows | Geographic route visualization |
| `vortex.html` | Vortex Hubs | Canvas vortex spirals centered on major trade hubs |

## Data

`trade-data-real.js` (28,616 lines) — inline JavaScript file loaded via `<script src>`. Contains:
- `window.tradeCountries`: Array of 198 country objects (name, code, lat, lng, continent, gdp)
- `window.tradeFlows`: Array of 5,444 bilateral trade flow objects (source, target, value)

All 6 HTML files load this shared data file. The data is from CEPII Gravity (Centre d'Etudes Prospectives et d'Informations Internationales).

## Social Cards

High-resolution JPG social cards included in the directory:
`all-roads-highres.jpg`, `curl-highres.jpg`, `routes-highres.jpg`, `trade-bundling-highres.jpg`, `trade-chord-highres.jpg`, `vortex-highres.jpg`

## Technology

- **Canvas 2D**: All 6 files — pure vanilla JavaScript, no external libraries
- Particle systems (`index.html`, `curl.html`, `vortex.html`) use grid-based flow field computation
- Network layouts (`bundling.html`, `chord.html`, `routes.html`) use custom Canvas rendering
- **Fonts**: Open Sans (titles), JetBrains Mono (data values)
- Background: `#0a0e1a` (deep navy, slightly different from standard `#050505`)

## Mobile Responsiveness

No files currently have `@media` queries. All 6 need mobile CSS added.

## Design

- Canvas visualizations use particle trail effect: `ctx.fillStyle = 'rgba(10, 14, 26, 0.05)'` overlay
- Color encoding by continent (Europe red, Asia amber, Africa green, Americas purple)
- Glassmorphism tooltips and info panels
- Open Graph metadata pointing to `social-cards/` directory in parent

## Parent Documentation

- `../CLAUDE.md` — Poems collection overview
- `../STYLE_GUIDE.md` — Full design system
