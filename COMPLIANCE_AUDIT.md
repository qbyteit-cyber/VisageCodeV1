# Compliance Audit — Al-Ferasa AI: Life Map (VisageCode-Gold)

**Audit type:** Technical compliance review (code + config + in-repo docs).
**Scope:** EU AI Act (Reg. 2024/1689), GDPR (Reg. 2016/679), US biometric law (BIPA / CUBI / HB1493 / CCPA-CPRA), UK/BR/CN/CA, and ISO security posture.
**Subject:** A privacy-first React SPA that captures a selfie, extracts `FaceTraits` via Google Gemini, and returns physiognomy/character readings.
**Method:** Whole-codebase walk; every finding cites `file:line`. Absence of a control is reported as a finding, not assumed compliant.

> This is a technical audit, **not legal advice**. Items marked *legal/non-code* require qualified privacy/AI counsel. Where evidence was absent, the status is MISSING/UNVERIFIABLE.

> **Update (2026-06):** The AI backend has since migrated from Google Gemini to NVIDIA NIM (Qwen `qwen/qwen3.5-397b-a17b`, called server-side from `api/generate.ts`). References to "Google"/"Gemini" as the AI processor below should now be read as NVIDIA; the data flow (one-time image call, traits-only follow-ups, no server-side storage) is unchanged. The user-facing legal pages (`lib/legalPages.tsx`) have been updated to name NVIDIA. Findings that reference Google DPAs/transfer mechanisms (e.g. items on Art. 28/44) now apply to NVIDIA's equivalent terms and remain open.

---

## 1. Executive summary

**The app is non-deployable in the EU as-is, and carries top-tier US litigation exposure.**

- **BLOCKERS: 3**
  1. **No explicit opt-in consent before biometric capture** (GDPR Art. 9). Consent is merely *inferred* from the act of clicking "Begin Reading".
  2. **No DPIA** for large-scale special-category/biometric processing (GDPR Art. 35).
  3. **No US biometric controls** — zero BIPA written consent / retention-destruction schedule / geo-fence, and no age gate despite an 18+ Terms clause. Illinois BIPA carries statutory damages and a private right of action.

**Top 5 risks**

| # | Risk | Severity |
|---|---|---|
| 1 | Biometric special-category data processed with no genuine opt-in consent gate (GDPR Art. 9) | BLOCKER |
| 2 | No DPIA exists (GDPR Art. 35) — mandatory precondition for this processing | BLOCKER |
| 3 | No BIPA/CCPA controls, no geo-fence, no age gate — globally reachable (US state law) | BLOCKER |
| 4 | AI Act Art. 5 prohibited-inference safeguard is a prompt string only, with no output validation, while the trait schema stores race proxies (`complexion_texture`, `eye_set_depth_and_color`) | HIGH |
| 5 | Erasure incomplete + retention indefinite — "Clear History" leaves the biometric trait cache; nothing auto-expires (GDPR Art. 17 / Art. 5(1)(e)) | HIGH |

**On the core concept:** the product is a *biometric categorisation system* (AI Act Art. 3(40)) that infers character/personality from a face. Physiognomy is scientifically baseless and historically tied to discriminatory practice. Even though the code does not *label* protected attributes, this classification triggers AI Act Art. 50(3) transparency duties and warrants a counsel opinion on whether the practice is lawful at all.

---

## 2. Kill-switch findings (AI Act Art. 5 prohibited-attribute inference)

**Verdict: the codebase does NOT currently infer prohibited attributes by design — so there is no automatic Art. 5(1)(g) non-deployability trigger.** The inference is explicitly forbidden:

- `api/generate.ts:114` — extraction prompt: *"Describe only what is visually present in the image; do not infer ethnicity, age, gender, or origin."*
- `api/generate.ts:234` — lifeMap system prompt: *"…avoiding any prohibited inferences."*
- `api/generate.ts:505` — careerResonance system prompt: *"…avoid medical or demographic claims."*
- `lib/legalPages.tsx:69` — *"…[we do not] attempt to infer or label sensitive attributes such as race or ethnicity, religion, health status, disability, sexual orientation, political opinions or alleged criminal history from your face."* (mirrored in Terms `:167` and Trust Center `:297`.)

**However, the safeguard is hollow. This stays on the watch-list as a HIGH residual:**

