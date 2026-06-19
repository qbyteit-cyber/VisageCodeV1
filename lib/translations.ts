import type { Language } from '../types';

type TranslationKeys = {
  errorCameraAccess: string;
  errorCameraDenied: string;
  errorCameraNotFound: string;
  errorCameraInUse: string;
  errorApi: string;
  errorApiModule: string;

  errorGeneric: string;
  errorTitle: string;
  tryAgain: string;
  analyzingTitle: string;
  analyzingSubtitle: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  beginReading: string;
  uploadPhoto: string;
  learnAbout: string;
  privacyFirst: string;
  consentTitle: string;
  consentIntro: string;
  consentBiometricLabel: string;
  consentAgeLabel: string;
  consentContinue: string;
  consentCancel: string;
  consentRequirementHint: string;
  consentFooterNote: string;
  cameraInitializing: string;
  cameraFrameFace: string;
  cameraAlign: string;
  cameraSteady: string;
  cameraNoFace: string;
  cameraMultipleFaces: string;
  cameraMoveCloser: string;
  cameraMoveBack: string;
  cameraCenterFace: string;
  cameraErrorTitle: string;
  goBack: string;
  reportAnalyzedOn: string;
  reportRevealButton: string;
  reportGenerating: string;
  reportRevealCareerButton: string;
  reportGeneratingCareer: string;
  reportRevealPersonalityButton: string;
  reportKeyStrengths: string;
  reportPersonalityProfile: string;
  reportCareerPaths: string;
  reportMatch: string;
  reportMotivates: string;
  reportConsider: string;
  reportNewReading: string;
  reportBackToHome: string;
  savedReadings: string;
  historyTitle: string;
  historySubtitle: string;
  historyEmpty: string;
  historyEmptyNote: string;
  historyBackToHome: string;
  exportFullReading: string;
  reportRevealHarshTruthButton: string;
  reportGeneratingHarshTruth: string;
  harshTruthModalTitle: string;
  harshTruthModalDisclaimer: string;
  harshTruthCore: string;
  harshTruthObservation: string;
  harshTruthManifestation: string;
  harshTruthAdvice: string;
  harshTruthMonthGuideButton: string;
  harshTruthMonthGuideLoading: string;
  harshTruthMonthGuideTitle: string;
  monthGuideWeekLabel: string;
  monthGuideActionLabel: string;
  monthGuideRewardLabel: string;
  monthGuideWhyLabel: string;
  monthGuideDayLabel: string;
  monthGuideMarkDone: string;
  monthGuideCompleted: string;
  monthGuideLocked: string;
  monthGuideUnlocksTomorrow: string;
  monthGuideAllComplete: string;
  monthGuideReflectionLabel: string;
  monthGuideReflectionTitle: string;
  monthGuideReflectionAnchorLow: string;
  monthGuideReflectionAnchorHigh: string;
  monthGuideReflectionNotePlaceholder: string;
  monthGuideReflectionSave: string;
  monthGuideReflectionSkip: string;
  speechListen: string;
  speechStop: string;
  speechFallbackEnglish: string;
  inviteShareButton: string;
  inviteLinkCopied: string;
  inviteShareTitle: string;
  inviteShareText: string;
  invitePrivacyNote: string;
  inviteReceivedBanner: string;
  inviteFromFriend: string;
  inviteTraitSketch: string;
  inviteCopyManual: string;
  monthGuideTodayTask: string;
  monthGuideStreak: string;
  monthGuideBest: string;
  monthGuideDoneForToday: string;
  monthGuideNextUnlocksIn: string;
  compatibilityScanButton: string;
  compatibilityTitle: string;
  compatibilitySubtitle: string;
  personOne: string;
  personTwo: string;
  readyToScan: string;
  tapToScan: string;
  scanFace: string;
  generateHarmonyReport: string;
  compatibilityReportTitle: string;
  harmonyScore: string;
  compatibilitySummary: string;
  compatibilityStrengths: string;
  compatibilityChallenges: string;
  statusReady: string;
  statusPending: string;
  generateFullHarmonyReportButton: string;
  generatingFullHarmonyReport: string;
  fullHarmonyReportTitle: string;
  downloadAsPDF: string;
  downloadingPDF: string;
  sectionSynthesis: string;
  sectionPersonOneAnalysis: string;
  sectionPersonTwoAnalysis: string;
  sectionRelationalDynamics: string;
  subSectionCommunication: string;
  subSectionEmotionalResonance: string;
  subSectionConflictResolution: string;
  sectionLongTermPotential: string;
  sectionClosingThoughts: string;
  shareReport: string;
  shareTitle: string;
  shareText: string;
  sharePrivacyNote: string;
  reportDisclaimer: string;
  shareError: string;
  shareTextCopied: string;
  shareCopyError: string;
  tourWelcomeTitle: string;
  tourWelcomeContent: string;
  tourLanguageTitle: string;
  tourLanguageContent: string;
  tourLearnTitle: string;
  tourLearnContent: string;
  tourScanTitle: string;
  tourScanContent: string;
  tourReportTitle: string;
  tourReportContent: string;
  tourPersonalityTitle: string;
  tourPersonalityContent: string;
  tourCareerTitle: string;
  tourCareerContent: string;
  tourEndTitle: string;
  tourEndContent: string;
  tourNext: string;
  tourPrev: string;
  tourFinish: string;
  tourSkip: string;
  tourStepProgress: string;
  innerCommandModalTitle: string;
  reportRevealInnerCommandButton: string;
  reportGeneratingInnerCommand: string;
  clearHistoryButton: string;
  clearHistoryConfirmation: string;
  clearHistoryError: string;
  // Personality self-check (TIPI)
  personalityCheckCta: string;
  personalityCheckRetake: string;
  personalityCheckRefinedBadge: string;
  personalityCheckModalTitle: string;
  personalityCheckIntro: string;
  personalityCheckPrompt: string;
  personalityCheckDisagreeStrongly: string;
  personalityCheckAgreeStrongly: string;
  personalityCheckSubmit: string;
  personalityCheckIncomplete: string;
  tipi1: string;
  tipi2: string;
  tipi3: string;
  tipi4: string;
  tipi5: string;
  tipi6: string;
  tipi7: string;
  tipi8: string;
  tipi9: string;
  tipi10: string;
  pcSectionPersonality: string;
  pcSectionResilience: string;
  pcSectionAnalytical: string;
  pcSectionIntuition: string;
  pcSectionLeadership: string;
  res1: string;
  res2: string;
  res3: string;
  nfc1: string;
  nfc2: string;
  nfc3: string;
  int1: string;
  int2: string;
  int3: string;
  ld1: string;
  ld2: string;
  ld3: string;
  pcRetakeNudge: string;
  pcLastTakenDays: string;
  tooltipWhyThisScore: string;
  tooltipRefinedByCheck: string;

  // Homepage hero
  welcomeBadge: string;
  welcomeCardTagline: string;
  welcomeChipInstant: string;
  welcomeChipPrivacy: string;
  welcomeChipStory: string;
  // About modal
  aboutTitle: string;
  aboutWhatTitle: string;
  aboutWhatP1: string;
  aboutWhatP2: string;
  aboutHowTitle: string;
  aboutHowP1: string;
  aboutHowLandmarkLabel: string;
  aboutHowLandmarkBody: string;
  aboutHowProportionalLabel: string;
  aboutHowProportionalBody: string;
  aboutHowInterpretationLabel: string;
  aboutHowInterpretationBody: string;
  aboutDisclaimerTitle: string;
  aboutDisclaimerBody: string;
  // Full reading modal
  frTitle: string;
  frFeatureByFeature: string;
  frConfidence: string;
  frObservation: string;
  frInterpretation: string;
  frModernRationale: string;
  frTendencies: string;
  frCounterSignals: string;
  frSynthesis: string;
  frCoreStrengths: string;
  frBlindSpots: string;
  frActionableTips: string;
  frEthicsTitle: string;
  frEthicsBody: string;
  frExporting: string;
  // Full reading feature names
  featForeheadTemporal: string;
  featBrowsGlabella: string;
  featEyesLids: string;
  featNoseMidface: string;
  featCheeksZygomatic: string;
  featMouthLips: string;
  featJawChin: string;
  featSymmetryBalance: string;
  featHabitLines: string;
  // Career resonance
  careerShowMatches: string;
  careerMappingResonance: string;
  careerResonanceTitle: string;
  careerResonanceSubtitle: string;
  careerResonanceReason: string;
  careerResonanceGrowthTip: string;
  careerResonanceDisclaimer: string;
  // Report view static labels
  rvPersonalitySynthesis: string;
  rvLifeGuidance: string;
  rvHideInsight: string;
  rvShowInsight: string;
  rvKeySkills: string;
  rvWorkLifeBalance: string;
  rvEarningPotential: string;
  // Trait tooltip descriptions
  traitDescLeadership: string;
  traitDescOpenness: string;
  traitDescAnalytical: string;
  traitDescSociability: string;
  traitDescIntuition: string;
  traitDescConscientiousness: string;
  traitDescEmpathy: string;
  traitDescResilience: string;
  traitDescEmotionalStability: string;
  // PDF export (Hindi falls back to English at call site — Devanagari can't render in the PDF font)
  pdfFullReadingTitle: string;
  pdfReportGenerated: string;
  pdfFullDisclaimer: string;
  pdfCareerTitle: string;
  pdfExampleRoles: string;
  // Share-sheet + footer + accessibility labels
  shareSummaryIntro: string;
  footerPrivacy: string;
  footerTerms: string;
  footerCookies: string;
  footerTrustCenter: string;
  ariaDismissInvite: string;
  ariaUserPhoto: string;
  ariaMoreInfo: string;
  ariaMood: string;
  ariaClose: string;
  ariaShare: string;
  ariaDownloadPdf: string;
  ariaTakePicture: string;
};

