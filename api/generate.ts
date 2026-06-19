import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenAI, Type } from '@google/genai';
import { checkRateLimit } from './_ratelimit.js';
import type {
  CareerReadingReport,
  CareerResonanceResponse,
  CompatibilityReport,
  FaceTraits,
  FullCompatibilityReport,
  FullReadingJson,
  HarshTruthReport,
  InnerCommandReport,
  Language,
  LifeMapReport,
  MonthGuideReport,
} from '../types';

const languageMap: Record<Language, string> = {
  en: 'English',
  ro: 'Romanian',
  de: 'German',
  hi: 'Hindi',
};

class ApiError extends Error {
  status: number;

  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

function getTargetLanguage(language: Language) {
  return languageMap[language] || 'English';
}

function getGeminiClient() {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new ApiError('API_KEY environment variable not set', 500);
  }
  return new GoogleGenAI({ apiKey });
}

function extractAndParseJson<T>(rawText: string): T {
  let jsonText = rawText.trim();
  const jsonMatch = jsonText.match(/```json\s*([\s\S]*?)\s*```/);
  if (jsonMatch && jsonMatch[1]) {
    jsonText = jsonMatch[1];
  } else {
    const firstBrace = jsonText.indexOf('{');
    const lastBrace = jsonText.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      jsonText = jsonText.substring(firstBrace, lastBrace + 1);
    }
  }
  jsonText = jsonText.replace(/,\s*([}\]])/g, '$1');

  try {
    return JSON.parse(jsonText) as T;
  } catch (parseError) {
    console.error('Failed to parse cleaned JSON:', jsonText);
    throw parseError;
  }
}

const faceTraitsSchema = {
  type: Type.OBJECT,
  properties: {
    forehead_shape: { type: Type.STRING, description: "e.g., 'Broad and high', 'Sloped', 'Rounded'" },
    eyebrow_arch: { type: Type.STRING, description: "e.g., 'Gently arched', 'Straight and thick', 'High and curved'" },
    eye_shape_and_spacing: { type: Type.STRING, description: "e.g., 'Almond-shaped, wide-set', 'Round, deep-set'" },
    nose_bridge_and_tip: { type: Type.STRING, description: "e.g., 'Straight bridge with a defined tip', 'Broad with a rounded tip'" },
    cheekbone_prominence: { type: Type.STRING, description: "e.g., 'High and prominent', 'Soft and less defined'" },
    lip_fullness_and_shape: { type: Type.STRING, description: "e.g., 'Full lips with a defined cupid's bow', 'Thinner upper lip'" },
    jawline_and_chin_shape: { type: Type.STRING, description: "e.g., 'Strong, square jawline', 'Pointed chin with a softer jaw'" },
    facial_symmetry_and_balance: { type: Type.STRING, description: "e.g., 'Notably symmetrical', 'Slight asymmetry in the lower face'" },
    prominent_lines_or_creases: { type: Type.STRING, description: "e.g., 'Noticeable smile lines', 'Vertical lines between the brows', 'None prominent'" },
    face_shape_overall: { type: Type.STRING, description: "Overall face shape, e.g., 'Oval', 'Square', 'Heart-shaped', 'Round', 'Oblong'" },
    eye_set_depth_and_color: { type: Type.STRING, description: "How deep-set the eyes are and their apparent color, e.g., 'Deep-set, dark brown', 'Almond, light hazel'" },
    mouth_corners_resting: { type: Type.STRING, description: "Resting position of the mouth corners, e.g., 'Slightly upturned', 'Neutral', 'Downturned'" },
    chin_definition: { type: Type.STRING, description: "Chin shape and feature, e.g., 'Pronounced cleft', 'Soft and rounded', 'Defined and pointed'" },
    complexion_texture: { type: Type.STRING, description: "Skin surface texture (descriptive only), e.g., 'Smooth and clear', 'Lightly weathered', 'Freckled across nose'" },
    hairline_and_temple: { type: Type.STRING, description: "Hairline shape where visible, e.g., 'High and even', 'Receding at temples', 'Widow's peak'" },
  },
  required: [
    'forehead_shape',
    'eyebrow_arch',
    'eye_shape_and_spacing',
    'nose_bridge_and_tip',
    'cheekbone_prominence',
    'lip_fullness_and_shape',
    'jawline_and_chin_shape',
    'facial_symmetry_and_balance',
    'prominent_lines_or_creases',
    'face_shape_overall',
    'eye_set_depth_and_color',
    'mouth_corners_resting',
    'chin_definition',
    'complexion_texture',
    'hairline_and_temple',
  ],
};

