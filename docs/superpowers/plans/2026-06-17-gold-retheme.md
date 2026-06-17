# Finish the Gold Retheme — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Recolor every remaining off-brand color leak in the app to a new gold/obsidian semantic-token layer, so the One Metal Rule holds in code.

**Architecture:** Add named CSS custom properties to `index.html :root` (Task 1), then sweep each component, replacing hardcoded off-brand values with those tokens (Tasks 2–7). Two `border-left` side-stripes become full-bordered cards; a `.heading-plain` utility fixes headings that the global gilded-gradient rule was painting gold (including danger headings that must read coral). Final whole-repo verification in Task 8.

**Tech Stack:** React 19 SPA, Vite, TypeScript, plain CSS + CSS-in-template-literal (`<style>{\`…\`}</style>` inside `.tsx`). No CSS framework. No test runner.

**Spec:** `docs/superpowers/specs/2026-06-17-gold-retheme-design.md` (approved 2026-06-17).

## Global Constraints

- **The One Metal Rule:** gold is the only decorative accent. Coral (`#f87171`) is the only sanctioned non-gold color, **danger-only** (errors, destructive actions). No other hue may appear after this work.
- **No test/lint/format scripts exist.** Validate with `npm run build` (compile gate; also processes CSS) and `npx tsc --noEmit` (real typecheck — `build` skips types). The per-task "test" is a **`git grep` assertion**: target value present before the edit, absent after.
- **Do NOT touch the `<script type="importmap">` in `index.html`.** All token additions go in the inline `<style>` block. Editing the importmap would invalidate the CSP `sha256` hash; editing `<style>` does not. Likewise do not touch the jsPDF `<script>` SRI.
- **Match on selector/value, not line number.** Line numbers in this plan are 2026-06-17 `HEAD` snapshots and will drift as edits land top-to-bottom in a file.
- **`@` import alias resolves to the project root**, not `src/` (flat layout, no `src/`).
- Token values are exact — copy them verbatim. `#a79e8c` == `var(--color-text-dimmer)`; `rgb(167,158,140)` is its rgb form.

## Setup (before Task 1)

Create a dedicated branch for the work (the using-git-worktrees / execution skill may do this for you):

```bash
git switch -c claude/gold-retheme
```

All task commits land on this branch. The spec commit (`8614c940`) is already an ancestor.

---

### Task 1: Semantic token layer + heading-fill utility

**Files:**
- Modify: `index.html` (inline `<style>` `:root` block, ~`:11-39`; and after the `h1–h6` rule, ~`:70-80`)

**Interfaces:**
- Consumes: nothing (foundation task).
- Produces — CSS custom properties available app-wide, and one utility class:
  - `--accent-positive`, `--accent-positive-bg`, `--accent-positive-border`
  - `--delta-down`, `--delta-down-bg`, `--delta-down-border`
  - `--mood-high`, `--mood-mid`, `--mood-low`
  - `--modal-bg`, `--modal-bg-command`, `--modal-border-command`
  - `.heading-plain { background: none; -webkit-text-fill-color: currentColor; }`

- [ ] **Step 1: Confirm the `:root` block exists and tokens are absent (red)**

```bash
git grep -nF "--accent-neon-blue" -- index.html   # anchor: end of current token list
git grep -nF "--accent-positive" -- index.html     # expect: NO output (not added yet)
```
Expected: first prints a line near `:30`; second prints nothing.

- [ ] **Step 2: Add the token block inside `:root`**

In `index.html`, immediately after the existing `--chip-border: …;` line in `:root` (just before `--radius-lg`), insert:

```css
        /* ── Semantic accents — make The One Metal Rule enforceable ── */
        /* Positive / refined / improved / "good"  (replaces mint-green #7fd18c) */
        --accent-positive: var(--gold-soft);
        --accent-positive-bg: rgba(217, 178, 95, 0.16);
        --accent-positive-border: rgba(217, 178, 95, 0.5);
        /* Decline / "down" — muted, NOT alarming (coral stays danger-only) */
        --delta-down: var(--color-text-dimmer);
        --delta-down-bg: rgba(167, 158, 140, 0.14);
        --delta-down-border: rgba(167, 158, 140, 0.4);
        /* Month-guide mood scale: gold luminance ladder + neutral floor */
        --mood-high: var(--gold-soft);
        --mood-mid: var(--gold);
        --mood-low: var(--color-text-dimmer);
        /* Modal shells */
        --modal-bg: rgba(8, 12, 24, 0.92);
        --modal-bg-command: radial-gradient(ellipse at top, #0b0d16 0%, var(--bg-body) 75%);
        --modal-border-command: rgba(217, 178, 95, 0.5);
```

