# Carro — a 1000× reimagining of car.gr

A modern, AI-assisted car marketplace for Greece. Built to fix everything the old
classifieds get wrong: opaque pricing, clumsy filters, and a dated experience.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
```

Build: `npm run build` · Preview build: `npm run preview`

## What makes it 1000× better

- **AI natural-language search** — type *“family SUV under €25k, automatic, near Athens”*
  and it parses make, body, fuel, gearbox, price, year, mileage and location into filters.
  Live "Understood as…" chips show how your words were interpreted.
- **Price intelligence on every car** — each listing is scored against an estimated
  market value, with a visual price-fairness meter (Great deal → Above market).
- **Instant valuation tool** (`/sell`) — data-backed estimate from comparable listings,
  adjusted for year and mileage, in seconds.
- **Side-by-side compare** (up to 4 cars) with best-value highlighting per spec.
- **Built-in finance calculator** — interactive deposit / term / APR sliders.
- **Saved cars, dark/light mode, fully responsive**, with persisted state.
- **Self-contained** — deterministic mock inventory (106 cars) and hand-drawn SVG car
  renderer, so it runs fully offline with no API keys or external images.

## Stack

Vite · React 18 · TypeScript · Tailwind CSS v4 · React Router. No backend required.

## Structure

```
src/
  components/    UI: CarCard, CarImage (SVG renderer), SmartSearch, PriceMeter,
                 FinanceCalculator, FilterPanel, CompareTray, Header/Footer, Icons
  pages/         Home, Browse, Listing, Compare, Saved, Sell, NotFound
  lib/           search (NL parser + filters), deal engine, valuation, formatters
  data/          types + deterministic catalog generator
  store.tsx      saved / compare / theme (localStorage-backed)
```

This is a front-end product demo. The pricing/valuation models are illustrative and
run entirely client-side; wiring them to a real inventory + ML pricing service is the
natural next step.
