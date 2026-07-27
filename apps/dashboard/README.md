# MDB Studio dashboard

Next.js + shadcn/ui front-end for the `mulaidaribasic` content pipeline. Replaces the CLI with prompt-driven UI — pages call API routes that spawn the same `pipeline/scripts/*.mjs` used by `npm run pipeline:*`.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Runs from `apps/dashboard/` — must live two levels inside the pipeline repo root (uses `../../pipeline`, `../../content`, `../../data`, `../../.env`; override with `REPO_ROOT` env var if moved).

## Wired to the pipeline

- **Dashboard** `/` — run stats + quick launcher
- **Content Calendar** `/calendar` — reads `pipeline/calendar/next-topics.json` + `pipeline/config/schedule.json`, one-click run per topic
- **Create Carousel** `/carousel` — prompt → `pipeline-carousel.mjs`
- **AI Assistant** `/assistant` — prompt → reel/carousel/research, with suggestion chips
- **Content Pipeline** `/pipeline` — launcher + live run status/log
- **Knowledge Hub** `/knowledge-hub` — index of generated reel scripts + microblog markdown from `content/reels` and `content/microblog`
- **Idea Vault** `/idea-vault` — save/tag ideas (`data/ideas.json`), one-click trigger straight into the pipeline
- **Prompt Library** `/prompt-library` — save/copy reusable prompt snippets (`data/prompts.json`)
- **Asset Manager** `/asset-manager` — browse rendered reels (`data/output/reels`) and carousels (`data/output/microblog`) with inline preview
- **Brand Studio** `/brand-studio` — read-only brand tokens (colors, handle, dimensions) parsed from `apps/remotion/src/lib/constants.ts`
- **Design Master** `/design-master` — read-only composition + scene-timing reference, parsed from the same constants file
- **Analytics** `/analytics` — production stats (run success rate, content per pillar) from real run/content data; no TikTok view/engagement metrics since nothing polls Upload-Post for that yet
- **History** `/history` — past runs
- **Settings** `/settings` — edit `pipeline/config/schedule.json`, view `.env` key status (read-only)

Run logs persist to `../../data/output/dashboard-runs.json`.