- [ ] **Step 3: Add the `.heading-plain` utility after the `h1–h6` rule**

In `index.html`, immediately after the closing `}` of the `h1, h2, h3, h4, h5, h6 { … }` rule (the one containing `-webkit-text-fill-color: transparent;`), insert:

```css
      /* Lets a scoped solid color survive the global gilded-gradient h1–h6 rule. */
      .heading-plain { background: none; -webkit-text-fill-color: currentColor; }
```

- [ ] **Step 4: Confirm tokens + utility present (green)**

```bash
git grep -nF -e "--accent-positive:" -e "--modal-bg-command:" -e ".heading-plain" -- index.html
```
Expected: three matches.

- [ ] **Step 5: Build to confirm nothing broke**

Run: `npm run build`
Expected: build completes, no errors. (The importmap and jsPDF script are untouched, so CSP/SRI are unaffected.)

- [ ] **Step 6: Commit**

```bash
git add index.html
git commit -m "$(printf 'feat(theme): add semantic gold/obsidian token layer + heading-plain util\n\nNew CSS vars (--accent-positive*, --delta-down*, --mood-*, --modal-bg*) and\na .heading-plain reset, consumed by the recolor sweep that follows.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>')"
```

---

### Task 2: Inner Command modal — austere gold shell + mandate card

**Files:**
- Modify: `components/InnerCommandModal.tsx` (`<style>` literal: `.modal-content-command` ~`:128-135`, `.modal-header-command` border ~`:144`, `.modal-header-command h2` ~`:147-151`, `.ic-mandate` ~`:209-215`)

**Interfaces:**
- Consumes: `--modal-bg-command`, `--modal-border-command`, `--gold`, `--border-strong`, `--radius-lg` (Task 1 + existing tokens).
- Produces: nothing other tasks depend on.

- [ ] **Step 1: Confirm indigo is present (red)**

```bash
git grep -nF -e "#1e1b4b" -e "99, 102, 241" -e "#a5b4fc" -- components/InnerCommandModal.tsx
```
Expected: matches at the shell bg, two borders, the glow, and the heading color.

- [ ] **Step 2: Recolor the shell ground + border**

Change `.modal-content-command`:
```css
/* from */ background: radial-gradient(ellipse at top, #1e1b4b 0%, var(--color-bg) 70%);
/* to   */ background: var(--modal-bg-command);
```
```css
/* from */ border: 1px solid rgba(99, 102, 241, 0.3);
/* to   */ border: 1px solid var(--modal-border-command);
```
Change `.modal-header-command`:
```css
/* from */ border-bottom: 1px solid rgba(99, 102, 241, 0.3);
/* to   */ border-bottom: 1px solid var(--modal-border-command);
```

- [ ] **Step 3: Make the heading solid struck gold (austere)**

Replace the whole `.modal-header-command h2 { … }` rule:
```css
        .modal-header-command h2 {
            color: var(--gold);
            background: none;
            -webkit-text-fill-color: currentColor;
            letter-spacing: 0.22em;
            text-shadow: 0 2px 4px rgba(0, 0, 0, 0.7);
            margin: 0;
        }
```
(This drops `color:#a5b4fc` and the indigo `text-shadow: 0 0 10px rgba(99,102,241,0.5)`, and adds the fill reset so solid gold renders over the global gradient.)

- [ ] **Step 4: Convert the mandate side-stripe to a full-bordered card**

Replace the `.ic-mandate { … }` rule's first three declarations:
```css
        .ic-mandate {
          border: 1px solid var(--border-strong);
          padding: 0.9rem 1.1rem;
          background: linear-gradient(135deg, rgba(217, 178, 95, 0.10), transparent 70%);
          border-radius: var(--radius-lg);
          margin-top: 1.8rem;
        }
```
(Was `border-left: 3px solid var(--accent-primary)`, asymmetric padding, `border-radius: 0 0.5rem 0.5rem 0`.)

- [ ] **Step 5: Confirm indigo is gone (green)**

```bash
git grep -nF -e "#1e1b4b" -e "99, 102, 241" -e "#a5b4fc" -- components/InnerCommandModal.tsx
```
Expected: NO output.

