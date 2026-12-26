# Muscle Car Tools

Free calculators for classic American muscle cars, starting with the 1968–1970 Dodge Charger cluster. Plain HTML/CSS/JS, no build step, no external assets — ready for GitHub Pages.

## The 5 tools

| Page | What it does |
|---|---|
| `index.html` | Hub page linking all five tools |
| `gear-ratio.html` | Gear Ratio Calculator — cruising RPM and road speed from axle ratio, transmission gear and tire diameter (3.23 / 3.55 / 3.91 / 4.10 presets) |
| `tire-size.html` | Tire Size Comparison — diameter, revs per mile, speedometer error and actual speed for two metric tire sizes |
| `displacement.html` | Engine Displacement Converter — cubic inches ↔ cc ↔ liters, plus bore × stroke × cylinders (383 / 426 Hemi / 440 / 350 presets) |
| `horsepower.html` | Horsepower Estimator — power from quarter-mile trap speed or ET and race weight (Hale formulas) |
| `quarter-mile.html` | Quarter-Mile ET Estimator — predicted ET and trap speed from horsepower and weight |

Shared code: `css/style.css` (responsive, mobile-first) and `js/calculators.js` (pure math functions, also loadable in Node for testing). Each calculator updates live as you type and includes a short "How it works" section explaining the formula.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
```

## Next steps (owner decisions)

1. **GitHub Pages** — enable Pages on this repo (Settings → Pages → deploy from `main`, root) for a free public URL.
2. **Domain** — buy a short .com and point it at Pages (or other hosting) when ready.
3. **Content cluster** — add 20–25 long-tail spec/guide pages for the 1968–1970 Charger (verified specs, production numbers, VIN guide, engine comparisons), each linking to the relevant tool.
4. **AdSense** — apply once the site has ~25–30 quality pages and some real traffic; add About, Contact, Privacy Policy and Disclaimer pages first.

## Notes

- All results are estimates. Horsepower/ET figures use the classic Hale formulas and assume good traction and honest race weight (car + driver + fuel).
- No secrets, keys or tracking code in this repo.
