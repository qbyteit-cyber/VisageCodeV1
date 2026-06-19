---
name: Al-Ferasa AI — Life Map
description: A mystical, privacy-first face-reading app where gold truths surface from a cosmic dark.
colors:
  oracle-gold: "#d9b25f"
  oracle-gold-soft: "#ecd7a4"
  oracle-gold-deep: "#b8842d"
  pale-gold: "#f2e6c4"
  void-black: "#050710"
  midnight-navy: "#0a1021"
  obsidian-glass: "#080c18"
  panel-tint: "#060a14"
  moonlit-ivory: "#f7f1e6"
  dimmed-parchment: "#d4ccbd"
  muted-sand: "#a79e8c"
  ink-on-gold: "#0c0f1a"
  alert-coral: "#f87171"
typography:
  display:
    fontFamily: "Cinzel, Georgia, serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.18em"
  headline:
    fontFamily: "Cinzel, Georgia, serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.14em"
  title:
    fontFamily: "Cinzel, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.08em"
  body:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.02em"
rounded:
  pill: "999px"
  panel: "20px"
  lg: "20px"
  xl: "26px"
spacing:
  container: "16px"
  panel: "24px"
components:
  button-primary:
    backgroundColor: "{colors.oracle-gold}"
    textColor: "{colors.ink-on-gold}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 24px"
  button-secondary:
    backgroundColor: "{colors.obsidian-glass}"
    textColor: "{colors.oracle-gold}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 24px"
  button-lang-active:
    backgroundColor: "{colors.oracle-gold}"
    textColor: "{colors.ink-on-gold}"
    rounded: "{rounded.pill}"
    padding: "0.55rem 1.05rem"
  button-danger-outline:
    backgroundColor: "{colors.obsidian-glass}"
    textColor: "{colors.alert-coral}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 24px"
  glass-panel:
    backgroundColor: "{colors.panel-tint}"
    textColor: "{colors.moonlit-ivory}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel}"
---

# Design System: Al-Ferasa AI — Life Map

## 1. Overview

**Creative North Star: "The Obsidian Mirror"**

This is a polished black scrying surface that returns gold truths. The user points a camera at their own face in a private moment, and the interface answers like a dark mirror catching candlelight: deep cosmic black (`#050710`) as the ground, with everything that matters — headings, primary actions, the edges of every panel — rendered in warm Oracle Gold. The mood is reverent and a little awestruck. Nothing is bright or chipper; the surface is quiet and night-dark so the gold reads as something rare and earned, the way light catches the rim of an old instrument. The feeling to protect is **being truly seen** — gravity and warmth at once.

The system holds two forces in tension, exactly as the product demands: mystical premium atmosphere on one side, grounded credibility on the other. Gold and glass and glow carry the awe; restraint, legibility, and evidence carry the trust. When the two pull apart, legibility wins — a reading nobody can read is not mystical, just broken.

It explicitly rejects three things. It is **not generic AI/SaaS** — no purple-gradient startup look, no hero-metric template, no identical icon-card grids, no tracked-uppercase eyebrow above every section. It is **not cheap horoscope kitsch** — no glittery clip-art zodiac, no neon tarot, no crystal-ball novelty; the mysticism is classical (Cinzel, gilt, night sky), because kitsch would destroy the credibility the readings depend on. And it is **not a clinical/medical UI** — no sterile health-dashboard or diagnostic-report aesthetic; this is personal insight, never a diagnosis.

**Key Characteristics:**
- Cosmic-dark ground (`#050710` → `#0a1021`), never a light surface.
- One warm metal — Oracle Gold — as the single carrying accent across heading, action, and edge.
- Classical serif display (Cinzel) over a calm humanist sans (Montserrat).
- Depth by luminosity: glass blur and gold glow instead of hard black drop-shadows.
- Mobile-first, one face and one intention per screen.

## 2. Colors

A near-black cosmic field lit by a single warm metal; everything is either the dark, the gold, or a parchment text tuned to sit between them.

