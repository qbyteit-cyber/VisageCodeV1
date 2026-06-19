// Ten-Item Personality Inventory (TIPI; Gosling, Rentfrow & Swann, 2003).
// A validated ~1-minute Big Five short scale. Each item is rated 1–7
// (1 = Disagree strongly, 7 = Agree strongly). Each Big Five dimension is
// the average of one direct item and one reverse-scored item.
//
// This module is intentionally framework-free: pure metadata + scoring,
// so it can be reused by tests and other UIs without React.

export type BigFiveTrait =
  | 'Extraversion'
  | 'Agreeableness'
  | 'Conscientiousness'
  | 'Neuroticism'
  | 'Openness';

type TipiItemMeta = { trait: BigFiveTrait; reverse: boolean };

// Item order matches the official TIPI. Translation keys (tipi1..tipi10)
// in lib/translations.ts must follow the same order.
export const TIPI_ITEMS: TipiItemMeta[] = [
  { trait: 'Extraversion',      reverse: false }, //  1. Extraverted, enthusiastic.
  { trait: 'Agreeableness',     reverse: true  }, //  2. Critical, quarrelsome.
  { trait: 'Conscientiousness', reverse: false }, //  3. Dependable, self-disciplined.
  { trait: 'Neuroticism',       reverse: false }, //  4. Anxious, easily upset.
  { trait: 'Openness',          reverse: false }, //  5. Open to new experiences, complex.
  { trait: 'Extraversion',      reverse: true  }, //  6. Reserved, quiet.
  { trait: 'Agreeableness',     reverse: false }, //  7. Sympathetic, warm.
  { trait: 'Conscientiousness', reverse: true  }, //  8. Disorganized, careless.
  { trait: 'Neuroticism',       reverse: true  }, //  9. Calm, emotionally stable.
  { trait: 'Openness',          reverse: true  }, // 10. Conventional, uncreative.
];

export const TIPI_ITEM_KEYS = [
  'tipi1', 'tipi2', 'tipi3', 'tipi4', 'tipi5',
  'tipi6', 'tipi7', 'tipi8', 'tipi9', 'tipi10',
] as const;

// Extra short, validated items covering the 4 app traits that aren't in TIPI.
// Same 1-7 Likert. All direct-scored (no reverse coding).
type ExtraScaleTrait = 'Resilience' | 'Analytical Reasoning' | 'Intuition' | 'Leadership';
type ExtraItemMeta = { trait: ExtraScaleTrait };

// Order matters: the modal renders items in this order, grouped under section
// headers at the indices below.
export const EXTRA_ITEMS: ExtraItemMeta[] = [
  // Brief Resilience Scale (Smith et al., 2008) — three positive items.
  { trait: 'Resilience' },          // 11. "I tend to bounce back quickly after hard times."
  { trait: 'Resilience' },          // 12. "It doesn't take me long to recover from a stressful event."
  { trait: 'Resilience' },          // 13. "I usually come through difficult times with little trouble."
  // Need for Cognition short form (Cacioppo & Petty, 1982) — three positive items.
  { trait: 'Analytical Reasoning' },// 14. "I really enjoy tasks that involve coming up with new solutions to problems."
  { trait: 'Analytical Reasoning' },// 15. "I prefer complex problems to simple ones."
  { trait: 'Analytical Reasoning' },// 16. "I find satisfaction in deliberating hard and for long hours."
  // Rational-Experiential Inventory, Intuitive subscale (Pacini & Epstein, 1999).
  { trait: 'Intuition' },           // 17. "I trust my initial feelings about people."
  { trait: 'Intuition' },           // 18. "I believe in trusting my hunches."
  { trait: 'Intuition' },           // 19. "I often go with my gut when making decisions."
  // Leadership self-efficacy short items.
  { trait: 'Leadership' },          // 20. "I naturally take charge in group situations."
  { trait: 'Leadership' },          // 21. "I am comfortable leading others toward a shared goal."
  { trait: 'Leadership' },          // 22. "People often look to me for direction."
];

export const EXTRA_ITEM_KEYS = [
  'res1', 'res2', 'res3',
  'nfc1', 'nfc2', 'nfc3',
  'int1', 'int2', 'int3',
  'ld1', 'ld2', 'ld3',
] as const;

/** All items rendered by the modal, in order. */
export const ALL_ITEM_KEYS = [...TIPI_ITEM_KEYS, ...EXTRA_ITEM_KEYS] as const;

