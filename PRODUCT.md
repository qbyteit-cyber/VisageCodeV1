# Product

## Register

product

## Users

People curious about themselves who point their phone at their own face for insight. They arrive in a personal, often private moment — alone, on mobile, looking for a mirror that tells them something true about who they are: strengths, motivations, career fit, a harsh truth, compatibility with someone they care about. They are not clinicians or researchers; they want meaning they can feel and act on, delivered fast, without surrendering their photo or identity to a server. The job to be done: "show me something insightful and a little bit awe-inspiring about myself (or us), and let me trust it without giving anything away."

## Product Purpose

Al-Ferasa AI — Life Map turns a single selfie into a set of personality and life readings (Life Map, Full Reading, Career Path, Harsh Truth + 28-day guide, Inner Command, Compatibility). Face landmark detection runs entirely on-device (MediaPipe); only an anonymized trait JSON — no image, no PII — ever reaches the AI proxy. The optional self-check questionnaire blends with face-derived scores for genuine accuracy. Success looks like a reading that feels personal and credible enough that the user returns, completes the 28-day guide, retakes to track change, and shares a compatibility invite — all while trusting that nothing personal left their device.

## Brand Personality

Mystical and oracular. The app speaks like a seer who has studied faces for a thousand years: reverent, precise, a touch of awe — never flippant, never a party-trick fortune teller. Three words: **mystical, premium, knowing.** The voice carries gravity (this reading matters) balanced with warmth (it's on your side). It evokes the feeling of being truly seen.

## Anti-references

- **Generic AI/SaaS aesthetics.** No purple-gradient startup look, hero-metric template (big number + tiny label + gradient accent), identical icon+heading+text card grids, or tracked-uppercase eyebrows above every section.
- **Cheap horoscope / astrology kitsch.** No glittery clip-art zodiac, neon-tarot, crystal-ball or fortune-teller clichés. The mysticism is classical and earned, not novelty-app glitter — kitsch would destroy the credibility the readings depend on.
- **Clinical / medical UI.** Not a sterile health-dashboard or diagnostic-report aesthetic. This is personal insight and inspiration, explicitly not a scientific diagnosis; the design must never imply medical authority.

## Design Principles

- **Awe with evidence.** Every reading earns its mystique by showing its reasoning (per-trait "why this score", cited evidence). Atmosphere and credibility are held in tension — beauty makes the insight believable, never replaces it.
- **Privacy is visible, not just promised.** The on-device, nothing-leaves-your-browser guarantee is a core value; the design should make that safety legible and reassuring at the moments of capture and sharing, not bury it in a policy.
- **Reverence over spectacle.** Premium restraint. Motion, glow, and gold are deployed with intent to deepen the sense of being read — not casino-style reward spam. When in doubt, quieter and more deliberate.
- **A mirror that respects the moment.** This is a personal, sometimes vulnerable act. Tone stays direct and kind; even the "Harsh Truth" is a mirror held with care, not a put-down.
- **Mobile-first, one face at a time.** The whole flow assumes a phone, a single user, and a single intention per screen. Clarity of the immediate task beats density.

## Accessibility & Inclusion

- Target **WCAG 2.1 AA**: body text ≥4.5:1 and large text ≥3:1 against the dark celestial backgrounds — gold-on-dark and dim-cream-on-navy must be verified, not assumed (muted text on tinted dark is the likely failure point).
- **Honor `prefers-reduced-motion`** for the three.js celestial shader, shine-sweep, fade/slide entrances, and completion confetti — provide instant or crossfade alternatives; never gate content visibility on motion.
- Modals and drawers (reading views, onboarding, compatibility) must be keyboard-navigable with focus management and escapable.
- Four languages (English, Romanian, German, Hindi) — layouts and the display typography (Cinzel, uppercase, wide tracking) must tolerate longer strings and non-Latin (Devanagari) scripts without overflow or clipping.