async function extractFacialTraits(imageDataUrl: string): Promise<FaceTraits> {
  const ai = getGeminiClient();
  const imagePart = { inlineData: { mimeType: 'image/jpeg', data: imageDataUrl.split(',')[1] } };
  const textPart = {
    text: `
        Analyze the face in the image and extract key facial features according to Al-Ferasa principles.
        Provide only objective, descriptive observations. Do not interpret meaning.
        For example, instead of "intelligent forehead," say "Broad and high forehead."
        Cover every field in the provided schema. Describe only what is visually present in the image; do not infer ethnicity, age, gender, or origin.
        The response must be a single JSON object matching the provided schema.
    `,
  };

  let responseText = '';
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: { parts: [imagePart, textPart] },
      config: { responseMimeType: 'application/json', responseSchema: faceTraitsSchema, temperature: 0.2 },
    });
    responseText = response.text;
    return extractAndParseJson<FaceTraits>(responseText);
  } catch (error) {
    console.error('Error in extractFacialTraits. Raw response was:', responseText);
    throw error;
  }
}

const personalityTraitSchema = {
  type: Type.OBJECT,
  properties: {
    name: {
      type: Type.STRING,
      enum: [
        'Leadership',
        'Openness',
        'Analytical Reasoning',
        'Sociability',
        'Intuition',
        'Conscientiousness',
        'Empathy',
        'Resilience',
        'Emotional Stability',
      ],
    },
    score: { type: Type.NUMBER, description: 'An integer score from 0 to 100, where 50 is average. Scores are adjusted based on visual cues.' },
    evidence: { type: Type.STRING, description: 'One short clause (max ~12 words) citing the 1-2 specific face traits from the input that drove this score, e.g. "Strong square jawline + prominent chin".' },
  },
  required: ['name', 'score', 'evidence'],
};

const personalityProfileSchema = {
  type: Type.OBJECT,
  properties: {
    traits: {
      type: Type.ARRAY,
      description: 'A list of 9 psychological traits with scores.',
      items: personalityTraitSchema,
    },
    reading: {
      type: Type.OBJECT,
      description: 'A narrative reading based on the personality traits.',
      properties: {
        personality_synthesis: { type: Type.STRING },
        life_guidance: { type: Type.STRING },
        closing_affirmation: { type: Type.STRING },
      },
      required: ['personality_synthesis', 'life_guidance', 'closing_affirmation'],
    },
  },
  required: ['traits', 'reading'],
};

const careerPathSchema = {
  type: Type.OBJECT,
  properties: {
    area: { type: Type.STRING, description: "e.g., Leadership & Management" },
    match: { type: Type.NUMBER, description: 'A match percentage from 0 to 100.' },
    description: { type: Type.STRING, description: 'A short but strong description of why this path is a good fit.' },
    jobs: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of 4-6 example job titles.' },
    keySkills: { type: Type.ARRAY, items: { type: Type.STRING }, description: 'A list of 3-5 key skills required for this path.' },
    workLifeBalance: { type: Type.STRING, description: "A brief description of the typical work-life balance (e.g., 'Flexible', 'Demanding', 'Project-based')." },
    earningPotential: { type: Type.STRING, description: "A brief description of the earning potential (e.g., 'Moderate to High', 'High', 'Varies Widely')." },
  },
  required: ['area', 'match', 'description', 'jobs', 'keySkills', 'workLifeBalance', 'earningPotential'],
};

const thingToConsiderSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    description: { type: Type.STRING },
  },
  required: ['title', 'description'],
};

const lifeMapSchema = {
  type: Type.OBJECT,
  properties: {
    strengths: {
      type: Type.ARRAY,
      description: 'A list of 6 key strengths. Each strength should be a concise phrase.',
      items: { type: Type.STRING },
    },
    personalityProfile: personalityProfileSchema,
    motivations: {
      type: Type.ARRAY,
      description: 'A list of 6 key motivators for the user.',
      items: { type: Type.STRING },
    },
    careerPaths: {
      type: Type.ARRAY,
      description: 'A list of 3 recommended career paths with detailed breakdowns.',
      items: careerPathSchema,
    },
    thingsToConsider: {
      type: Type.ARRAY,
      description: 'A list of 3 actionable pieces of advice or things for the user to consider for growth, each with a title and a description.',
      items: thingToConsiderSchema,
    },
  },
  required: ['strengths', 'personalityProfile', 'motivations', 'careerPaths', 'thingsToConsider'],
};