1. **Prompt-only, unenforced.** There is **no** post-generation output filter validating that readings contain no prohibited inference (grep for any validation of model output returns nothing). The entire Art. 5 protection rests on a single instruction sentence the model may ignore or regress on.
2. **Race-proxy descriptors are collected and fed into the inference engine.** `types.ts:75` `eye_set_depth_and_color` and `types.ts:78` `complexion_texture` (skin tone) are textbook proxies for race/ethnicity. Feeding them into a "character" model is de-facto biometric categorisation correlated with protected traits — even with no explicit label.
3. **The extraction ban list is narrower than the law.** `api/generate.ts:114` bans only *ethnicity, age, gender, origin*. It omits religion, health, disability, sexual orientation, and political opinion — the rest of the Art. 5(1)(g) list. Those appear only in non-binding legal copy, never in the model instruction.
4. **No emotion-recognition Art. 5(1)(f) trigger** — "Emotional Stability" (`types.ts:13`) is a personality trait, not real-time facial-expression emotion detection, and workplace/education use is contractually forbidden (`lib/legalPages.tsx:166`). PASS, but see Art. 50(3) below.

**Conclusion:** not an automatic kill-switch today, but one prompt regression (or one model that ignores the instruction) away from a prohibited practice. Treat #1 and #2 as must-fix before EU launch, and obtain a counsel opinion on the legality of physiognomy-based categorisation itself.

---

## 3. Findings table

Status: PASS / FAIL / PARTIAL / MISSING / N-A. Severity: BLOCKER / HIGH / MEDIUM / LOW.

### 3.1 EU AI Act (Reg. 2024/1689) — highest priority

| Requirement | Status | Severity | Evidence (file:line) | Remediation |
|---|---|---|---|---|
| Art. 5 — no prohibited-attribute inference (output/prompt/schema) | PARTIAL | HIGH | Banned `api/generate.ts:114,234,505`; legal copy `legalPages.tsx:69`. BUT proxy traits `types.ts:75,78`; **no** output validation anywhere | Add runtime output filter; drop/neutralise complexion & eye-colour fields; widen ban to full Art. 5(1)(g) list |
| Art. 5 — context (workplace/education emotion recognition) | PASS (N-A) | LOW | Personality trait only `types.ts:13`; HR/education use forbidden `legalPages.tsx:166`; Terms §4 `:166` | Maintain prohibition; police marketing copy |
| Art. 50(3) — biometric-categorisation transparency *before* exposure | FAIL | HIGH | Disclosure is optional/post-hoc: About modal + Trust Center `legalPages.tsx:279-301`; capture flow `App.tsx:242→246` shows no pre-use notice | Mandatory pre-capture notice: "you are interacting with an AI biometric face-analysis system" |
| Art. 50 — risk framing (entertainment vs assessment/diagnosis) | PARTIAL | MEDIUM | Disclaimers present (`translations.ts` `aboutDisclaimerBody`; `legalPages.tsx:144`; `README.md:5`) **vs** "mystical, personal and believable" `api/generate.ts:261-262`, "interpreter of human character and destiny" `:249`, per-feature confidence 0-100 `types.ts:155`, "reveal a single, difficult truth" `:559` | Remove accuracy/destiny/confidence-score language or relabel strictly as novelty |

### 3.2 GDPR (Reg. 2016/679)

| Requirement | Status | Severity | Evidence (file:line) | Remediation |
|---|---|---|---|---|
| Art. 9 — explicit, granular opt-in consent **before** image upload | FAIL | **BLOCKER** | No gate: `App.tsx:242` `handleStartScan`→camera; `App.tsx:301,310` `handleCapture`→`getOrCreateFaceSnapshot` upload; upload path `App.tsx:724` `onUploadPhoto={handleCapture}`. Consent only *inferred* `legalPages.tsx:30,64` | Un-ticked, separate biometric-consent modal gating camera + upload |
| Art. 5(1)(c)/(e) — minimisation & retention | FAIL | HIGH | Indefinite localStorage: image `App.tsx:325`, traits `geminiService.ts:92`; "We do not automatically expire these entries yet" `legalPages.tsx:94`, "no automatic expiry" `:97` | Add TTL/auto-expiry; store fewer fields |
| Art. 17 — working erasure path | PARTIAL | HIGH | "Clear History" = `localStorage.removeItem('alferasaHistory')` only `HistoryView.tsx:29` — leaves trait cache `alferasaFaceSnapshots_v1`; cannot delete server/Gemini logs `legalPages.tsx:108` | Full-wipe incl. snapshot cache; document Gemini-log deletion route |
| Art. 13/14 — notice (biometrics, retention, recipients, transfers) | PARTIAL | MEDIUM | Policy exists `legalPages.tsx:7-113` (controller `:14`, recipients `:33-35`, transfers `:37`); but it is a footer link, **not** presented at collection; no concrete retention period | Surface at point of collection; add concrete retention periods + linked Google policy |
| Art. 22 — automated decisions w/ legal/significant effect | PASS (caveat) | LOW | Disclaimed entertainment; HR/hiring/credit use forbidden `legalPages.tsx:148,166`; Terms §3 `:144` | Keep prohibition; never wire to decisioning |
| Art. 35 — DPIA exists | MISSING | **BLOCKER** | No DPIA in repo. `docs/al-ferasa-technical-and-legal-overview.md` is an overview (no necessity/proportionality/risk-mitigation assessment), **not** a DPIA | Commission DPIA before EU launch (legal task) |
| Art. 27 — EU representative | N-A | LOW | Controller QByte IT SRL is EU-based (Romania) `legalPages.tsx:14`; Art. 27 applies to non-EU controllers | None; assess Art. 37 DPO duty given scale of special-category processing |
| Art. 44+ — international transfer mechanism | PARTIAL | HIGH | Image → Google (US) `api/generate.ts:108,122`; only generic SCC mention `legalPages.tsx:37`; no DPA link / DPF reliance named | Name transfer tool (Google DPA + EU-US DPF/SCCs); link evidence |