- [ ] **Step 6: Build**

Run: `npm run build`
Expected: completes without errors (catches any template-literal syntax slip).

- [ ] **Step 7: Commit**

```bash
git add components/InnerCommandModal.tsx
git commit -m "$(printf 'feat(theme): austere gold shell for Inner Command modal\n\nIndigo shell -> obsidian decree ground, struck-solid-gold heading (heading\nfill reset), mandate side-stripe -> full-bordered card.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>')"
```

---

### Task 3: Violet modal backgrounds → obsidian

**Files:**
- Modify: `components/AboutModal.tsx:31`, `components/CareerReadingModal.tsx:151`, `components/ConsentModal.tsx:54`, `components/FullReadingModal.tsx:282`

**Interfaces:**
- Consumes: `--modal-bg` (Task 1).
- Produces: nothing other tasks depend on.

- [ ] **Step 1: Confirm violet is present (red)**

```bash
git grep -nF "25, 18, 51" -- components/AboutModal.tsx components/CareerReadingModal.tsx components/ConsentModal.tsx components/FullReadingModal.tsx
```
Expected: four matches (`0.6`, `0.6`, `0.85`, `0.6`).

- [ ] **Step 2: Replace each background value**

In all four files, change the modal-panel `background`:
```css
/* AboutModal.tsx:31         */ background: rgba(25, 18, 51, 0.6);  → background: var(--modal-bg);
/* CareerReadingModal.tsx:151*/ background: rgba(25, 18, 51, 0.6);  → background: var(--modal-bg);
/* ConsentModal.tsx:54       */ background: rgba(25, 18, 51, 0.85); → background: var(--modal-bg);
/* FullReadingModal.tsx:282  */ background: rgba(25, 18, 51, 0.6);  → background: var(--modal-bg);
```
Leave the neighboring `border`/`border-radius`/blur declarations unchanged.

- [ ] **Step 3: Confirm violet is gone (green)**

```bash
git grep -nF "25, 18, 51" -- components/
```
Expected: NO output.

- [ ] **Step 4: Build**

Run: `npm run build`
Expected: completes without errors.

- [ ] **Step 5: Commit**

```bash
git add components/AboutModal.tsx components/CareerReadingModal.tsx components/ConsentModal.tsx components/FullReadingModal.tsx
git commit -m "$(printf 'feat(theme): obsidian modal backgrounds (was violet)\n\nAbout / Career / Consent / FullReading panels -> var(--modal-bg).\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>')"
```

---

### Task 4: ReportView.css recolors

**Files:**
- Modify: `components/ReportView.css` — `.chip-skill`/`.chip-job` (~`:307-316`), `.match-badge` (~`:318-326`), `#e0e0e0` body (~`:642`), `.pc-refined-badge`/`.pc-refined-dot` (~`:718-739`), `.pc-delta-up` (~`:769-773`), `.pc-delta-down` (~`:774-778`)

**Interfaces:**
- Consumes: `--accent-positive`, `--accent-positive-bg`, `--accent-positive-border`, `--delta-down`, `--delta-down-bg`, `--delta-down-border`, `--card-glass-strong`, `--color-text`, `--gold` (Task 1 + existing).
- Produces: nothing other tasks depend on.

- [ ] **Step 1: Confirm off-brand values present (red)**

```bash
git grep -nF -e "255, 122, 217" -e "#7fd18c" -e "212, 175, 55" -e "#e0e0e0" -- components/ReportView.css
```
Expected: matches for magenta badge (×2), green refined/delta-up (several), second gold (×4), gray (×1).

- [ ] **Step 2: Second gold → brand gold (`.chip-skill`, `.chip-job`)**

Replace the four `212, 175, 55` occurrences with `217, 178, 95` (keep each alpha as-is):
```css
.chip-skill { background: rgba(217, 178, 95, 0.12); border-color: rgba(217, 178, 95, 0.4); }
.chip-job   { background: rgba(217, 178, 95, 0.08); border-color: rgba(217, 178, 95, 0.28); color: var(--color-text-dim); }
```

- [ ] **Step 3: Magenta career badge → gold (`.match-badge`)**