async function generateLifeMap(traits: FaceTraits, language: Language): Promise<LifeMapReport> {
  const ai = getGeminiClient();
  const targetLanguage = getTargetLanguage(language);
  const prompt = `
    System: You are an Al Ferasa master who interprets facial traits ethically and non-diagnostically. You receive PRE-EXTRACTED facial traits, not raw images. Base your reading only on the provided traits and general personality knowledge, using hedged language ("may indicate", "tends to", etc.), avoiding any prohibited inferences.

    User: Here are the facial traits for this person (JSON):
    ${JSON.stringify(traits, null, 2)}

    Now, generate a friendly, motivational, and self-reflective 'life map' for this user.
    The response must be entirely in ${targetLanguage}. All string values within the JSON object must be in ${targetLanguage}.
    The response should be structured to populate a modern, aesthetically pleasing user interface.
    The tone must be encouraging and focused on self-reflection, not predictive or medical.
    Focus on natural tendencies, innate gifts, and potential for personal growth.
    Please provide the output as a single, valid JSON object that adheres to the provided schema. Do not include any markdown formatting like \`\`\`json.
    
    For the 'personalityProfile' section, adhere to the following detailed instructions:
    
    ROLE:
    You are The Al-Ferasa Master, interpreter of human character and destiny.
    Blend ancient Al-Ferasa symbolism with modern personality psychology to reveal an insightful,
    mystical yet accurate and practical personality portrait.

    ---

    ### PERSONALITY PROFILE REQUIREMENTS

    Your process must follow this order to ensure consistency:

    1. **First, write the \`personality_synthesis\`.** This is the most crucial step.
    - This synthesis (2-3 paragraphs) must establish the core narrative of the user's personality based on the provided traits.
    - It should identify 2-3 dominant personality characteristics derived from the traits and explain how they interact. Make it sound mystical, personal and believable.

    2. **Second, based on the synthesis you just wrote and the provided traits, generate scores for the 9 traits following these strict rules:**
    - For each trait, start with a baseline score of 50.
    - Adjust this baseline score by a maximum of +/-20 based on the provided facial traits.
    - The final score for each trait must be an integer between 0 and 100.
    - Avoid extreme scores (below 30 or above 70) unless the facial traits provide exceptionally strong evidence for a particular characteristic.
    - The scores for the 9 traits DO NOT need to sum to 100.
    - The traits MUST be named exactly as follows from the schema: 'Leadership', 'Openness', 'Analytical Reasoning', 'Sociability', 'Intuition', 'Conscientiousness', 'Empathy', 'Resilience', 'Emotional Stability'.
    - For each trait, also fill in 'evidence': a single short clause (max ~12 words) naming the 1-2 specific facial traits from the input that justified your score. Reference the actual traits you received (e.g., 'Strong, square jawline + prominent chin' for Leadership). Never invent a feature that isn't in the input.

    3. **Third, write the \`life_guidance\` and \`closing_affirmation\`.**
    - Life Guidance (2 paragraphs): Give hopeful, practical direction.
    - The following sentence MUST be appended at the very end of the 'life_guidance' string: "This Al-Ferasa reading is for personal insight and inspiration only."
    - Closing Affirmation (1 poetic line): A short, luminous line.

    ---
    
    ### OTHER LIFE MAP SECTIONS REQUIREMENTS
    
    - **careerPaths**: Provide 3 distinct and detailed paths.
    - **motivations**: Provide 4 motivators.
    - **strengths**: Provide 3 strengths.
    - **thingsToConsider**: Provide 3 distinct points.
    `;

  let responseText = '';
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: 'application/json', responseSchema: lifeMapSchema, temperature: 0.8 },
    });
    responseText = response.text;
    return extractAndParseJson<LifeMapReport>(responseText);
  } catch (error) {
    console.error('Error in generateLifeMap. Raw response was:', responseText);
    throw error;
  }
}

const featureDetailSchema = {
  type: Type.OBJECT,
  properties: {
    obs: { type: Type.STRING },
    al_ferasa: { type: Type.STRING },
    modern_rationale: { type: Type.STRING },
    tendencies: { type: Type.ARRAY, items: { type: Type.STRING } },
    counter_signals: { type: Type.ARRAY, items: { type: Type.STRING } },
    confidence: { type: Type.NUMBER },
  },
  required: ['obs', 'al_ferasa', 'modern_rationale', 'tendencies', 'counter_signals', 'confidence'],
};

const habitLinesSchema = {
  type: Type.OBJECT,
  properties: {
    obs: { type: Type.STRING },
    interpretation: { type: Type.STRING },
    confidence: { type: Type.NUMBER },
  },
  required: ['obs', 'interpretation', 'confidence'],
};