### 3.3 US biometric law

| Requirement | Status | Severity | Evidence (file:line) | Remediation |
|---|---|---|---|---|
| Illinois BIPA — written consent + retention/destruction schedule **before** capture; geo-fence if absent | MISSING | **BLOCKER** | No BIPA/Illinois/geofence/jurisdiction references in code (grep: 0 hits except Romania governing law `legalPages.tsx:224`); 18+ Terms clause `:132` but no age gate implemented | Geo-fence IL **or** add BIPA-compliant written consent + published ≤3-yr destruction schedule; add a real age gate |
| Texas CUBI / Washington HB1493 — consent | MISSING | HIGH | No US-state consent handling found | Add notice/consent or geo-restrict |
| CCPA/CPRA — biometrics as sensitive PI; opt-out + disclosure | MISSING | HIGH | No "Limit the Use of My Sensitive PI" / Do-Not-Sell / CA notice in code or `legalPages.tsx` | Add CPRA sensitive-PI disclosure + opt-out control |

### 3.4 Other jurisdictions

| Requirement | Status | Severity | Evidence (file:line) | Remediation |
|---|---|---|---|---|
| UK GDPR / DPA 2018 | FAIL | HIGH | Same Art. 9 inferred-consent gap (`App.tsx:242,310`); no UK-specific notice | EU consent fix also covers UK |
| Brazil LGPD (biometrics = sensitive) | MISSING | MEDIUM | No LGPD reference / consent path | Add if serving BR |
| China PIPL (separate consent + localisation) | MISSING | LOW (practically N-A) | Sends to Google (unreachable in CN); no data localisation | Geo-restrict CN |
| Canada PIPEDA (meaningful consent) | FAIL | MEDIUM | Same inferred-consent gap | EU consent fix covers CA |

### 3.5 Security & standards (ISO posture)

| Requirement | Status | Severity | Evidence (file:line) | Remediation |
|---|---|---|---|---|
| Secrets not hardcoded; key server-side only (ISO 27001) | PASS | LOW | `API_KEY` via `process.env` `api/generate.ts:39`; `.env*` gitignored `.gitignore`; no hardcoded secrets found | Maintain |
| Encryption in transit (ISO 27001 / GDPR Art. 32) | PASS | LOW | HSTS 2yr `vercel.json:7`; strict enforced CSP `:14`; nosniff/X-Frame-DENY/Referrer `:8-10` | Maintain; re-verify CSP on preview after changes |
| Encryption at rest / ISO 24745 template protection | FAIL | MEDIUM | Biometric traits + base64 image stored plaintext in localStorage (`geminiService.ts:92`, `App.tsx:325`); no template protection | Encrypt or minimise on-device storage |
| Logging hygiene — no biometric/PII in logs | PARTIAL | MEDIUM | `api/generate.ts:129` and `:63` log raw `responseText` (= `FaceTraits` JSON, biometric-derived) to server logs; generic handler `:924` logs name/message only (OK); the **image** is never logged (good) | Redact `responseText`; log error type/code only |
| Rate-limiter client ID = personal data | PARTIAL | MEDIUM | Raw IP: `api/generate.ts:845-847` `getClientId` → `_ratelimit.ts:51` Upstash, unhashed (prefix `alferasa:rl` `:22`) | Hash IP with a server-side salt before use |
| ISO 27701 / 42001 readiness (PIMS/AIMS docs) | MISSING | MEDIUM | No privacy/AI management-system docs; only partial Trust Center `legalPages.tsx:259-326` | Scope PIMS/AIMS (governance task) |