### Primary
- **Oracle Gold** (`#d9b25f`): The carrying accent and the soul of the system. Used for headings (as a gradient fill), primary action surfaces, active states, panel borders, and every "this matters" moment. Its **Oracle Gold Soft** (`#ecd7a4`) and **Oracle Gold Deep** (`#b8842d`) siblings build the metallic gradient on primary buttons and gilded heading text; **Pale Gold** (`#f2e6c4`) is the highlight tip of that gradient.

### Neutral
- **Void Black** (`#050710`): The body ground at rest — the dark of the mirror. Pairs with **Midnight Navy** (`#0a1021`) in a 135° body gradient so the field has subtle depth, never a flat black.
- **Panel Tint** (`#060a14` at ~78% opacity): The glass-panel fill — the cosmic ground seen through frosted glass.
- **Obsidian Glass** (`#080c18` at ~72% opacity): Card and secondary-surface fill, slightly denser than the panel tint.
- **Moonlit Ivory** (`#f7f1e6`): Primary body text — warm white, never pure `#fff`, so it belongs to the candlelit world.
- **Dimmed Parchment** (`#d4ccbd`): Secondary text, captions, supportive copy.
- **Muted Sand** (`#a79e8c`): Tertiary text and the quietest labels only. The lowest rung on the text ramp — verify it still clears 4.5:1 wherever it sits.

### Tertiary
- **Alert Coral** (`#f87171`): The single semantic exception to the gold-and-dark world — destructive and "harsh" affordances only (Clear History, the Harsh Truth danger outline). Never decorative.

### Named Rules
**The One Metal Rule.** There is exactly one accent in this system, and it is gold. Do not introduce a second decorative hue (teal, violet, the legacy "neon-pink/violet/blue" token names are all aliased to gold on purpose). Color variety comes from the gold ramp and the dark ramp, not from new hues. The only sanctioned non-gold color is Alert Coral, and only for danger.

**The Warm-White Rule.** Text is never pure white and backgrounds are never pure black. Ivory (`#f7f1e6`) on Void Black (`#050710`) — both carry a trace of warmth so the screen reads as candlelit, not as a terminal.

## 3. Typography

**Display Font:** Cinzel (with Georgia, serif fallback)
**Body Font:** Montserrat (with system-ui, sans-serif fallback)

**Character:** A true contrast-axis pairing — Cinzel is a classical inscriptional serif (think carved Roman capitals) that supplies all the ceremony and antiquity; Montserrat is a calm, legible geometric sans that gets out of the way for reading. The serif performs; the sans informs.

### Hierarchy
- **Display** (Cinzel, 700, 2.75rem, line-height 1.2, letter-spacing 0.18em, UPPERCASE): The h1 — screen titles and the app's voice at full ceremony. Rendered as a gold gradient fill (the signature gilded heading).
- **Headline** (Cinzel, 700, 2rem, line-height 1.2, letter-spacing 0.14em, UPPERCASE): The h2 — section titles within a reading.
- **Title** (Cinzel, 600, 1.125rem, line-height 1.3, letter-spacing 0.08em, UPPERCASE): The h3 — sub-section and card titles. Note the smaller scale and tighter tracking; the wide-tracked uppercase only fully opens up at headline and display.
- **Body** (Montserrat, 400, 1rem, line-height 1.6): All reading prose, descriptions, list content. Cap measure at 65–75ch — long reading text must not run edge to edge on tablet/desktop.
- **Label** (Montserrat, 600, 0.95rem, letter-spacing 0.02em): Button text, chips, controls. Sentence/normal case — labels are sans, never the Cinzel display face.

### Named Rules
**The Cinzel-Is-For-Ceremony Rule.** Cinzel appears on headings only (h1–h3). It is uppercase, wide-tracked, and gold. It never sets body copy, button labels, form fields, data, or anything the user has to read in volume — that is Montserrat's job. A display serif in a UI label is a tell.