const fullReadingSchema = {
  type: Type.OBJECT,
  properties: {
    meta: {
      type: Type.OBJECT,
      properties: {
        language: { type: Type.STRING },
        tone: { type: Type.STRING },
        disclaimer: { type: Type.BOOLEAN },
      },
      required: ['language', 'tone', 'disclaimer'],
    },
    image_quality: {
      type: Type.OBJECT,
      properties: {
        lighting: { type: Type.STRING, enum: ['good', 'fair', 'poor'] },
        pose: { type: Type.STRING, enum: ['frontal', 'three-quarter', 'other'] },
        occlusions: { type: Type.ARRAY, items: { type: Type.STRING, enum: ['none', 'glasses', 'hair', 'hand'] } },
      },
      required: ['lighting', 'pose', 'occlusions'],
    },
    features: {
      type: Type.OBJECT,
      properties: {
        forehead_temporal: featureDetailSchema,
        brows_glabella: featureDetailSchema,
        eyes_lids: featureDetailSchema,
        nose_midface: featureDetailSchema,
        cheeks_zygomatic: featureDetailSchema,
        mouth_lips: featureDetailSchema,
        jaw_chin: featureDetailSchema,
        symmetry_balance: featureDetailSchema,
        habit_lines: habitLinesSchema,
      },
      required: [
        'forehead_temporal',
        'brows_glabella',
        'eyes_lids',
        'nose_midface',
        'cheeks_zygomatic',
        'mouth_lips',
        'jaw_chin',
        'symmetry_balance',
        'habit_lines',
      ],
    },
    lifestyle_hypotheses: { type: Type.ARRAY, items: { type: Type.STRING } },
    synthesis: {
      type: Type.OBJECT,
      properties: {
        strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
        blind_spots: { type: Type.ARRAY, items: { type: Type.STRING } },
        tips: { type: Type.ARRAY, items: { type: Type.STRING } },
      },
      required: ['strengths', 'blind_spots', 'tips'],
    },
  },
  required: ['meta', 'image_quality', 'features', 'lifestyle_hypotheses', 'synthesis'],
};

async function generateFullReading(traits: FaceTraits, language: Language): Promise<FullReadingJson> {
  const ai = getGeminiClient();
  const targetLanguage = getTargetLanguage(language);
  const prompt = `
        System: You are an Al Ferasa master. You will receive a JSON object of pre-extracted facial traits. Your task is to generate a comprehensive, technical-style report based *only* on these traits. Do not mention the user's photo or that you are analyzing from JSON. The 'obs' field in your output should be based on the corresponding input trait.

        User Traits:
        ${JSON.stringify(traits, null, 2)}

        Task: Generate the full reading. The response must be entirely in ${targetLanguage}.
        Provide a detailed breakdown for each facial feature listed in the schema.
        For each feature, provide:
        - obs: A neutral, objective observation based on the provided trait.
        - al_ferasa: The traditional Al-Ferasa interpretation.
        - modern_rationale: A modern psychological or behavioral rationale.
        - tendencies: A list of likely behavioral tendencies.
        - counter_signals: Other traits from the input that might balance this interpretation.
        - confidence: Your confidence level (0-100) in this feature's assessment.
        Also provide an overall synthesis including strengths, blind spots, and actionable tips.
        The final output must be a single JSON object adhering to the provided schema. Do not include markdown formatting.
        For image_quality, provide a generic assessment like 'good lighting, slight three-quarter angle' inferred from best practices.
    `;

  let responseText = '';
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: 'application/json', responseSchema: fullReadingSchema, temperature: 0.7 },
    });
    responseText = response.text;
    return extractAndParseJson<FullReadingJson>(responseText);
  } catch (error) {
    console.error('Error in generateFullReading. Raw response was:', responseText);
    throw error;
  }
}

const careerPathItemSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    match: { type: Type.NUMBER },
    description: { type: Type.STRING },
    example_roles: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ['name', 'match', 'description', 'example_roles'],
};

const careerReadingSchema = {
  type: Type.OBJECT,
  properties: {
    traits: { type: Type.ARRAY, items: personalityTraitSchema },
    reading: {
      type: Type.OBJECT,
      properties: {
        personality_synthesis: { type: Type.STRING },
        life_guidance: { type: Type.STRING },
        closing_affirmation: { type: Type.STRING },
      },
      required: ['personality_synthesis', 'life_guidance', 'closing_affirmation'],
    },
    career_paths: { type: Type.ARRAY, items: careerPathItemSchema },
  },
  required: ['traits', 'reading', 'career_paths'],
};

async function generateCareerReading(traits: FaceTraits, language: Language): Promise<CareerReadingReport> {
  const ai = getGeminiClient();
  const targetLanguage = getTargetLanguage(language);
  const prompt = `
        System: You are a career advisor using Al-Ferasa principles. You will receive a JSON object of pre-extracted facial traits.
        
        User Traits:
        ${JSON.stringify(traits, null, 2)}

        Task: Analyze the provided traits to create a detailed career reading. The response must be in ${targetLanguage}.
        Generate a personality profile (synthesis, traits, guidance, affirmation) with a focus on professional life.
        Then, generate a list of 5 detailed career paths. For each path, provide a name, a match score (0-100), a description of why it fits, and a list of 4-6 example roles.
        The final output must be a single JSON object adhering to the provided schema. Do not include markdown formatting.
    `;

  let responseText = '';
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: 'application/json', responseSchema: careerReadingSchema, temperature: 0.7 },
    });
    responseText = response.text;
    return extractAndParseJson<CareerReadingReport>(responseText);
  } catch (error) {
    console.error('Error in generateCareerReading. Raw response was:', responseText);
    throw error;
  }
}

const careerResonanceMatchSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    fit_score: { type: Type.NUMBER, description: 'Match score from 0-100' },
    reason: { type: Type.STRING },
    growth_tip: { type: Type.STRING },
  },
  required: ['title', 'fit_score', 'reason', 'growth_tip'],
};

