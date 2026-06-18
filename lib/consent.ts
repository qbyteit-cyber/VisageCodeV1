// Biometric-processing consent record (GDPR Art. 9 explicit consent + AI Act
// Art. 50(3) biometric-categorisation transparency).
//
// Stored locally as a durable, versioned record of the user's explicit opt-in.
// Bump CONSENT_VERSION whenever the consent wording or the processing it covers
// materially changes, so that previously-granted consent is re-requested.
const CONSENT_KEY = 'alferasaBiometricConsent_v1';

export const CONSENT_VERSION = 1;

export interface BiometricConsentRecord {
  version: number;
  grantedAt: string; // ISO timestamp — the durable consent record
  biometricProcessing: boolean;
  ageConfirmed: boolean;
}

/** Returns the stored consent record, or null if absent/invalid/outdated. */
export function getBiometricConsent(): BiometricConsentRecord | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BiometricConsentRecord;
    // A record from an older consent version no longer counts as valid consent.
    if (!parsed || parsed.version !== CONSENT_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

/** True only when both granular consents (biometric processing + age) are on record. */
export function hasBiometricConsent(): boolean {
  const record = getBiometricConsent();
  return !!record && record.biometricProcessing === true && record.ageConfirmed === true;
}

/** Persists an explicit, granular consent record. Call only after the user opts in. */
export function recordBiometricConsent(): BiometricConsentRecord {
  const record: BiometricConsentRecord = {
    version: CONSENT_VERSION,
    grantedAt: new Date().toISOString(),
    biometricProcessing: true,
    ageConfirmed: true,
  };
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(record));
  } catch (e) {
    console.error('Failed to persist biometric consent record:', e);
  }
  return record;
}

/** Withdraws consent (Art. 7(3)). Next biometric action will re-prompt. */
export function revokeBiometricConsent(): void {
  try {
    localStorage.removeItem(CONSENT_KEY);
  } catch (e) {
    console.error('Failed to revoke biometric consent:', e);
  }
}
