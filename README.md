# Flow: Global Trade Visualizations

[Live site](https://dr.eamer.dev/datavis/poems/flow/)

I use six interactive Canvas views and a print variant to explore 5,444 bilateral trade flows from the CEPII Gravity dataset (2020). Each rendering treats trade as a different kind of physical phenomenon: particle streams, bundled arcs, vortex hubs, chord relationships.

## Run locally

Open `index.html` in a browser, then open any of the other HTML files for a different view. On macOS, from the repository directory:

```sh
open index.html
```

There is no build step or package installation. Each page loads `trade-data-real.js` from this directory. Fonts and analytics use external services; the visualizations can run offline with fallback fonts.

## Visualizations

| File | Title | Technique |
|------|-------|-----------|
| `index.html` | All Roads | Canvas particle flow field: directional vectors steer particle streams |
| `curl.html` | Curl | Curl noise particles: trade routes become turbulent fluid fields |
| `vortex.html` | Vortex | Major trade hubs as vortex spirals: particles orbit and arc between nodes |
| `bundling.html` | Bundling | Hierarchical edge bundling on a radial layout: arcs group by continent before branching to partners |
| `chord.html` | Chord | Chord diagram with quadratic curves: ribbon width encodes bilateral trade volume |
| `routes.html` | Routes | Particle flow field with curved routes between randomized positions |
| `chord-print.html` | Chord Print | Static square chord diagram with scaled labels and an optional legend |

## Data

- **Source**: CEPII Gravity V202211
- **Year**: 2020
- **Country metadata**: 198 entries
- **Trade flows**: 5,444 bilateral pairs
- **Total volume**: $16.5 trillion
- **File**: `trade-data-real.js` (shared by all seven pages)

Network views include only flows with country metadata at both endpoints: 5,253 flows totaling $15,869.8 billion, or 96.01% of the full extract's volume. The remaining 191 flows total $658.7 billion and reference 11 missing codes: `ERI`, `FLK`, `GIB`, `PRK`, `SSD`, `SXM`, `SYR`, `TKM`, `TWN`, `VEN`, and `VGB`. I retain those flows in the extract without inventing country metadata.

Bundling and chord views report the count and volume of the flows currently shown, along with the missing-metadata exclusions. Country totals and chord arc sizes use trade with all mapped countries, even when a top-country or major-flow filter hides some chords. The print legend reports coverage unless `legend=false` hides it.

Network country colors are Europe green, Asia red, Africa amber, Americas blue, Oceania purple, Middle East pink, and other regions gray. Particle colors are randomly assigned and do not identify regions.

## Interaction

- In `bundling.html` and `chord.html`, hover over country arcs or tap them to see trade details and highlight connections.
- The four particle views (`index.html`, `curl.html`, `vortex.html`, and `routes.html`) use the top 50 countries by GDP. Country nodes are hidden and hover is disabled. Positions are randomized rather than geographic.
- Particle density and trail settings are adjustable via the info panel.
- Click the info button (top right) for dataset details and a link to more visualizations.

## Print view

Open `chord-print.html` for a static square image. Its canvas defaults to 6,000 pixels per side and scales to fit the viewport. Query parameters control the rendering, for example `chord-print.html?size=1920&view=top50&flows=major`.

| Parameter | Default | Effect |
|-----------|---------|--------|
| `size` | `6000` | Canvas width and height in pixels; use a positive integer |
| `legend` | `true` | Set to `false` to hide the legend |
| `view` | `all` | `all`, `top30`, `top50`, or `top100`, ranked by trade with mapped countries |
| `flows` | `all` | `major` keeps flows above 5% of the largest flow in the selected view |
| `shift` | `0` | Rotation in 36-degree increments; fractional values work |
| `rorder` | `0` | Region order preset, from `0` through `5` |

The print view has no interactive controls. Parameters are not validated, so use the values above; large canvas sizes can exceed browser memory limits.

## Technical Notes

All seven pages use Canvas 2D, with no external visualization library. Particle systems use a semi-transparent rect overlay for trail effects rather than a full canvas clear each frame:

```javascript
ctx.fillStyle = 'rgba(10, 14, 26, 0.05)';
ctx.fillRect(0, 0, w, h);
```

The flow field in `index.html` uses a 20px grid with directional vectors computed from trade route angles. Each particle follows the field gradient, creating emergent stream patterns without explicit path drawing.

Background: `#0a0e1a` (deep navy). Font: Open Sans for titles, JetBrains Mono for data values.

## License and third-party data

The code is licensed under the [MIT License](LICENSE).

`trade-data-real.js` contains a third-party extract identified as **CEPII Gravity V202211**, using 2020 trade data. Its recorded source is the [CEPII Gravity dataset page](http://www.cepii.fr/CEPII/en/bdd_modele/bdd_modele_item.asp?id=8). This source acknowledgment is not a verified formal citation.

The extract's applicable license, redistribution terms, and required citation are not included in this repository and remain unverified. The MIT code license does not establish permission to redistribute CEPII data. Those terms and attribution requirements need verification before further redistribution.