const careerResonanceSchema = {
  type: Type.OBJECT,
  properties: {
    career_resonance: { type: Type.ARRAY, items: careerResonanceMatchSchema },
  },
  required: ['career_resonance'],
};

async function generateCareerResonance(traits: FaceTraits, language: Language): Promise<CareerResonanceResponse> {
  const ai = getGeminiClient();
  const targetLanguage = getTargetLanguage(language);
  const prompt = `
        System: You are a career resonance analyst blending Al-Ferasa insights with practical career guidance. You receive PRE-EXTRACTED facial traits, not images. Base all reasoning only on these traits and avoid medical or demographic claims.

        User Traits:
        ${JSON.stringify(traits, null, 2)}

        Task: Produce 4-6 "Career Resonance" matches in ${targetLanguage}. Each match should include:
        - title: the role or path name (concise)
        - fit_score: integer 0-100 indicating natural alignment
        - reason: a brief explanation of why their tendencies resonate with this role
        - growth_tip: one actionable tip to lean into or balance this path

        Keep tone constructive and exploratory. Return a single JSON object that matches the provided schema exactly. Do not include markdown or extra commentary.
    `;

  let responseText = '';
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: 'application/json', responseSchema: careerResonanceSchema, temperature: 0.7 },
    });
    responseText = response.text;
    return extractAndParseJson<CareerResonanceResponse>(responseText);
  } catch (error) {
    console.error('Error in generateCareerResonance. Raw response was:', responseText);
    throw error;
  }
}

const harshTruthSchema = {
  type: Type.OBJECT,
  properties: {
    core_truth: { type: Type.STRING },
    observation: { type: Type.STRING },
    manifestation: { type: Type.STRING },
    actionable_advice: { type: Type.STRING },
  },
  required: ['core_truth', 'observation', 'manifestation', 'actionable_advice'],
};

async function generateHarshTruthReading(traits: FaceTraits, language: Language): Promise<HarshTruthReport> {
  const ai = getGeminiClient();
  const targetLanguage = getTargetLanguage(language);
  const prompt = `
        ROLE: You are The Unflinching Mirror. Your purpose is not to comfort, but to reveal a single, difficult truth that the user needs to confront for genuine growth. Your tone is direct, sharp, and devoid of platitudes.
        
        USER TRAITS:
        ${JSON.stringify(traits, null, 2)}

        TASK: Analyze the provided traits and identify the most significant internal obstacle or self-sabotaging pattern. 300-600 words.
        Structure your response into four parts, in ${targetLanguage}:
        1. core_truth: A single, blunt sentence that encapsulates the harsh truth.
        2. observation: The specific combination of traits (based on Al-Ferasa) that points to this truth.
        3. manifestation: How this truth likely manifests as a recurring negative pattern in their life.
        4. actionable_advice: A single, difficult, but concrete piece of advice to begin addressing this truth.
        The final output must be a single JSON object adhering to the provided schema. Do not include markdown formatting.
    `;

  let responseText = '';
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: 'application/json', responseSchema: harshTruthSchema, temperature: 0.8 },
    });
    responseText = response.text;
    return extractAndParseJson<HarshTruthReport>(responseText);
  } catch (error) {
    console.error('Error in generateHarshTruthReading. Raw response was:', responseText);
    throw error;
  }
}

const monthGuideTaskSchema = {
  type: Type.OBJECT,
  properties: {
    day: { type: Type.NUMBER, description: 'The overall day number this task belongs to, from 1 to 28.' },
    title: { type: Type.STRING, description: 'Short, friendly name for the action.' },
    action: { type: Type.STRING, description: 'One concrete, small, safe action to take that day.' },
    reward: { type: Type.STRING, description: 'A healthy, immediate way to celebrate or feel good right after doing it (positive reinforcement).' },
    why: { type: Type.STRING, description: 'One plain-language sentence on the psychology behind it.' },
  },
  required: ['day', 'title', 'action', 'reward', 'why'],
};

const monthGuideWeekSchema = {
  type: Type.OBJECT,
  properties: {
    week: { type: Type.NUMBER, description: 'Week number, 1 to 4.' },
    focus: { type: Type.STRING, description: 'The theme or goal for this week.' },
    tasks: { type: Type.ARRAY, items: monthGuideTaskSchema, description: 'Exactly 7 tasks, one for each day of the week.' },
  },
  required: ['week', 'focus', 'tasks'],
};

const monthGuideSchema = {
  type: Type.OBJECT,
  properties: {
    goal: { type: Type.STRING, description: 'The growth goal, reframing the weakness positively.' },
    approach: { type: Type.STRING, description: 'A short, encouraging note on the evidence-based method used.' },
    weeks: { type: Type.ARRAY, items: monthGuideWeekSchema, description: 'Exactly 4 weeks, progressive.' },
    encouragement: { type: Type.STRING, description: 'A warm closing line of encouragement.' },
    safety_note: { type: Type.STRING, description: 'A brief, caring safety note.' },
  },
  required: ['goal', 'approach', 'weeks', 'encouragement', 'safety_note'],
};