const translations: Record<Language, TranslationKeys> = {
  en: {
    errorCameraAccess: "Could not access camera.",
    errorCameraDenied: "Camera access was denied. To use this feature, please grant camera permission in your browser's site settings, then try again.",
    errorCameraNotFound: "No camera was found. Please ensure a camera is connected and enabled.",
    errorCameraInUse: "The camera could not be started. It might be in use by another application, or a hardware issue may have occurred. Please close other applications that might be using the camera and try again.",
    errorApi: "Failed to communicate with the AI. Please check your connection and try again.",
    errorApiModule: "Could not generate the reading.",
    errorGeneric: "An unexpected error occurred. Please try again.",
    errorTitle: "An Error Occurred",
    tryAgain: "Try Again",
    analyzingTitle: "Analyzing Your Features...",
    analyzingSubtitle: "The cosmos is reflecting on your journey.",
    welcomeTitle: "Every face hides a story.",
    welcomeSubtitle: "The ancient art of Al-Ferasa reads the map of your life, written in the lines of your face. Discover your journey.",
    beginReading: "Begin Reading",
    uploadPhoto: "Upload Photo",
    learnAbout: "Learn About Al-Ferasa",
    privacyFirst: "Privacy-first: your photo is analyzed once over a secure connection — never stored on our servers and never sold.",
    consentTitle: "Before we begin",
    consentIntro: "Al-Ferasa is an AI biometric face-analysis system. Your selfie is processed once by Google Gemini to derive a sketch of your facial features, which is then used to generate your reading. This is for personal insight and entertainment only — not a scientific, medical, or identity assessment. Please confirm both points below to continue.",
    consentBiometricLabel: "I explicitly consent to my facial image being processed as biometric data by Google Gemini to generate my reading.",
    consentAgeLabel: "I confirm that I am 18 years of age or older.",
    consentContinue: "I consent — continue",
    consentCancel: "Cancel",
    consentRequirementHint: "Confirm both boxes above to continue.",
    consentFooterNote: "You can withdraw consent at any time by clearing your data. Learn more:",
    cameraInitializing: "Initializing camera...",
    cameraFrameFace: "Frame your face in the outline.",
    cameraAlign: "Align your face in the outline.",
    cameraSteady: "Ready to Capture",
    cameraNoFace: "Please show your face.",
    cameraMultipleFaces: "Please show only one face.",
    cameraMoveCloser: "Move a bit closer.",
    cameraMoveBack: "Move back slightly.",
    cameraCenterFace: "Center your face in the outline.",
    cameraErrorTitle: "Camera Error",
    goBack: "Go Back",
    reportAnalyzedOn: "Analyzed on",
    reportRevealButton: "Reveal My Full Reading",
    reportGenerating: "Generating...",
    reportRevealCareerButton: "Reveal Career Path",
    reportGeneratingCareer: "Generating Paths...",
    reportRevealPersonalityButton: "Reveal Personality Profile",
    reportKeyStrengths: "Key Strengths",
    reportPersonalityProfile: "Personality Profile",
    reportCareerPaths: "Career Paths",
    reportMatch: "match",
    reportMotivates: "What Motivates You",
    reportConsider: "Things to Consider",
    reportNewReading: "Take Another Reading",
    reportBackToHome: "Back to Home",
    savedReadings: "Saved Readings",
    historyTitle: "Saved Readings",
    historySubtitle: "Revisit your past readings to reflect on your journey and growth.",
    historyEmpty: "You have no saved readings yet.",
    historyEmptyNote: "After a reading, it will be automatically saved here.",
    historyBackToHome: "Back to Home",
    exportFullReading: "Export Full Reading",
    reportRevealHarshTruthButton: "Reveal My Harsh Truth",
    reportGeneratingHarshTruth: "Revealing Truth...",
    harshTruthModalTitle: "A Direct Reflection",
    harshTruthModalDisclaimer: "This reading is direct for the sake of clarity and growth. It is not a judgment, but an observation to empower self-awareness. Take what resonates.",
    harshTruthCore: "The Core Truth",
    harshTruthObservation: "Observation",
    harshTruthManifestation: "How It Manifests",
    harshTruthAdvice: "Actionable Advice",
    harshTruthMonthGuideButton: "1 Month Guide",
    harshTruthMonthGuideLoading: "Building your plan...",
    harshTruthMonthGuideTitle: "Your 1-Month Growth Plan",
    monthGuideWeekLabel: "Week",
    monthGuideActionLabel: "Do this",
    monthGuideRewardLabel: "Reward",
    monthGuideWhyLabel: "Why it works",
    monthGuideDayLabel: "Day",
    monthGuideMarkDone: "Mark as done",
    monthGuideCompleted: "Done",
    monthGuideLocked: "Locked",
    monthGuideUnlocksTomorrow: "Come back tomorrow to unlock your next task.",
    monthGuideAllComplete: "You've completed your 1-month plan. Be proud of yourself!",
    monthGuideReflectionLabel: "Reflection",
    monthGuideReflectionTitle: "How did that feel?",
    monthGuideReflectionAnchorLow: "Tough",
    monthGuideReflectionAnchorHigh: "Great",
    monthGuideReflectionNotePlaceholder: "Add a quick note (optional)",
    monthGuideReflectionSave: "Save",
    monthGuideReflectionSkip: "Skip",
    speechListen: "Listen",
    speechStop: "Stop",
    speechFallbackEnglish: "Playing in English (no local voice for this language).",
    inviteShareButton: "Share invite",
    inviteLinkCopied: "Link copied ✓",
    inviteShareTitle: "Al-Ferasa AI: Compatibility invite",
    inviteShareText: "I just had my Al-Ferasa reading — scan your selfie to see how we match.",
    invitePrivacyNote: "The link contains a brief trait sketch of you, not your photo. It never leaves your browser unless you share it.",
    inviteReceivedBanner: "🎁 A friend invited you to a compatibility check. Add your selfie below to see how you match.",
    inviteFromFriend: "From your friend",
    inviteTraitSketch: "Their trait sketch (no photo)",
    inviteCopyManual: "Copy this link to share:",
    monthGuideTodayTask: "Today's Task",
    monthGuideStreak: "day streak",
    monthGuideBest: "Best",
    monthGuideDoneForToday: "Done for today — great work!",
    monthGuideNextUnlocksIn: "Next task unlocks in",
    compatibilityScanButton: "Compatibility Scan",
    compatibilityTitle: "COMPATIBILITY SCAN",
    compatibilitySubtitle: "Compare two insight profiles to discover your harmony",
    personOne: "PERSON ONE",
    personTwo: "PERSON TWO",
    readyToScan: "Ready to Scan",
    tapToScan: "Tap the button below to open your camera",
    scanFace: "Scan Face",
    generateHarmonyReport: "Generate Harmony Report",
    compatibilityReportTitle: "Harmony Report",
    harmonyScore: "Harmony Score",
    compatibilitySummary: "Relational Synthesis",
    compatibilityStrengths: "Combined Strengths",
    compatibilityChallenges: "Areas for Growth",
    statusReady: "Ready",
    statusPending: "Pending",
    generateFullHarmonyReportButton: "Generate Full Harmony Report",
    generatingFullHarmonyReport: "Generating Full Report...",
    fullHarmonyReportTitle: "Full Harmony Report",
    downloadAsPDF: "Download as PDF",
    downloadingPDF: "Downloading...",
    sectionSynthesis: "Synthesis",
    sectionPersonOneAnalysis: "Analysis of Person One",
    sectionPersonTwoAnalysis: "Analysis of Person Two",
    sectionRelationalDynamics: "Relational Dynamics",
    subSectionCommunication: "Communication Style",
    subSectionEmotionalResonance: "Emotional Resonance",
    subSectionConflictResolution: "Conflict Resolution",
    sectionLongTermPotential: "Long-Term Potential",
    sectionClosingThoughts: "Closing Thoughts",
    shareReport: "Share Reading",
    shareTitle: "My Al-Ferasa Reading",
    shareText: "Check out my Al-Ferasa AI reading! My key strengths are: {strengths}. Discover your own reading!",
    sharePrivacyNote: "Sharing sends only the text summary — never your photo.",
    reportDisclaimer: "For personal insight and reflection only — not a scientific, medical, or identity assessment.",
    shareError: "Sharing is not supported on this browser.",
    shareTextCopied: "Reading text copied to clipboard!",
    shareCopyError: "Failed to copy reading text.",
    tourWelcomeTitle: "Welcome to Al-Ferasa AI",
    tourWelcomeContent: "This is where your journey begins. Tap here to start a new reading by scanning your face.",
    tourLanguageTitle: "Choose Your Language",
    tourLanguageContent: "You can switch between available languages at any time from the welcome screen.",
    tourLearnTitle: "Curious?",
    tourLearnContent: "Tap here to learn more about the ancient art of Al-Ferasa and how this app works.",
    tourScanTitle: "The Perfect Scan",
    tourScanContent: "Follow the on-screen instructions to align your face. When the outline glows, press the capture button.",
    tourReportTitle: "Your Reading",
    tourReportContent: "After the analysis, your reading appears. This card shows your photo and lets you unlock more detailed readings.",
    tourPersonalityTitle: "Personality Profile",
    tourPersonalityContent: "Here you'll find a breakdown of your core personality traits based on Al-Ferasa principles.",
    tourCareerTitle: "Career Paths",
    tourCareerContent: "Discover career paths that align with your innate strengths and motivations.",
    tourEndTitle: "You're All Set!",
    tourEndContent: "You've learned the basics. You can start a new reading at any time. Enjoy your journey of self-discovery!",
    tourNext: "Next",
    tourPrev: "Prev",
    tourFinish: "Finish",
    tourSkip: "Skip Tour",
    tourStepProgress: "Step {current} of {total}",
    innerCommandModalTitle: "The Inner Command",
    reportRevealInnerCommandButton: "Reveal the Inner Command",
    reportGeneratingInnerCommand: "Revealing Command...",
    clearHistoryButton: "Clear History",
    clearHistoryConfirmation: "Are you sure you want to permanently delete all saved readings? This action cannot be undone.",
    clearHistoryError: "Could not clear history. Please try again.",
    personalityCheckCta: "Refine with a 1-minute personality check",
    personalityCheckRetake: "Re-take check",
    personalityCheckRefinedBadge: "Refined",
    personalityCheckModalTitle: "Personality Check",
    personalityCheckIntro: "Rate how well each pair describes you. Takes about a minute.",
    personalityCheckPrompt: "I see myself as someone who is:",
    personalityCheckDisagreeStrongly: "Disagree strongly",
    personalityCheckAgreeStrongly: "Agree strongly",
    personalityCheckSubmit: "Save & refine my chart",
    personalityCheckIncomplete: "Please answer every item.",
    tipi1: "Extraverted, enthusiastic.",
    tipi2: "Critical, quarrelsome.",
    tipi3: "Dependable, self-disciplined.",
    tipi4: "Anxious, easily upset.",
    tipi5: "Open to new experiences, complex.",
    tipi6: "Reserved, quiet.",
    tipi7: "Sympathetic, warm.",
    tipi8: "Disorganized, careless.",
    tipi9: "Calm, emotionally stable.",
    tipi10: "Conventional, uncreative.",
    pcSectionPersonality: "About your personality",
    pcSectionResilience: "How you bounce back",
    pcSectionAnalytical: "How you think",
    pcSectionIntuition: "Trusting your gut",
    pcSectionLeadership: "Taking the lead",
    res1: "I tend to bounce back quickly after hard times.",
    res2: "It doesn't take me long to recover from a stressful event.",
    res3: "I usually come through difficult times with little trouble.",
    nfc1: "I really enjoy tasks that involve coming up with new solutions to problems.",
    nfc2: "I prefer complex problems to simple ones.",
    nfc3: "I find satisfaction in deliberating hard and for long hours.",
    int1: "I trust my initial feelings about people.",
    int2: "I believe in trusting my hunches.",
    int3: "I often go with my gut when making decisions.",
    ld1: "I naturally take charge in group situations.",
    ld2: "I am comfortable leading others toward a shared goal.",
    ld3: "People often look to me for direction.",
    pcRetakeNudge: "Re-take to see how you've changed",
    pcLastTakenDays: "Last taken {n} days ago",
    tooltipWhyThisScore: "Why this score:",
    tooltipRefinedByCheck: "✓ Refined by your personality check",

    welcomeBadge: "Decode your essence",
    welcomeCardTagline: "Capture a selfie, let the constellations of your traits light up your personal map.",
    welcomeChipInstant: "Instant face-mapping",
    welcomeChipPrivacy: "Private by design",
    welcomeChipStory: "Celestial-grade storytelling",
    aboutTitle: "About Al-Ferasa",
    aboutWhatTitle: "What is Al-Ferasa?",
    aboutWhatP1: "Al-Ferasa is the ancient Arabic art of physiognomy, or \"face reading.\" It's based on the belief that a person's outer appearance, particularly their facial features, can offer insights into their inner character, personality, and potential.",
    aboutWhatP2: "Originating in the Arabian Peninsula centuries ago, it was used not to judge, but to understand others better—to foster empathy, improve communication, and navigate social dynamics.",
    aboutHowTitle: "How Our AI Works",
    aboutHowP1: "Our AI doesn't practice magic; it uses advanced technology to analyze facial landmarks with precision, blending ancient principles with modern observations.",
    aboutHowLandmarkLabel: "Landmark Detection:",
    aboutHowLandmarkBody: "The app identifies key points on your face—the corners of your eyes, the shape of your jaw, the arch of your brows.",
    aboutHowProportionalLabel: "Proportional Analysis:",
    aboutHowProportionalBody: "It measures the relationships and ratios between these landmarks.",
    aboutHowInterpretationLabel: "AI Interpretation:",
    aboutHowInterpretationBody: "It cross-references these patterns with a vast database of Al-Ferasa principles and modern behavioral science cues to generate a personalized, non-deterministic report.",
    aboutDisclaimerTitle: "Important Disclaimer",
    aboutDisclaimerBody: "The readings provided by this app are for entertainment, self-reflection, and personal growth only. They are not scientific facts, medical diagnoses, or definitive statements about your personality. Treat these insights as a mirror for reflection, not a crystal ball for prediction. Keep what resonates, and discard what doesn't.",
    frTitle: "Full Al-Ferasa Reading",
    frFeatureByFeature: "Feature-by-Feature Reading",
    frConfidence: "confidence",
    frObservation: "Observation",
    frInterpretation: "Al-Ferasa Interpretation",
    frModernRationale: "Modern Rationale",
    frTendencies: "Behavioral Tendencies",
    frCounterSignals: "Counter-Signals",
    frSynthesis: "Synthesis",
    frCoreStrengths: "Core Strengths",
    frBlindSpots: "Potential Blind Spots",
    frActionableTips: "Actionable Tips",
    frEthicsTitle: "Uncertainty & Ethics",
    frEthicsBody: "These insights are interpretive cues, not facts. Cultural expression styles, lighting, and momentary mood can alter appearance. This analysis is designed for self-reflection and personal growth. Please keep what resonates and discard the rest.",
    frExporting: "Exporting...",
    featForeheadTemporal: "Forehead & Temporal",
    featBrowsGlabella: "Brows & Glabella",
    featEyesLids: "Eyes & Lids",
    featNoseMidface: "Nose & Midface",
    featCheeksZygomatic: "Cheeks & Zygomatic",
    featMouthLips: "Mouth & Lips",
    featJawChin: "Jaw & Chin",
    featSymmetryBalance: "Symmetry & Balance",
    featHabitLines: "Habit Lines",
    careerShowMatches: "Show My Matches",
    careerMappingResonance: "Mapping your resonance...",
    careerResonanceTitle: "Career Resonance Matches",
    careerResonanceSubtitle: "Roles that align with your strengths and tendencies.",
    careerResonanceReason: "Reason",
    careerResonanceGrowthTip: "Growth Tip",
    careerResonanceDisclaimer: "These roles are reflective suggestions based on your personality profile. They are not predictions or hiring recommendations. Use them to explore directions that may feel naturally engaging to you.",
    rvPersonalitySynthesis: "Personality Synthesis",
    rvLifeGuidance: "Life Guidance",
    rvHideInsight: "Hide insight",
    rvShowInsight: "Show full insight",
    rvKeySkills: "Key Skills",
    rvWorkLifeBalance: "Work-Life Balance",
    rvEarningPotential: "Earning Potential",
    traitDescLeadership: "How naturally you take charge and guide others.",
    traitDescOpenness: "How curious, imaginative and open to new ideas you are.",
    traitDescAnalytical: "How strongly you rely on logic and structured thinking.",
    traitDescSociability: "How much you enjoy interaction, sharing and group energy.",
    traitDescIntuition: "How much you trust gut feelings and subtle inner signals.",
    traitDescConscientiousness: "How disciplined, organised and follow-through-oriented you are.",
    traitDescEmpathy: "How easily you feel and understand other people’s emotions.",
    traitDescResilience: "How well you bounce back from stress and setbacks.",
    traitDescEmotionalStability: "How steady you stay emotionally when life gets intense.",
    pdfFullReadingTitle: "Al-Ferasa AI Full Reading",
    pdfReportGenerated: "Report Generated:",
    pdfFullDisclaimer: "This Al-Ferasa reading is for personal insight and inspiration only. These insights are interpretive cues, not facts. This analysis is designed for self-reflection and personal growth. Please keep what resonates and discard the rest.",
    pdfCareerTitle: "Al-Ferasa AI: Career Path Reading",
    pdfExampleRoles: "Example Roles:",
    shareSummaryIntro: "Here is a summary of my Al-Ferasa reading:",
    footerPrivacy: "Privacy",
    footerTerms: "Terms",
    footerCookies: "Cookies",
    footerTrustCenter: "Trust Center",
    ariaDismissInvite: "Dismiss",
    ariaUserPhoto: "Your photo",
    ariaMoreInfo: "More info about {name}",
    ariaMood: "Mood",
    ariaClose: "Close",
    ariaShare: "Share",
    ariaDownloadPdf: "Download PDF",
    ariaTakePicture: "Take picture",
  },
  ro: {
    errorCameraAccess: "Nu s-a putut accesa camera.",
    errorCameraDenied: "Accesul la cameră a fost refuzat. Pentru a utiliza această funcție, vă rugăm să acordați permisiunea pentru cameră în setările site-ului din browser, apoi încercați din nou.",
    errorCameraNotFound: "Nu a fost găsită nicio cameră. Vă rugăm să vă asigurați că o cameră este conectată și activată.",
    errorCameraInUse: "Camera nu a putut fi pornită. Este posibil să fie utilizată de o altă aplicație sau să existe o problemă hardware. Vă rugăm să închideți alte aplicații care ar putea utiliza camera și să încercați din nou.",
    errorApi: "Comunicarea cu AI a eșuat. Vă rugăm verificați conexiunea și încercați din nou.",
    errorApiModule: "Nu s-a putut genera citirea.",
    errorGeneric: "A apărut o eroare neașteptată. Vă rugăm încercați din nou.",
    errorTitle: "A apărut o eroare",
    tryAgain: "Încearcă din nou",
    analyzingTitle: "Se analizează trăsăturile...",
    analyzingSubtitle: "Cosmosul reflectă asupra călătoriei tale.",
    welcomeTitle: "Fiecare chip ascunde o poveste.",
    welcomeSubtitle: "Arta antică Al-Ferasa citește harta vieții tale, scrisă în liniile feței. Descoperă-ți călătoria.",
    beginReading: "Începe citirea",
    uploadPhoto: "Încarcă Fotografie",
    learnAbout: "Află despre Al-Ferasa",
    privacyFirst: "Confidențialitate întâi: poza ta este analizată o singură dată printr-o conexiune securizată — nu este stocată pe serverele noastre și nu este vândută.",
    consentTitle: "Înainte de a începe",
    consentIntro: "Al-Ferasa este un sistem AI de analiză biometrică a feței. Selfie-ul tău este procesat o singură dată de Google Gemini pentru a deriva o schiță a trăsăturilor tale faciale, care este apoi folosită pentru a-ți genera interpretarea. Acest lucru este doar pentru introspecție personală și divertisment — nu este o evaluare științifică, medicală sau de identitate. Te rugăm să confirmi ambele puncte de mai jos pentru a continua.",
    consentBiometricLabel: "Îmi exprim consimțământul explicit ca imaginea feței mele să fie procesată ca date biometrice de către Google Gemini pentru a-mi genera interpretarea.",
    consentAgeLabel: "Confirm că am 18 ani sau mai mult.",
    consentContinue: "Sunt de acord — continuă",
    consentCancel: "Anulează",
    consentRequirementHint: "Confirmă ambele casete de mai sus pentru a continua.",
    consentFooterNote: "Îți poți retrage consimțământul oricând prin ștergerea datelor tale. Află mai multe:",
    cameraInitializing: "Se inițializează camera...",
    cameraFrameFace: "Încadrează-ți fața în contur.",
    cameraAlign: "Aliniază-ți fața în contur.",
    cameraSteady: "Gata de Capturat",
    cameraNoFace: "Te rog arată-ți fața.",
    cameraMultipleFaces: "Te rog arată o singură față.",
    cameraMoveCloser: "Apropie-te puțin.",
    cameraMoveBack: "Îndepărtează-te puțin.",
    cameraCenterFace: "Centrează-ți fața în contur.",
    cameraErrorTitle: "Eroare Cameră",
    goBack: "Înapoi",
    reportAnalyzedOn: "Analizat la",
    reportRevealButton: "Dezvăluie Citirea Completă",
    reportGenerating: "Se generează...",
    reportRevealCareerButton: "Dezvăluie Calea în Carieră",
    reportGeneratingCareer: "Se generează căi...",
    reportRevealPersonalityButton: "Dezvăluie Profilul de Personalitate",
    reportKeyStrengths: "Puncte Forte Cheie",
    reportPersonalityProfile: "Profil de Personalitate",
    reportCareerPaths: "Căi în Carieră",
    reportMatch: "potrivire",
    reportMotivates: "Ce te motivează",
    reportConsider: "De luat în considerare",
    reportNewReading: "Fă o altă citire",
    reportBackToHome: "Înapoi la început",
    savedReadings: "Citiri Salvate",
    historyTitle: "Citiri Salvate",
    historySubtitle: "Revedeți citirile trecute pentru a reflecta asupra călătoriei și creșterii dumneavoastră.",
    historyEmpty: "Nu aveți încă nicio citire salvată.",
    historyEmptyNote: "După o citire, aceasta va fi salvată automat aici.",
    historyBackToHome: "Înapoi la Acasă",
    exportFullReading: "Exportă Citirea Completă",
    reportRevealHarshTruthButton: "Dezvăluie Adevărul Meu Dur",
    reportGeneratingHarshTruth: "Se dezvăluie adevărul...",
    harshTruthModalTitle: "O Reflecție Directă",
    harshTruthModalDisclaimer: "Această citire este directă pentru claritate și creștere. Nu este o judecată, ci o observație pentru a împuternici conștientizarea de sine. Ia ceea ce rezonează.",
    harshTruthCore: "Adevărul Fundamental",
    harshTruthObservation: "Observație",
    harshTruthManifestation: "Cum se Manifestă",
    harshTruthAdvice: "Sfat Acționabil",
    harshTruthMonthGuideButton: "Ghid de o Lună",
    harshTruthMonthGuideLoading: "Îți pregătim planul...",
    harshTruthMonthGuideTitle: "Planul tău de creștere pe o lună",
    monthGuideWeekLabel: "Săptămâna",
    monthGuideActionLabel: "Fă asta",
    monthGuideRewardLabel: "Recompensă",
    monthGuideWhyLabel: "De ce funcționează",
    monthGuideDayLabel: "Ziua",
    monthGuideMarkDone: "Marchează ca finalizat",
    monthGuideCompleted: "Gata",
    monthGuideLocked: "Blocat",
    monthGuideUnlocksTomorrow: "Revino mâine pentru a debloca următoarea sarcină.",
    monthGuideAllComplete: "Ți-ai finalizat planul de o lună. Fii mândru de tine!",
    monthGuideReflectionLabel: "Reflecție",
    monthGuideReflectionTitle: "Cum ți s-a părut?",
    monthGuideReflectionAnchorLow: "Greu",
    monthGuideReflectionAnchorHigh: "Grozav",
    monthGuideReflectionNotePlaceholder: "Adaugă o notă scurtă (opțional)",
    monthGuideReflectionSave: "Salvează",
    monthGuideReflectionSkip: "Sari",
    speechListen: "Ascultă",
    speechStop: "Oprește",
    speechFallbackEnglish: "Se redă în engleză (nu există voce locală pentru această limbă).",
    inviteShareButton: "Trimite invitație",
    inviteLinkCopied: "Link copiat ✓",
    inviteShareTitle: "Al-Ferasa AI: invitație de compatibilitate",
    inviteShareText: "Tocmai mi-am făcut citirea Al-Ferasa — scanează-ți poza ca să vezi cât de bine ne potrivim.",
    invitePrivacyNote: "Linkul conține o scurtă descriere a trăsăturilor tale, nu poza. Nu părăsește browserul decât dacă îl trimiți tu.",
    inviteReceivedBanner: "🎁 Un prieten te-a invitat la un test de compatibilitate. Adaugă-ți poza mai jos ca să vezi cât de bine vă potriviți.",
    inviteFromFriend: "De la prietenul tău",
    inviteTraitSketch: "Schița trăsăturilor (fără poză)",
    inviteCopyManual: "Copiază acest link pentru a-l trimite:",
    monthGuideTodayTask: "Sarcina de azi",
    monthGuideStreak: "zile la rând",
    monthGuideBest: "Record",
    monthGuideDoneForToday: "Gata pe azi — bravo!",
    monthGuideNextUnlocksIn: "Următoarea sarcină se deblochează în",
    compatibilityScanButton: "Scanare Compatibilitate",
    compatibilityTitle: "SCANARE COMPATIBILITATE",
    compatibilitySubtitle: "Compară două profiluri pentru a descoperi armonia dintre voi",
    personOne: "PERSOANA UNU",
    personTwo: "PERSOANA DOI",
    readyToScan: "Gata de Scanare",
    tapToScan: "Apasă butonul de mai jos pentru a deschide camera",
    scanFace: "Scanează Chipul",
    generateHarmonyReport: "Generează Raport de Armonie",
    compatibilityReportTitle: "Raport de Armonie",
    harmonyScore: "Scor de Armonie",
    compatibilitySummary: "Sinteză Relațională",
    compatibilityStrengths: "Puncte Forte Combinate",
    compatibilityChallenges: "Zone de Creștere",
    statusReady: "Gata",
    statusPending: "În așteptare",
    generateFullHarmonyReportButton: "Generează Raport Complet de Armonie",
    generatingFullHarmonyReport: "Se generează raportul complet...",
    fullHarmonyReportTitle: "Raport Complet de Armonie",
    downloadAsPDF: "Descarcă PDF",
    downloadingPDF: "Se descarcă...",
    sectionSynthesis: "Sinteză",
    sectionPersonOneAnalysis: "Analiza Persoanei Unu",
    sectionPersonTwoAnalysis: "Analiza Persoanei Doi",
    sectionRelationalDynamics: "Dinamici Relaționale",
    subSectionCommunication: "Stil de Comunicare",
    subSectionEmotionalResonance: "Rezonanță Emoțională",
    subSectionConflictResolution: "Rezolvarea Conflictelor",
    sectionLongTermPotential: "Potențial pe Termen Lung",
    sectionClosingThoughts: "Gânduri de Încheiere",
    shareReport: "Distribuie Citirea",
    shareTitle: "Citirea Mea Al-Ferasa",
    shareText: "Uite citirea mea Al-Ferasa AI! Punctele mele forte cheie sunt: {strengths}. Descoperă-ți propria citire!",
    sharePrivacyNote: "Partajarea trimite doar rezumatul text — niciodată poza ta.",
    reportDisclaimer: "Doar pentru introspecție personală și reflecție — nu o evaluare științifică, medicală sau de identitate.",
    shareError: "Distribuirea nu este suportată pe acest browser.",
    shareTextCopied: "Textul citirii a fost copiat în clipboard!",
    shareCopyError: "Nu s-a putut copia textul citirii.",
    tourWelcomeTitle: "Bun venit la Al-Ferasa AI",
    tourWelcomeContent: "Aici începe călătoria ta. Apasă aici pentru a începe o nouă citire prin scanarea feței.",
    tourLanguageTitle: "Alege Limba",
    tourLanguageContent: "Poți schimba între limbile disponibile oricând din ecranul de pornire.",
    tourLearnTitle: "Ești curios?",
    tourLearnContent: "Apasă aici pentru a afla mai multe despre arta antică Al-Ferasa și cum funcționează această aplicație.",
    tourScanTitle: "Scanarea Perfectă",
    tourScanContent: "Urmează instrucțiunile de pe ecran pentru a-ți alinia fața. Când conturul luminează, apasă butonul de captură.",
    tourReportTitle: "Citirea Ta",
    tourReportContent: "După analiză, apare citirea ta. Acest card arată fotografia ta și îți permite să deblochezi citiri mai detaliate.",
    tourPersonalityTitle: "Profilul de Personalitate",
    tourPersonalityContent: "Aici vei găsi o detaliere a trăsăturilor tale de personalitate de bază, conform principiilor Al-Ferasa.",
    tourCareerTitle: "Căi în Carieră",
    tourCareerContent: "Descoperă căi în carieră care se aliniază cu punctele tale forte și motivațiile tale înnăscute.",
    tourEndTitle: "Ești Gata!",
    tourEndContent: "Ai învățat elementele de bază. Poți începe o nouă citire oricând. Bucură-te de călătoria ta de auto-descoperire!",
    tourNext: "Următorul",
    tourPrev: "Anterior",
    tourFinish: "Termină",
    tourSkip: "Sari peste tur",
    tourStepProgress: "Pasul {current} din {total}",
    innerCommandModalTitle: "Comanda Interioară",
    reportRevealInnerCommandButton: "Dezvăluie Comanda Interioară",
    reportGeneratingInnerCommand: "Se dezvăluie comanda...",
    clearHistoryButton: "Șterge Istoric",
    clearHistoryConfirmation: "Sunteți sigur că doriți să ștergeți permanent toate citirile salvate? Această acțiune nu poate fi anulată.",
    clearHistoryError: "Nu s-a putut șterge istoricul. Vă rugăm încercați din nou.",
    personalityCheckCta: "Rafinează cu un test de personalitate de 1 minut",
    personalityCheckRetake: "Refă testul",
    personalityCheckRefinedBadge: "Rafinat",
    personalityCheckModalTitle: "Test de personalitate",
    personalityCheckIntro: "Evaluează cât de bine te descrie fiecare pereche. Durează aproximativ un minut.",
    personalityCheckPrompt: "Mă văd ca o persoană care este:",
    personalityCheckDisagreeStrongly: "Total dezacord",
    personalityCheckAgreeStrongly: "Total acord",
    personalityCheckSubmit: "Salvează și rafinează graficul",
    personalityCheckIncomplete: "Te rog să răspunzi la fiecare întrebare.",
    tipi1: "Extravertit/ă, entuziast/ă.",
    tipi2: "Critic/ă, conflictual/ă.",
    tipi3: "De încredere, disciplinat/ă.",
    tipi4: "Anxios/oasă, ușor de tulburat.",
    tipi5: "Deschis/ă la experiențe noi, complex/ă.",
    tipi6: "Rezervat/ă, tăcut/ă.",
    tipi7: "Empatic/ă, cald/ă.",
    tipi8: "Dezorganizat/ă, neglijent/ă.",
    tipi9: "Calm/ă, stabil/ă emoțional.",
    tipi10: "Convențional/ă, necreativ/ă.",
    pcSectionPersonality: "Despre personalitatea ta",
    pcSectionResilience: "Cum îți revii",
    pcSectionAnalytical: "Cum gândești",
    pcSectionIntuition: "Încrederea în intuiție",
    pcSectionLeadership: "Asumarea conducerii",
    res1: "Mă recuperez rapid după momente grele.",
    res2: "Nu îmi ia mult să-mi revin după un eveniment stresant.",
    res3: "De obicei trec prin momente dificile fără probleme mari.",
    nfc1: "Îmi plac sarcinile care necesită soluții noi la probleme.",
    nfc2: "Prefer problemele complexe celor simple.",
    nfc3: "Găsesc satisfacție în a delibera mult și serios.",
    int1: "Am încredere în primele mele impresii despre oameni.",
    int2: "Cred în urmărirea intuiției mele.",
    int3: "Adesea iau decizii ascultându-mi instinctul.",
    ld1: "Iau natural inițiativa în situații de grup.",
    ld2: "Mă simt confortabil conducând oamenii spre un scop comun.",
    ld3: "Oamenii vin adesea la mine pentru îndrumare.",
    pcRetakeNudge: "Refă testul ca să vezi cum te-ai schimbat",
    pcLastTakenDays: "Ultima dată făcut acum {n} zile",
    tooltipWhyThisScore: "De ce acest scor:",
    tooltipRefinedByCheck: "✓ Rafinat de testul tău de personalitate",

    welcomeBadge: "Descifrează-ți esența",
    welcomeCardTagline: "Fă un selfie și lasă constelațiile trăsăturilor tale să-ți lumineze harta personală.",
    welcomeChipInstant: "Cartografiere facială instantanee",
    welcomeChipPrivacy: "Privat prin concepție",
    welcomeChipStory: "Povestire de calitate celestă",
    aboutTitle: "Despre Al-Ferasa",
    aboutWhatTitle: "Ce este Al-Ferasa?",
    aboutWhatP1: "Al-Ferasa este arta arabă antică a fizionomiei, sau „citirea feței”. Se bazează pe credința că aspectul exterior al unei persoane, în special trăsăturile faciale, poate oferi indicii despre caracterul interior, personalitatea și potențialul său.",
    aboutWhatP2: "Originară din Peninsula Arabică acum secole, era folosită nu pentru a judeca, ci pentru a-i înțelege mai bine pe ceilalți — pentru a cultiva empatia, a îmbunătăți comunicarea și a naviga dinamica socială.",
    aboutHowTitle: "Cum funcționează IA noastră",
    aboutHowP1: "IA noastră nu face magie; folosește tehnologie avansată pentru a analiza cu precizie reperele faciale, îmbinând principiile antice cu observațiile moderne.",
    aboutHowLandmarkLabel: "Detectarea reperelor:",
    aboutHowLandmarkBody: "Aplicația identifică puncte cheie de pe fața ta — colțurile ochilor, forma maxilarului, arcul sprâncenelor.",
    aboutHowProportionalLabel: "Analiză proporțională:",
    aboutHowProportionalBody: "Măsoară relațiile și raporturile dintre aceste repere.",
    aboutHowInterpretationLabel: "Interpretare IA:",
    aboutHowInterpretationBody: "Compară aceste tipare cu o vastă bază de date de principii Al-Ferasa și indicii din știința comportamentală modernă pentru a genera un raport personalizat, non-determinist.",
    aboutDisclaimerTitle: "Mențiune importantă",
    aboutDisclaimerBody: "Citirile oferite de această aplicație sunt doar pentru divertisment, autoreflecție și dezvoltare personală. Nu sunt fapte științifice, diagnostice medicale sau afirmații definitive despre personalitatea ta. Tratează aceste indicii ca pe o oglindă pentru reflecție, nu ca pe un glob de cristal pentru predicție. Păstrează ce rezonează și lasă deoparte ce nu.",
    frTitle: "Citire Al-Ferasa completă",
    frFeatureByFeature: "Citire trăsătură cu trăsătură",
    frConfidence: "încredere",
    frObservation: "Observație",
    frInterpretation: "Interpretare Al-Ferasa",
    frModernRationale: "Raționament modern",
    frTendencies: "Tendințe comportamentale",
    frCounterSignals: "Contra-semnale",
    frSynthesis: "Sinteză",
    frCoreStrengths: "Puncte forte principale",
    frBlindSpots: "Posibile puncte oarbe",
    frActionableTips: "Sfaturi practice",
    frEthicsTitle: "Incertitudine și etică",
    frEthicsBody: "Aceste indicii sunt sugestii interpretative, nu fapte. Stilurile de exprimare culturală, iluminarea și starea de moment pot modifica aspectul. Această analiză este concepută pentru autoreflecție și dezvoltare personală. Te rugăm să păstrezi ce rezonează și să lași deoparte restul.",
    frExporting: "Se exportă...",
    featForeheadTemporal: "Frunte și tâmple",
    featBrowsGlabella: "Sprâncene și glabelă",
    featEyesLids: "Ochi și pleoape",
    featNoseMidface: "Nas și mijlocul feței",
    featCheeksZygomatic: "Obraji și pomeți",
    featMouthLips: "Gură și buze",
    featJawChin: "Maxilar și bărbie",
    featSymmetryBalance: "Simetrie și echilibru",
    featHabitLines: "Liniile obiceiurilor",
    careerShowMatches: "Arată-mi potrivirile",
    careerMappingResonance: "Îți cartografiem rezonanța...",
    careerResonanceTitle: "Potriviri de rezonanță profesională",
    careerResonanceSubtitle: "Roluri care se aliniază cu punctele tale forte și tendințele tale.",
    careerResonanceReason: "Motiv",
    careerResonanceGrowthTip: "Sfat de dezvoltare",
    careerResonanceDisclaimer: "Aceste roluri sunt sugestii reflexive bazate pe profilul tău de personalitate. Nu sunt predicții sau recomandări de angajare. Folosește-le pentru a explora direcții care ți s-ar putea părea atrăgătoare în mod natural.",
    rvPersonalitySynthesis: "Sinteza personalității",
    rvLifeGuidance: "Îndrumare pentru viață",
    rvHideInsight: "Ascunde detaliile",
    rvShowInsight: "Arată toate detaliile",
    rvKeySkills: "Competențe cheie",
    rvWorkLifeBalance: "Echilibru muncă-viață",
    rvEarningPotential: "Potențial de câștig",
    traitDescLeadership: "Cât de natural preiei conducerea și îi ghidezi pe ceilalți.",
    traitDescOpenness: "Cât de curios, imaginativ și deschis la idei noi ești.",
    traitDescAnalytical: "Cât de mult te bazezi pe logică și gândire structurată.",
    traitDescSociability: "Cât de mult te bucuri de interacțiune, împărtășire și energia grupului.",
    traitDescIntuition: "Cât de mult ai încredere în instinct și în semnalele interioare subtile.",
    traitDescConscientiousness: "Cât de disciplinat, organizat și orientat spre finalizare ești.",
    traitDescEmpathy: "Cât de ușor simți și înțelegi emoțiile celorlalți.",
    traitDescResilience: "Cât de bine îți revii după stres și eșecuri.",
    traitDescEmotionalStability: "Cât de stabil rămâi emoțional când viața devine intensă.",
    pdfFullReadingTitle: "Citire completă Al-Ferasa AI",
    pdfReportGenerated: "Raport generat:",
    pdfFullDisclaimer: "Această citire Al-Ferasa este doar pentru perspectivă personală și inspirație. Aceste indicii sunt sugestii interpretative, nu fapte. Această analiză este concepută pentru autoreflecție și dezvoltare personală. Te rugăm să păstrezi ce rezonează și să lași deoparte restul.",
    pdfCareerTitle: "Al-Ferasa AI: Citire carieră",
    pdfExampleRoles: "Roluri exemplu:",
    shareSummaryIntro: "Iată un rezumat al citirii mele Al-Ferasa:",
    footerPrivacy: "Confidențialitate",
    footerTerms: "Termeni",
    footerCookies: "Cookie-uri",
    footerTrustCenter: "Centru de încredere",
    ariaDismissInvite: "Închide",
    ariaUserPhoto: "Fotografia ta",
    ariaMoreInfo: "Mai multe despre {name}",
    ariaMood: "Dispoziție",
    ariaClose: "Închide",
    ariaShare: "Distribuie",
    ariaDownloadPdf: "Descarcă PDF",
    ariaTakePicture: "Fă o poză",
  },
  de: { // Note: German translations for new tour keys are illustrative
    errorCameraAccess: "Kamerazugriff fehlgeschlagen.",
    errorCameraDenied: "Der Kamerazugriff wurde verweigert. Um diese Funktion zu nutzen, erteilen Sie bitte die Kameraberechtigung in den Website-Einstellungen Ihres Browsers und versuchen Sie es dann erneut.",
    errorCameraNotFound: "Keine Kamera gefunden. Bitte stellen Sie sicher, dass eine Kamera angeschlossen und aktiviert ist.",
    errorCameraInUse: "Die Kamera konnte nicht gestartet werden. Sie wird möglicherweise von einer anderen Anwendung verwendet oder es liegt ein Hardwareproblem vor. Bitte schließen Sie andere Anwendungen, die die Kamera verwenden könnten, und versuchen Sie es erneut.",
    errorApi: "Kommunikation mit der KI fehlgeschlagen. Bitte überprüfe deine Verbindung und versuche es erneut.",
    errorApiModule: "Die Lesung konnte nicht erstellt werden.",
    errorGeneric: "Ein unerwarteter Fehler ist aufgetreten. Bitte versuche es erneut.",
    errorTitle: "Ein Fehler ist aufgetreten",
    tryAgain: "Erneut versuchen",
    analyzingTitle: "Analysiere deine Gesichtszüge...",
    analyzingSubtitle: "Der Kosmos reflektiert über deine Reise.",
    welcomeTitle: "Jedes Gesicht verbirgt eine Geschichte.",
    welcomeSubtitle: "Die alte Kunst von Al-Ferasa liest die Karte deines Lebens, geschrieben in den Linien deines Gesichts. Entdecke deine Reise.",
    beginReading: "Lesung beginnen",
    uploadPhoto: "Foto hochladen",
    learnAbout: "Über Al-Ferasa lernen",
    privacyFirst: "Datenschutz zuerst: Dein Foto wird einmalig über eine sichere Verbindung analysiert — niemals auf unseren Servern gespeichert und niemals verkauft.",
    consentTitle: "Bevor wir beginnen",
    consentIntro: "Al-Ferasa ist ein KI-System zur biometrischen Gesichtsanalyse. Dein Selfie wird einmalig von Google Gemini verarbeitet, um eine Skizze deiner Gesichtsmerkmale abzuleiten, die dann zur Erstellung deiner Deutung verwendet wird. Dies dient nur der persönlichen Erkenntnis und Unterhaltung — es ist keine wissenschaftliche, medizinische oder Identitätsbewertung. Bitte bestätige beide Punkte unten, um fortzufahren.",
    consentBiometricLabel: "Ich willige ausdrücklich ein, dass mein Gesichtsbild von Google Gemini als biometrische Daten verarbeitet wird, um meine Deutung zu erstellen.",
    consentAgeLabel: "Ich bestätige, dass ich 18 Jahre oder älter bin.",
    consentContinue: "Ich willige ein — weiter",
    consentCancel: "Abbrechen",
    consentRequirementHint: "Bestätige beide Felder oben, um fortzufahren.",
    consentFooterNote: "Du kannst deine Einwilligung jederzeit widerrufen, indem du deine Daten löschst. Mehr erfahren:",
    cameraInitializing: "Kamera wird initialisiert...",
    cameraFrameFace: "Rahme dein Gesicht in der Kontur ein.",
    cameraAlign: "Richte dein Gesicht in der Kontur aus.",
    cameraSteady: "Bereit zur Aufnahme",
    cameraNoFace: "Bitte zeige dein Gesicht.",
    cameraMultipleFaces: "Bitte zeige nur ein Gesicht.",
    cameraMoveCloser: "Komm etwas näher.",
    cameraMoveBack: "Geh etwas zurück.",
    cameraCenterFace: "Zentriere dein Gesicht in der Kontur.",
    cameraErrorTitle: "Kamerafehler",
    goBack: "Zurück",
    reportAnalyzedOn: "Analysiert am",
    reportRevealButton: "Meine vollständige Lesung enthüllen",
    reportGenerating: "Wird generiert...",
    reportRevealCareerButton: "Karrierepfad enthüllen",
    reportGeneratingCareer: "Pfade werden generiert...",
    reportRevealPersonalityButton: "Persönlichkeitsprofil enthüllen",
    reportKeyStrengths: "Schlüsselstärken",
    reportPersonalityProfile: "Persönlichkeitsprofil",
    reportCareerPaths: "Karrierewege",
    reportMatch: "Übereinstimmung",
    reportMotivates: "Was dich motiviert",
    reportConsider: "Zu berücksichtigende Aspekte",
    reportNewReading: "Neue Lesung durchführen",
    reportBackToHome: "Zur Startseite",
    savedReadings: "Gespeicherte Lesungen",
    historyTitle: "Gespeicherte Lesungen",
    historySubtitle: "Besuchen Sie Ihre vergangenen Lesungen erneut, um über Ihre Reise und Ihr Wachstum nachzudenken.",
    historyEmpty: "Sie haben noch keine gespeicherten Lesungen.",
    historyEmptyNote: "Nach einer Lesung wird sie automatisch hier gespeichert.",
    historyBackToHome: "Zurück zur Startseite",
    exportFullReading: "Vollständige Lesung exportieren",
    reportRevealHarshTruthButton: "Meine harte Wahrheit enthüllen",
    reportGeneratingHarshTruth: "Wahrheit wird enthüllt...",
    harshTruthModalTitle: "Eine direkte Reflexion",
    harshTruthModalDisclaimer: "Diese Lesung ist direkt, um Klarheit und Wachstum zu fördern. Es ist kein Urteil, sondern eine Beobachtung, um das Selbstbewusstsein zu stärken. Nimm an, was mitschwingt.",
    harshTruthCore: "Die Kernwahrheit",
    harshTruthObservation: "Beobachtung",
    harshTruthManifestation: "Wie es sich manifestiert",
    harshTruthAdvice: "Handlungsempfehlung",
    harshTruthMonthGuideButton: "1-Monats-Leitfaden",
    harshTruthMonthGuideLoading: "Dein Plan wird erstellt...",
    harshTruthMonthGuideTitle: "Dein 1-Monats-Wachstumsplan",
    monthGuideWeekLabel: "Woche",
    monthGuideActionLabel: "Mach das",
    monthGuideRewardLabel: "Belohnung",
    monthGuideWhyLabel: "Warum es funktioniert",
    monthGuideDayLabel: "Tag",
    monthGuideMarkDone: "Als erledigt markieren",
    monthGuideCompleted: "Erledigt",
    monthGuideLocked: "Gesperrt",
    monthGuideUnlocksTomorrow: "Komm morgen wieder, um deine nächste Aufgabe freizuschalten.",
    monthGuideAllComplete: "Du hast deinen 1-Monats-Plan abgeschlossen. Sei stolz auf dich!",
    monthGuideReflectionLabel: "Reflexion",
    monthGuideReflectionTitle: "Wie hat sich das angefühlt?",
    monthGuideReflectionAnchorLow: "Schwierig",
    monthGuideReflectionAnchorHigh: "Großartig",
    monthGuideReflectionNotePlaceholder: "Eine kurze Notiz hinzufügen (optional)",
    monthGuideReflectionSave: "Speichern",
    monthGuideReflectionSkip: "Überspringen",
    speechListen: "Anhören",
    speechStop: "Stopp",
    speechFallbackEnglish: "Wird auf Englisch abgespielt (keine lokale Stimme für diese Sprache).",
    inviteShareButton: "Einladung teilen",
    inviteLinkCopied: "Link kopiert ✓",
    inviteShareTitle: "Al-Ferasa AI: Kompatibilitäts-Einladung",
    inviteShareText: "Ich habe gerade meine Al-Ferasa-Lesung gemacht — scanne dein Selfie, um zu sehen, wie wir zusammenpassen.",
    invitePrivacyNote: "Der Link enthält eine kurze Skizze deiner Merkmale, nicht dein Foto. Er verlässt deinen Browser nur, wenn du ihn teilst.",
    inviteReceivedBanner: "🎁 Ein Freund hat dich zu einem Kompatibilitäts-Check eingeladen. Füge unten dein Selfie hinzu, um zu sehen, wie ihr zusammenpasst.",
    inviteFromFriend: "Von deinem Freund",
    inviteTraitSketch: "Merkmals-Skizze (kein Foto)",
    inviteCopyManual: "Kopiere diesen Link zum Teilen:",
    monthGuideTodayTask: "Heutige Aufgabe",
    monthGuideStreak: "Tage in Folge",
    monthGuideBest: "Rekord",
    monthGuideDoneForToday: "Für heute geschafft — super!",
    monthGuideNextUnlocksIn: "Nächste Aufgabe in",
    compatibilityScanButton: "Kompatibilitäts-Scan",
    compatibilityTitle: "KOMPATIBILITÄTS-SCAN",
    compatibilitySubtitle: "Vergleiche zwei Profile, um eure Harmonie zu entdecken",
    personOne: "PERSON EINS",
    personTwo: "PERSON ZWEI",
    readyToScan: "Bereit zum Scannen",
    tapToScan: "Tippe unten, um deine Kamera zu öffnen",
    scanFace: "Gesicht scannen",
    generateHarmonyReport: "Harmonie-Bericht erstellen",
    compatibilityReportTitle: "Harmonie-Bericht",
    harmonyScore: "Harmonie-Wert",
    compatibilitySummary: "Beziehungssynthese",
    compatibilityStrengths: "Kombinierte Stärken",
    compatibilityChallenges: "Wachstumsbereiche",
    statusReady: "Bereit",
    statusPending: "Ausstehend",
    generateFullHarmonyReportButton: "Vollständigen Harmonie-Bericht erstellen",
    generatingFullHarmonyReport: "Vollständiger Bericht wird erstellt...",
    fullHarmonyReportTitle: "Vollständiger Harmonie-Bericht",
    downloadAsPDF: "Als PDF herunterladen",
    downloadingPDF: "Wird heruntergeladen...",
    sectionSynthesis: "Synthese",
    sectionPersonOneAnalysis: "Analyse von Person Eins",
    sectionPersonTwoAnalysis: "Analyse von Person Zwei",
    sectionRelationalDynamics: "Beziehungsdynamik",
    subSectionCommunication: "Kommunikationsstil",
    subSectionEmotionalResonance: "Emotionale Resonanz",
    subSectionConflictResolution: "Konfliktlösung",
    sectionLongTermPotential: "Langzeitpotenzial",
    sectionClosingThoughts: "Abschließende Gedanken",
    shareReport: "Lesung teilen",
    shareTitle: "Meine Al-Ferasa Lesung",
    shareText: "Schau dir meine Al-Ferasa KI-Lesung an! Meine Hauptstärken sind: {strengths}. Entdecke deine eigene Lesung!",
    sharePrivacyNote: "Beim Teilen wird nur die Textzusammenfassung gesendet — niemals dein Foto.",
    reportDisclaimer: "Nur zur persönlichen Erkenntnis und Reflexion — keine wissenschaftliche, medizinische oder Identitätsbewertung.",
    shareError: "Teilen wird in diesem Browser nicht unterstützt.",
    shareTextCopied: "Lesungstext in die Zwischenablage kopiert!",
    shareCopyError: "Fehler beim Kopieren des Lesungstextes.",
    tourWelcomeTitle: "Willkommen bei Al-Ferasa AI",
    tourWelcomeContent: "Hier beginnt Ihre Reise. Tippen Sie hier, um eine neue Lesung durch Scannen Ihres Gesichts zu starten.",
    tourLanguageTitle: "Sprache wählen",
    tourLanguageContent: "Sie können jederzeit vom Startbildschirm aus zwischen den verfügbaren Sprachen wechseln.",
    tourLearnTitle: "Neugierig?",
    tourLearnContent: "Tippen Sie hier, um mehr über die alte Kunst von Al-Ferasa und die Funktionsweise dieser App zu erfahren.",
    tourScanTitle: "Der perfekte Scan",
    tourScanContent: "Befolgen Sie die Anweisungen auf dem Bildschirm, um Ihr Gesicht auszurichten. Wenn die Kontur aufleuchtet, drücken Sie die Aufnahmetaste.",
    tourReportTitle: "Ihre Lesung",
    tourReportContent: "Nach der Analyse erscheint Ihre Lesung. Diese Karte zeigt Ihr Foto und ermöglicht es Ihnen, detailliertere Lesungen freizuschalten.",
    tourPersonalityTitle: "Persönlichkeitsprofil",
    tourPersonalityContent: "Hier finden Sie eine Aufschlüsselung Ihrer Kernpersönlichkeitsmerkmale basierend auf den Al-Ferasa-Prinzipien.",
    tourCareerTitle: "Karrierewege",
    tourCareerContent: "Entdecken Sie Karrierewege, die mit Ihren angeborenen Stärken und Motivationen übereinstimmen.",
    tourEndTitle: "Sie sind bereit!",
    tourEndContent: "Sie haben die Grundlagen gelernt. Sie können jederzeit eine neue Lesung starten. Genießen Sie Ihre Reise der Selbstfindung!",
    tourNext: "Weiter",
    tourPrev: "Zurück",
    tourFinish: "Fertig",
    tourSkip: "Tour überspringen",
    tourStepProgress: "Schritt {current} von {total}",
    innerCommandModalTitle: "Der innere Befehl",
    reportRevealInnerCommandButton: "Den inneren Befehl enthüllen",
    reportGeneratingInnerCommand: "Befehl wird enthüllt...",
    clearHistoryButton: "Verlauf löschen",
    clearHistoryConfirmation: "Möchten Sie wirklich alle gespeicherten Lesungen dauerhaft löschen? Diese Aktion kann nicht rückgängig gemacht werden.",
    clearHistoryError: "Verlauf konnte nicht gelöscht werden. Bitte versuchen Sie es erneut.",
    personalityCheckCta: "Mit einem 1-minütigen Persönlichkeitstest verfeinern",
    personalityCheckRetake: "Test wiederholen",
    personalityCheckRefinedBadge: "Verfeinert",
    personalityCheckModalTitle: "Persönlichkeitstest",
    personalityCheckIntro: "Bewerte, wie gut jedes Paar zu dir passt. Dauert etwa eine Minute.",
    personalityCheckPrompt: "Ich sehe mich als jemanden, der:",
    personalityCheckDisagreeStrongly: "Stimme überhaupt nicht zu",
    personalityCheckAgreeStrongly: "Stimme voll zu",
    personalityCheckSubmit: "Speichern & Diagramm verfeinern",
    personalityCheckIncomplete: "Bitte beantworte jede Aussage.",
    tipi1: "Extravertiert, enthusiastisch.",
    tipi2: "Kritisch, streitsüchtig.",
    tipi3: "Zuverlässig, selbstdiszipliniert.",
    tipi4: "Ängstlich, leicht verärgert.",
    tipi5: "Offen für Neues, komplex.",
    tipi6: "Zurückhaltend, ruhig.",
    tipi7: "Mitfühlend, herzlich.",
    tipi8: "Unorganisiert, nachlässig.",
    tipi9: "Ruhig, emotional stabil.",
    tipi10: "Konventionell, unkreativ.",
    pcSectionPersonality: "Über deine Persönlichkeit",
    pcSectionResilience: "Wie du dich erholst",
    pcSectionAnalytical: "Wie du denkst",
    pcSectionIntuition: "Auf dein Gefühl vertrauen",
    pcSectionLeadership: "Die Führung übernehmen",
    res1: "Ich erhole mich nach schweren Zeiten schnell.",
    res2: "Es dauert nicht lange, bis ich mich von einem stressigen Ereignis erhole.",
    res3: "Ich komme normalerweise ohne große Probleme durch schwierige Zeiten.",
    nfc1: "Ich genieße Aufgaben, die neue Lösungen für Probleme erfordern.",
    nfc2: "Ich bevorzuge komplexe Probleme gegenüber einfachen.",
    nfc3: "Ich finde Befriedigung darin, lange und gründlich nachzudenken.",
    int1: "Ich vertraue meinen ersten Gefühlen über Menschen.",
    int2: "Ich glaube daran, meinem Bauchgefühl zu vertrauen.",
    int3: "Ich treffe oft Entscheidungen aus dem Bauch heraus.",
    ld1: "Ich übernehme in Gruppen natürlich die Führung.",
    ld2: "Es fällt mir leicht, andere auf ein gemeinsames Ziel hinzuführen.",
    ld3: "Leute kommen oft zu mir für eine Richtung.",
    pcRetakeNudge: "Wiederholen, um zu sehen, wie du dich verändert hast",
    pcLastTakenDays: "Zuletzt vor {n} Tagen gemacht",
    tooltipWhyThisScore: "Warum dieser Wert:",
    tooltipRefinedByCheck: "✓ Durch deinen Persönlichkeitstest verfeinert",

    welcomeBadge: "Entschlüssle dein Wesen",
    welcomeCardTagline: "Mach ein Selfie und lass die Konstellationen deiner Eigenschaften deine persönliche Karte erleuchten.",
    welcomeChipInstant: "Sofortige Gesichtskartierung",
    welcomeChipPrivacy: "Datenschutz by design",
    welcomeChipStory: "Erzählkunst von himmlischer Qualität",
    aboutTitle: "Über Al-Ferasa",
    aboutWhatTitle: "Was ist Al-Ferasa?",
    aboutWhatP1: "Al-Ferasa ist die alte arabische Kunst der Physiognomie oder „Gesichtslesung“. Sie beruht auf dem Glauben, dass das äußere Erscheinungsbild eines Menschen, insbesondere seine Gesichtszüge, Einblicke in seinen inneren Charakter, seine Persönlichkeit und sein Potenzial geben kann.",
    aboutWhatP2: "Vor Jahrhunderten auf der Arabischen Halbinsel entstanden, wurde sie nicht zum Urteilen verwendet, sondern um andere besser zu verstehen – um Empathie zu fördern, die Kommunikation zu verbessern und soziale Dynamiken zu meistern.",
    aboutHowTitle: "Wie unsere KI funktioniert",
    aboutHowP1: "Unsere KI betreibt keine Magie; sie nutzt fortschrittliche Technologie, um Gesichtsmerkmale präzise zu analysieren und verbindet alte Prinzipien mit modernen Beobachtungen.",
    aboutHowLandmarkLabel: "Merkmalserkennung:",
    aboutHowLandmarkBody: "Die App erkennt wichtige Punkte in deinem Gesicht – die Augenwinkel, die Form des Kiefers, den Bogen der Augenbrauen.",
    aboutHowProportionalLabel: "Proportionsanalyse:",
    aboutHowProportionalBody: "Sie misst die Beziehungen und Verhältnisse zwischen diesen Merkmalen.",
    aboutHowInterpretationLabel: "KI-Interpretation:",
    aboutHowInterpretationBody: "Sie gleicht diese Muster mit einer umfangreichen Datenbank von Al-Ferasa-Prinzipien und modernen verhaltenswissenschaftlichen Hinweisen ab, um einen personalisierten, nicht deterministischen Bericht zu erstellen.",
    aboutDisclaimerTitle: "Wichtiger Hinweis",
    aboutDisclaimerBody: "Die von dieser App bereitgestellten Lesungen dienen nur der Unterhaltung, der Selbstreflexion und der persönlichen Weiterentwicklung. Sie sind keine wissenschaftlichen Fakten, medizinischen Diagnosen oder endgültigen Aussagen über deine Persönlichkeit. Betrachte diese Einsichten als Spiegel zur Reflexion, nicht als Kristallkugel zur Vorhersage. Behalte, was bei dir ankommt, und verwirf den Rest.",
    frTitle: "Vollständige Al-Ferasa-Lesung",
    frFeatureByFeature: "Lesung Merkmal für Merkmal",
    frConfidence: "Zuversicht",
    frObservation: "Beobachtung",
    frInterpretation: "Al-Ferasa-Interpretation",
    frModernRationale: "Moderne Begründung",
    frTendencies: "Verhaltenstendenzen",
    frCounterSignals: "Gegensignale",
    frSynthesis: "Synthese",
    frCoreStrengths: "Kernstärken",
    frBlindSpots: "Mögliche blinde Flecken",
    frActionableTips: "Umsetzbare Tipps",
    frEthicsTitle: "Unsicherheit & Ethik",
    frEthicsBody: "Diese Einsichten sind interpretative Hinweise, keine Fakten. Kulturelle Ausdrucksstile, Beleuchtung und momentane Stimmung können das Erscheinungsbild verändern. Diese Analyse ist für Selbstreflexion und persönliche Weiterentwicklung gedacht. Bitte behalte, was bei dir ankommt, und verwirf den Rest.",
    frExporting: "Exportiere...",
    featForeheadTemporal: "Stirn & Schläfen",
    featBrowsGlabella: "Brauen & Glabella",
    featEyesLids: "Augen & Lider",
    featNoseMidface: "Nase & Mittelgesicht",
    featCheeksZygomatic: "Wangen & Jochbein",
    featMouthLips: "Mund & Lippen",
    featJawChin: "Kiefer & Kinn",
    featSymmetryBalance: "Symmetrie & Gleichgewicht",
    featHabitLines: "Gewohnheitslinien",
    careerShowMatches: "Meine Übereinstimmungen anzeigen",
    careerMappingResonance: "Deine Resonanz wird kartiert...",
    careerResonanceTitle: "Berufliche Resonanz-Übereinstimmungen",
    careerResonanceSubtitle: "Rollen, die zu deinen Stärken und Neigungen passen.",
    careerResonanceReason: "Grund",
    careerResonanceGrowthTip: "Entwicklungstipp",
    careerResonanceDisclaimer: "Diese Rollen sind reflektierende Vorschläge auf Grundlage deines Persönlichkeitsprofils. Sie sind keine Vorhersagen oder Einstellungsempfehlungen. Nutze sie, um Richtungen zu erkunden, die sich für dich natürlich ansprechend anfühlen könnten.",
    rvPersonalitySynthesis: "Persönlichkeitssynthese",
    rvLifeGuidance: "Lebensführung",
    rvHideInsight: "Einsicht ausblenden",
    rvShowInsight: "Vollständige Einsicht anzeigen",
    rvKeySkills: "Schlüsselkompetenzen",
    rvWorkLifeBalance: "Work-Life-Balance",
    rvEarningPotential: "Verdienstpotenzial",
    traitDescLeadership: "Wie natürlich du die Führung übernimmst und andere leitest.",
    traitDescOpenness: "Wie neugierig, fantasievoll und offen für neue Ideen du bist.",
    traitDescAnalytical: "Wie stark du dich auf Logik und strukturiertes Denken verlässt.",
    traitDescSociability: "Wie sehr du Interaktion, Austausch und Gruppenenergie genießt.",
    traitDescIntuition: "Wie sehr du auf dein Bauchgefühl und subtile innere Signale vertraust.",
    traitDescConscientiousness: "Wie diszipliniert, organisiert und zielstrebig du bist.",
    traitDescEmpathy: "Wie leicht du die Gefühle anderer spürst und verstehst.",
    traitDescResilience: "Wie gut du dich von Stress und Rückschlägen erholst.",
    traitDescEmotionalStability: "Wie emotional stabil du bleibst, wenn das Leben intensiv wird.",
    pdfFullReadingTitle: "Al-Ferasa KI Vollständige Lesung",
    pdfReportGenerated: "Bericht erstellt:",
    pdfFullDisclaimer: "Diese Al-Ferasa-Lesung dient nur der persönlichen Einsicht und Inspiration. Diese Einsichten sind interpretative Hinweise, keine Fakten. Diese Analyse ist für Selbstreflexion und persönliche Weiterentwicklung gedacht. Bitte behalte, was bei dir ankommt, und verwirf den Rest.",
    pdfCareerTitle: "Al-Ferasa KI: Karriereweg-Lesung",
    pdfExampleRoles: "Beispielrollen:",
    shareSummaryIntro: "Hier ist eine Zusammenfassung meiner Al-Ferasa-Lesung:",
    footerPrivacy: "Datenschutz",
    footerTerms: "Bedingungen",
    footerCookies: "Cookies",
    footerTrustCenter: "Trust Center",
    ariaDismissInvite: "Schließen",
    ariaUserPhoto: "Dein Foto",
    ariaMoreInfo: "Mehr über {name}",
    ariaMood: "Stimmung",
    ariaClose: "Schließen",
    ariaShare: "Teilen",
    ariaDownloadPdf: "PDF herunterladen",
    ariaTakePicture: "Foto aufnehmen",
  },
  hi: { // Note: Hindi translations for new tour keys are illustrative
    errorCameraAccess: "कैमरे तक नहीं पहुंच सका।",
    errorCameraDenied: "कैमरे का एक्सेस अस्वीकार कर दिया गया था। इस सुविधा का उपयोग करने के लिए, कृपया अपने ब्राउज़र की साइट सेटिंग्स में कैमरे की अनुमति दें, फिर पुनः प्रयास करें।",
    errorCameraNotFound: "कोई कैमरा नहीं मिला। कृपया सुनिश्चित करें कि एक कैमरा जुड़ा हुआ और सक्षम है।",
    errorCameraInUse: "कैमरा शुरू नहीं किया जा सका। यह किसी अन्य एप्लिकेशन द्वारा उपयोग में हो सकता है, या हार्डवेयर समस्या हो सकती है। कृपया कैमरे का उपयोग कर सकने वाले अन्य एप्लिकेशन बंद करें और फिर से प्रयास करें।",
    errorApi: "एआई के साथ संचार करने में विफल। कृपया अपना कनेक्शन जांचें और पुनः प्रयास करें।",
    errorApiModule: "रीडिंग उत्पन्न नहीं की जा सकी।",
    errorGeneric: "एक अप्रत्याशित त्रुटि हुई। कृपया फिर से प्रयास करें।",
    errorTitle: "एक त्रुटि हुई",
    tryAgain: "पुनः प्रयास करें",
    analyzingTitle: "आपके चेहरे का विश्लेषण हो रहा है...",
    analyzingSubtitle: "ब्रह्मांड आपकी यात्रा पर विचार कर रहा है।",
    welcomeTitle: "हर चेहरे में एक कहानी छिपी होती है।",
    welcomeSubtitle: "अल-फेरसा की प्राचीन कला आपके जीवन का नक्शा पढ़ती है, जो आपके चेहरे की रेखाओं में लिखा है। अपनी यात्रा की खोज करें।",
    beginReading: "पढ़ना शुरू करें",
    uploadPhoto: "फ़ोटो अपलोड करें",
    learnAbout: "अल-फेरसा के बारे में जानें",
    privacyFirst: "गोपनीयता सर्वप्रथम: आपकी फ़ोटो एक सुरक्षित कनेक्शन के ज़रिए केवल एक बार विश्लेषित की जाती है — हमारे सर्वर पर कभी संग्रहीत नहीं की जाती और न ही बेची जाती है।",
    consentTitle: "शुरू करने से पहले",
    consentIntro: "अल-फेरसा एक AI बायोमेट्रिक चेहरा-विश्लेषण प्रणाली है। आपकी सेल्फ़ी को Google Gemini द्वारा केवल एक बार संसाधित किया जाता है ताकि आपके चेहरे की विशेषताओं का एक रेखाचित्र प्राप्त किया जा सके, जिसका उपयोग फिर आपकी रीडिंग बनाने के लिए किया जाता है। यह केवल व्यक्तिगत अंतर्दृष्टि और मनोरंजन के लिए है — यह कोई वैज्ञानिक, चिकित्सीय या पहचान संबंधी मूल्यांकन नहीं है। जारी रखने के लिए कृपया नीचे दिए गए दोनों बिंदुओं की पुष्टि करें।",
    consentBiometricLabel: "मैं स्पष्ट रूप से सहमति देता/देती हूँ कि मेरी रीडिंग बनाने के लिए मेरे चेहरे की छवि को Google Gemini द्वारा बायोमेट्रिक डेटा के रूप में संसाधित किया जाए।",
    consentAgeLabel: "मैं पुष्टि करता/करती हूँ कि मेरी आयु 18 वर्ष या उससे अधिक है।",
    consentContinue: "मैं सहमत हूँ — जारी रखें",
    consentCancel: "रद्द करें",
    consentRequirementHint: "जारी रखने के लिए ऊपर दिए गए दोनों बॉक्स की पुष्टि करें।",
    consentFooterNote: "आप अपना डेटा साफ़ करके किसी भी समय सहमति वापस ले सकते हैं। और जानें:",
    cameraInitializing: "कैमरा शुरू हो रहा है...",
    cameraFrameFace: "अपने चेहरे को आउटलाइन में फ्रेम करें।",
    cameraAlign: "अपने चेहरे को आउटलाइन में संरेखित करें।",
    cameraSteady: "कैप्चर करने के लिए तैयार",
    cameraNoFace: "कृपया अपना चेहरा दिखाएं।",
    cameraMultipleFaces: "कृपया केवल एक चेहरा दिखाएं।",
    cameraMoveCloser: "थोड़ा करीब आएं।",
    cameraMoveBack: "थोड़ा पीछे हटें।",
    cameraCenterFace: "अपने चेहरे को आउटलाइन में केंद्रित करें।",
    cameraErrorTitle: "कैमरा त्रुटि",
    goBack: "वापस जाओ",
    reportAnalyzedOn: "विश्लेषण की तिथि",
    reportRevealButton: "मेरी पूरी रीडिंग प्रकट करें",
    reportGenerating: "उत्पन्न हो रहा है...",
    reportRevealCareerButton: "करियर पथ प्रकट करें",
    reportGeneratingCareer: "पथ उत्पन्न हो रहे हैं...",
    reportRevealPersonalityButton: "व्यक्तित्व प्रोफ़ाइल प्रकट करें",
    reportKeyStrengths: "मुख्य ताकतें",
    reportPersonalityProfile: "व्यक्तित्व प्रोफ़ाइल",
    reportCareerPaths: "करियर के रास्ते",
    reportMatch: "मेल",
    reportMotivates: "आपको क्या प्रेरित करता है",
    reportConsider: "विचार करने योग्य बातें",
    reportNewReading: "एक और रीडिंग लें",
    reportBackToHome: "होम पर वापस जाएं",
    savedReadings: "सहेजी गई रीडिंग्स",
    historyTitle: "सहेजी गई रीडिंग्स",
    historySubtitle: "अपनी यात्रा और विकास पर चिंतन करने के लिए अपनी पिछली रीडिंग पर फिर से जाएँ।",
    historyEmpty: "आपके पास अभी तक कोई सहेजी गई रीडिंग नहीं है।",
    historyEmptyNote: "एक रीडिंग के बाद, यह स्वचालित रूप से यहां सहेज लिया जाएगा।",
    historyBackToHome: "होम पर वापस जाएं",
    exportFullReading: "पूरी रीडिंग निर्यात करें",
    reportRevealHarshTruthButton: "मेरा कठोर सत्य प्रकट करें",
    reportGeneratingHarshTruth: "सत्य प्रकट हो रहा है...",
    harshTruthModalTitle: "एक सीधा प्रतिबिंब",
    harshTruthModalDisclaimer: "यह वाचन स्पष्टता और विकास के लिए सीधा है। यह कोई निर्णय नहीं है, बल्कि आत्म-जागरूकता को सशक्त बनाने के लिए एक अवलोकन है। जो प्रतिध्वनित होता है उसे लें।",
    harshTruthCore: "मूल सत्य",
    harshTruthObservation: "अवलोकन",
    harshTruthManifestation: "यह कैसे प्रकट होता है",
    harshTruthAdvice: "कार्रवाई योग्य सलाह",
    harshTruthMonthGuideButton: "1 महीने की गाइड",
    harshTruthMonthGuideLoading: "आपकी योजना तैयार हो रही है...",
    harshTruthMonthGuideTitle: "आपकी 1-महीने की विकास योजना",
    monthGuideWeekLabel: "सप्ताह",
    monthGuideActionLabel: "यह करें",
    monthGuideRewardLabel: "इनाम",
    monthGuideWhyLabel: "यह क्यों काम करता है",
    monthGuideDayLabel: "दिन",
    monthGuideMarkDone: "पूर्ण के रूप में चिह्नित करें",
    monthGuideCompleted: "हो गया",
    monthGuideLocked: "लॉक",
    monthGuideUnlocksTomorrow: "अपना अगला कार्य अनलॉक करने के लिए कल वापस आएं।",
    monthGuideAllComplete: "आपने अपनी 1-महीने की योजना पूरी कर ली है। खुद पर गर्व करें!",
    monthGuideReflectionLabel: "चिंतन",
    monthGuideReflectionTitle: "यह कैसा लगा?",
    monthGuideReflectionAnchorLow: "कठिन",
    monthGuideReflectionAnchorHigh: "शानदार",
    monthGuideReflectionNotePlaceholder: "एक छोटा नोट जोड़ें (वैकल्पिक)",
    monthGuideReflectionSave: "सहेजें",
    monthGuideReflectionSkip: "छोड़ें",
    speechListen: "सुनें",
    speechStop: "रोकें",
    speechFallbackEnglish: "अंग्रेज़ी में चल रहा है (इस भाषा के लिए स्थानीय आवाज़ नहीं है)।",
    inviteShareButton: "आमंत्रण साझा करें",
    inviteLinkCopied: "लिंक कॉपी हो गया ✓",
    inviteShareTitle: "अल-फेरसा AI: अनुकूलता आमंत्रण",
    inviteShareText: "मैंने अभी अपनी अल-फेरसा रीडिंग की है — अपनी सेल्फी स्कैन करके देखो हम कितने मेल खाते हैं।",
    invitePrivacyNote: "इस लिंक में आपका छोटा सा गुण-स्केच है, फ़ोटो नहीं। यह आपके ब्राउज़र को तभी छोड़ता है जब आप साझा करते हैं।",
    inviteReceivedBanner: "🎁 एक मित्र ने आपको अनुकूलता परीक्षण के लिए आमंत्रित किया है। नीचे अपनी सेल्फी जोड़ें यह देखने के लिए कि आप कितने मेल खाते हैं।",
    inviteFromFriend: "आपके मित्र की ओर से",
    inviteTraitSketch: "उनका गुण-स्केच (कोई फ़ोटो नहीं)",
    inviteCopyManual: "साझा करने के लिए यह लिंक कॉपी करें:",
    monthGuideTodayTask: "आज का कार्य",
    monthGuideStreak: "दिन लगातार",
    monthGuideBest: "सर्वश्रेष्ठ",
    monthGuideDoneForToday: "आज के लिए पूरा — शाबाश!",
    monthGuideNextUnlocksIn: "अगला कार्य अनलॉक होगा",
    compatibilityScanButton: "संगतता स्कैन",
    compatibilityTitle: "संगतता स्कैन",
    compatibilitySubtitle: "अपनी संगतता खोजने के लिए दो प्रोफाइल की तुलना करें",
    personOne: "व्यक्ति एक",
    personTwo: "व्यक्ति दो",
    readyToScan: "स्कैन के लिए तैयार",
    tapToScan: "कैमरा खोलने के लिए नीचे दिए गए बटन को टैप करें",
    scanFace: "चेहरा स्कैन करें",
    generateHarmonyReport: "सद्भाव रिपोर्ट बनाएं",
    compatibilityReportTitle: "सद्भाव रिपोर्ट",
    harmonyScore: "सद्भाव स्कोर",
    compatibilitySummary: "संबंध संश्लेषण",
    compatibilityStrengths: "संयुक्त ताकत",
    compatibilityChallenges: "विकास के क्षेत्र",
    statusReady: "तैयार",
    statusPending: "लंबित है",
    generateFullHarmonyReportButton: "पूर्ण सद्भाव रिपोर्ट बनाएं",
    generatingFullHarmonyReport: "पूर्ण रिपोर्ट बन रही है...",
    fullHarmonyReportTitle: "पूर्ण सद्भाव रिपोर्ट",
    downloadAsPDF: "पीडीएफ़ डाउनलोड करें",
    downloadingPDF: "डाउनलोड हो रहा है...",
    sectionSynthesis: "संश्लेषण",
    sectionPersonOneAnalysis: "व्यक्ति एक का विश्लेषण",
    sectionPersonTwoAnalysis: "व्यक्ति दो का विश्लेषण",
    sectionRelationalDynamics: "संबंधात्मक गतिशीलता",
    subSectionCommunication: "संचार शैली",
    subSectionEmotionalResonance: "भावनात्मक अनुनाद",
    subSectionConflictResolution: "संघर्ष समाधान",
    sectionLongTermPotential: "दीर्घकालिक क्षमता",
    sectionClosingThoughts: "समापन विचार",
    shareReport: "रीडिंग साझा करें",
    shareTitle: "मेरी अल-फेरसा रीडिंग",
    shareText: "मेरी अल-फेरसा एआई रीडिंग देखें! मेरी मुख्य ताकतें हैं: {strengths}। अपनी खुद की रीडिंग खोजें!",
    sharePrivacyNote: "साझा करने पर केवल टेक्स्ट सारांश भेजा जाता है — कभी आपकी फ़ोटो नहीं।",
    reportDisclaimer: "केवल व्यक्तिगत अंतर्दृष्टि और चिंतन के लिए — कोई वैज्ञानिक, चिकित्सीय या पहचान संबंधी मूल्यांकन नहीं।",
    shareError: "इस ब्राउज़र पर साझा करना समर्थित नहीं है।",
    shareTextCopied: "रीडिंग टेक्स्ट क्लिपबोर्ड पर कॉपी किया गया!",
    shareCopyError: "रीडिंग टेक्स्ट कॉपी करने में विफल।",
    tourWelcomeTitle: "अल-फेरसा एआई में आपका स्वागत है",
    tourWelcomeContent: "आपकी यात्रा यहीं से शुरू होती है। अपना चेहरा स्कैन करके एक नई रीडिंग शुरू करने के लिए यहां टैप करें।",
    tourLanguageTitle: "अपनी भाषा चुनें",
    tourLanguageContent: "आप स्वागत स्क्रीन से किसी भी समय उपलब्ध भाषाओं के बीच स्विच कर सकते हैं।",
    tourLearnTitle: "जिज्ञासु हैं?",
    tourLearnContent: "अल-फेरसा की प्राचीन कला और यह ऐप कैसे काम करता है, इसके बारे में अधिक जानने के लिए यहां टैप करें।",
    tourScanTitle: "सही स्कैन",
    tourScanContent: "अपने चेहरे को संरेखित करने के लिए स्क्रीन पर दिए गए निर्देशों का पालन करें। जब आउटलाइन चमकती है, तो कैप्चर बटन दबाएं।",
    tourReportTitle: "आपकी रीडिंग",
    tourReportContent: "विश्लेषण के बाद, आपकी रीडिंग दिखाई देती है। यह कार्ड आपकी तस्वीर दिखाता है और आपको अधिक विस्तृत रीडिंग अनलॉक करने देता है।",
    tourPersonalityTitle: "व्यक्तित्व प्रोफ़ाइल",
    tourPersonalityContent: "यहां आपको अल-फेरसा सिद्धांतों के आधार पर अपने मुख्य व्यक्तित्व लक्षणों का विश्लेषण मिलेगा।",
    tourCareerTitle: "करियर के रास्ते",
    tourCareerContent: "ऐसे करियर पथ खोजें जो आपकी सहज शक्तियों और प्रेरणाओं के साथ संरेखित हों।",
    tourEndTitle: "आप पूरी तरह तैयार हैं!",
    tourEndContent: "आपने मूल बातें सीख ली हैं। आप किसी भी समय एक नई रीडिंग शुरू कर सकते हैं। आत्म-खोज की अपनी यात्रा का आनंद लें!",
    tourNext: "अगला",
    tourPrev: "पिछला",
    tourFinish: "समाप्त",
    tourSkip: "टूर छोड़ें",
    tourStepProgress: "चरण {current} / {total}",
    innerCommandModalTitle: "आंतरिक आदेश",
    reportRevealInnerCommandButton: "आंतरिक आदेश प्रकट करें",
    reportGeneratingInnerCommand: "आदेश प्रकट हो रहा है...",
    clearHistoryButton: "इतिहास साफ़ करें",
    clearHistoryConfirmation: "क्या आप वाकई सभी सहेजी गई रीडिंग्स को स्थायी रूप से हटाना चाहते हैं? यह कार्रवाई पूर्ववत नहीं की जा सकती।",
    clearHistoryError: "इतिहास साफ़ नहीं किया जा सका। कृपया पुनः प्रयास करें।",
    personalityCheckCta: "1-मिनट के व्यक्तित्व परीक्षण से परिष्कृत करें",
    personalityCheckRetake: "परीक्षण फिर से लें",
    personalityCheckRefinedBadge: "परिष्कृत",
    personalityCheckModalTitle: "व्यक्तित्व परीक्षण",
    personalityCheckIntro: "रेट करें कि प्रत्येक जोड़ी आपको कितनी अच्छी तरह वर्णित करती है। लगभग एक मिनट लगता है।",
    personalityCheckPrompt: "मैं खुद को ऐसा व्यक्ति देखता/ती हूँ जो:",
    personalityCheckDisagreeStrongly: "बिल्कुल असहमत",
    personalityCheckAgreeStrongly: "बिल्कुल सहमत",
    personalityCheckSubmit: "सहेजें और मेरा चार्ट परिष्कृत करें",
    personalityCheckIncomplete: "कृपया हर वस्तु का उत्तर दें।",
    tipi1: "बहिर्मुखी, उत्साही।",
    tipi2: "आलोचनात्मक, झगड़ालू।",
    tipi3: "भरोसेमंद, आत्म-अनुशासित।",
    tipi4: "चिंतित, आसानी से परेशान।",
    tipi5: "नए अनुभवों के लिए खुला, जटिल।",
    tipi6: "आरक्षित, शांत।",
    tipi7: "सहानुभूतिपूर्ण, गर्मजोश।",
    tipi8: "अव्यवस्थित, लापरवाह।",
    tipi9: "शांत, भावनात्मक रूप से स्थिर।",
    tipi10: "पारंपरिक, गैर-रचनात्मक।",
    pcSectionPersonality: "आपके व्यक्तित्व के बारे में",
    pcSectionResilience: "आप कैसे संभलते हैं",
    pcSectionAnalytical: "आप कैसे सोचते हैं",
    pcSectionIntuition: "अपनी अंतर्ज्ञान पर भरोसा",
    pcSectionLeadership: "नेतृत्व लेना",
    res1: "मैं कठिन समय के बाद जल्दी सँभल जाता/ती हूँ।",
    res2: "मुझे तनावपूर्ण घटना से उबरने में ज़्यादा समय नहीं लगता।",
    res3: "मैं आमतौर पर कठिन समय से बिना अधिक परेशानी के निकल आता/ती हूँ।",
    nfc1: "मुझे ऐसे कार्य पसंद हैं जिनमें समस्याओं के नए समाधान खोजने पड़ते हैं।",
    nfc2: "मैं सरल समस्याओं की तुलना में जटिल समस्याओं को पसंद करता/ती हूँ।",
    nfc3: "मुझे लंबे समय तक कठिन विचार-विमर्श में संतुष्टि मिलती है।",
    int1: "मैं लोगों के बारे में अपनी पहली भावनाओं पर भरोसा करता/ती हूँ।",
    int2: "मैं अपने अंदाज़ों पर भरोसा करने में विश्वास रखता/ती हूँ।",
    int3: "मैं अक्सर निर्णय लेते समय अपनी अंतर्ज्ञान पर चलता/ती हूँ।",
    ld1: "मैं समूह स्थितियों में स्वाभाविक रूप से नेतृत्व लेता/ती हूँ।",
    ld2: "मैं दूसरों को साझा लक्ष्य की ओर ले जाने में सहज महसूस करता/ती हूँ।",
    ld3: "लोग अक्सर मार्गदर्शन के लिए मुझसे संपर्क करते हैं।",
    pcRetakeNudge: "यह देखने के लिए फिर से परीक्षण करें कि आप कैसे बदले हैं",
    pcLastTakenDays: "{n} दिन पहले लिया गया",
    tooltipWhyThisScore: "यह स्कोर क्यों:",
    tooltipRefinedByCheck: "✓ आपके व्यक्तित्व परीक्षण से परिष्कृत",

    welcomeBadge: "अपने सार को समझें",
    welcomeCardTagline: "एक सेल्फी लें, अपने गुणों के नक्षत्रों को अपने व्यक्तिगत नक्शे को रोशन करने दें।",
    welcomeChipInstant: "तत्काल चेहरा-मानचित्रण",
    welcomeChipPrivacy: "डिज़ाइन से ही निजी",
    welcomeChipStory: "दिव्य-स्तरीय कहानी कहना",
    aboutTitle: "अल-फेरसा के बारे में",
    aboutWhatTitle: "अल-फेरसा क्या है?",
    aboutWhatP1: "अल-फेरसा शरीरविज्ञान, या \"चेहरा पढ़ने\" की प्राचीन अरबी कला है। यह इस विश्वास पर आधारित है कि किसी व्यक्ति का बाहरी रूप, विशेष रूप से उसके चेहरे की विशेषताएं, उसके आंतरिक चरित्र, व्यक्तित्व और क्षमता के बारे में अंतर्दृष्टि प्रदान कर सकती हैं।",
    aboutWhatP2: "सदियों पहले अरब प्रायद्वीप में उत्पन्न, इसका उपयोग न्याय करने के लिए नहीं, बल्कि दूसरों को बेहतर ढंग से समझने के लिए किया जाता था—सहानुभूति को बढ़ावा देने, संचार में सुधार करने और सामाजिक गतिशीलता को समझने के लिए।",
    aboutHowTitle: "हमारी AI कैसे काम करती है",
    aboutHowP1: "हमारी AI जादू नहीं करती; यह चेहरे के बिंदुओं का सटीकता से विश्लेषण करने के लिए उन्नत तकनीक का उपयोग करती है, प्राचीन सिद्धांतों को आधुनिक अवलोकनों के साथ जोड़ती है।",
    aboutHowLandmarkLabel: "बिंदु पहचान:",
    aboutHowLandmarkBody: "ऐप आपके चेहरे पर प्रमुख बिंदुओं की पहचान करता है—आपकी आंखों के कोने, आपके जबड़े का आकार, आपकी भौंहों का मेहराब।",
    aboutHowProportionalLabel: "आनुपातिक विश्लेषण:",
    aboutHowProportionalBody: "यह इन बिंदुओं के बीच के संबंधों और अनुपातों को मापता है।",
    aboutHowInterpretationLabel: "AI व्याख्या:",
    aboutHowInterpretationBody: "यह इन पैटर्नों को अल-फेरसा सिद्धांतों और आधुनिक व्यवहार विज्ञान संकेतों के विशाल डेटाबेस के साथ मिलाकर एक व्यक्तिगत, गैर-निर्धारक रिपोर्ट तैयार करता है।",
    aboutDisclaimerTitle: "महत्वपूर्ण अस्वीकरण",
    aboutDisclaimerBody: "इस ऐप द्वारा प्रदान की गई रीडिंग केवल मनोरंजन, आत्म-चिंतन और व्यक्तिगत विकास के लिए हैं। ये वैज्ञानिक तथ्य, चिकित्सा निदान या आपके व्यक्तित्व के बारे में निश्चित कथन नहीं हैं। इन अंतर्दृष्टियों को चिंतन के लिए एक दर्पण के रूप में मानें, भविष्यवाणी के लिए क्रिस्टल बॉल के रूप में नहीं। जो प्रतिध्वनित हो उसे रखें, और जो न हो उसे छोड़ दें।",
    frTitle: "पूर्ण अल-फेरसा रीडिंग",
    frFeatureByFeature: "विशेषता-दर-विशेषता रीडिंग",
    frConfidence: "विश्वास",
    frObservation: "अवलोकन",
    frInterpretation: "अल-फेरसा व्याख्या",
    frModernRationale: "आधुनिक तर्क",
    frTendencies: "व्यवहारिक प्रवृत्तियाँ",
    frCounterSignals: "विपरीत संकेत",
    frSynthesis: "संश्लेषण",
    frCoreStrengths: "मुख्य शक्तियाँ",
    frBlindSpots: "संभावित अंध बिंदु",
    frActionableTips: "व्यावहारिक सुझाव",
    frEthicsTitle: "अनिश्चितता और नैतिकता",
    frEthicsBody: "ये अंतर्दृष्टि व्याख्यात्मक संकेत हैं, तथ्य नहीं। सांस्कृतिक अभिव्यक्ति शैलियाँ, प्रकाश और क्षणिक मनोदशा रूप को बदल सकती हैं। यह विश्लेषण आत्म-चिंतन और व्यक्तिगत विकास के लिए बनाया गया है। कृपया जो प्रतिध्वनित हो उसे रखें और बाकी को छोड़ दें।",
    frExporting: "निर्यात हो रहा है...",
    featForeheadTemporal: "माथा और कनपटी",
    featBrowsGlabella: "भौंहें और ग्लैबेला",
    featEyesLids: "आंखें और पलकें",
    featNoseMidface: "नाक और मध्य-चेहरा",
    featCheeksZygomatic: "गाल और गाल की हड्डी",
    featMouthLips: "मुंह और होंठ",
    featJawChin: "जबड़ा और ठुड्डी",
    featSymmetryBalance: "समरूपता और संतुलन",
    featHabitLines: "आदत रेखाएँ",
    careerShowMatches: "मेरे मिलान दिखाएं",
    careerMappingResonance: "आपकी प्रतिध्वनि मैप की जा रही है...",
    careerResonanceTitle: "करियर प्रतिध्वनि मिलान",
    careerResonanceSubtitle: "ऐसी भूमिकाएँ जो आपकी शक्तियों और प्रवृत्तियों के अनुरूप हैं।",
    careerResonanceReason: "कारण",
    careerResonanceGrowthTip: "विकास सुझाव",
    careerResonanceDisclaimer: "ये भूमिकाएँ आपके व्यक्तित्व प्रोफ़ाइल पर आधारित चिंतनशील सुझाव हैं। ये भविष्यवाणियाँ या भर्ती सिफारिशें नहीं हैं। इनका उपयोग ऐसी दिशाओं का पता लगाने के लिए करें जो आपको स्वाभाविक रूप से आकर्षक लग सकती हैं।",
    rvPersonalitySynthesis: "व्यक्तित्व संश्लेषण",
    rvLifeGuidance: "जीवन मार्गदर्शन",
    rvHideInsight: "अंतर्दृष्टि छिपाएं",
    rvShowInsight: "पूरी अंतर्दृष्टि दिखाएं",
    rvKeySkills: "मुख्य कौशल",
    rvWorkLifeBalance: "कार्य-जीवन संतुलन",
    rvEarningPotential: "कमाई की संभावना",
    traitDescLeadership: "आप कितनी स्वाभाविकता से नेतृत्व संभालते हैं और दूसरों का मार्गदर्शन करते हैं।",
    traitDescOpenness: "आप कितने जिज्ञासु, कल्पनाशील और नए विचारों के लिए खुले हैं।",
    traitDescAnalytical: "आप तर्क और संरचित सोच पर कितना भरोसा करते हैं।",
    traitDescSociability: "आप बातचीत, साझा करने और समूह ऊर्जा का कितना आनंद लेते हैं।",
    traitDescIntuition: "आप अपने अंतर्ज्ञान और सूक्ष्म आंतरिक संकेतों पर कितना भरोसा करते हैं।",
    traitDescConscientiousness: "आप कितने अनुशासित, संगठित और काम पूरा करने पर केंद्रित हैं।",
    traitDescEmpathy: "आप दूसरों की भावनाओं को कितनी आसानी से महसूस और समझते हैं।",
    traitDescResilience: "आप तनाव और असफलताओं से कितनी अच्छी तरह उबरते हैं।",
    traitDescEmotionalStability: "जीवन तीव्र होने पर आप भावनात्मक रूप से कितने स्थिर रहते हैं।",
    pdfFullReadingTitle: "अल-फेरसा AI पूर्ण रीडिंग",
    pdfReportGenerated: "रिपोर्ट तैयार:",
    pdfFullDisclaimer: "यह अल-फेरसा रीडिंग केवल व्यक्तिगत अंतर्दृष्टि और प्रेरणा के लिए है। ये अंतर्दृष्टि व्याख्यात्मक संकेत हैं, तथ्य नहीं। यह विश्लेषण आत्म-चिंतन और व्यक्तिगत विकास के लिए बनाया गया है। कृपया जो प्रतिध्वनित हो उसे रखें और बाकी को छोड़ दें।",
    pdfCareerTitle: "अल-फेरसा AI: करियर पथ रीडिंग",
    pdfExampleRoles: "उदाहरण भूमिकाएँ:",
    shareSummaryIntro: "यहाँ मेरी अल-फेरसा रीडिंग का सारांश है:",
    footerPrivacy: "गोपनीयता",
    footerTerms: "शर्तें",
    footerCookies: "कुकीज़",
    footerTrustCenter: "ट्रस्ट सेंटर",
    ariaDismissInvite: "बंद करें",
    ariaUserPhoto: "आपकी फ़ोटो",
    ariaMoreInfo: "{name} के बारे में अधिक जानकारी",
    ariaMood: "मनोदशा",
    ariaClose: "बंद करें",
    ariaShare: "साझा करें",
    ariaDownloadPdf: "PDF डाउनलोड करें",
    ariaTakePicture: "फ़ोटो लें",
  },
};

export const t = (key: keyof TranslationKeys, lang: Language): string => {
  return translations[lang]?.[key] || translations['en'][key];
};
