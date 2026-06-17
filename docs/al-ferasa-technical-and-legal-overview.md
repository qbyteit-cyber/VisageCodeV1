# Al-Ferasa Technical and Legal Overview

## High-Level Overview
- **Product**: Al-Ferasa is a browser-based face-reading experience that captures a selfie, extracts facial traits, and generates mystical-style personality and compatibility readings.
- **Stack**: React + TypeScript SPA (Vite), serverless API route on Vercel (`/api/generate`), the Google Gemini multimodal model (`gemini-3-flash-preview`) via the `@google/genai` SDK, on-device face alignment with MediaPipe (`@mediapipe/tasks-vision`), styling via CSS vars in `index.html`. No authentication layer present.

## User Journeys & Features
- **Onboarding / Language**: Welcome screen with language selector (en/ro/de/hi), “Begin Reading”, “Saved Readings”, “Learn About Al-Ferasa”, and Developer Docs modal. Onboarding tour overlays guide key UI spots.
- **Begin Reading flow**: Camera permission → live face detection/alignment hints (MediaPipe) → manual capture → loading screen → Life Map report with personality traits, strengths, motivations, career paths.
- **Additional readings** (triggered from results cards/modals, reuse cached traits): Full Reading, Career Path, Harsh Truth, Inner Command (Blunt Master), Compatibility Scan (two faces, optional full compatibility report), Saved Readings gallery, Share to web share/clipboard, Learn About modal, Developer Docs modal.
- **Saved Readings**: Local gallery showing captured image and date; supports clear history.
- **Legal links**: Hero footer bar with inline links to Privacy, Terms, Cookies, Trust Center; SPA routes render legal pages; back-to-home link on each legal page.

## Data Flow & Architecture
- **Capture to report (single face)**:
  1. CameraScan requests `getUserMedia`; MediaPipe detector runs on-device for alignment hints.
  2. User triggers capture; frame is drawn to canvas, flipped, and encoded as `data:image/jpeg;base64`.
  3. `getOrCreateFaceSnapshot` hashes base64 (SHA-256). Checks `localStorage` cache (`alferasaFaceSnapshots_v1`).
     - **Miss**: POST `/api/generate` `{ action: 'extractTraits', imageDataUrl }` → Google Gemini returns `FaceTraits` JSON. Cached with image hash + timestamp in `localStorage`.
     - **Hit**: Uses cached `FaceTraits`.
  4. Life Map: POST `/api/generate` `{ action: 'lifeMap', traits, language }` → Google Gemini returns structured `LifeMapReport`.
  5. Compose `HistoricalReport` (traits, strengths, motivations, career paths, image data URL, snapshot hash) → set as `currentReport` and prepend to `alferasaHistory` in `localStorage`. UI transitions to results view.
- **Additional readings**: Trigger POSTs to `/api/generate` with cached `traits` only:
  - `fullReading`, `harshTruth`, `innerCommand`, `careerReading`, `compatibility`, `fullCompatibility` — all served by the same `gemini-3-flash-preview` model.
  - Responses stored in memory on the current report; also merged into `alferasaHistory` entries in `localStorage`.
- **Compatibility**: Two captured/uploaded images → two trait requests (with caching per image hash) → compatibility or full compatibility JSON via API.
- **Routing**: SPA with internal `route` state; `/`, `/privacy`, `/terms`, `/cookies`, `/trust-center` mapped to `LegalPage`.
- **Diagram (conceptual)**:
  - Client (React SPA) → `/api/generate` (Vercel serverless, Node) → Google Gemini (`gemini-3-flash-preview`) → JSON response → Client renders/saves to `localStorage`.

## Personal Data & Biometric Data Handling
- **Collected client-side**: Camera image (data URL), AI-generated readings, selected language, saved history entries, cached facial trait JSON, optional two images for compatibility. No user accounts.
- **Transmission**: Face photo sent as base64 in POST body to `/api/generate` for `extractTraits`; subsequent calls send only trait JSON.
- **Storage**:
  - **Browser `localStorage`**: `alferasaFaceSnapshots_v1` (image hash, traits JSON, timestamp), `alferasaHistory` (reports incl. base64 image, traits snapshot, generated readings), `alferasaTourCompleted`.
  - **Server**: No persistence in code; API handlers proxy requests to Google Gemini and return responses.
