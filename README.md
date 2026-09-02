# Mulai Dari Basic - Content Pipeline

Personal brand content pipeline untuk [@mulaidaribasic](https://www.tiktok.com/@mulaidaribasic).

Format **TikTok reel 9:16** (1080×1920) + **carousel 4:5** (1080×1350).

## Struktur

```
apps/dashboard/    Next.js dashboard (prompt-driven UI)
apps/remotion/      Remotion render project
automation/n8n/      n8n workflow definitions
pipeline/scripts/    pipeline code (.mjs)
pipeline/calendar/   topic queue data
pipeline/config/     schedule.json
content/reels/       generated reel scripts (.md)
content/microblog/   generated carousel markdown (.md)
content/templates/   script/microblog templates
content/guidelines/  brand brief + copy rules
data/analytics/      posted log
data/assets/         generated illustrations + source backgrounds
data/output/          rendered video/image/voiceover output (gitignored)
```

## Dashboard (recommended)

Jalankan semua pipeline lewat UI, tanpa CLI:

```bash
npm run dashboard
# atau: cd apps/dashboard && npm install && npm run dev
```

Buka http://localhost:3000 — ketik topik di AI Assistant / Create Carousel / Content Pipeline, dashboard yang jalanin `generate → render → upload` di pipeline/scripts/. Lihat [apps/dashboard/README.md](apps/dashboard/README.md).

## Quick start (CLI)

```bash
cp .env.example .env
# Isi ZAI_CODING_API_KEY + KIE_API_KEY (AI image opsional — render default pakai SVG)

cd apps/remotion && npm install && cd ../..

# Generate script
npm run generate:script -- "Apa itu HTTP request dan response"

# Render reel
npm run render:reel -- content/reels/2026-07-07-apa-itu-http-request-dan-response.md

# Generate microblog (TikTok carousel)
npm run generate:microblog -- "Git basic 3 command wajib pemula"

# Render microblog
npm run render:microblog -- content/microblog/2026-07-07-git-basic-3-command-wajib-pemula.md

# Render dengan AI image (opsional, butuh KIE_API_KEY — docs: https://docs.kie.ai/)
npm run render:reel -- content/reels/xxx.md --ai

# Generate ilustrasi manual (KIE default; set IMAGE_PROVIDER=gemini untuk Gemini)
npm run generate:asset -- "Git branches minimalist illustration"

# Preview
npm run studio
```

## Output

- Reels: `data/output/reels/*.mp4`
- Carousel: `data/output/microblog/<slug>/01-06.png` (upload sebagai photo slideshow TikTok)
- Assets: `data/assets/generated/*.png`

## Brand

- Handle: @mulaidaribasic
- Website: https://www.virgian.tech
- Visual: editorial photomontage, warm ivory `#F2F3EE`, deep emerald `#003D34`