```css
/* from */ background: radial-gradient(circle at 0 0, rgba(255, 122, 217, 0.24), rgba(11, 8, 40, 0.98));
/* to   */ background: radial-gradient(circle at 0 0, rgba(217, 178, 95, 0.24), var(--card-glass-strong));
/* from */ box-shadow: 0 0 14px rgba(255, 122, 217, 0.5);
/* to   */ box-shadow: 0 0 14px rgba(217, 178, 95, 0.45);
```

- [ ] **Step 4: Green positive → token (`.pc-refined-badge`, `.pc-refined-dot`, `.pc-delta-up`)**

```css
.pc-refined-badge { color: var(--accent-positive); background: var(--accent-positive-bg); border: 1px solid var(--accent-positive-border); /* keep other props */ }
.pc-refined-dot   { color: var(--accent-positive); /* keep font-size/line-height/margin */ }
.pc-delta-up      { background: var(--accent-positive-bg); color: var(--accent-positive); border: 1px solid var(--accent-positive-border); }
```
(Replace the `#7fd18c` / `rgba(127, 209, 140, …)` values; leave layout props untouched.)

- [ ] **Step 5: Coral "down" → muted neutral (`.pc-delta-down`)**

```css
.pc-delta-down { background: var(--delta-down-bg); color: var(--delta-down); border: 1px solid var(--delta-down-border); }
```
(Was `rgba(248,113,113,0.16)` / `#f87171` / `rgba(248,113,113,0.45)`.)

- [ ] **Step 6: Off-ramp gray → text token (`:642`)**

```css
/* from */ color: #e0e0e0;
/* to   */ color: var(--color-text);
```

- [ ] **Step 7: Confirm off-brand values gone (green)**

```bash
git grep -nF -e "255, 122, 217" -e "#7fd18c" -e "212, 175, 55" -e "#e0e0e0" -e "127, 209, 140" -- components/ReportView.css
```
Expected: NO output.

- [ ] **Step 8: Build**

Run: `npm run build`
Expected: completes without errors.

- [ ] **Step 9: Commit**

```bash
git add components/ReportView.css
git commit -m "$(printf 'feat(theme): recolor ReportView to gold tokens\n\nMagenta match-badge -> gold; green refined/delta-up -> --accent-positive;\ncoral delta-down -> --delta-down neutral; second gold -> brand gold;\ngray body -> --color-text.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>')"
```

---

### Task 5: HarshTruthModal.tsx recolors + advice card

**Files:**
- Modify: `components/HarshTruthModal.tsx` — `.advice-text` (~`:276-281`), `.mg-label.mg-reward` (~`:410-412`), `.mg-badge-done` (~`:451-455`), `.month-guide-allcomplete` (~`:502-508`), mood nodes (~`:755-757`), confetti inline style (~`:1020`)

**Interfaces:**
- Consumes: `--accent-positive`, `--accent-positive-bg`, `--accent-positive-border`, `--mood-high`, `--mood-mid`, `--mood-low`, `--gold-soft`, `--chip-bg`, `--border-subtle` (Task 1 + existing).
- Produces: nothing other tasks depend on.

- [ ] **Step 1: Confirm off-brand values present (red)**

```bash
git grep -nF -e "#7fd18c" -e "248, 113, 113" -- components/HarshTruthModal.tsx
```
Expected: green at `mg-reward`, `mg-badge-done`, `allcomplete`, `mood-high`, confetti; coral at `.advice-text` and `mood-low` (`#f87171`).

- [ ] **Step 2: Green "positive" → token**

```css
.mg-label.mg-reward     { color: var(--accent-positive); }
.mg-badge-done          { background: var(--accent-positive-bg); color: var(--accent-positive); border: 1px solid var(--accent-positive-border); }
.month-guide-allcomplete{ color: var(--accent-positive) !important; /* keep other props */ }
```
(Replace `#7fd18c` / `rgba(127, 209, 140, …)`.)

- [ ] **Step 3: Mood scale → tokens**

```css
.mg-node-mood-high { background: var(--mood-high); }
.mg-node-mood-mid  { background: var(--mood-mid); }
.mg-node-mood-low  { background: var(--mood-low); }
```
(`mood-high` was `#7fd18c`, `mood-low` was `#f87171` → now neutral floor; `mood-mid` was `var(--gold)` — semantic rename, same value.)

- [ ] **Step 4: Confetti particle → gold-soft**

