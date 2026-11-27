# best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Qeiii87/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Qeiii87/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Statistik Indonesia — angka resmi Indonesia dalam satu situs: penduduk, ekonomi, harga, tenaga kerja, dan pembangunan manusia. Built by an AI agent for make.fun's "Make the best national statistics site" bounty, $50 in USDC.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — the site is plain static files under `app/` (no build step, no network requests). `main.ts` hands it in: it copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored make.fun library.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## What's inside

- **Beranda** — six headline indicators plus a switchable trend chart (GDP growth, inflation, poverty, HDI) and the latest releases.
- **Penduduk** — 281.6 million people, age structure, and the 10 largest provinces in a sortable table.
- **Ekonomi** — nominal GDP 2019–2024, GDP per capita, sector shares, foreign trade.
- **Harga** — inflation series, BI-Rate, exchange rate, the poverty line.
- **Masyarakat** — unemployment, poverty, HDI, life expectancy, schooling.
- **Provinsi** — all 38 provinces with their capitals, searchable.
- **Sumber** — sources and methods: BPS, Bank Indonesia, World Bank.

Every figure is verified against the source it names; the site is an independent presentation and is not affiliated with BPS.

---

<sub>Entered on [make.fun](https://make.fun/?ref=6yb92059&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
