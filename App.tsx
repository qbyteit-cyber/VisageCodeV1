
import React, { useState, useCallback, useEffect, useMemo, Suspense, lazy } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import LoadingSpinner from './components/LoadingSpinner';
import ConsentModal from './components/ConsentModal';
import { getOrCreateFaceSnapshot, generateLifeMap, generateFullReading, generateCareerReading, generateHarshTruthReading, generateMonthGuide, generateCompatibilityReading, generateFullCompatibilityReading, generateInnerCommandReading } from './services/geminiService';
import type { HistoricalReport, Language, CompatibilityReport, FullCompatibilityReport, LegalRoute, MonthGuideProgress, PersonalityCheck, FaceTraits } from './types';
import { scoreSelfCheck } from './lib/personalityCheck';
import { readInviteFromUrl, clearInviteHash } from './lib/inviteLink';
import { hasBiometricConsent, recordBiometricConsent } from './lib/consent';
import { FaceIcon } from './components/icons';
import { t } from './lib/translations';
import OnboardingTour from './components/OnboardingTour';
import type { TourStep } from './components/OnboardingTour';
import type { LegalPagesContent } from './lib/legalPages';

const CameraScan = lazy(() => import('./components/CameraScan'));
const ReportView = lazy(() => import('./components/ReportView'));
const HistoryView = lazy(() => import('./components/HistoryView'));
const FullReadingModal = lazy(() => import('./components/FullReadingModal'));
const HarshTruthModal = lazy(() => import('./components/HarshTruthModal'));
const CompatibilityScan = lazy(() => import('./components/CompatibilityScan'));
const CompatibilityReportModal = lazy(() => import('./components/CompatibilityReportModal'));
const FullCompatibilityReportModal = lazy(() => import('./components/FullCompatibilityReportModal'));
const CareerReadingModal = lazy(() => import('./components/CareerReadingModal'));
const InnerCommandModal = lazy(() => import('./components/InnerCommandModal'));
const PersonalityCheckModal = lazy(() => import('./components/PersonalityCheckModal'));
const LegalPage = lazy(() => import('./components/LegalPage'));



enum AppState {
  Welcome,
  Scanning,
  Analyzing,
  Results,
  Error,
  History,
  CompatibilityScanning,
  CompatibilityAnalyzing,
}

type RoutePath = '/' | LegalRoute;

const normalizeRoute = (path: string): RoutePath => {
  switch (path) {
    case '/privacy':
    case '/terms':
    case '/cookies':
    case '/trust-center':
      return path;
    default:
      return '/';
  }
};

/**
 * Attempts to get a media stream from the user's camera, trying ideal constraints first
 * and falling back to a more generic request if the initial attempt fails.
 * @returns A promise that resolves to a MediaStream object.
 */
async function getCameraStream(): Promise<MediaStream> {
  const preferredConstraints = { video: { facingMode: 'user' } };
  const fallbackConstraints = { video: true };

  try {
    // Try preferred constraints first
    return await navigator.mediaDevices.getUserMedia(preferredConstraints);
  } catch (err) {
    console.warn('Could not get camera with preferred constraints, trying fallback.', err);
    try {
      // If it fails, try the fallback
      return await navigator.mediaDevices.getUserMedia(fallbackConstraints);
    } catch (fallbackErr) {
      console.error('Could not get camera with any constraints.', fallbackErr);
      throw fallbackErr;
    }
  }
}

