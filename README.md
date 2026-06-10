# Al-Ferasa AI — Life Map

A privacy-first React SPA that captures a selfie, runs **on-device** face landmark detection with MediaPipe, then uses the Qwen multimodal model on NVIDIA NIM to generate Al-Ferasa-style readings (life map, career, harsh truth, compatibility, inner command). Everything personal stays in the user's browser; only the extracted **trait JSON** (no image, no PII) ever reaches the AI proxy after the first scan. Deployed on Vercel; reading generation goes through a single rate-limited serverless function.

> *For personal insight and inspiration only — not a scientific diagnosis.*

## Features

- **Capture from camera or upload from gallery** (mobile-first; mirrors selfies, refuses to emit a frame if the video isn't actually decoded).
- **Life Map** — Personality Profile (9-trait bar chart with per-trait "why this score" evidence cited by the AI), Key Strengths, What Motivates You, Things to Consider, Career Paths.
- **Full Reading** — feature-by-feature deep breakdown.
- **Career Path** + **Career Resonance** — match-percentage roles and a "best-fit" highlights view.
- **Harsh Truth** — direct mirror reading + **1-Month Guide**: a daily 28-day plan that unlocks one task per day (calendar-day gated), with a streak counter, completion celebration (confetti + haptic + variable-reward praise), a "Today's task" hero with live unlock countdown, a constellation progress map, and an optional one-tap mood + note reflection after each completed day.
- **Inner Command** — stoic mandate reading, parsed into labelled sections (Foundation / Core Friction / Mandate / Verdict / etc.).
- **Compatibility Scan** with **shareable invite links** — your trait sketch is encoded in the URL *hash* (so it never reaches a server); a friend opens the link, scans their own selfie, and both sides see the harmony report.
- **Personality self-check** — an optional 22-item, ~2-minute questionnaire (TIPI + Brief Resilience Scale + Need for Cognition + REI Intuitive subscale + leadership self-efficacy short items) that **blends with the face-derived scores** for genuine accuracy. Stored chronologically with a "Re-take to see how you've changed" nudge after 90 days and small `↑+N / ↓-N` deltas per trait.
- **Text-to-speech** — "Listen" pill on Life Map / Harsh Truth / Inner Command using the browser's Web Speech API (zero infra, graceful Hindi → English fallback).
- **Saved Readings** with PDF export.
- **Multiple languages**: English, Romanian, German, Hindi.
- **All-ages variant** on the `everyone` branch — same app with simpler, gentler copy across every reading prompt (targets readers aged 9–70).

## Tech stack

- **React 19 + TypeScript**, bundled with **Vite 6**.
- **@mediapipe/tasks-vision** — on-device face detection (camera alignment).
- **NVIDIA NIM** — OpenAI-compatible REST API called server-side with plain `fetch` (no SDK), model `qwen/qwen3.5-397b-a17b`.
- **@vercel/node 5** — serverless function runtime (ESM).
- **@upstash/ratelimit + @upstash/redis** — per-IP sliding-window rate limiting on the AI proxy.
- **jsPDF** (CDN) — client-side PDF export.
- **three** — celestial shader background.
- **Web Speech API** (browser) — text-to-speech, no dependency.

## Quick start

```bash
npm install            # install deps
npm run dev            # Vite dev server on http://localhost:3000
npm run build          # production build
npm run preview        # preview the built bundle
```

There are no test, lint, or format scripts. Type errors are caught at build time.

## Environment variables

Set these in Vercel (Project → Settings → Environment Variables). Locally, use a `.env.local` file (already gitignored).

| Var | Where | Required | What |
|---|---|---|---|
| `API_KEY` | server-only | **yes** | NVIDIA NIM API key (an `nvapi-…` token; the env var name is kept from the old Gemini setup). Read via `process.env.API_KEY` in `api/generate.ts`. Never exposed to the client bundle. |
| `UPSTASH_REDIS_REST_URL` | server-only | recommended | Upstash Redis REST URL. Without it, the function falls back to a per-instance in-memory limiter (weaker; resets on cold start). |
| `UPSTASH_REDIS_REST_TOKEN` | server-only | recommended | Upstash Redis REST token. |

## Architecture

Flat single-package layout (no `src/`). The `@` import alias resolves to the **project root**.

```
api/
  generate.ts          # single serverless dispatcher (action -> NIM call)
  _ratelimit.ts        # Upstash sliding window + in-memory fallback (Vercel ignores _-prefixed files)
components/
  CameraScan.tsx       # MediaPipe alignment + capture (refuses to emit black frames)
  ReportView.tsx       # Life Map + Personality Profile chart
  HarshTruthModal.tsx  # Harsh Truth + the 1-Month Guide (constellation, streak, reflections)
  InnerCommandModal.tsx
  PersonalityCheckModal.tsx   # 22-item TIPI + extra scales self-check
  CompatibilityScan.tsx       # two-photo + invite-link receiver UI
  SpeechPlayButton.tsx        # Web Speech API "Listen" pill
  ...etc
lib/
  translations.ts      # all UI copy keyed by Language ('en'|'ro'|'de'|'hi')
  personalityCheck.ts  # TIPI + BRS/NFC/REI/leadership scoring (pure, no React)
  speech.ts            # Web Speech API wrapper (voice selection, fallback)
  inviteLink.ts        # base64-in-hash invite encode/decode
services/
  geminiService.ts     # only client-side AI entry point; SHA-256 + localStorage cache
types.ts               # the source of truth for every reading payload
App.tsx                # single stateful root; no router, no global store
vercel.json            # security headers + Content-Security-Policy
```

### Request flow

1. `index.tsx` mounts `App.tsx`, the single stateful root (no router, no external state library). Screen transitions are driven by the `AppState` enum in `types.ts`.
2. `components/CameraScan.tsx` uses MediaPipe for on-device face detection and alignment, then hands a base64 JPEG (or an uploaded photo, downscaled client-side) to `services/geminiService.ts`.
3. `services/geminiService.ts` hashes the image (SHA-256), looks up cached `FaceTraits` in `localStorage` under `alferasaFaceSnapshots_v1`, and either reuses them or calls the serverless function to extract new ones. **All other reading types are derived from the cached traits — the image is sent to the model only once, on `extractTraits`.**
4. `api/generate.ts` is a single dispatcher switching on an `action` field: `extractTraits | lifeMap | fullReading | careerReading | careerResonance | harshTruth | monthGuide | compatibility | fullCompatibility | innerCommand`. Each call is rate-limited per IP via `_ratelimit.ts`, validated (action allowlist, image size cap), and returns structured JSON.

### Model (NVIDIA NIM)

Every call goes through the shared `callQwen()` helper against NVIDIA NIM (`https://integrate.api.nvidia.com/v1/chat/completions`) using the single multimodal model **`qwen/qwen3.5-397b-a17b`**. Temperatures are pinned per call (extractTraits 0.2 for consistent traits; readings 0.7–0.8; Inner Command 0.3 for a near-deterministic stoic voice).

### Persistence (all `localStorage`)

- `alferasaFaceSnapshots_v1` — hash → `FaceSnapshot { traits, timestamp }`. Backs the trait-extraction cache.
- `alferasaHistory` — `HistoricalReport[]` with base64 image + traits + every generated reading + 1-Month Guide progress + reflections + personality-check history.
- `alferasaTourCompleted` — onboarding flag.

No server-side storage, no auth.

## Privacy & security

- **API key is server-only.** `geminiService.ts` calls `/api/generate`; the function holds the NVIDIA key.
- **Selfies stay on-device.** They live in localStorage only; nothing about an image leaves the browser after the first one-shot trait extraction (and that call's image data is sent to the AI provider, not to any of our own infrastructure).
- **Compatibility invite links are hash-only.** Sender traits are encoded in the URL fragment, which browsers never include in HTTP requests — the trait sketch never reaches a server.
- **Rate limiting** on `/api/generate` (Upstash 20 req / 60 s per IP; in-memory fallback if Upstash isn't configured) prevents cost abuse.
- **Strict CSP + security headers** via `vercel.json`: HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera kept `self` for MediaPipe), and a strict Content-Security-Policy currently shipped in `Report-Only` mode (flip to enforcing after a preview shows no violations).
- **Input validation** at the endpoint: action allowlist, image data-URL size cap (returns `413`), generic `Internal error` for unexpected failures (no internals leak to the client; details go to the Vercel function logs as `[api/generate] Unexpected error: <Name>: <message>`).
- `.env` and `node_modules/` are gitignored; `package-lock.json` is committed for reproducible installs.

## AI prompt conventions

Editorial voice rules for AI-generated text (see `Developer_Docs.md` for the long form):

- **Hedged language** ("may indicate", "tends to suggest") — never absolute claims about the user.
- Frame outputs around **personal growth and potential**, not fixed destiny.
- Each reading type has a distinct persona — preserve them when editing prompts:
  - *Wise Guide* — Life Map / Full Reading (encouraging, insightful).
  - *Unflinching Mirror* — Harsh Truth (direct, sharp).
  - *Blunt Master* — Inner Command (stoic, authoritative).
- Include the ethical disclaimer ("for personal insight and inspiration only, not a scientific diagnosis") on user-visible readings.
- The 1-Month Guide prompt has hard safety rules: only safe, legal, healthy, low-risk actions; no self-harm, no risky confrontations, no substances; rewards must be wholesome; this is self-improvement, not therapy.
- Demographic inference is forbidden in trait extraction (the prompt explicitly bans ethnicity / age / gender / origin inference).

## Branches

- `main` — current production-tracking branch. Vercel deploys from here.
- `everyone` — the all-ages (9–70) copy variant. Same app, gentler language in every reading prompt, slightly larger base font, brighter dim-text contrast.
- `security-hardening` — historical; the rate-limit / CSP / version-pinning / dependency cleanup work that's been merged into `main`. Kept for reference.

## Project history (high-level)

Originally an AI Studio prototype. Major shifts since:

1. **Trait caching + tiered models** — one expensive vision pass per image, cheap text-only calls for every reading thereafter (later collapsed to a single model — now `qwen/qwen3.5-397b-a17b` on NVIDIA NIM).
2. **Upload-from-gallery** alongside the live camera flow.
3. **Mobile UI fixes** — corrected box-sizing so the report cards align; fixed a black-frame capture bug caused by the camera stream being torn down on each render.
4. **Security pass** — rate limiting via Upstash, strict CSP + security headers via `vercel.json`, pinned CDN versions, dependency audit + cleanup, `node_modules` removed from git.
5. **Richer trait extraction** — 9 → 15 objective descriptors; temperatures pinned across every model call.
6. **1-Month Guide + dopamine mechanics** — daily progressive task release, calendar-day gate, streak counter, celebration animation, today's-task hero, constellation progress map, post-task reflection.
7. **Personality accuracy lift** — TIPI Big Five self-check (10 items) → extended to 22 items covering all 9 traits with longitudinal re-take support and per-trait deltas.
8. **Trust & retention** — per-trait "why this score" evidence in tooltips, "Listen" text-to-speech buttons, shareable Compatibility invites via URL hash.

See `Developer_Docs.md` for deeper architecture notes.
