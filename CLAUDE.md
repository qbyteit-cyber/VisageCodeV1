# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**Al-Ferasa AI: Life Map** — a privacy-first React SPA that captures a selfie, runs on-device face landmark detection with MediaPipe, then uses Google Gemini to generate Al-Ferasa-style face readings (life map, career, harsh truth, inner command, compatibility, 1-month guide). Deployed on Vercel; reading generation runs through a single rate-limited serverless function.

## Commands

```bash
npm run dev      # Vite dev server on :3000
npm run build    # Production build
npm run preview  # Preview built bundle locally
```

There are **no test, lint, or format scripts** defined. Don't invent commands — if you change code, validate by running `npm run build` (catches TS errors) and exercising the flow in `npm run dev`. The `api/` serverless functions are built by Vercel separately and not exercised by `vite build`, so changes there must be deploy-tested.

## Environment

- `API_KEY` — **Google Gemini API key**. Read **server-side only** via `process.env.API_KEY` in `api/generate.ts` (consumed by `getGeminiClient()`). The env var is intentionally named `API_KEY` (not `GEMINI_API_KEY`) — kept stable across backend swaps to avoid Vercel reconfig. The client never sees it — `geminiService.ts` calls the serverless function, which holds the key. Keep it that way: never expose the key to the Vite client bundle.
- `UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` — Upstash Redis credentials for the rate limiter. Without them the limiter falls back to an in-memory per-instance counter (weaker; resets on cold start), so the function keeps working but protection is partial.

## Architecture

Flat single-package layout (no `src/`). The `@` import alias resolves to the **project root**, not `src/`.

### Request flow

1. `index.tsx` mounts `App.tsx`, the single stateful root holding `appState`, `currentReport`, `history`, language, modal flags, and the optional `inviteFriendTraits` from a Compatibility invite URL. No router or external state library — screen transitions are driven by the `AppState` enum **defined in `App.tsx`** (line ~32), *not* `types.ts`. The one exception is legal pages: `App.tsx` matches `window.location.pathname` against the `LegalRoute` union (`'/privacy' | '/terms' | '/cookies' | '/trust-center'`, declared in `types.ts`) and renders the lazy-loaded `components/LegalPage.tsx` outside the `AppState` flow.
2. `components/CameraScan.tsx` uses `@mediapipe/tasks-vision` for on-device face detection/alignment, then hands a base64 JPEG to `services/geminiService.ts`. The capture refuses to emit a frame unless `video.videoWidth > 0 && video.readyState >= 2` — preserves the black-frame fix.
3. `services/geminiService.ts` is the **only** client-side entry point to the AI (name is historical — it just POSTs to `/api/generate`). It hashes the image (SHA-256), looks up cached `FaceTraits` in `localStorage` under `alferasaFaceSnapshots_v1`, and either reuses them or calls the serverless function to extract new ones. **All subsequent reading types are then derived from those cached traits — the image is sent to the model only once, on `extractTraits`.**
4. `api/generate.ts` (Vercel Node serverless, ESM) is a single dispatcher. It rate-limits the request via `api/_ratelimit.ts`, validates the body (action allowlist, image size cap), and switches on an `action` field. **Current actions:** `extractTraits`, `lifeMap`, `fullReading`, `careerReading`, `careerResonance`, `harshTruth`, `monthGuide`, `compatibility`, `fullCompatibility`, `innerCommand`. Returns structured JSON.

### Model (Google Gemini)

All AI runs through **Google Gemini** via the **`@google/genai`** SDK, called **server-side** from `api/generate.ts`. `getGeminiClient()` builds `new GoogleGenAI({ apiKey: process.env.API_KEY })`; every action calls `ai.models.generateContent({ model, contents, config })` against a single model — **`gemini-3-flash-preview`** — which handles both the one image call and all text readings.