const App: React.FC = () => {
  const [route, setRoute] = useState<RoutePath>(() => normalizeRoute(window.location.pathname));
  const [appState, setAppState] = useState<AppState>(AppState.Welcome);
  const [currentReport, setCurrentReport] = useState<HistoricalReport | null>(null);
  const [history, setHistory] = useState<HistoricalReport[]>([]);
  const [error, setError] = useState<string>('');
  const [language, setLanguage] = useState<Language>('en');

  // State for the "Full Reading" feature
  const [isFullReadingLoading, setIsFullReadingLoading] = useState(false);
  const [fullReadingError, setFullReadingError] = useState('');
  const [isFullReadingModalVisible, setIsFullReadingModalVisible] = useState(false);

  // State for the "Career Reading" feature
  const [isCareerReadingLoading, setIsCareerReadingLoading] = useState(false);
  const [careerReadingError, setCareerReadingError] = useState('');
  const [isCareerModalVisible, setIsCareerModalVisible] = useState(false);

  // State for "Harsh Truth" feature
  const [isHarshTruthLoading, setIsHarshTruthLoading] = useState(false);
  const [harshTruthError, setHarshTruthError] = useState('');
  const [isHarshTruthModalVisible, setIsHarshTruthModalVisible] = useState(false);
  const [isMonthGuideLoading, setIsMonthGuideLoading] = useState(false);
  const [monthGuideError, setMonthGuideError] = useState('');

  // State for "Inner Command" feature
  const [isInnerCommandLoading, setIsInnerCommandLoading] = useState(false);
  const [innerCommandError, setInnerCommandError] = useState('');
  const [isInnerCommandModalVisible, setIsInnerCommandModalVisible] = useState(false);
  const [isPersonalityCheckModalVisible, setIsPersonalityCheckModalVisible] = useState(false);

  // Compatibility invite from a shared link (sender's traits in URL hash)
  const [inviteFriendTraits, setInviteFriendTraits] = useState<FaceTraits | null>(null);

  // Pending biometric capture/processing action, held until explicit consent is granted.
  const [pendingConsentAction, setPendingConsentAction] = useState<(() => void) | null>(null);

  // State for Compatibility Scan
  const [compatibilityScanTarget, setCompatibilityScanTarget] = useState<'one' | 'two' | null>(null);
  const [personOneImage, setPersonOneImage] = useState<string | null>(null);
  const [personTwoImage, setPersonTwoImage] = useState<string | null>(null);
  const [compatibilityReport, setCompatibilityReport] = useState<CompatibilityReport | null>(null);
  const [isCompatibilityLoading, setIsCompatibilityLoading] = useState(false);
  const [compatibilityError, setCompatibilityError] = useState('');

  // State for Full Compatibility Scan
  const [fullCompatibilityReport, setFullCompatibilityReport] = useState<FullCompatibilityReport | null>(null);
  const [isFullCompatibilityLoading, setIsFullCompatibilityLoading] = useState(false);
  const [fullCompatibilityError, setFullCompatibilityError] = useState('');

  // State for Onboarding Tour
  const [isTourActive, setIsTourActive] = useState(false);
  const [tourStep, setTourStep] = useState(0);

  const [legalContent, setLegalContent] = useState<LegalPagesContent | null>(null);
  const [isLegalLoading, setIsLegalLoading] = useState(false);
  const [legalError, setLegalError] = useState('');

  const tourSteps = useMemo<TourStep[]>(() => [
    { selector: '[data-tour-id="begin-reading-btn"]', title: t('tourWelcomeTitle', language), content: t('tourWelcomeContent', language) },
    { selector: '[data-tour-id="language-selector"]', title: t('tourLanguageTitle', language), content: t('tourLanguageContent', language) },
    { selector: '[data-tour-id="learn-more-btn"]', title: t('tourLearnTitle', language), content: t('tourLearnContent', language) },
    { selector: '[data-tour-id="camera-feedback"]', title: t('tourScanTitle', language), content: t('tourScanContent', language), requiresAppState: AppState.Scanning },
    { selector: '[data-tour-id="report-image-card"]', title: t('tourReportTitle', language), content: t('tourReportContent', language), requiresAppState: AppState.Results },
    { selector: '[data-tour-id="personality-profile-card"]', title: t('tourPersonalityTitle', language), content: t('tourPersonalityContent', language), requiresAppState: AppState.Results },
    { selector: '[data-tour-id="career-paths-card"]', title: t('tourCareerTitle', language), content: t('tourCareerContent', language), requiresAppState: AppState.Results },
    { selector: '[data-tour-id="new-reading-btn"]', title: t('tourEndTitle', language), content: t('tourEndContent', language), requiresAppState: AppState.Results }
  ], [language]);



  useEffect(() => {
    const handlePopstate = () => {
      const normalized = normalizeRoute(window.location.pathname);
      setRoute(normalized);
      if (normalized === '/') {
        setAppState(AppState.Welcome);
      }
    };
    window.addEventListener('popstate', handlePopstate);
    return () => window.removeEventListener('popstate', handlePopstate);
  }, []);

  const handleNavigate = useCallback((path: RoutePath, event?: React.MouseEvent) => {
    if (event) {
      event.preventDefault();
    }
    const normalized = normalizeRoute(path);
    if (normalized === route) return;
    window.history.pushState({}, '', normalized);
    setRoute(normalized);
    if (normalized === '/') {
      setAppState(AppState.Welcome);
    }
  }, [route]);

  // Load history and check for tour status on initial mount
  useEffect(() => {
    try {
      const hasCompletedTour = localStorage.getItem('alferasaTourCompleted');
      if (!hasCompletedTour) {
        setIsTourActive(true);
      }
      const storedHistory = localStorage.getItem('alferasaHistory');
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (e) {
      console.error("Failed to initialize from localStorage", e);
    }

    // If the URL carries a Compatibility invite from a friend, decode it
    // (client-side only — the hash never reaches the server) and stash it
    // so the Compatibility flow can use it as the "other person".
    const invited = readInviteFromUrl();
    if (invited) {
      setInviteFriendTraits(invited);
      clearInviteHash();
    }
  }, []);

  useEffect(() => {
    if (route === '/') {
      setLegalError('');
      setIsLegalLoading(false);
      return;
    }
    if (legalContent) return;

    setIsLegalLoading(true);
    import('./lib/legalPages')
      .then(({ legalPages }) => {
        setLegalContent(legalPages);
        setLegalError('');
      })
      .catch((err) => {
        console.error('Failed to load legal content:', err);
        setLegalError(t('errorGeneric', language));
      })
      .finally(() => setIsLegalLoading(false));
  }, [legalContent, route, language]);

  // --- TOUR LOGIC ---
  const handleCloseTour = useCallback(() => {
    setIsTourActive(false);
    try {
      localStorage.setItem('alferasaTourCompleted', 'true');
    } catch (e) {
      console.error("Failed to save tour status to localStorage", e);
    }
  }, []);

  const handleNextStep = useCallback(() => {
    const nextStep = tourStep + 1;
    if (nextStep >= tourSteps.length) {
      handleCloseTour();
    } else {
      setTourStep(nextStep);
    }
  }, [tourStep, tourSteps.length, handleCloseTour]);

  const handlePrevStep = useCallback(() => {
    setTourStep(prev => Math.max(0, prev - 1));
  }, []);

  // --- APP ACTIONS ---

  // Gate any biometric capture/processing behind explicit, granular opt-in consent.
  // If consent is already on record, run immediately; otherwise stash the action and
  // surface the consent modal — the stored fn runs once (and only if) the user opts in.
  const requireBiometricConsent = useCallback((action: () => void) => {
    if (hasBiometricConsent()) action();
    else setPendingConsentAction(() => action);
  }, []);

  const openCamera = useCallback(async () => {
    try {
      const stream = await getCameraStream();
      stream.getTracks().forEach(track => track.stop());
      setAppState(AppState.Scanning);
    } catch (err) {
      console.error("Error accessing camera:", err);
      let errorMessage = t('errorCameraAccess', language);
      if (err instanceof DOMException) {
        switch (err.name) {
          case 'NotAllowedError':
          case 'PermissionDeniedError':
            errorMessage = t('errorCameraDenied', language);
            break;
          case 'NotFoundError':
          case 'DevicesNotFoundError':
            errorMessage = t('errorCameraNotFound', language);
            break;
          case 'NotReadableError':
          case 'TrackStartError':
            errorMessage = t('errorCameraInUse', language);
            break;
        }
      }
      setError(errorMessage);
      setAppState(AppState.Error);
    }
  }, [language]);

  // Opening the camera is itself biometric capture → gate it before the lens activates.
  const handleStartScan = useCallback(() => {
    requireBiometricConsent(() => { void openCamera(); });
  }, [requireBiometricConsent, openCamera]);

  // Effect to handle app state changes required by the tour, preventing recursion
  useEffect(() => {
    if (!isTourActive) return;
    const currentStepConfig = tourSteps[tourStep];
    if (currentStepConfig?.requiresAppState === AppState.Scanning && appState !== AppState.Scanning) {
      handleStartScan();
    }
  }, [isTourActive, tourStep, appState, tourSteps, handleStartScan]);

  const handleBeginReadingClick = useCallback(() => {
    // If on the welcome screen part of the tour, just advance the tour.
    // The useEffect will handle transitioning to the scan screen when needed.
    if (isTourActive && tourStep < 3) {
      handleNextStep();
    } else {

      handleStartScan();
    }
  }, [isTourActive, tourStep, handleNextStep, handleStartScan]);

  const handleCompatibilityCapture = useCallback(async (imageData: string) => {
    if (compatibilityScanTarget === 'one') {
      setPersonOneImage(imageData);
    } else if (compatibilityScanTarget === 'two') {
      setPersonTwoImage(imageData);
    }
    setCompatibilityScanTarget(null);
    setAppState(AppState.CompatibilityScanning);
  }, [compatibilityScanTarget]);

  // The image only leaves the device inside processCapture (→ Gemini), so this is the
  // definitive GDPR Art. 9 processing point; handleCapture gates it behind consent.
  const processCapture = useCallback(async (imageData: string) => {
    setAppState(AppState.Analyzing);
    try {
      // OPTIMIZATION: Get or create a cached snapshot of facial traits.
      // This is the only time a powerful vision model is called for a given image.
      const snapshot = await getOrCreateFaceSnapshot(imageData);

      // Generate the initial life map using the fast model and cached traits.
      const lifeMap = await generateLifeMap(snapshot.traitsJson, language);

      const newHistoricalReport: HistoricalReport = {
        ...lifeMap,
        date: new Date().toISOString(),
        image: imageData, // Keep image for display
        snapshot: snapshot // Store snapshot for reuse in all other readings
      };

      setCurrentReport(newHistoricalReport);
      setHistory((prevHistory) => {
        const updatedHistory = [newHistoricalReport, ...prevHistory];
        localStorage.setItem('alferasaHistory', JSON.stringify(updatedHistory));
        return updatedHistory;
      });
      setAppState(AppState.Results);
      if (isTourActive) {
        handleNextStep();
      }
    } catch (err) {
      console.error("Failed to generate life map:", err);
      setError(t('errorApi', language));
      setAppState(AppState.Error);
    }
  }, [language, isTourActive, handleNextStep]);

  const handleCapture = useCallback((imageData: string) => {
    // Compatibility sub-flow captures a third party and is handled separately (not gated here).
    if (compatibilityScanTarget) {
      handleCompatibilityCapture(imageData);
      return;
    }
    requireBiometricConsent(() => { void processCapture(imageData); });
  }, [compatibilityScanTarget, handleCompatibilityCapture, requireBiometricConsent, processCapture]);

  const handleNewReading = useCallback(() => {
    if (isTourActive) {
      handleNextStep();
      return;
    }
    setCurrentReport(null);
    setFullReadingError('');
    setCareerReadingError('');
    setHarshTruthError('');
    setMonthGuideError('');
    setInnerCommandError('');
    handleStartScan();
  }, [isTourActive, handleNextStep, handleStartScan]);

  const handleReset = useCallback(() => {
    setError('');
    setFullReadingError('');
    setCareerReadingError('');
    setHarshTruthError('');
    setMonthGuideError('');
    setInnerCommandError('');
    setAppState(AppState.Welcome);
  }, []);

  const handleBackToWelcome = useCallback(() => setAppState(AppState.Welcome), []);
  const handleViewHistory = useCallback(() => setAppState(AppState.History), []);

  const handleSelectReportFromHistory = useCallback((report: HistoricalReport) => {
    setCurrentReport(report);
    setAppState(AppState.Results);
  }, []);

  const handleRevealFullReading = useCallback(async () => {
    if (!currentReport?.snapshot) return;

    if (currentReport.fullReading) {
      setIsFullReadingModalVisible(true);
      return;
    }

    setIsFullReadingLoading(true);
    setFullReadingError('');
    try {
      const fullReport = await generateFullReading(currentReport.snapshot.traitsJson, language);
      const updatedReport = { ...currentReport, fullReading: fullReport };

      setCurrentReport(updatedReport);

      setHistory(prevHistory => {
        const newHistory = prevHistory.map(report =>
          report.date === updatedReport.date ? updatedReport : report
        );
        localStorage.setItem('alferasaHistory', JSON.stringify(newHistory));
        return newHistory;
      });

      setIsFullReadingModalVisible(true);
    } catch (err) {
      console.error("Failed to generate full reading:", err);
      setFullReadingError(t('errorApiModule', language));
    } finally {
      setIsFullReadingLoading(false);
    }
  }, [currentReport, language]);

  const handleRevealCareerPath = useCallback(async () => {
    if (!currentReport?.snapshot) return;

    if (currentReport.careerReading) {
      setIsCareerModalVisible(true);
      return;
    }

    setIsCareerReadingLoading(true);
    setCareerReadingError('');
    try {
      const careerReport = await generateCareerReading(currentReport.snapshot.traitsJson, language);
      const updatedReport = { ...currentReport, careerReading: careerReport };

      setCurrentReport(updatedReport);

      setHistory(prevHistory => {
        const newHistory = prevHistory.map(report =>
          report.date === updatedReport.date ? updatedReport : report
        );
        localStorage.setItem('alferasaHistory', JSON.stringify(newHistory));
        return newHistory;
      });

      setIsCareerModalVisible(true);
    } catch (err) {
      console.error("Failed to generate career reading:", err);
      setCareerReadingError(t('errorApiModule', language));
    } finally {
      setIsCareerReadingLoading(false);
    }
  }, [currentReport, language]);

  const handleRevealHarshTruth = useCallback(async () => {
    if (!currentReport?.snapshot) return;

    if (currentReport.harshTruth) {
      setIsHarshTruthModalVisible(true);
      return;
    }

    setIsHarshTruthLoading(true);
    setHarshTruthError('');
    try {
      const truth = await generateHarshTruthReading(currentReport.snapshot.traitsJson, language);
      const updatedReport = { ...currentReport, harshTruth: truth };

      setCurrentReport(updatedReport);

      setHistory(prevHistory => {
        const newHistory = prevHistory.map(report =>
          report.date === updatedReport.date ? updatedReport : report
        );
        localStorage.setItem('alferasaHistory', JSON.stringify(newHistory));
        return newHistory;
      });

      setIsHarshTruthModalVisible(true);
    } catch (err) {
      console.error("Failed to generate harsh truth reading:", err);
      setHarshTruthError(t('errorApiModule', language));
    } finally {
      setIsHarshTruthLoading(false);
    }
  }, [currentReport, language]);

  const handleRevealMonthGuide = useCallback(async () => {
    if (!currentReport?.harshTruth || currentReport.monthGuide) return;

    setIsMonthGuideLoading(true);
    setMonthGuideError('');
    try {
      const guide = await generateMonthGuide(currentReport.harshTruth, language);
      const updatedReport = { ...currentReport, monthGuide: guide };

      setCurrentReport(updatedReport);

      setHistory(prevHistory => {
        const newHistory = prevHistory.map(report =>
          report.date === updatedReport.date ? updatedReport : report
        );
        localStorage.setItem('alferasaHistory', JSON.stringify(newHistory));
        return newHistory;
      });
    } catch (err) {
      console.error("Failed to generate 1-month guide:", err);
      setMonthGuideError(t('errorApiModule', language));
    } finally {
      setIsMonthGuideLoading(false);
    }
  }, [currentReport, language]);

  const handleCompleteMonthGuideDay = useCallback((day: number) => {
    if (!currentReport) return;
    const existing = currentReport.monthGuideProgress;
    if (existing?.completedDays?.includes(day)) return;

    const now = new Date();
    // Streak grows when the previous completion was on the immediately preceding
    // calendar day; otherwise it resets to 1 (kept gentle — no shaming).
    let currentStreak = 1;
    if (existing?.lastCompletedAt) {
      const startOfToday = new Date(now);
      startOfToday.setHours(0, 0, 0, 0);
      const startOfPrev = new Date(existing.lastCompletedAt);
      startOfPrev.setHours(0, 0, 0, 0);
      const diffDays = Math.round((startOfToday.getTime() - startOfPrev.getTime()) / 86400000);
      if (diffDays <= 1) {
        currentStreak = (existing.currentStreak ?? 1) + (diffDays === 1 ? 1 : 0);
      }
    }
    const bestStreak = Math.max(existing?.bestStreak ?? 0, currentStreak);

    const updatedProgress: MonthGuideProgress = {
      completedDays: [...(existing?.completedDays ?? []), day],
      lastCompletedAt: now.toISOString(),
      currentStreak,
      bestStreak,
      reflections: existing?.reflections, // preserve any past reflections
    };
    const updatedReport = { ...currentReport, monthGuideProgress: updatedProgress };

    setCurrentReport(updatedReport);

    setHistory(prevHistory => {
      const newHistory = prevHistory.map(report =>
        report.date === updatedReport.date ? updatedReport : report
      );
      localStorage.setItem('alferasaHistory', JSON.stringify(newHistory));
      return newHistory;
    });
  }, [currentReport]);

  const handleSaveMonthGuideReflection = useCallback((day: number, mood: number, note?: string) => {
    if (!currentReport) return;
    const existing = currentReport.monthGuideProgress;
    if (!existing) return;

    const updatedProgress: MonthGuideProgress = {
      ...existing,
      reflections: {
        ...(existing.reflections ?? {}),
        [day]: { mood, note: note?.trim() || undefined, at: new Date().toISOString() },
      },
    };
    const updatedReport = { ...currentReport, monthGuideProgress: updatedProgress };

    setCurrentReport(updatedReport);
    setHistory(prevHistory => {
      const newHistory = prevHistory.map(report =>
        report.date === updatedReport.date ? updatedReport : report
      );
      localStorage.setItem('alferasaHistory', JSON.stringify(newHistory));
      return newHistory;
    });
  }, [currentReport]);

  const handleRevealInnerCommand = useCallback(async () => {
    if (!currentReport?.snapshot) return;

    if (currentReport.innerCommand) {
      setIsInnerCommandModalVisible(true);
      return;
    }

    setIsInnerCommandLoading(true);
    setInnerCommandError('');
    try {
      const reading = await generateInnerCommandReading(currentReport.snapshot.traitsJson, language);
      const updatedReport = { ...currentReport, innerCommand: reading };

      setCurrentReport(updatedReport);

      setHistory(prevHistory => {
        const newHistory = prevHistory.map(report =>
          report.date === updatedReport.date ? updatedReport : report
        );
        localStorage.setItem('alferasaHistory', JSON.stringify(newHistory));
        return newHistory;
      });

      setIsInnerCommandModalVisible(true);
    } catch (err) {
      console.error("Failed to generate inner command reading:", err);
      setInnerCommandError(t('errorApiModule', language));
    } finally {
      setIsInnerCommandLoading(false);
    }
  }, [currentReport, language]);

  const handleCloseFullReading = useCallback(() => setIsFullReadingModalVisible(false), []);
  const handleCloseHarshTruth = useCallback(() => setIsHarshTruthModalVisible(false), []);
  const handleCloseInnerCommand = useCallback(() => setIsInnerCommandModalVisible(false), []);

  const handleOpenPersonalityCheck = useCallback(() => setIsPersonalityCheckModalVisible(true), []);
  const handleClosePersonalityCheck = useCallback(() => setIsPersonalityCheckModalVisible(false), []);
  const handleSubmitPersonalityCheck = useCallback((answers: number[]) => {
    if (!currentReport) return;
    const computedScores = scoreSelfCheck(answers);
    const personalityCheck: PersonalityCheck = {
      tipiAnswers: answers,
      computedScores,
      takenAt: new Date().toISOString(),
    };
    const updatedReport: HistoricalReport = {
      ...currentReport,
      personalityCheck,
      personalityCheckHistory: [
        ...(currentReport.personalityCheckHistory ?? (currentReport.personalityCheck ? [currentReport.personalityCheck] : [])),
        personalityCheck,
      ],
    };

    setCurrentReport(updatedReport);
    setHistory(prevHistory => {
      const newHistory = prevHistory.map(report =>
        report.date === updatedReport.date ? updatedReport : report
      );
      localStorage.setItem('alferasaHistory', JSON.stringify(newHistory));
      return newHistory;
    });
    setIsPersonalityCheckModalVisible(false);
  }, [currentReport]);
  const handleCloseCareerReading = useCallback(() => setIsCareerModalVisible(false), []);

  const handleStartCompatibilityScan = useCallback(() => {
    setPersonOneImage(currentReport?.image || null);
    setPersonTwoImage(null);
    setCompatibilityReport(null);
    setCompatibilityError('');
    setFullCompatibilityReport(null);
    setFullCompatibilityError('');
    setAppState(AppState.CompatibilityScanning);
  }, [currentReport?.image]);

  const handleStartSubScan = useCallback((person: 'one' | 'two') => {
    setCompatibilityScanTarget(person);
    setAppState(AppState.Scanning);
  }, []);

  const handleUploadForPerson = useCallback((person: 'one' | 'two', imageData: string) => {
    if (person === 'one') {
      setPersonOneImage(imageData);
    } else {
      setPersonTwoImage(imageData);
    }
  }, []);

  const handleGenerateCompatibility = useCallback(async () => {
    if (!personOneImage) return;
    // The second person can be either a captured image OR a sender's traits
    // from a shared invite link (no image involved).
    if (!personTwoImage && !inviteFriendTraits) return;
    setAppState(AppState.CompatibilityAnalyzing);
    setIsCompatibilityLoading(true);
    setCompatibilityError('');
    try {
      const snapshotOne = await getOrCreateFaceSnapshot(personOneImage);
      const traitsTwo = inviteFriendTraits
        ? inviteFriendTraits
        : (await getOrCreateFaceSnapshot(personTwoImage as string)).traitsJson;

      const report = await generateCompatibilityReading(snapshotOne.traitsJson, traitsTwo, language);
      setCompatibilityReport(report);
    } catch (err) {
      console.error("Failed to generate compatibility report:", err);
      setCompatibilityError(t('errorApiModule', language));
    } finally {
      setIsCompatibilityLoading(false);
      setAppState(AppState.CompatibilityScanning);
    }
  }, [personOneImage, personTwoImage, inviteFriendTraits, language]);

  const handleGenerateFullCompatibility = useCallback(async () => {
    if (!personOneImage) return;
    if (!personTwoImage && !inviteFriendTraits) return;
    setIsFullCompatibilityLoading(true);
    setFullCompatibilityError('');
    try {
      const snapshotOne = await getOrCreateFaceSnapshot(personOneImage);
      const traitsTwo = inviteFriendTraits
        ? inviteFriendTraits
        : (await getOrCreateFaceSnapshot(personTwoImage as string)).traitsJson;

      const report = await generateFullCompatibilityReading(snapshotOne.traitsJson, traitsTwo, language);
      setFullCompatibilityReport(report);
    } catch (err) {
      console.error("Failed to generate full compatibility report:", err);
      setFullCompatibilityError(t('errorApiModule', language));
    } finally {
      setIsFullCompatibilityLoading(false);
    }
  }, [personOneImage, personTwoImage, inviteFriendTraits, language]);

  const handleCloseCompatibilityReport = useCallback(() => {
    setCompatibilityReport(null);
    // An invite is one-shot: once the user has seen the compatibility result,
    // clear the friend's traits so the next compat scan starts from a fresh
    // person-two slot (and dismisses the welcome-screen invite banner).
    setInviteFriendTraits(null);
  }, []);
  const handleCloseFullCompatibilityReport = useCallback(() => setFullCompatibilityReport(null), []);
  const handleBackToResults = useCallback(() => setAppState(AppState.Results), []);

  const renderWithFallback = (node: React.ReactNode, message?: string) => (
    <Suspense
      fallback={
        <div className="screen-center" role="status" aria-live="polite" aria-busy="true">
          <LoadingSpinner />
          {message && <p style={{ marginTop: '0.75rem', color: 'var(--color-text-dim)' }}>{message}</p>}
        </div>
      }
    >
      {node}
    </Suspense>
  );

  const renderContent = () => {
    switch (appState) {
      case AppState.Welcome:
        return <WelcomeScreen onStartScan={handleBeginReadingClick} onUploadPhoto={handleCapture} onViewHistory={handleViewHistory} language={language} onLanguageChange={setLanguage} onNavigate={handleNavigate} inviteActive={!!inviteFriendTraits} onDismissInvite={() => setInviteFriendTraits(null)} />;
      case AppState.Scanning:
        return renderWithFallback(
          <CameraScan
            onCapture={handleCapture}
            onBack={compatibilityScanTarget ? () => setAppState(AppState.CompatibilityScanning) : handleBackToWelcome}
            language={language}
          />,
          t('cameraInitializing', language)
        );
      case AppState.Analyzing:
      case AppState.CompatibilityAnalyzing:
        return (
          <div className="screen-center" role="status" aria-live="polite" aria-busy="true">
            <LoadingSpinner />
            <h2 style={{ marginTop: '1.5rem', color: 'var(--accent-primary)' }}>
              {t('analyzingTitle', language)}
            </h2>
            <p style={{ marginTop: '0.5rem', color: 'var(--color-text-dim)' }}>
              {t('analyzingSubtitle', language)}
            </p>
          </div>
        );
      case AppState.Results:
        return currentReport && (
          <>
            {renderWithFallback(
              <ReportView
                report={currentReport}
                onNewReading={handleNewReading}
                onBackToHome={handleBackToWelcome}
                language={language}
                onRevealFullReading={handleRevealFullReading}
                isFullReadingLoading={isFullReadingLoading}
                fullReadingError={fullReadingError}
                onRevealCareerPath={handleRevealCareerPath}
                isCareerReadingLoading={isCareerReadingLoading}
                careerReadingError={careerReadingError}
                onRevealHarshTruth={handleRevealHarshTruth}
                isHarshTruthLoading={isHarshTruthLoading}
                harshTruthError={harshTruthError}
                onRevealInnerCommand={handleRevealInnerCommand}
                isInnerCommandLoading={isInnerCommandLoading}
                innerCommandError={innerCommandError}
                onStartCompatibilityScan={handleStartCompatibilityScan}
                personalityCheck={currentReport.personalityCheck ?? null}
                onOpenPersonalityCheck={handleOpenPersonalityCheck}
              />
            )}
            {isPersonalityCheckModalVisible && renderWithFallback(<PersonalityCheckModal initialAnswers={currentReport.personalityCheck?.tipiAnswers} onSubmit={handleSubmitPersonalityCheck} onClose={handleClosePersonalityCheck} language={language} />)}
            {isFullReadingModalVisible && currentReport.fullReading && renderWithFallback(<FullReadingModal report={currentReport.fullReading} onClose={handleCloseFullReading} language={language} />)}
            {isHarshTruthModalVisible && currentReport.harshTruth && renderWithFallback(<HarshTruthModal reading={currentReport.harshTruth} monthGuide={currentReport.monthGuide ?? null} onRevealMonthGuide={handleRevealMonthGuide} isMonthGuideLoading={isMonthGuideLoading} monthGuideError={monthGuideError} monthGuideProgress={currentReport.monthGuideProgress ?? null} onCompleteMonthGuideDay={handleCompleteMonthGuideDay} onSaveMonthGuideReflection={handleSaveMonthGuideReflection} onClose={handleCloseHarshTruth} language={language} />)}
            {isCareerModalVisible && currentReport.careerReading && renderWithFallback(<CareerReadingModal report={currentReport.careerReading} snapshot={currentReport?.snapshot} onClose={handleCloseCareerReading} language={language} />)}
            {isInnerCommandModalVisible && currentReport.innerCommand && renderWithFallback(<InnerCommandModal reading={currentReport.innerCommand} onClose={handleCloseInnerCommand} language={language} />)}
          </>
        );
      case AppState.History:
        return renderWithFallback(
          <HistoryView onSelectReport={handleSelectReportFromHistory} onBack={handleBackToWelcome} language={language} />
        );
      case AppState.CompatibilityScanning:
        return (
          <>
            {renderWithFallback(
              <CompatibilityScan
                personOne={{ image: personOneImage }}
                personTwo={{ image: personTwoImage }}
                onScan={handleStartSubScan}
                onUpload={handleUploadForPerson}
                onGenerate={handleGenerateCompatibility}
                onBack={handleBackToResults}
                language={language}
                isGenerating={isCompatibilityLoading}
                error={compatibilityError}
                inviteFriendTraits={inviteFriendTraits}
                senderTraits={currentReport?.snapshot?.traitsJson ?? null}
              />
            )}
            {compatibilityReport && renderWithFallback(
              <CompatibilityReportModal
                report={compatibilityReport}
                onClose={handleCloseCompatibilityReport}
                language={language}
                onGenerateFullReport={handleGenerateFullCompatibility}
                isGeneratingFullReport={isFullCompatibilityLoading}
                fullReportError={fullCompatibilityError}
              />
            )}
            {fullCompatibilityReport && renderWithFallback(
              <FullCompatibilityReportModal
                report={fullCompatibilityReport}
                onClose={handleCloseFullCompatibilityReport}
                language={language}
              />
            )}
          </>
        );
      case AppState.Error:
        return (
          <div className="screen-center" style={{ padding: '2rem' }} role="alert">
            <FaceIcon style={{ width: '5rem', height: '5rem', color: '#F87171', marginBottom: '1rem' }} />
            <h2 className="heading-plain" style={{ color: '#F87171', marginBottom: '0.5rem' }}>{t('errorTitle', language)}</h2>
            <p style={{ color: 'var(--color-text)', marginBottom: '2rem', maxWidth: '450px' }}>{error}</p>
            <button
              onClick={handleReset}
              className="btn btn-primary"
            >
              {t('tryAgain', language)}
            </button>
          </div>
        );
      default:
        return <WelcomeScreen onStartScan={handleBeginReadingClick} onUploadPhoto={handleCapture} onViewHistory={handleViewHistory} language={language} onLanguageChange={setLanguage} onNavigate={handleNavigate} inviteActive={!!inviteFriendTraits} onDismissInvite={() => setInviteFriendTraits(null)} />;
    }
  };

  if (route !== '/') {
    const legalPage = legalContent?.[route as LegalRoute];
    return (
      <div className="app-container">
        <main>
          {legalError ? (
            <div className="screen-center" style={{ padding: '2rem' }}>
              <p style={{ color: 'var(--color-text)' }}>{legalError}</p>
              <button className="btn btn-primary" onClick={(event) => handleNavigate('/', event)}>{t('goBack', language)}</button>
            </div>
          ) : isLegalLoading ? (
            <div className="screen-center">
              <LoadingSpinner />
            </div>
          ) : legalPage ? (
            renderWithFallback(
              <LegalPage
                title={legalPage.title}
                sections={legalPage.sections}
                onNavigateHome={(event) => handleNavigate('/', event)}
                language={language}
              />
            )
          ) : (
            <div className="screen-center">
              <LoadingSpinner />
            </div>
          )}
        </main>
      </div>
    );
  }

  return (
    <>
      <div className="app-container">
        {/* While the mandatory consent gate is open, make the rest of the app inert
            so screen-reader virtual-cursor / Tab can't wander behind it (aria-modal
            alone doesn't guarantee this). */}
        <main inert={pendingConsentAction ? true : undefined}>
          {renderContent()}
        </main>
        <OnboardingTour
          isOpen={isTourActive}
          steps={tourSteps}
          currentStepIndex={tourStep}
          onNext={handleNextStep}
          onPrev={handlePrevStep}
          onClose={handleCloseTour}
          language={language}
        />
        {pendingConsentAction && (
          <ConsentModal
            language={language}
            onConsent={() => {
              recordBiometricConsent();
              const action = pendingConsentAction;
              setPendingConsentAction(null);
              action?.();
            }}
            onCancel={() => { setPendingConsentAction(null); setAppState(AppState.Welcome); }}
            onNavigate={handleNavigate}
          />
        )}
      </div>

    </>
  );
};

export default App;