### 3.6 Documentation accuracy (GDPR Art. 30 — records must be accurate)

| Item | Status | Severity | Evidence (file:line) | Remediation |
|---|---|---|---|---|
| In-repo processing record names the wrong model | FAIL | LOW | `docs/al-ferasa-technical-and-legal-overview.md:5,29,49` says "Gemini 2.5 Pro/Flash"; live code uses `gemini-3-flash-preview` `api/generate.ts:122` (+ all other calls) | Correct the overview/processing record |

---

## 4. Remediation backlog (ordered by severity)

**BLOCKER — do before any EU/US launch**

1. **Pre-capture consent gate.** Add an un-ticked, granular consent modal (separate biometric-processing consent, not bundled) that gates both the camera flow (`App.tsx:242,301,310`) and the upload path (`App.tsx:724`). Persist consent state; allow withdrawal.
2. **DPIA** (GDPR Art. 35) — *legal/non-code*; scope only (see §5).
3. **BIPA**: geo-fence Illinois **or** implement written consent + a published retention/destruction schedule; add a working **age gate** to back the 18+ Terms clause (`legalPages.tsx:132`).

**HIGH**

4. **Runtime output validation** that rejects/regenerates any reading mentioning a prohibited attribute; widen the `api/generate.ts:114` ban to the full Art. 5(1)(g) set (religion, health, disability, sexual orientation, political opinion).
5. **Remove/neutralise ethnicity-proxy traits** `complexion_texture` and `eye_set_depth_and_color` (`types.ts:75,78`), or document a justification reviewed by counsel.
6. **Complete erasure + retention limits.** Extend "Clear History" (`HistoryView.tsx:29`) to also clear `alferasaFaceSnapshots_v1`; add a TTL/auto-expiry for `alferasaHistory` (`App.tsx:325`) and the trait cache (`geminiService.ts:92`).
7. **Art. 50(3) mandatory pre-use transparency** notice (biometric categorisation system) shown before processing.
8. **Document the transfer mechanism** for Google (Gemini): name Google's DPA + EU-US DPF/SCCs and link evidence (`legalPages.tsx:37`).
9. **CCPA/CPRA** sensitive-PI disclosure + opt-out control.

**MEDIUM**

10. **Redact `responseText`** in server error logs (`api/generate.ts:129,63`); keep only error type/code.
11. **Hash the rate-limiter IP** with a server salt (`api/generate.ts:845`, `_ratelimit.ts:51`).
12. **Strip accuracy/destiny/confidence-score language** from prompts (`api/generate.ts:249,261-262`; `types.ts:155`) or relabel the app as novelty/entertainment throughout.
13. **Fix the stale model reference** in `docs/al-ferasa-technical-and-legal-overview.md:5,29,49`.
14. **Encrypt or minimise** on-device biometric storage (ISO 24745).

---

## 5. Compliance gaps requiring legal / non-code action

These cannot be closed in code and require qualified privacy/AI counsel:

- **DPIA** (GDPR Art. 35) — mandatory for large-scale special-category/biometric processing; must assess necessity, proportionality, risks, and mitigations. Not present in the repo.
- **AI Act classification & legality opinion** — confirm the system's status as a *biometric categorisation system* (Art. 3(40)) and obtain a counsel view on whether physiognomy-based character inference is lawful at all, plus the Art. 50(3) transparency design.
- **ToS / Privacy Policy rewrite** — granular consent record-keeping, concrete retention periods, transfer-mechanism evidence, and US-state notices (currently `legalPages.tsx` relies on inferred consent and a generic SCC mention).
- **BIPA program** — written-consent policy and a published retention/destruction schedule (a legal document, separate from the in-app gate).
- **Records of Processing (Art. 30)** and an assessment of whether a **DPO** is required (Art. 37) given the scale of special-category processing.
- **Data Processing Agreements** — verify executed DPAs with Google (Gemini) and Upstash (rate limiter stores IP-derived keys).

---

*Prepared as a point-in-time technical audit of the repository at the audited commit. Re-audit after remediation and verify CSP/headers on a Vercel preview (zero console violations) before relying on production.*
