
export type Language = 'en' | 'ro' | 'de' | 'hi';
export type LegalRoute = '/privacy' | '/terms' | '/cookies' | '/trust-center';

export type TraitName =
    | 'Leadership'
    | 'Openness'
    | 'Analytical Reasoning'
    | 'Sociability'
    | 'Intuition'
    | 'Conscientiousness'
    | 'Empathy'
    | 'Resilience'
    | 'Emotional Stability';

export interface PersonalityTrait {
    name: TraitName;
    score: number;
    /** One short clause citing the 1-2 face traits that drove this score (optional, populated by Life Map). */
    evidence?: string;
}

export interface PersonalityReading {
    personality_synthesis: string;
    life_guidance: string;
    closing_affirmation: string;
}

export interface PersonalityProfileData {
    traits: PersonalityTrait[];
    reading: PersonalityReading;
}

export interface CareerPath {
    area: string;
    match: number; // 0-100
    description: string;
    jobs: string[];
    keySkills: string[];
    workLifeBalance: string;
    earningPotential: string;
}

export interface ThingToConsider {
    title: string;
    description: string;
}

export interface LifeMapReport {
  strengths: string[];
  personalityProfile: PersonalityProfileData;
  motivations: string[];
  careerPaths: CareerPath[];
  thingsToConsider: ThingToConsider[];
}

// --- NEW TYPES FOR CACHING AND LATENCY OPTIMIZATION ---

/**
 * A structured JSON object containing objective descriptions of facial features.
 * This is generated once per image by a powerful model and then cached.
 */
export interface FaceTraits {
  forehead_shape: string;
  eyebrow_arch: string;
  eye_shape_and_spacing: string;
  nose_bridge_and_tip: string;
  cheekbone_prominence: string;
  lip_fullness_and_shape: string;
  jawline_and_chin_shape: string;
  facial_symmetry_and_balance: string;
  prominent_lines_or_creases: string;
  // Richer descriptors so different faces yield more distinctive readings.
  face_shape_overall: string;
  eye_set_depth_and_color: string;
  mouth_corners_resting: string;
  chin_definition: string;
  complexion_texture: string;
  hairline_and_temple: string;
}

/**
 * Represents the cached, reusable data extracted from a single face image.
 * This is the client-side equivalent of the `face_snapshots` database table.
 */
export interface FaceSnapshot {
  imageHash: string; // SHA-256 hash of the raw image bytes
  traitsJson: FaceTraits;
  createdAt: string; // ISO Date string
}

export interface HistoricalReport extends LifeMapReport {
    date: string; // ISO Date string
    image: string; // base64 image data URL (for display only)
    snapshot: FaceSnapshot; // The cached, reusable data for generating all readings
    // Optional user-completed Big Five self-check (TIPI). When present, its
    // scores are blended into the displayed Personality Profile chart.
    personalityCheck?: PersonalityCheck;            // latest completed check
    personalityCheckHistory?: PersonalityCheck[];   // chronological list (oldest -> newest), enables longitudinal "since last check" delta
    // Session-cached readings
    fullReading?: FullReadingJson;
    careerReading?: CareerReadingReport;
    harshTruth?: HarshTruthReport;
    monthGuide?: MonthGuideReport;
    monthGuideProgress?: MonthGuideProgress;
    innerCommand?: InnerCommandReport;
}

// User-completed self-check. The ~22 questions cover all 9 app traits:
// 10 TIPI items (Big Five → 5 app traits) + 12 extra items from validated
// short scales (BRS, NFC, REI, leadership) for the remaining 4 traits.
// Scoring is deterministic client-side; see lib/personalityCheck.ts.
export interface PersonalityCheck {
    /** Renamed from tipiAnswers — now holds answers for ALL items (10 TIPI + 12 extra). */
    tipiAnswers: number[];                  // length 10 (legacy) OR 22 (full)
    computedScores: Record<string, number>; // app-trait-name -> 0-100
    takenAt: string;                        // ISO timestamp
}

// --- END OF NEW TYPES ---