**The Gilded Heading.** Headings are the one place gradient-fill text is sanctioned, as the established brand signature (`linear-gradient(115deg, #f6e7c7, #d9b25f, #b8842d)` clipped to text). This is a deliberate, single, system-wide treatment — not decoration sprinkled elsewhere. Gradient text is forbidden on any non-heading element (see Don'ts).

## 4. Elevation

Depth is conveyed by **atmospheric glow**, not by hard shadows. Surfaces lift off the cosmic background through a combination of backdrop blur (frosted glass) and a soft warm halo of gold light, plus a deep diffuse black shadow for grounding. There are no crisp `0 1px 2px` material shadows here; the language is light through smoke, not paper stacked on a desk. A surface feels elevated because it glows and frosts, and because the dark behind it falls away.

### Shadow Vocabulary
- **Soft ground** (`box-shadow: 0 18px 50px rgba(0,0,0,0.7)`): The deep, diffuse black shadow that seats panels in the dark. Wide and soft, never tight.
- **Gold halo** (`box-shadow: 0 10px 45px rgba(217,178,95,0.18)`): The warm luminous glow that marks something as gilded and alive. Carried by buttons and panels.
- **Primary lift** (`box-shadow: 0 12px 38px rgba(185,132,45,0.3), inset 0 1px 0 rgba(255,255,255,0.38)`): The primary button's resting glow plus a top inner highlight that reads as a polished metal edge; intensifies on hover.
- **Glass frost** (`backdrop-filter: blur(25px)` + 1px subtle gold border + faint inner sheen): The defining surface treatment for `.glass-panel`.

### Named Rules
**The Glow-Not-Box Rule.** Elevation is luminosity. A surface rises by glowing (gold halo) and frosting (backdrop blur), never by stamping a hard dark rectangle beneath it. If a shadow reads as a sharp box edge, it's wrong — widen and soften it, or replace it with glow.

## 5. Components

The component feel is **polished and ceremonial**: pill-shaped controls, gilded edges, soft glow — every control feels deliberate and a little reverent, like an instrument in a ritual, while staying a standard, trustworthy affordance underneath.

### Buttons
- **Shape:** Fully pill — `border-radius: 999px`. Minimum height 44px (mobile tap target). Labels are Montserrat 600.
- **Primary:** The gilded action. Radial-highlight + metallic gold gradient (`#b8842d → #d9b25f → #f1dfb1 → #c9963d`), dark ink text (`#0c0f1a`), resting gold glow with an inner top highlight. The brightest, rarest element on any screen.
- **Secondary:** Subtle gold-on-glass — faint gold gradient fill, 1px subtle gold border, Oracle Gold text. The default for non-primary actions.
- **Hover / Focus:** Primary lifts (`translateY(-1px) scale(1.01)`) and its glow intensifies; secondary lifts and gains a `0 0 24px` gold halo. Transitions are 140–180ms. Add a visible `:focus-visible` ring (gold) for keyboard users.
- **Language pills / Danger outline:** Language selector uses pill chips (`.btn-lang`), the active one filled gold with dark ink. Destructive actions use `.btn-danger-outline` — coral border and text, coral-tinted fill on hover. Coral is the only non-gold control color.

### Chips
- **Style:** Pill, translucent gold fill (`rgba(217,178,95,0.08)`) with a gold border (`rgba(217,178,95,0.45)`); used for tags, trait labels, and the language selector.
- **State:** Selected = filled gold with dark ink; unselected = translucent with gold text.

### Cards / Containers (Glass Panel)
- **Corner Style:** `border-radius: 1.25rem` (20px).
- **Background:** Panel Tint over the cosmic field (`rgba(6,10,20,0.78)`), behind `backdrop-filter: blur(25px)`.
- **Shadow Strategy:** Soft ground + gold halo (see Elevation). Plus a 1px subtle gold border and a faint inner sheen (`::after` gold-to-transparent gradient) for the gilded-edge effect.
- **Internal Padding:** 1.5rem (the `panel` spacing step).
- **Nesting:** Do not nest glass panels inside glass panels — the blur and borders compound into mud. One frosted layer over the cosmic background.

### Inputs / Fields
- **Style:** Dark translucent fill on the cosmic ground, 1px subtle gold border, generous radius consistent with the pill/panel family. Montserrat text in Moonlit Ivory; placeholders must clear 4.5:1 (use Dimmed Parchment, not a faint sand).
- **Focus:** Border shifts to strong gold (`rgba(217,178,95,0.62)`) with a soft gold glow — focus is shown by light, matching the elevation language.

### Navigation
- App-shell driven by the `AppState` flow, not a router. Transitions between screens are the primary "navigation"; keep them quiet (fade/slide ≤ a few hundred ms) and honor reduced-motion. Modal reading views (Full Reading, Career, Harsh Truth, Inner Command, Compatibility) must trap focus and close on Escape.

### Signature Component — The Celestial Field
A full-bleed three.js shader background (`components/ui/wavy-shader-animation.tsx`) renders behind the app at `z-index` below `#root`. It is the "obsidian mirror" surface itself — slow, dark, ambient, never competing with content. It must drop to a static dark gradient under `prefers-reduced-motion` and must never push body text below contrast minimums.

## 6. Do's and Don'ts

### Do:
- **Do** keep the body on the cosmic dark (`#050710` → `#0a1021`). The dark is the brand; it is never a light or cream surface.
- **Do** treat Oracle Gold as the one carrying accent — heading, primary action, active state, panel edge. Variety comes from the gold ramp and the dark ramp, not new hues (The One Metal Rule).
- **Do** set headings in Cinzel (uppercase, wide-tracked, gilded gradient) and everything readable in Montserrat (The Cinzel-Is-For-Ceremony Rule).
- **Do** convey depth with glow and frosted glass, not hard shadows (The Glow-Not-Box Rule).
- **Do** verify contrast against the dark: body text ≥4.5:1, large text ≥3:1. Muted Sand (`#a79e8c`) and any placeholder are the likely failure points — bump toward Ivory if close.
- **Do** provide a `prefers-reduced-motion` alternative for the shader, shine-sweep, entrance fades, and confetti — crossfade or instant, never blank.
- **Do** show the reasoning behind every reading (cited evidence). Awe is earned by credibility, not by decoration.
- **Do** keep one frosted layer over the background; pick pill or 20px-panel radii consistently across controls.

### Don't:
- **Don't** use gradient text anywhere except the sanctioned gilded headings. No `background-clip: text` on body, labels, stats, or buttons.
- **Don't** add a second decorative accent color. The legacy `--accent-neon-pink/violet/blue` tokens are aliased to gold on purpose — keep them gold.
- **Don't** drift toward **generic AI/SaaS**: no hero-metric template (big number + tiny label + gradient accent), no identical icon+heading+text card grids, no tiny uppercase tracked eyebrow above every section.
- **Don't** slide into **cheap horoscope/astrology kitsch**: no glittery clip-art zodiac, neon tarot, crystal-ball or fortune-teller clichés. The mysticism stays classical.
- **Don't** adopt a **clinical/medical** look: no sterile health-dashboard, no diagnostic-report layout. This is insight, explicitly not a diagnosis.
- **Don't** nest glass panels, or stack multiple backdrop-blurs — the frost and borders compound into mud.
- **Don't** stamp hard black drop-shadows under surfaces; if a shadow reads as a sharp box, soften it to a glow.
- **Don't** set UI labels, buttons, fields, or data in Cinzel — the display serif is for ceremony, not for things users operate or read in volume.
- **Don't** let display headings shout: keep the existing scale (h1 ≤ 2.75rem) and never push clamp maxes toward 6rem; and test heading copy in all four languages (incl. Devanagari) so nothing overflows.