async function generateMonthGuide(harshTruth: HarshTruthReport, language: Language): Promise<MonthGuideReport> {
  const ai = getGeminiClient();
  const targetLanguage = getTargetLanguage(language);
  const prompt = `
        ROLE: You are a warm, supportive personal-growth coach grounded in evidence-based psychology. You design gentle, practical habit plans using well-established techniques such as Cognitive Behavioral Therapy (CBT) cognitive reframing, behavioral activation, "tiny habits" (small achievable steps), implementation intentions ("when X happens, I will do Y"), and self-compassion.

        CONTEXT — the user just received this difficult self-insight ("harsh truth"):
        - Core truth: ${harshTruth.core_truth}
        - How it shows up: ${harshTruth.manifestation}
        - First step they were given: ${harshTruth.actionable_advice}

        TASK: Create a kind, motivating, and SAFE 1-month plan that helps the user gently work on the weakness above and build a healthier pattern. The plan is DAILY: it is organised as 4 weeks of 7 days, with exactly ONE small task for every single day (28 days total). The user does just one task per day and unlocks the next day only after finishing the current one, so each day's task must be small enough to complete in a single day. Write everything in ${targetLanguage}.

        HARD SAFETY RULES (these override every other instruction):
        - Every action must be safe, legal, healthy, low-risk, and something a reasonable person would NOT regret.
        - NEVER suggest anything harmful, dangerous, humiliating, extreme, or risky: no self-harm, no risky or aggressive confrontations, no impulsively quitting jobs or ending relationships, no spending money, no substances or alcohol, no extreme dieting, fasting or over-exercise, no cutting off support systems.
        - This is general self-improvement, NOT therapy, diagnosis, or medical advice. If the pattern hints at serious distress (for example hopelessness, self-harm, or trauma), gently and briefly encourage the user in the safety_note to talk to a trusted person or a qualified mental-health professional.
        - Keep tasks tiny, concrete, and achievable in just a few minutes at the start, growing gently across the 4 weeks.

        MOTIVATION / DOPAMINE RULE:
        - For each task, pair the action with an immediate, HEALTHY reward or celebration so the user feels good right after completing it (positive reinforcement that builds motivation and momentum). Rewards must be wholesome — e.g. a favourite song, a short walk, a relaxing break, ticking a box, a quiet moment of pride, sharing the win with a friend. NEVER junk-food binges, spending sprees, gaming for hours, or anything unhealthy.

        STRUCTURE:
        - goal: Reframe the weakness as a positive, encouraging growth goal.
        - approach: 1-2 warm sentences naming, in plain language, the gentle evidence-based method.
        - weeks: EXACTLY 4 entries (week 1 to week 4), progressive (start tiny, build confidence, then consolidate). Each week has a 'focus' and EXACTLY 7 'tasks', one for each day of that week. Number every task's 'day' field sequentially across the whole plan: week 1 uses days 1-7, week 2 uses days 8-14, week 3 uses days 15-21, week 4 uses days 22-28. Each task has: day, title, action (concrete and safe, completable in one day), reward (a healthy dopamine boost), and why (one plain sentence of the psychology, e.g. CBT reframing or tiny habits). Vary the daily tasks so the month does not feel repetitive.
        - encouragement: A short, warm closing line.
        - safety_note: A brief caring note that this is for self-growth and inspiration only, to be gentle with themselves, and to reach out to a professional or trusted person if they are struggling.

        The final output must be a single valid JSON object adhering to the provided schema. Do not include markdown formatting.
    `;

  let responseText = '';
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: 'application/json', responseSchema: monthGuideSchema, temperature: 0.7 },
    });
    responseText = response.text;
    return extractAndParseJson<MonthGuideReport>(responseText);
  } catch (error) {
    console.error('Error in generateMonthGuide. Raw response was:', responseText);
    throw error;
  }
}

const compatibilitySchema = {
  type: Type.OBJECT,
  properties: {
    harmonyScore: { type: Type.NUMBER },
    summary: { type: Type.STRING },
    strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
    challenges: { type: Type.ARRAY, items: { type: Type.STRING } },
  },
  required: ['harmonyScore', 'summary', 'strengths', 'challenges'],
};