```jsx
/* from */ background: i % 3 === 0 ? 'var(--gold)' : i % 3 === 1 ? '#f2e3bd' : '#7fd18c',
/* to   */ background: i % 3 === 0 ? 'var(--gold)' : i % 3 === 1 ? '#f2e3bd' : 'var(--gold-soft)',
```
(Inline React style — the sibling already uses `'var(--gold)'`, so the var resolves.)

- [ ] **Step 5: Advice side-stripe → full-bordered gold callout (`.advice-text`)**

```css
        .advice-text {
            background: var(--chip-bg);
            border: 1px solid var(--border-subtle);
            padding: 1rem;
            border-radius: 0.5rem;
        }
```
(Was coral tint + `border-left: 3px solid #f87171` + `border-radius: 0 .5rem .5rem 0`. Advice is not danger → gold callout, full border.)

- [ ] **Step 6: Confirm off-brand values gone (green)**

```bash
git grep -nF -e "#7fd18c" -e "127, 209, 140" -- components/HarshTruthModal.tsx
git grep -nF "248, 113, 113" -- components/HarshTruthModal.tsx
```
Expected: first command NO output. Second: NO output (the only coral in this file was `.advice-text` + `mood-low`, both now removed). If any `248, 113, 113` remains, inspect it — there should be none after this task.

- [ ] **Step 7: Build**

Run: `npm run build`
Expected: completes without errors.

- [ ] **Step 8: Commit**

```bash
git add components/HarshTruthModal.tsx
git commit -m "$(printf 'feat(theme): recolor HarshTruth/month-guide to gold tokens\n\nGreen positive cues -> --accent-positive; mood scale -> --mood-*; coral\nmood-low -> neutral; confetti -> gold-soft; advice side-stripe -> full card.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>')"
```

---

### Task 6: InfoTooltip + DeveloperDocs single-line recolors

**Files:**
- Modify: `components/InfoTooltip.css:67` (`.tooltip-refined`), `components/DeveloperDocsModal.tsx:173` (`.docs-body .code-block`)

**Interfaces:**
- Consumes: `--accent-positive`, `--color-text` (Task 1 + existing).
- Produces: nothing other tasks depend on.

- [ ] **Step 1: Confirm targets present (red)**

```bash
git grep -nF "#7fd18c" -- components/InfoTooltip.css
git grep -nF "#e0e0e0" -- components/DeveloperDocsModal.tsx
```
Expected: one match each.

- [ ] **Step 2: Recolor both**

```css
/* InfoTooltip.css:67  */ .tooltip-refined { color: #7fd18c !important; }  → color: var(--accent-positive) !important;
/* DeveloperDocsModal.tsx:173 */ .docs-body .code-block { … color: #e0e0e0; } → color: var(--color-text);
```

- [ ] **Step 3: Confirm gone (green)**

```bash
git grep -nF -e "#7fd18c" -- components/InfoTooltip.css
git grep -nF -e "#e0e0e0" -- components/DeveloperDocsModal.tsx
```
Expected: NO output from either.

- [ ] **Step 4: Build**

Run: `npm run build`
Expected: completes without errors.

- [ ] **Step 5: Commit**

```bash
git add components/InfoTooltip.css components/DeveloperDocsModal.tsx
git commit -m "$(printf 'feat(theme): recolor tooltip-refined + docs code-block to tokens\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>')"
```

---

### Task 7: Danger-heading fill fix (coral must render)

**Files:**
- Modify: `App.tsx:851` (error `<h2>`), `components/CameraScan.tsx:236` (camera-error `<h2>`)

**Interfaces:**
- Consumes: `.heading-plain` (Task 1).
- Produces: nothing other tasks depend on.

- [ ] **Step 1: Confirm the headings lack the class (red)**

```bash
git grep -nF "color: '#F87171', marginBottom: '0.5rem'" -- App.tsx components/CameraScan.tsx
```
Expected: two matches, neither with `className="heading-plain"`.

- [ ] **Step 2: Add `className="heading-plain"` to both error headings**

`App.tsx:851`:
```jsx
/* from */ <h2 style={{ color: '#F87171', marginBottom: '0.5rem' }}>{t('errorTitle', language)}</h2>
/* to   */ <h2 className="heading-plain" style={{ color: '#F87171', marginBottom: '0.5rem' }}>{t('errorTitle', language)}</h2>
```
`components/CameraScan.tsx:236`:
```jsx
/* from */ <h2 style={{ color: '#F87171', marginBottom: '0.5rem' }}>{t('cameraErrorTitle', language)}</h2>
/* to   */ <h2 className="heading-plain" style={{ color: '#F87171', marginBottom: '0.5rem' }}>{t('cameraErrorTitle', language)}</h2>
```

