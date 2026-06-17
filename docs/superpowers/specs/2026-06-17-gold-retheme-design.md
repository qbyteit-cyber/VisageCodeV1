# Finish the Gold Retheme — Design Spec

- **Date:** 2026-06-17
- **Status:** Approved (brainstorm complete; ready for implementation plan)
- **Scope:** Color/theme. No copy or logic changes. Includes two side-stripe→card shape fixes
  (§5.9) and a heading-fill fix so coral danger headings render (§5.10).
- **Branch context:** current `claude/docs-gemini-backend`; implementation will branch fresh from `main`.

## 1. Problem

The Obsidian-Mirror gold retheme reached the global tokens (`index.html`) and the
Welcome/Report shells, but **not the modal interiors and badges**. Off-brand colors —
indigo, violet, neon-magenta, mint-green, a second gold, and an off-ramp gray — still
leak through, breaking **The One Metal Rule** (gold is the only decorative accent; coral
is the only sanctioned non-gold, danger-only). The leak is documented in the 2026-06-16
design critique (`.impeccable/critique/2026-06-16T16-23-22Z__app-tsx.md`, P1 issue #64)
and was re-verified against current `HEAD` on 2026-06-17 — every cited site is still live.

Root cause: off-brand values are **hardcoded at each site** with no semantic name, so the
One Metal Rule is aspirational, not enforceable. A future contributor reaching for "a
green for success" has nothing in code stopping them.

## 2. Goals / Non-goals

**Goals**
- Zero off-brand decorative hues in the app. After this change, on-screen color = gold ramp
  + obsidian ramp + coral (danger only).
- Encode the fixes as **semantic CSS custom properties** so the rule is enforceable and
  future surfaces inherit it.
- Preserve each reading persona's distinct feel using the gold system only (no second hue).

**Non-goals (explicitly out of scope for this pass)**
- The other critique findings already addressed by prior merges (a11y/focus, reduced-motion,
  consent/backend copy) — done in `c36db919` and the docs-Gemini commits.
- Results-screen choice-overload / hierarchy redesign (critique P1 #78) — separate effort.
- The dead signature shader, empty brand-identity files, native `confirm()`/`alert()` — separate.
- Adding `maxOutputTokens`, any API/model changes.

## 3. Locked decisions

| # | Decision | Choice | Rationale |
|---|----------|--------|-----------|
| **B** | How "positive / up / good" reads without green | **Gold-soft for positive; muted-neutral for "down/low"; coral reserved strictly for danger** | A personality score ticking down is not an *alarm* — making it coral would cheapen coral's meaning everywhere. Keeps a readable scale (gold-soft → gold → neutral). |
| **2** | Inner Command ("Blunt Master") shell register | **Austere decree** — near-black monolithic ground, one crisp gold hairline (no halo), heading struck in **solid gold** with wide tracking | The Blunt Master *should* feel different from the Wise-Guide modals; austerity earns that within One-Metal, where indigo was a cheat. |
| **3** | How to encode the fixes | **Semantic token layer** in `index.html :root` | Matches the existing centralized-token discipline; makes One-Metal enforceable in code, not just docs. |
| **A** | `.advice-text` coral (advice, not danger) | **Recolor to a gold callout** | Coral must mean danger only; advice copy is instructional. |
| **B′** | `.advice-text` side-stripe (`border-left:3px`) | **Convert to a full-bordered card** | Side-stripes are a shared shape ban in `DESIGN.md`. |
| **C** | `.ic-mandate` gold decree side-stripe | **Also convert to a full-bordered card** | Full shape consistency — no `border-left` accent stripes remain anywhere. Keep the decree's emphasis via a stronger full gold border + tint. |

## 4. The token contract (new vars in `index.html` `:root`)

Add to the existing `:root` block in the inline `<style>` of `index.html` (alongside the
current gold/obsidian tokens). **These live in the `<style>` block, not the importmap, so
the CSP `sha256` hash and jsPDF SRI are untouched — no CSP/SRI recompute needed.**

```css
/* ── Semantic accents — make The One Metal Rule enforceable ───────────── */
/* Positive / refined / improved / "good"  (replaces mint-green #7fd18c) */
--accent-positive:        var(--gold-soft);
--accent-positive-bg:     rgba(217, 178, 95, 0.16);
--accent-positive-border: rgba(217, 178, 95, 0.50);

/* Decline / "down"  — muted, NOT alarming (Decision B). #a79e8c == --color-text-dimmer */
--delta-down:        var(--color-text-dimmer);
--delta-down-bg:     rgba(167, 158, 140, 0.14);
--delta-down-border: rgba(167, 158, 140, 0.40);

/* Month-guide mood scale: gold luminance ladder + neutral floor */
--mood-high: var(--gold-soft);
--mood-mid:  var(--gold);
--mood-low:  var(--color-text-dimmer);

/* Modal shells */
--modal-bg:             rgba(8, 12, 24, 0.92);   /* obsidian — replaces violet rgba(25,18,51,…) */
--modal-bg-command:     radial-gradient(ellipse at top, #0b0d16 0%, var(--bg-body) 75%);
--modal-border-command: rgba(217, 178, 95, 0.50);

/* coral (#f87171) is unchanged but is now DANGER-ONLY: errors + destructive actions */
```

### 4.1 Heading fill utility (`.heading-plain`)

The global `h1–h6` rule (`index.html:70-80`) forces `-webkit-text-fill-color: transparent`
+ a gold gradient on **every** heading. A scoped `color:` does **not** override the fill,
so any heading meant to be a flat color (Inner Command's solid struck gold; the coral
error headings) currently renders the gilded gold gradient instead. Add a utility right
after that rule:

```css
/* Lets a scoped solid color survive the global gilded-gradient h1–h6 rule. */
.heading-plain { background: none; -webkit-text-fill-color: currentColor; }
```

This is required for Decision 2 (§5.1) and is reused by the danger-heading fix (§5.10).

## 5. The recolor sweep (site-by-site)

Line numbers verified at 2026-06-17 `HEAD`; treat as guides — match on the selector/value.

### 5.1 Indigo → austere gold (Inner Command shell) — `components/InnerCommandModal.tsx`
- `:129` `background: radial-gradient(ellipse at top, #1e1b4b 0%, var(--color-bg) 70%)` → `background: var(--modal-bg-command)`
- `:130` `border: 1px solid rgba(99,102,241,0.3)` → `border: 1px solid var(--modal-border-command)`
- `:144` `border-bottom: 1px solid rgba(99,102,241,0.3)` → `border-bottom: 1px solid var(--modal-border-command)`
- `:148` `color: #a5b4fc` → `color: var(--gold)` **and** add the `.heading-plain` reset to the
  `.modal-header-command h2` rule (`background: none; -webkit-text-fill-color: currentColor;`) so the
  solid struck gold actually renders instead of the inherited gilded gradient. (Scoping the reset to the
  rule avoids editing the `h2` JSX; either works.)
- `:147-151` header `h2`: add `letter-spacing: 0.22em` and `text-shadow: 0 2px 4px rgba(0,0,0,0.7)`; **remove** the indigo `text-shadow: 0 0 10px rgba(99,102,241,0.5)` (`:149`)

### 5.2 Violet modal backgrounds → obsidian (`rgba(25,18,51,…)` → `var(--modal-bg)`)
- `components/AboutModal.tsx:31` (`0.6`)
- `components/CareerReadingModal.tsx:151` (`0.6`)
- `components/ConsentModal.tsx:54` (`0.85`)
- `components/FullReadingModal.tsx:282` (`0.6`)

All four collapse to `background: var(--modal-bg)`; existing borders/blur unchanged.

### 5.3 Neon-magenta career badge → gold — `components/ReportView.css` `.match-badge`
- `:319` `radial-gradient(circle at 0 0, rgba(255,122,217,0.24), rgba(11,8,40,0.98))`
  → `radial-gradient(circle at 0 0, rgba(217,178,95,0.24), var(--card-glass-strong))`
- `:325` `box-shadow: 0 0 14px rgba(255,122,217,0.5)` → `box-shadow: 0 0 14px rgba(217,178,95,0.45)`

### 5.4 Green "positive" → `--accent-positive` family
- `components/ReportView.css`
  - `.pc-refined-badge` `:727` color `#7fd18c` → `var(--accent-positive)`; `:728` bg → `var(--accent-positive-bg)`; `:729` border → `var(--accent-positive-border)`
  - `.pc-refined-dot` `:735` color → `var(--accent-positive)`
  - `.pc-delta-up` `:770` bg → `var(--accent-positive-bg)`; `:771` color → `var(--accent-positive)`; `:772` border → `var(--accent-positive-border)`
- `components/InfoTooltip.css`
  - `.tooltip-refined` `:67` color `#7fd18c` → `var(--accent-positive)`
- `components/HarshTruthModal.tsx`
  - `.mg-label.mg-reward` `:411` → `var(--accent-positive)`
  - `.mg-badge-done` `:452` bg → `var(--accent-positive-bg)`; `:453` color → `var(--accent-positive)`; `:454` border → `var(--accent-positive-border)`
  - `.month-guide-allcomplete` `:503` → `var(--accent-positive)`
  - confetti particle `:1020` `'#7fd18c'` → `'var(--gold-soft)'` (literal in JS — use the resolved value `#ecd7a4` if a CSS var won't resolve in the particle context; verify at implementation)

### 5.5 Mood scale — `components/HarshTruthModal.tsx`
- `.mg-node-mood-high` `:755` `#7fd18c` → `var(--mood-high)`
- `.mg-node-mood-mid` `:756` `var(--gold)` → `var(--mood-mid)` (semantic rename; same value)
- `.mg-node-mood-low` `:757` `#f87171` → `var(--mood-low)` (coral → neutral, Decision B)

### 5.6 Coral "down" → muted neutral (Decision B) — `components/ReportView.css` `.pc-delta-down`
- `:774` bg `rgba(248,113,113,0.16)` → `var(--delta-down-bg)`
- `:775` color `#f87171` → `var(--delta-down)`
- `:776` border `rgba(248,113,113,0.45)` → `var(--delta-down-border)`

### 5.7 Second gold → brand gold — `components/ReportView.css` (`.chip-skill`, `.chip-job`)
- `:308,309,313,314` `rgb(212,175,55)` → `rgb(217,178,95)` (or the matching gold-token alpha values: `var(--chip-bg)` / `var(--chip-border)` where they line up)

### 5.8 Off-ramp gray → text token (`#e0e0e0` → `var(--color-text)`)
- `components/ReportView.css:642`
- `components/DeveloperDocsModal.tsx:173`

### 5.9 Side-stripe → full-bordered card (shape fix; Decisions A / B′ / C)
- **`.advice-text`** — `components/HarshTruthModal.tsx:276-281`
  `background: rgba(248,113,113,0.1); border-left: 3px solid #f87171; border-radius: 0 .5rem .5rem 0`
  → `background: var(--chip-bg); border: 1px solid var(--border-subtle); border-radius: .5rem`
  (gold callout, full border, full radius)
- **`.ic-mandate`** — `components/InnerCommandModal.tsx:209-215`
  `border-left: 3px solid var(--accent-primary); background: linear-gradient(90deg, rgba(217,178,95,0.09), transparent 75%); border-radius: 0 .5rem .5rem 0`
  → `border: 1px solid var(--border-strong); background: linear-gradient(135deg, rgba(217,178,95,0.10), transparent 70%); border-radius: var(--radius-lg)`
  (keep the decree's emphasis via a stronger full gold border + tint, all-corner radius)

### 5.10 Danger-heading fill fix (so coral actually renders)

The two error headings set inline `color:'#F87171'` but render the global gilded **gold**
gradient (the `-webkit-text-fill-color: transparent` override) — danger reads as celebration.
Apply the `.heading-plain` utility (§4.1) so coral survives:
- `App.tsx:851` — add `className="heading-plain"` to the error `<h2>` (keep inline `color:'#F87171'`).
- `components/CameraScan.tsx:236` — add `className="heading-plain"` to the camera-error `<h2>`.

This is a small, justified widening of scope: the fill-override utility is being added for
Decision 2 regardless, and these headings are the highest-stakes "coral = danger only" surface.
(The loading heading at `App.tsx:765` intentionally uses gold and is left as-is.)

## 6. Coral audit (what stays coral)

After this pass, coral (`#f87171`) appears **only** where it means danger/destructive, and
it now **renders** coral (not gradient gold) everywhere it appears:
`.btn-danger-outline` (Harsh Truth / Clear History, `index.html`) and the two error headings
(`App.tsx:851`, `CameraScan.tsx:236`, fixed in §5.10 and §4.1). Everything previously
coral-for-decoration (delta-down, mood-low, advice-text) is recolored above.

## 7. Validation

1. `npm run build` — must pass (esbuild; catches TS errors, though it does **not** typecheck).
2. `npx tsc --noEmit` — real typecheck (per the project note that `build` skips it). Most
   edits are inside TSX `<style>{\`…\`}</style>` template literals (pure strings) or plain
   `.css`, so the type surface is ~nil — but run it to be sure.
3. `npm run dev` manual pass: open each touched surface — Inner Command modal, About,
   Career, Consent, Full Reading, the career match-badge, the Personality "refined"
   badge + delta up/down chips, the month-guide mood nodes + done/all-complete states,
   the Harsh Truth advice card, the info tooltip. Confirm: no off-brand hue visible,
   **browser console shows zero CSP violations**, down-states read muted (not red),
   Inner Command reads austere/engraved (solid gold heading, not gilded gradient).
   Also trigger an error state (e.g. deny the camera) and confirm the error/camera-error
   **heading now renders coral, not gold** (§5.10).
4. `grep` gate (must return zero in `components/**` and `index.html`, excluding `dist/`):
   `#7fd18c`, `255, 122, 217`, `#1e1b4b`, `99, 102, 241`, `#a5b4fc`, `25, 18, 51`,
   `212, 175, 55`, `#e0e0e0`.

## 8. Risks

- **Confetti particle color (5.4, `:1020`)** is a JS string literal, not CSS — a CSS
  `var()` may not resolve in that context. Use the resolved hex `#ecd7a4` if so; verify.
- **`--modal-bg` opacity** (0.92) is slightly more opaque than the old Consent value
  (0.85). Intentional (legibility); confirm the consent modal still reads as glass over
  the blurred overlay.
- Line numbers will drift as edits are applied top-to-bottom in a file; match on
  selector/value, not line number.

## 9. Done criteria

- All §5 sites recolored to tokens; §4 tokens added to `index.html`.
- §7 grep gate returns zero; build + tsc clean; dev pass shows zero CSP violations and no
  off-brand hue.
- `CLAUDE.md` "Security headers / CSP" note unaffected (verified: no importmap/script change).
- Keep `DESIGN.md` / `.impeccable/design.json` in sync if any token *names* are referenced there.