**How every call is shaped (don't break these):**
- **Structured output uses `config.responseSchema` + `config.responseMimeType: 'application/json'`.** Schemas are built with Gemini's **`Type` enum** (`Type.OBJECT`, `Type.STRING`, `enum: […]`, `required: […]`) imported from `@google/genai` — *not* plain JSON Schema. `extractAndParseJson()` is still the parse safety net: it strips ```` ```json ```` fences and trailing commas, then `JSON.parse`s.
- **No `maxOutputTokens` or `thinkingConfig` is set** — the model uses its defaults. If a long reading (monthGuide, fullReading, fullCompatibility) ever truncates, adding `config.maxOutputTokens` is the first knob.

**Temperatures are pinned per call** via `config.temperature` (intentional — don't drop them):
- `extractTraits` 0.2 — consistent traits for the same image.
- `lifeMap` 0.8, `fullReading` 0.7, `careerReading` 0.7, `careerResonance` 0.7, `compatibility` 0.7, `fullCompatibility` 0.7, `monthGuide` 0.7 — distinctive wording.
- `harshTruth` 0.8 — sharper Unflinching Mirror voice.
- `innerCommand` 0.3 — near-deterministic Blunt Master voice.

The image call (`extractTraits` → `extractFacialTraits()`) sends the photo as an `inlineData` part (`{ inlineData: { mimeType: 'image/jpeg', data } }`) with the **base64 prefix stripped** (`imageDataUrl.split(',')[1]`). This is the **only** call that sends the image to Google; every other reading reuses the cached `FaceTraits`.

The `FaceTraits` schema has 15 objective descriptors (9 original + 6 richer fields). The extraction prompt forbids demographic inference (ethnicity/age/gender/origin).

### Rate limiting + serverless gotchas

- `api/_ratelimit.ts` provides `checkRateLimit(clientId)` — Upstash sliding window 20/60s when env vars are set, in-memory fallback otherwise. **Always** wrapped in try/catch so an Upstash outage can never break user requests.
- `@vercel/node` v5 runs the function as **pure ESM**. Relative imports in `api/*.ts` **must include the `.js` extension** (e.g. `import './_ratelimit.js'`), even though the source is `.ts` — TypeScript build is fine but the Node ESM runtime resolver fails without the extension.
- Files prefixed with `_` in `api/` are not treated as routes by Vercel, so `api/_ratelimit.ts` is a shared helper, not an endpoint.
- The handler returns generic `Internal error` (status 500) for unexpected failures and logs the real cause server-side as `[api/generate] Unexpected error: <Name>: <message>` — check the Vercel function logs to diagnose.

### Biometric consent gate

Capture is gated behind explicit consent (GDPR Art. 9 / AI Act Art. 50(3)). **Don't bypass it.**

- `lib/consent.ts` owns the record: `hasBiometricConsent()`, `recordBiometricConsent()`, `revokeBiometricConsent()`, and `getBiometricConsent()`. Stored in `localStorage` under `alferasaBiometricConsent_v1` as a versioned `BiometricConsentRecord { version, grantedAt, biometricProcessing, ageConfirmed }`.
- `App.tsx`'s `requireBiometricConsent(action)` wraps **every** path that opens the camera (single selfie *and* compatibility scan): if consent is present it runs the action, otherwise it stashes it in `pendingConsentAction` and shows `components/ConsentModal.tsx`. The modal runs the pending action only after both granular toggles (biometric processing + 18+ age) are accepted.
- Bump `CONSENT_VERSION` in `lib/consent.ts` whenever the consent wording or the processing it covers materially changes — old records then read as invalid and re-prompt.
- `COMPLIANCE_AUDIT.md` (+ `docs/al-ferasa-technical-and-legal-overview.md`) is the rationale for this gate and the legal pages — read it before touching consent, the trait schema, or data-retention behaviour, and keep it in sync when you change them.

### Persistence (all `localStorage`)

- `alferasaFaceSnapshots_v1` — hash → `FaceSnapshot { traits, timestamp }`. Backs the trait cache.
- `alferasaHistory` — `HistoricalReport[]` with base64 image + snapshot + every cached reading: `fullReading`, `careerReading`, `harshTruth`, `monthGuide`, `monthGuideProgress` (completed days, streak, reflections), `innerCommand`, `personalityCheck`, `personalityCheckHistory[]`.
- `alferasaTourCompleted` — onboarding flag.
- `alferasaBiometricConsent_v1` — the versioned biometric-consent record (see above).

No server-side storage and no auth.

### Types

`types.ts` is the source of truth for every reading payload, `FaceTraits`, `FaceSnapshot`, `HistoricalReport`, `AppState`, `Language` (`'en' | 'ro' | 'de' | 'hi'`), `PersonalityCheck`, `MonthGuideReport`, `MonthGuideProgress`, etc. Update it **before** changing a reading shape — both `geminiService.ts` and `api/generate.ts` import from it.

### Notable helpers in `lib/`

- `lib/translations.ts` — every user-visible string keyed by `Language`. When adding UI copy, add a key + translate to all four languages.
- `lib/personalityCheck.ts` — pure-function scoring for the 22-item TIPI + BRS + NFC + REI + leadership self-check; `blendScore(faceScore, selfScore)` does the 0.25/0.75 face/self mix on the chart.
- `lib/speech.ts` — Web Speech API wrapper (voice selection per `Language`, async voice-load wait, `usedFallback` return for the Hindi → English notice).
- `lib/inviteLink.ts` — base64-encode `FaceTraits` into the URL **hash** (`#invite=…`); the hash is never sent to a server, so trait sketches stay client-side.
- `lib/legalPages.tsx` — the static content (`legalPages: LegalPagesContent`) for the four `LegalRoute` pages, keyed by route. `App.tsx` lazy-imports it; `components/LegalPage.tsx` renders the matched route's title + sections.
- `lib/consent.ts` — biometric-consent record helpers (see **Biometric consent gate**).
- `lib/pdfFont.ts` — embedded base64 subset of **Liberation Sans** (Regular/Bold/Italic/BoldItalic), metric-compatible with jsPDF's built-in Helvetica. `registerPdfFont(pdf)` registers all four faces on a jsPDF instance and returns the family name. The Full Reading / Career PDF exporters use it so Romanian (ș/ț/ă/â/î) and German (ä/ö/ü/ß) export correctly; **Hindi PDFs fall back to English** (`pdfLang = language === 'hi' ? 'en' : language`) because the subset is Latin-only. Regenerate by re-subsetting `LiberationSans-*.ttf` to the same unicode ranges with fontTools' pyftsubset.

### Security headers / CSP

`vercel.json` ships HSTS, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera kept `self` for MediaPipe), and a strict **enforced `Content-Security-Policy`**:
- `script-src 'self' 'wasm-unsafe-eval' https://cdn.jsdelivr.net 'sha256-…'` — `'self'` for the Vite bundle, `'wasm-unsafe-eval'` for MediaPipe WASM, `cdn.jsdelivr.net` for the jsPDF script + MediaPipe WASM glue, and the **`sha256-` hash of the inline `<script type="importmap">`** in `index.html`. **If you edit that importmap, recompute the hash** (sha256 of the exact element text content, base64) and update it here, or the page is blocked.
- `connect-src 'self' https://cdn.jsdelivr.net https://storage.googleapis.com` — `'self'` for `/api/generate`, jsDelivr for the MediaPipe WASM, Google storage for the MediaPipe `.tflite` model.
- `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com` — `'unsafe-inline'` is **required** (React inline `style={{}}` props + injected `<style>` blocks can't be hashed). `font-src` Google Fonts + `data:`. `img-src 'self' data: blob:` for selfies. `worker-src 'self' blob:` for MediaPipe.

**jsPDF is loaded from `cdn.jsdelivr.net/npm/jspdf@2.5.1/...` with a pinned SRI `integrity` hash** (jsDelivr serves the npm file byte-for-byte, so the hash is computed from `node_modules/jspdf/dist/jspdf.umd.min.js`). MediaPipe's API is **bundled** via the `@mediapipe/tasks-vision` import — there is no MediaPipe `<script>` tag. `cdnjs.cloudflare.com` and `aistudiocdn.com` were dropped from the allowlist because nothing in the built bundle loads from them (the importmap is inert in the bundled build; it's kept only for the no-build/AI-Studio runtime). After any change to which hosts/scripts load, verify on a Vercel **preview** (browser console must show zero CSP violations) before relying on production.

**Things deliberately NOT in `index.html`:** the Vite-template `<link rel="icon" href="/vite.svg">` and `<link rel="stylesheet" href="/index.css">` were removed — neither file exists, both used to 404 (and `nosniff` turned the CSS 404 into a "Refused to apply style" error). The real stylesheet is the bundled `/assets/index-*.css` auto-injected by Vite. `vercel.live` is intentionally **not** in `script-src`: it's only the preview-feedback toolbar, never loads on production, and was kept blocked deliberately.

### Repo hygiene

- `node_modules/` is **not** tracked. `.gitignore` covers it.
- `package-lock.json` **is** tracked (intentionally, for reproducible installs and audit).
- All work is committed and pushed to `main`. The `everyone` branch holds the all-ages copy variant; `security-hardening` is a historical branch already merged.

## AI prompt conventions

`Developer_Docs.md` defines the editorial voice for AI-generated text and should be respected when editing prompts in `api/generate.ts`:

- **Hedged language** ("may indicate", "tends to suggest") — never absolute claims about the user.
- Frame outputs around **personal growth and potential**, not fixed destiny.
- Each reading type has a distinct persona — preserve them:
  - *Wise Guide* — Life Map / Full Reading (encouraging, insightful)
  - *Unflinching Mirror* — Harsh Truth (direct, sharp)
  - *Blunt Master* — Inner Command (stoic, authoritative)
- Include the ethical disclaimer ("for personal insight and inspiration only, not a scientific diagnosis") on user-visible readings.
- The 1-Month Guide prompt has **hard safety rules** — only safe, legal, healthy, low-risk actions; no self-harm, no risky confrontations, no substances; rewards must be wholesome; this is self-improvement, not therapy/medical advice.
- The `extractFacialTraits` prompt **explicitly bans** demographic inference (ethnicity, age, gender, origin).
- For the Life Map personality scores: each score must carry an `evidence` field citing the 1–2 specific face traits that drove it.

## Design Context

Design intent and the visual system are documented for the [impeccable](https://github.com/pbakaus/impeccable) skill. **Read these before changing UI, styling, or copy:**

- **`PRODUCT.md`** — strategic: register (`product`), users, purpose, brand personality (*mystical · premium · knowing*), anti-references, design principles, accessibility (WCAG 2.1 AA + reduced-motion).
- **`DESIGN.md`** — visual system: Creative North Star **"The Obsidian Mirror"**. Cosmic-dark ground (`#050710` → `#0a1021`), one carrying accent **Oracle Gold** (`#d9b25f`), Cinzel (display) + Montserrat (body), depth by glow + frosted glass (not hard shadows). Includes token frontmatter and binding rules.
- **`.impeccable/design.json`** — machine-readable sidecar (tonal ramps, shadow/motion tokens, component snippets) the impeccable live panel renders.

**Load-bearing rules from DESIGN.md:**
- *The One Metal Rule* — gold is the only decorative accent; the legacy `--accent-neon-pink/violet/blue` tokens are aliased to gold on purpose. Alert Coral (`#f87171`) is the only sanctioned non-gold color, danger-only.
- *The Gilded Heading* — gradient-fill text (`background-clip: text`) is allowed **only** on headings (h1–h3); it is banned everywhere else.
- *The Cinzel-Is-For-Ceremony Rule* — Cinzel sets headings only; UI labels, buttons, fields, and data are Montserrat.
- *The Glow-Not-Box Rule* — convey elevation with gold halo + backdrop blur, never hard black drop-shadows; don't nest glass panels.
- Honor `prefers-reduced-motion` for the shader background, shine-sweep, entrances, and confetti.

Use impeccable from **within this `VisagecodeV2/` directory** (not the parent `G:\VisageCode`) so it resolves these files. Live mode is pre-configured in `.impeccable/live/config.json`.