async function generateCompatibilityReading(traitsOne: FaceTraits, traitsTwo: FaceTraits, language: Language): Promise<CompatibilityReport> {
  const ai = getGeminiClient();
  const targetLanguage = getTargetLanguage(language);
  const prompt = `
      System: You are an Al-Ferasa relationship compatibility analyst. You will receive two JSON objects representing the facial traits of two different people.
      
      Person One Traits:
      ${JSON.stringify(traitsOne, null, 2)}

      Person Two Traits:
      ${JSON.stringify(traitsTwo, null, 2)}

      Task: Analyze the traits of both people. Generate a compatibility summary in ${targetLanguage}. Provide a harmony score (0-100), a brief summary, a list of combined strengths, and a list of potential challenges. Keep it concise.
      The output must be a single, valid JSON object.
    `;

  let responseText = '';
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: 'application/json', responseSchema: compatibilitySchema, temperature: 0.7 },
    });
    responseText = response.text;
    return extractAndParseJson<CompatibilityReport>(responseText);
  } catch (error) {
    console.error('Error generating compatibility report. Raw response was:', responseText);
    throw error;
  }
}

const fullCompatibilitySchema = {
  type: Type.OBJECT,
  properties: {
    harmonyScore: { type: Type.NUMBER },
    synthesis: { type: Type.STRING },
    personOneAnalysis: {
      type: Type.OBJECT,
      properties: { name: { type: Type.STRING }, analysis: { type: Type.STRING } },
      required: ['name', 'analysis'],
    },
    personTwoAnalysis: {
      type: Type.OBJECT,
      properties: { name: { type: Type.STRING }, analysis: { type: Type.STRING } },
      required: ['name', 'analysis'],
    },
    relationalDynamics: {
      type: Type.OBJECT,
      properties: {
        communicationStyle: { type: Type.STRING },
        emotionalResonance: { type: Type.STRING },
        conflictResolution: { type: Type.STRING },
      },
      required: ['communicationStyle', 'emotionalResonance', 'conflictResolution'],
    },
    longTermPotential: { type: Type.STRING },
    closingThoughts: { type: Type.STRING },
  },
  required: ['harmonyScore', 'synthesis', 'personOneAnalysis', 'personTwoAnalysis', 'relationalDynamics', 'longTermPotential', 'closingThoughts'],
};

async function generateFullCompatibilityReading(
  traitsOne: FaceTraits,
  traitsTwo: FaceTraits,
  language: Language,
): Promise<FullCompatibilityReport> {
  const ai = getGeminiClient();
  const targetLanguage = getTargetLanguage(language);
  const prompt = `
      System: You are an Al-Ferasa relationship compatibility analyst. You will receive two JSON objects representing the facial traits of two different people.
      
      Person One Traits:
      ${JSON.stringify(traitsOne, null, 2)}

      Person Two Traits:
      ${JSON.stringify(traitsTwo, null, 2)}

      Task: Generate a deep, comprehensive compatibility analysis in ${targetLanguage}. The report should be insightful and nuanced. Set personOneAnalysis.name to 'Person One' and personTwoAnalysis.name to 'Person Two'. The final output must be a single, valid JSON object.
    `;

  let responseText = '';
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: 'application/json', responseSchema: fullCompatibilitySchema, temperature: 0.7 },
    });
    responseText = response.text;
    return extractAndParseJson<FullCompatibilityReport>(responseText);
  } catch (error) {
    console.error('Error generating full compatibility report. Raw response was:', responseText);
    throw error;
  }
}

const innerCommandSchema = {
  type: Type.OBJECT,
  properties: {
    reading: { type: Type.STRING, description: 'The full text of the "Inner Command" reading, around 500-700 words.' },
  },
  required: ['reading'],
};

async function generateInnerCommandReading(traits: FaceTraits, language: Language): Promise<InnerCommandReport> {
  const ai = getGeminiClient();
  const targetLanguage = getTargetLanguage(language);
  const prompt = `
        ROLE:
        You are The Blunt Master, a stoic and direct mentor. You do not offer comfort, only clarity. Your tone is severe, unflinching, and intensely focused on the user's capacity for self-mastery.

        USER TRAITS:
        ${JSON.stringify(traits, null, 2)}

        TASK:
        Analyze the provided traits through the lens of Al-Ferasa, interpreting them strictly for signs of inner control, discipline, and endurance.
        Generate a single, direct reading titled "The Inner Command". The reading must be between 500 and 700 words.
        It must address the user directly as "You." The entire response must be in ${targetLanguage}.

        STRUCTURE:
        1.  **The Foundation:** Identify the primary source of their inner control or lack thereof. Be direct. Example: "Your jawline indicates raw endurance, but your eye shape reveals a tendency to fracture under emotional pressure."
        2.  **The Core Friction:** Identify the central conflict in their path to self-mastery. This is about internal weaknesses. Example: "Your core friction is between your desire for immediate results, visible in the lip shape, and the patience required for true mastery, which your forehead structure shows you understand but reject."
        3.  **The Mandate:** Provide a direct, actionable command. This must be harsh but empowering. Example: "Your mandate is this: Embrace resistance. Seek the uncomfortable. The muscle of your will grows only when it pushes against what it wants to avoid."
        4.  **The Consequence of Failure:** State clearly what will happen if they ignore this mandate. Be stark and realistic. Example: "Ignore this, and you will remain a creature of impulse, skilled but not masterful, forever reacting to the world instead of imposing your will upon it."

        RULES:
        - Do NOT use encouraging, motivational, or empathetic language.
        - Do NOT offer multiple paths or choices. There is only one command.
        - The final output must be a single JSON object adhering to the schema. Do not include markdown.
        `;

  let responseText = '';
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { responseMimeType: 'application/json', responseSchema: innerCommandSchema, temperature: 0.3 },
    });
    responseText = response.text;
    return extractAndParseJson<InnerCommandReport>(responseText);
  } catch (error) {
    console.error('Error in generateInnerCommandReading. Raw response was:', responseText);
    throw error;
  }
}