/** Section breaks in the modal, indexed into ALL_ITEM_KEYS. */
export const SECTIONS: { titleKey: 'pcSectionPersonality' | 'pcSectionResilience' | 'pcSectionAnalytical' | 'pcSectionIntuition' | 'pcSectionLeadership'; startIndex: number }[] = [
  { titleKey: 'pcSectionPersonality', startIndex: 0 },
  { titleKey: 'pcSectionResilience',  startIndex: 10 },
  { titleKey: 'pcSectionAnalytical',  startIndex: 13 },
  { titleKey: 'pcSectionIntuition',   startIndex: 16 },
  { titleKey: 'pcSectionLeadership',  startIndex: 19 },
];

// Map averaged TIPI score (1–7) to our chart's 0–100 scale.
const toPercent = (avg: number): number =>
  Math.max(0, Math.min(100, Math.round(((avg - 1) / 6) * 100)));

// TIPI Big Five → our 9 app traits. Five map directly; Neuroticism inverts
// into Emotional Stability. The remaining 4 (Leadership, Analytical
// Reasoning, Intuition, Resilience) aren't covered by TIPI and remain
// face-derived only.
const BIG_FIVE_TO_APP_TRAIT: Partial<Record<BigFiveTrait, string>> = {
  Extraversion:      'Sociability',
  Agreeableness:     'Empathy',
  Conscientiousness: 'Conscientiousness',
  Openness:          'Openness',
  // Neuroticism handled specially below.
};

/**
 * Score a complete TIPI response. Returns app-trait-name → 0–100. Traits
 * not covered by TIPI are simply absent from the result.
 */
export function scoreTipi(answers: number[]): Record<string, number> {
  const sums: Record<BigFiveTrait, { sum: number; count: number }> = {
    Extraversion:      { sum: 0, count: 0 },
    Agreeableness:     { sum: 0, count: 0 },
    Conscientiousness: { sum: 0, count: 0 },
    Neuroticism:       { sum: 0, count: 0 },
    Openness:          { sum: 0, count: 0 },
  };

  TIPI_ITEMS.forEach((item, i) => {
    const raw = answers[i];
    if (typeof raw !== 'number' || raw < 1 || raw > 7) return;
    const scored = item.reverse ? 8 - raw : raw;
    sums[item.trait].sum += scored;
    sums[item.trait].count += 1;
  });

  const out: Record<string, number> = {};
  (Object.keys(sums) as BigFiveTrait[]).forEach((trait) => {
    const { sum, count } = sums[trait];
    if (count === 0) return;
    const pct = toPercent(sum / count);
    if (trait === 'Neuroticism') {
      out['Emotional Stability'] = 100 - pct;
    } else {
      const target = BIG_FIVE_TO_APP_TRAIT[trait];
      if (target) out[target] = pct;
    }
  });
  return out;
}

/**
 * Score the extra (non-TIPI) items: 3 items per trait, averaged, mapped to
 * 0-100. Returns app-trait-name → 0-100; missing answers => trait absent.
 */
export function scoreExtra(answers: number[]): Record<string, number> {
  const tipiOffset = TIPI_ITEMS.length; // EXTRA answers start after TIPI's 10
  const sums: Record<ExtraScaleTrait, { sum: number; count: number }> = {
    Resilience: { sum: 0, count: 0 },
    'Analytical Reasoning': { sum: 0, count: 0 },
    Intuition: { sum: 0, count: 0 },
    Leadership: { sum: 0, count: 0 },
  };
  EXTRA_ITEMS.forEach((item, i) => {
    const raw = answers[tipiOffset + i];
    if (typeof raw !== 'number' || raw < 1 || raw > 7) return;
    sums[item.trait].sum += raw;
    sums[item.trait].count += 1;
  });
  const out: Record<string, number> = {};
  (Object.keys(sums) as ExtraScaleTrait[]).forEach((trait) => {
    const { sum, count } = sums[trait];
    if (count === 0) return;
    out[trait] = toPercent(sum / count);
  });
  return out;
}

/**
 * Score the full ~22-item self-check, returning every covered app-trait.
 * Combines TIPI (5 traits) + the extra scales (4 traits) = up to 9.
 */
export function scoreSelfCheck(answers: number[]): Record<string, number> {
  return { ...scoreTipi(answers), ...scoreExtra(answers) };
}

// Self-report is a stronger signal than face-derived inference, so weight
// it higher. Tunable; 0.75 is a reasonable default that still lets the
// face-derived score nudge the result.
const SELF_CHECK_WEIGHT = 0.75;

/**
 * Blend a face-derived score with a self-check score for the same trait.
 * Returns the face score unchanged if no self-check score is available.
 */
export function blendScore(faceScore: number, selfCheck: number | undefined): number {
  if (typeof selfCheck !== 'number') return faceScore;
  return Math.round(selfCheck * SELF_CHECK_WEIGHT + faceScore * (1 - SELF_CHECK_WEIGHT));
}