// Types for the new Career Reading feature
export interface CareerPathItem {
    name: string;
    match: number;
    description: string;
    example_roles: string[];
}

export interface CareerReadingReport {
    traits: PersonalityTrait[];
    reading: PersonalityReading;
    career_paths: CareerPathItem[];
}

// Types for the Career Resonance matches feature
export interface CareerResonanceMatch {
    title: string;
    fit_score: number;
    reason: string;
    growth_tip: string;
}

export interface CareerResonanceResponse {
    career_resonance: CareerResonanceMatch[];
}

// Types for the detailed "Full Reading" report
interface FeatureDetail {
    obs: string;
    al_ferasa: string;
    modern_rationale: string;
    tendencies: string[];
    counter_signals: string[];
    confidence: number;
}

interface HabitLines {
    obs: string;
    interpretation: string;
    confidence: number;
}

export interface FullReadingJson {
    meta: {
        language: string;
        tone: string;
        disclaimer: boolean;
    };
    image_quality: {
        lighting: 'good' | 'fair' | 'poor';
        pose: 'frontal' | 'three-quarter' | 'other';
        occlusions: ('none' | 'glasses' | 'hair' | 'hand')[];
    };
    features: {
        forehead_temporal: FeatureDetail;
        brows_glabella: FeatureDetail;
        eyes_lids: FeatureDetail;
        nose_midface: FeatureDetail;
        cheeks_zygomatic: FeatureDetail;
        mouth_lips: FeatureDetail;
        jaw_chin: FeatureDetail;
        symmetry_balance: FeatureDetail;
        habit_lines: HabitLines;
    };
    lifestyle_hypotheses: string[];
    synthesis: {
        strengths: string[];
        blind_spots: string[];
        tips: string[];
    };
}

export interface CompatibilityReport {
    harmonyScore: number;
    summary: string;
    strengths: string[];
    challenges: string[];
}

export interface FullCompatibilityReport {
    harmonyScore: number;
    synthesis: string;
    personOneAnalysis: {
        name: string; // Should be "Person One"
        analysis: string;
    };
    personTwoAnalysis: {
        name: string; // Should be "Person Two"
        analysis: string;
    };
    relationalDynamics: {
        communicationStyle: string;
        emotionalResonance: string;
        conflictResolution: string;
    };
    longTermPotential: string;
    closingThoughts: string;
}

export interface HarshTruthReport {
    core_truth: string;
    observation: string;
    manifestation: string;
    actionable_advice: string;
}

// A safe, CBT-informed 1-month plan that helps the user work on the weakness
// surfaced by the Harsh Truth reading. The plan is daily: one small task per day
// across 4 weeks (28 days). Each task pairs an action with a healthy reward
// (positive reinforcement) to keep motivation high.
export interface MonthGuideTask {
    day: number; // 1-28, the day this task belongs to (released one per day)
    title: string;
    action: string;
    reward: string;
    why: string;
}

export interface MonthGuideWeek {
    week: number; // 1-4
    focus: string;
    tasks: MonthGuideTask[]; // one task per day, 7 per week
}

export interface MonthGuideReport {
    goal: string;
    approach: string;
    weeks: MonthGuideWeek[]; // 4 weeks x 7 daily tasks = 28 days
    encouragement: string;
    safety_note: string;
}

// User progress through the daily plan. Days unlock one at a time: a day's task
// becomes available only after the previous day is completed AND a new calendar
// day has begun.
export interface MonthGuideReflection {
    mood: number;       // 1-5 ("Tough" -> "Great")
    note?: string;      // optional one-line note
    at: string;         // ISO timestamp of when the reflection was saved
}

export interface MonthGuideProgress {
    completedDays: number[];   // day numbers the user has marked done
    lastCompletedAt?: string;  // ISO timestamp of the most recent completion
    currentStreak?: number;    // consecutive calendar days completed
    bestStreak?: number;       // longest streak achieved
    /** Per-day reflection captured right after marking the task done. */
    reflections?: Record<number, MonthGuideReflection>;
}

export interface InnerCommandReport {
    reading: string;
}
