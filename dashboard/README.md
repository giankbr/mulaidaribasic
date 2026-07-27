# MDB Studio dashboard

Next.js + shadcn/ui front-end for the `mulaidaribasic` content pipeline. Replaces the CLI with prompt-driven UI — pages call API routes that spawn the same `scripts/*.mjs` used by `npm run pipeline:*`.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Runs from `dashboard/` — must live one level inside the pipeline repo (uses `../scripts`, `../calendar`, `../config`, `../.env`; override with `REPO_ROOT` env var if moved).

## Wired to the pipeline

- **Dashboard** `/` — run stats + quick launcher
- **Content Calendar** `/calendar` — reads `calendar/next-topics.json` + `config/schedule.json`, one-click run per topic
- **Create Carousel** `/carousel` — prompt → `pipeline-carousel.mjs`
- **AI Assistant** `/assistant` — prompt → reel/carousel/research, with suggestion chips
- **Content Pipeline** `/pipeline` — launcher + live run status/log
- **History** `/history` — past runs
- **Settings** `/settings` — edit `config/schedule.json`, view `.env` key status (read-only)

Run logs persist to `../output/dashboard-runs.json`.

## Not wired yet (placeholder pages)

Idea Vault, Knowledge Hub, Prompt Library, Asset Manager, Brand Studio, Design Master, Analytics — no backing script/data source in the pipeline repo yet.