- **Biometric handling**: Face images only used to derive trait JSON; caching retains traits + hash, not raw images (history keeps user’s base64 photo). No facial recognition/comparison beyond hash-based cache and compatibility’s two-image processing.
- **Feedback/support**: Mentioned in legal copy, but no implemented capture/storage path in code.

## Retention & Deletion Behaviour
- **Photos**: Captured as base64 in memory; sent to API for trait extraction; not stored server-side in code. Base64 stored in `alferasaHistory` until user clears history; not auto-expired. Trait cache keeps hashes/traits indefinitely; no UI to clear.
- **Readings / Saved Readings**: Persist in `localStorage` until user clicks “Clear History”; no server storage.
- **Logs / analytics**: None implemented; only `console.error/warn` in client and API route.
- **Feedback / support**: Not implemented.
- **Account deletion**: No auth or account model; no deletion endpoints.

## External Services & Processors
- **Google Gemini (`@google/genai` SDK, model `gemini-3-flash-preview`; processor: Google)**:
  - Actions: `extractFacialTraits` (image to traits) and all reading generations (`lifeMap`, `careerReading`, `harshTruth`, `compatibility`, `fullReading`, `fullCompatibility`, `innerCommand`, `monthGuide`, `careerResonance`) — single multimodal model.
  - Payloads: Base64 image (extract only), trait JSON + language strings, textual prompts. Responses: structured JSON reports.
- **MediaPipe Tasks Vision CDN**: Loads face detector WASM/model from jsdelivr; runs locally for alignment only.
- **Hosting**: Vercel serverless (`/api/generate` handler). No other third-party analytics/email/logging present in code.

## Security Measures
- **Transport**: Relies on HTTPS/TLS via browser and Vercel; no custom crypto beyond TLS.
- **Data minimisation**: Only the extract call sends images; subsequent calls use traits JSON. Caching keeps hashes + traits.
- **Access control**: None (public SPA, no auth). Serverless route gated only by possession of `API_KEY` env var.
- **Secrets handling**: Google Gemini API key expected in `process.env.API_KEY` (the env var is named `API_KEY`, not `GEMINI_API_KEY`; no fallback names); not committed.
- **Error handling**: API wraps errors with status; client logs to console and shows user-friendly messages. No centralised logging or alerting.

## Legal/Compliance Hooks in the Code
- **Legal pages**: SPA routes `/privacy`, `/terms`, `/cookies`, `/trust-center` rendered by `LegalPage` with provided copy; “← Back to Home” link.
- **Hero legal bar**: Welcome screen footer shows “Privacy First...” with inline links to Privacy/Terms/Cookies/Trust Center.
- **Consent gate**: A mandatory pre-capture biometric-consent modal (`components/ConsentModal.tsx`, enforced by `App.tsx`'s `requireBiometricConsent`) blocks camera capture and image upload until the user grants **explicit, granular opt-in** — two separately-ticked checkboxes (biometric processing under GDPR Art. 9; 18+ age confirmation), both un-ticked by default, with Continue disabled until both are accepted. The decision is stored as a versioned `BiometricConsentRecord` in `localStorage` (`alferasaBiometricConsent_v1`); bumping `CONSENT_VERSION` re-prompts. The modal also provides AI Act Art. 50(3) transparency (it states this is an AI biometric face-analysis system and that the image is processed by Google Gemini). The browser camera-permission prompt and on-screen alignment guidance remain. **Scope note:** this gate covers the primary user's own capture (granted before their first reading and persisted); the Compatibility flow's second-person (partner) capture is **not** separately consent-gated.
- **Disclaimers**: Prompts to the model include hedged language requirements; Life Map appends “This Al-Ferasa reading is for personal insight and inspiration only.” Legal copy warns against medical/financial reliance.
- **Developer Docs/About**: Informational modals; no policy enforcement.

## Known Gaps / TODOs
- No authentication, role-based access, or server-side session handling.
- No server-side storage or deletion flows; `localStorage` cache (face trait hashes) lacks UI/expiry; history clear does not clear trait cache.
- No analytics/telemetry or incident logging beyond console.
- The biometric-processing consent gate is implemented (un-ticked granular `ConsentModal` + versioned acceptance record), remediating the earlier Art. 9 "no consent UI" gap — but it does **not** separately gate the Compatibility flow's second-person (partner) capture, and there is no broader in-app policy-acceptance tracking beyond the biometric-consent record.
- No implemented feedback/support submission despite mentions in legal text.
- Error handling is minimal (console + alert); no retry/backoff or user-facing escalation.
