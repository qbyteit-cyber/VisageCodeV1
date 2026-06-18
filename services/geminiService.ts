import type {
  CareerReadingReport,
  CareerResonanceResponse,
  CompatibilityReport,
  FaceSnapshot,
  FaceTraits,
  FullCompatibilityReport,
  FullReadingJson,
  HarshTruthReport,
  InnerCommandReport,
  Language,
  LifeMapReport,
  MonthGuideReport,
} from '../types';

const SNAPSHOT_CACHE_KEY = 'alferasaFaceSnapshots_v1';
const API_ROUTE = '/api/generate';

type ApiRequestPayload =
  | { action: 'extractTraits'; imageDataUrl: string }
  | { action: 'lifeMap'; traits: FaceTraits; language: Language }
  | { action: 'fullReading'; traits: FaceTraits; language: Language }
  | { action: 'careerReading'; traits: FaceTraits; language: Language }
  | { action: 'harshTruth'; traits: FaceTraits; language: Language }
  | { action: 'monthGuide'; harshTruth: HarshTruthReport; language: Language }
  | { action: 'compatibility'; traitsOne: FaceTraits; traitsTwo: FaceTraits; language: Language }
  | { action: 'fullCompatibility'; traitsOne: FaceTraits; traitsTwo: FaceTraits; language: Language }
  | { action: 'careerResonance'; traits: FaceTraits; language: Language }
  | { action: 'innerCommand'; traits: FaceTraits; language: Language };

async function sha256(str: string): Promise<string> {
  const buffer = new TextEncoder().encode(str);
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function callGenerateEndpoint<T>(payload: ApiRequestPayload): Promise<T> {
  const response = await fetch(API_ROUTE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const text = await response.text();
  let parsed: unknown = null;
  if (text) {
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = null;
    }
  }

  if (!response.ok) {
    const errorMessage =
      parsed && typeof parsed === 'object' && parsed !== null && 'error' in parsed
        ? String((parsed as { error?: unknown }).error ?? 'Request failed')
        : text || 'Request failed';
    throw new Error(errorMessage);
  }

  return parsed as T;
}

const requestFaceTraits = (imageDataUrl: string) =>
  callGenerateEndpoint<FaceTraits>({ action: 'extractTraits', imageDataUrl });

export const getOrCreateFaceSnapshot = async (imageDataUrl: string): Promise<FaceSnapshot> => {
  const base64 = imageDataUrl.split(',')[1] ?? imageDataUrl;
  const imageHash = await sha256(base64);

  try {
    const cachedSnapshotsRaw = localStorage.getItem(SNAPSHOT_CACHE_KEY);
    const cachedSnapshots: FaceSnapshot[] = cachedSnapshotsRaw ? JSON.parse(cachedSnapshotsRaw) : [];

    const existingSnapshot = cachedSnapshots.find((snapshot) => snapshot.imageHash === imageHash);
    if (existingSnapshot) {
      console.log('Returning cached face snapshot.');
      return existingSnapshot;
    }

    console.log('No cache found. Creating new face snapshot.');
    const traitsJson = await requestFaceTraits(imageDataUrl);
    const newSnapshot: FaceSnapshot = {
      imageHash,
      traitsJson,
      createdAt: new Date().toISOString(),
    };

    cachedSnapshots.push(newSnapshot);
    localStorage.setItem(SNAPSHOT_CACHE_KEY, JSON.stringify(cachedSnapshots));

    return newSnapshot;
  } catch (error) {
    console.error('Failed to manage face snapshot cache:', error);
    const traitsJson = await requestFaceTraits(imageDataUrl);
    return {
      imageHash: `failed-to-cache-${Date.now()}`,
      traitsJson,
      createdAt: new Date().toISOString(),
    };
  }
};

export const generateLifeMap = (traits: FaceTraits, language: Language) =>
  callGenerateEndpoint<LifeMapReport>({ action: 'lifeMap', traits, language });

export const generateFullReading = (traits: FaceTraits, language: Language) =>
  callGenerateEndpoint<FullReadingJson>({ action: 'fullReading', traits, language });

export const generateCareerReading = (traits: FaceTraits, language: Language) =>
  callGenerateEndpoint<CareerReadingReport>({ action: 'careerReading', traits, language });

export const generateHarshTruthReading = (traits: FaceTraits, language: Language) =>
  callGenerateEndpoint<HarshTruthReport>({ action: 'harshTruth', traits, language });

export const generateMonthGuide = (harshTruth: HarshTruthReport, language: Language) =>
  callGenerateEndpoint<MonthGuideReport>({ action: 'monthGuide', harshTruth, language });

export const generateCompatibilityReading = (traitsOne: FaceTraits, traitsTwo: FaceTraits, language: Language) =>
  callGenerateEndpoint<CompatibilityReport>({ action: 'compatibility', traitsOne, traitsTwo, language });

export const generateFullCompatibilityReading = (traitsOne: FaceTraits, traitsTwo: FaceTraits, language: Language) =>
  callGenerateEndpoint<FullCompatibilityReport>({ action: 'fullCompatibility', traitsOne, traitsTwo, language });

export const generateInnerCommandReading = (traits: FaceTraits, language: Language) =>
  callGenerateEndpoint<InnerCommandReport>({ action: 'innerCommand', traits, language });

export const generateCareerResonance = (traits: FaceTraits, language: Language) =>
  callGenerateEndpoint<CareerResonanceResponse>({ action: 'careerResonance', traits, language });
