# VedaAI — AI Assessment Extraction & Answer Mapping

A Next.js implementation of the hiring assignment: upload a printed question paper and a handwritten answer sheet, extract questions/answers with Gemini, semantically map them even when answers are out of order, and highlight the mapped answer regions.

## Stack

- Next.js 16 + React + TypeScript
- Gemini API (`gemini-2.5-flash` by default)
- `pdfjs-dist` for browser-side PDF rendering
- No database/authentication

## Run locally

```bash
npm install
cp .env.example .env.local
# put your Google AI Studio key in .env.local
npm run dev
```

Open http://localhost:3000.

## Important implementation detail

PDFs are rendered to page images in the browser before analysis. This lets the model return page-specific normalized bounding boxes for handwritten answers. The UI converts those `[ymin, xmin, ymax, xmax]` coordinates into CSS overlays.

## Production

Set `GEMINI_API_KEY` in your hosting provider and deploy as a normal Next.js app. Vercel is a straightforward option.

For a production version, add upload-size validation, rate limiting, persistent job storage, retry handling, and a second verification pass for low-confidence mappings.
