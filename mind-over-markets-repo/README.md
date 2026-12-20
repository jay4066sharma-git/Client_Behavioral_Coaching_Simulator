# Mind Over Markets

A browser-based behavioral finance coaching simulator. Practice guiding investors through fear, greed and herd behavior, then see the financial consequences of their decisions.

**Live demo:** https://mindovermarkets-mind-over-markets-r.vercel.app/

![Crisis Lab screenshot](assets/screenshot.png)

## Features

| Module | What it does |
|---|---|
| **Bias Profiler** | 12 scenario questions score six biases (loss aversion, overconfidence, herding, recency, anchoring, confirmation) and estimate the long-run cost of the behavior gap. |
| **Coach a Client** | Four client personas, three-round dialogues. Each reply changes the client's fear, confidence, trust and stress. Sessions end in a good, uncertain or poor outcome. Uses the CALM and WRAP frameworks. |
| **Crisis Lab** | Monte Carlo simulation (1,000 paths per strategy) comparing *stay invested*, *panic-sell and return* and *panic-sell and never return* after a crash, with the probability of reaching the client's goal. |
| **Progress** | XP, seven levels, achievements and skill tracking saved in the browser, plus a downloadable report. |

## Project structure

```
.
├── index.html          # App shell and markup
├── css/
│   └── styles.css      # All styling
├── js/
│   ├── core.js         # Utilities, saved state, XP/levels, achievements, tabs
│   ├── bias.js         # Bias assessment and profile scoring
│   ├── coach.js        # Client personas and dialogue engine
│   ├── crisis.js       # Monte Carlo simulation, SVG chart, call planner
│   ├── progress.js     # Progress tab, report export, reset
│   └── main.js         # Bootstrap
├── assets/             # Screenshots
├── .nojekyll           # Tells GitHub Pages to serve files as-is
├── LICENSE             # MIT
└── README.md
```

## Run locally

No build step and no dependencies. Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

## Deploy (GitHub Pages)

Settings → Pages → Deploy from a branch → `main` / `(root)` → Save.

## How the simulation works

- Equity returns are log-normal (11% mean, 16% volatility). Debt returns are normal (6.5% mean, 1.5% volatility).
- Annual time steps. SIP is added at the start of each year (simplified).
- The crash is a fixed shock in the chosen year. There is no built-in rebound premium, so real-world costs of missing a recovery can be larger.
- All strategies share the same random draws, so differences between them come from behavior alone.
- A seeded random generator keeps results stable while you move sliders. "New random draw" changes the seed.

## Limitations

- The behavior-gap and panic-risk figures are teaching heuristics, not empirical estimates.
- Historical recovery times are approximate, rounded price-index figures.
- Progress is stored in `localStorage`, so it is per browser and per device.

## Tech

Vanilla HTML, CSS and JavaScript. Hand-written SVG charts. No frameworks or external requests.

## License

MIT. See [LICENSE](LICENSE).

*Educational use only. Not investment advice.*