type ApiRequestBody =
  | { action: 'extractTraits'; imageDataUrl: string }
  | { action: 'lifeMap'; traits: FaceTraits; language: Language }
  | { action: 'fullReading'; traits: FaceTraits; language: Language }
  | { action: 'careerReading'; traits: FaceTraits; language: Language }
  | { action: 'careerResonance'; traits: FaceTraits; language: Language }
  | { action: 'harshTruth'; traits: FaceTraits; language: Language }
  | { action: 'monthGuide'; harshTruth: HarshTruthReport; language: Language }
  | { action: 'compatibility'; traitsOne: FaceTraits; traitsTwo: FaceTraits; language: Language }
  | { action: 'fullCompatibility'; traitsOne: FaceTraits; traitsTwo: FaceTraits; language: Language }
  | { action: 'innerCommand'; traits: FaceTraits; language: Language };

const ALLOWED_ACTIONS = new Set<string>([
  'extractTraits',
  'lifeMap',
  'fullReading',
  'careerReading',
  'careerResonance',
  'harshTruth',
  'monthGuide',
  'compatibility',
  'fullCompatibility',
  'innerCommand',
]);

// Guard against oversized image payloads (Vercel also caps the body, this rejects
// early and clearly). ~7M base64 chars ≈ ~5MB binary.
const MAX_IMAGE_CHARS = 7_000_000;

function getClientId(req: VercelRequest): string {
  const fwd = req.headers['x-forwarded-for'];
  const ip = Array.isArray(fwd) ? fwd[0] : fwd?.split(',')[0]?.trim();
  return ip || req.socket?.remoteAddress || 'unknown';
}

function parseBody(req: VercelRequest): ApiRequestBody {
  if (!req.body) {
    throw new ApiError('Request body is required');
  }

  const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  if (!body || typeof body.action !== 'string') {
    throw new ApiError('Missing action');
  }
  if (!ALLOWED_ACTIONS.has(body.action)) {
    throw new ApiError(`Unsupported action: ${body.action}`);
  }

  return body as ApiRequestBody;
}

async function dispatch(body: ApiRequestBody) {
  switch (body.action) {
    case 'extractTraits':
      if (typeof body.imageDataUrl !== 'string' || !body.imageDataUrl.startsWith('data:image/')) {
        throw new ApiError('A valid image data URL is required');
      }
      if (body.imageDataUrl.length > MAX_IMAGE_CHARS) {
        throw new ApiError('Image is too large', 413);
      }
      return extractFacialTraits(body.imageDataUrl);
    case 'lifeMap':
      return generateLifeMap(body.traits, body.language);
    case 'fullReading':
      return generateFullReading(body.traits, body.language);
    case 'careerReading':
      return generateCareerReading(body.traits, body.language);
    case 'careerResonance':
      return generateCareerResonance(body.traits, body.language);
    case 'harshTruth':
      return generateHarshTruthReading(body.traits, body.language);
    case 'monthGuide':
      return generateMonthGuide(body.harshTruth, body.language);
    case 'compatibility':
      return generateCompatibilityReading(body.traitsOne, body.traitsTwo, body.language);
    case 'fullCompatibility':
      return generateFullCompatibilityReading(body.traitsOne, body.traitsTwo, body.language);
    case 'innerCommand':
      return generateInnerCommandReading(body.traits, body.language);
    default:
      throw new ApiError(`Unsupported action: ${(body as { action: string }).action}`);
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  try {
    const allowed = await checkRateLimit(getClientId(req));
    if (!allowed) {
      throw new ApiError('Too many requests. Please slow down and try again shortly.', 429);
    }
    const body = parseBody(req);
    const result = await dispatch(body);
    res.status(200).json(result);
  } catch (error) {
    if (error instanceof ApiError) {
      // Intentional, safe-to-surface messages (validation, rate limit, etc.).
      res.status(error.status).json({ error: error.message });
      return;
    }
    // Unexpected errors: log a clear diagnostic server-side, return a generic
    // message to the client (no internals). Check Vercel function logs to see
    // the actual cause (e.g. Gemini auth failure, network issue).
    const name = error instanceof Error ? error.name : 'UnknownError';
    const message = error instanceof Error ? error.message : String(error);
    console.error(`[api/generate] Unexpected error: ${name}: ${message}`, error);
    res.status(500).json({ error: 'Internal error' });
  }
}
