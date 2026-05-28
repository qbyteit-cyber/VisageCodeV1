# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**Al-Ferasa AI: Life Map** — a privacy-first React SPA that captures a selfie, runs on-device face landmark detection with MediaPipe, then uses Google Gemini to generate Al-Ferasa-style face readings (life map, career, harsh truth, compatibility, etc.). Deployed on Vercel; reading generation runs through a single serverless function.

## Commands

```bash
npm run dev      # Vite dev server on :3000
npm run build    # Production build
npm run preview  # Preview built bundle locally
```

There are **no test, lint, or format scripts** defined. Don't invent commands — if you change code, validate by running `npm run build` (catches TS errors) and exercising the flow in `npm run dev`.

## Environment

- `API_KEY` — Gemini API key, read **server-side only** via `process.env.API_KEY` in `api/generate.ts` (the env var name is `API_KEY`, not `GEMINI_API_KEY`). The client never sees it — `geminiService.ts` calls the serverless function, which holds the key. Keep it that way: do not expose the key to the Vite client bundle.

## Architecture

This is a flat single-package layout (no `src/`). The `@` import alias resolves to the **project root**, not `src/`.

### Request flow

1. `index.tsx` mounts `App.tsx`, which is the single stateful root holding `appState`, `currentReport`, `history`, language, and modal flags. There is no router or external state library — screen transitions are driven by the `AppState` enum in `types.ts`.
2. `components/CameraScan.tsx` uses `@mediapipe/tasks-vision` for on-device face detection/alignment, then hands a base64 JPEG to `services/geminiService.ts`.
3. `services/geminiService.ts` is the **only** client-side entry point to the AI. It hashes the image (SHA-256), looks up cached `FaceTraits` in `localStorage` under `alferasaFaceSnapshots_v1`, and either reuses them or calls the serverless function to extract new ones. All subsequent reading types are then derived from those cached traits.
4. `api/generate.ts` (Vercel Node serverless) is a single dispatcher: it switches on an `action` field (`extractTraits`, `lifeMap`, `fullReading`, `careerReading`, `careerResonance`, `harshTruth`, `compatibility`, `fullCompatibility`, `innerCommand`) and returns structured JSON.

### Gemini model

Every `ai.models.generateContent` call in `api/generate.ts` uses a single model: **`gemini-3-flash-preview`**. (This replaced the earlier two-tier `gemini-2.5-pro` / `gemini-flash-lite-latest` split — all actions now share one model.) When adding a new reading type, use the same model string. Note: use the `-preview` REST/`generateContent` model ID, not a `-live` variant (those are for the realtime WebSocket Live API and will fail here).

The image is sent to the model **only** on the `extractTraits` action. The whole point of the `localStorage` trait cache is that all other readings should **never** re-send the image — they consume the trait JSON only.

### Persistence (all `localStorage`)

- `alferasaFaceSnapshots_v1` — hash → `FaceSnapshot { traits, timestamp }`. The cache that backs the tiered model strategy.
- `alferasaHistory` — `HistoricalReport[]` with base64 image + traits + all generated readings.
- `alferasaTourCompleted` — onboarding flag.

There is no server-side storage and no auth.

### Types

`types.ts` is the source of truth for every reading payload, `FaceTraits`, `FaceSnapshot`, `HistoricalReport`, `AppState`, and `Language` (`'en' | 'ro' | 'de' | 'hi'`). Update it before, not after, changing a reading shape — both `geminiService.ts` and `api/generate.ts` import from it.

## AI prompt conventions

`Developer_Docs.md` defines the editorial voice for AI-generated text and should be respected when editing prompts in `api/generate.ts`:

- **Hedged language** ("may indicate", "tends to suggest") — never absolute claims about the user.
- Frame outputs around **personal growth and potential**, not fixed destiny.
- Each reading type has a distinct persona — preserve them:
  - *Wise Guide* — Life Map / Full Reading (encouraging, insightful)
  - *Unflinching Mirror* — Harsh Truth (direct, sharp)
  - *Blunt Master* — Inner Command (stoic, authoritative)
- Include the ethical disclaimer ("for personal insight and inspiration only, not a scientific diagnosis") on user-visible readings.