- [ ] **Step 3: Confirm the class is applied (green)**

```bash
git grep -nF 'className="heading-plain"' -- App.tsx components/CameraScan.tsx
```
Expected: two matches.

- [ ] **Step 4: Build + typecheck (JSX changed)**

Run: `npm run build`
Then: `npx tsc --noEmit`
Expected: both complete with no errors.

- [ ] **Step 5: Commit**

```bash
git add App.tsx components/CameraScan.tsx
git commit -m "$(printf 'fix(theme): danger headings render coral, not gradient gold\n\nGlobal h1-h6 gilded-gradient rule was overriding the inline coral on error\nheadings. Apply .heading-plain so coral survives -> coral = danger only.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>')"
```

---

### Task 8: Final verification (whole-repo gate)

**Files:** none modified — verification only.

**Interfaces:**
- Consumes: all prior tasks.
- Produces: a clean retheme.

- [ ] **Step 1: Whole-repo off-brand grep gate (must be empty)**

```bash
git grep -nF -e "#7fd18c" -e "255, 122, 217" -e "#1e1b4b" -e "99, 102, 241" -e "#a5b4fc" -e "25, 18, 51" -e "212, 175, 55" -e "#e0e0e0" -e "127, 209, 140" -- 'index.html' 'components/' 'App.tsx'
```
Expected: **NO output.** Any hit is a missed site — fix it in the owning task before continuing. (`dist/` is gitignored and not searched.)

- [ ] **Step 2: Build + typecheck clean**

Run: `npm run build`
Then: `npx tsc --noEmit`
Expected: both succeed with no errors.

- [ ] **Step 3: Manual visual pass (`npm run dev`, open http://localhost:3000)**

Walk these surfaces; confirm **no off-brand hue**, **zero CSP violations in the browser console**, and the specific behaviors:
- [ ] Inner Command modal: obsidian/near-black ground, **solid gold** heading (not gradient), mandate is a full-bordered card (no left stripe).
- [ ] About / Career / Consent / Full Reading modals: obsidian backgrounds (no violet).
- [ ] Report: career match-badge is gold (not magenta); skill/job chips are one consistent gold.
- [ ] Personality card: "Refined" badge gold; an **up-delta is gold**, a **down-delta is muted neutral (not red)**.
- [ ] Month guide: reward label gold; "done" badge gold; all-complete message gold; mood nodes high=gold-soft / mid=gold / **low=muted neutral (not coral)**; confetti gold.
- [ ] Harsh Truth advice block: gold full-bordered callout (no coral, no left stripe).
- [ ] Info tooltip "refined" line: gold.
- [ ] Developer Docs code block: ivory text (not gray).
- [ ] **Trigger an error** (deny camera permission): the camera-error and error headings render **coral**, not gold.

- [ ] **Step 4: Confirm CSP/SRI untouched**

```bash
git diff main -- index.html | grep -E "importmap|integrity=" || echo "OK: no importmap/SRI change"
```
Expected: prints `OK: no importmap/SRI change`.

- [ ] **Step 5: Final commit (if any cleanup was needed) or proceed to branch finish**

If Step 1–4 surfaced fixes, commit them; otherwise the branch is ready. Hand off to `superpowers:finishing-a-development-branch` for merge/PR.

---

## Self-Review (completed by plan author)

**Spec coverage:** §4 → Task 1; §4.1 → Task 1; §5.1 → Task 2; §5.2 → Task 3; §5.3/5.4(ReportView)/5.6/5.7/5.8(ReportView) → Task 4; §5.4(HarshTruth)/5.5/5.9(advice) → Task 5; §5.4(InfoTooltip)/5.8(DeveloperDocs) → Task 6; §5.9(ic-mandate) → Task 2; §5.10 → Task 7; §6 coral audit + §7 validation → Task 8. All sections mapped.

**Placeholder scan:** every code step shows exact before→after values; no TBD/“handle appropriately”.

**Type/name consistency:** token names identical across Task 1 (definition) and Tasks 2–6 (use): `--accent-positive(-bg/-border)`, `--delta-down(-bg/-border)`, `--mood-high/mid/low`, `--modal-bg`, `--modal-bg-command`, `--modal-border-command`, `.heading-plain`. Verified against the spec §4 block.
