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
  welcomeBadge: string;
  welcomeFeatureInstant: string;
  welcomeFeaturePrivacy: string;
  welcomeFeatureStory: string;
  welcomeSelfiePrompt: string;
  beginReading: string;
  learnAbout: string;
  privacyFirst: string;
  privacyLinkPrivacy: string;
  privacyLinkTerms: string;
  privacyLinkCookies: string;
  privacyLinkTrust: string;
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
  compatibilityScanButton: string;
  compatibilityTitle: string;
  compatibilitySubtitle: string;
  personOne: string;
  personTwo: string;
  readyToScan: string;
  tapToScan: string;
  scanFace: string;
  uploadPhoto: string;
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
  innerCommandModalTitle: string;
  reportRevealInnerCommandButton: string;
  reportGeneratingInnerCommand: string;
  clearHistoryButton: string;
  clearHistoryConfirmation: string;
  clearHistoryError: string;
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
    welcomeBadge: "Decode your essence",
    welcomeFeatureInstant: "Instant face-mapping",
    welcomeFeaturePrivacy: "On-device privacy",
    welcomeFeatureStory: "Celestial-grade storytelling",
    welcomeSelfiePrompt: "Capture a selfie, let the constellations of your traits light up your personal map.",
    beginReading: "Begin Reading",
    learnAbout: "Learn About Al-Ferasa",
    privacyFirst: "Privacy First: No photos are ever stored or uploaded.",
    privacyLinkPrivacy: "Privacy",
    privacyLinkTerms: "Terms",
    privacyLinkCookies: "Cookies",
    privacyLinkTrust: "Trust Center",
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
    historySubtitle: "Revisit your past life maps to reflect on your journey and growth.",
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
    compatibilityScanButton: "Compatibility Scan",
    compatibilityTitle: "COMPATIBILITY SCAN",
    compatibilitySubtitle: "Compare two insight profiles to discover your harmony",
    personOne: "PERSON ONE",
    personTwo: "PERSON TWO",
    readyToScan: "Ready to Scan",
    tapToScan: "Tap the button below to open your camera",
    scanFace: "Scan Face",
    uploadPhoto: "Upload Photo",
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
    shareReport: "Share Report",
    shareTitle: "My Al-Ferasa Life Map",
    shareText: "Check out my Al-Ferasa AI reading! My key strengths are: {strengths}. Discover your own life map!",
    shareError: "Sharing is not supported on this browser.",
    shareTextCopied: "Report text copied to clipboard!",
    shareCopyError: "Failed to copy report text.",
    tourWelcomeTitle: "Welcome to Al-Ferasa AI",
    tourWelcomeContent: "This is where your journey begins. Tap here to start a new reading by scanning your face.",
    tourLanguageTitle: "Choose Your Language",
    tourLanguageContent: "You can switch between available languages at any time from the welcome screen.",
    tourLearnTitle: "Curious?",
    tourLearnContent: "Tap here to learn more about the ancient art of Al-Ferasa and how this app works.",
    tourScanTitle: "The Perfect Scan",
    tourScanContent: "Follow the on-screen instructions to align your face. When the outline glows, press the capture button.",
    tourReportTitle: "Your Life Map",
    tourReportContent: "After the analysis, your report appears. This card shows your photo and lets you unlock more detailed readings.",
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
    innerCommandModalTitle: "The Inner Command",
    reportRevealInnerCommandButton: "Reveal Blunt Masters Reading",
    reportGeneratingInnerCommand: "Revealing Command...",
    clearHistoryButton: "Clear History",
    clearHistoryConfirmation: "Are you sure you want to permanently delete all saved readings? This action cannot be undone.",
    clearHistoryError: "Could not clear history. Please try again.",
  },
  ro: {
    errorCameraAccess: "Nu s-a putut accesa camera.",
    errorCameraDenied: "Accesul la camerÄƒ a fost refuzat. Pentru a utiliza aceastÄƒ funcÈ›ie, vÄƒ rugÄƒm sÄƒ acordaÈ›i permisiunea pentru camerÄƒ Ã®n setÄƒrile site-ului din browser, apoi Ã®ncercaÈ›i din nou.",
    errorCameraNotFound: "Nu a fost gÄƒsitÄƒ nicio camerÄƒ. VÄƒ rugÄƒm sÄƒ vÄƒ asiguraÈ›i cÄƒ o camerÄƒ este conectatÄƒ È™i activatÄƒ.",
    errorCameraInUse: "Camera nu a putut fi pornitÄƒ. Este posibil sÄƒ fie utilizatÄƒ de o altÄƒ aplicaÈ›ie sau sÄƒ existe o problemÄƒ hardware. VÄƒ rugÄƒm sÄƒ Ã®nchideÈ›i alte aplicaÈ›ii care ar putea utiliza camera È™i sÄƒ Ã®ncercaÈ›i din nou.",
    errorApi: "Comunicarea cu AI a eÈ™uat. VÄƒ rugÄƒm verificaÈ›i conexiunea È™i Ã®ncercaÈ›i din nou.",
    errorApiModule: "Nu s-a putut genera citirea.",
    errorGeneric: "A apÄƒrut o eroare neaÈ™teptatÄƒ. VÄƒ rugÄƒm Ã®ncercaÈ›i din nou.",
    errorTitle: "A apÄƒrut o eroare",
    tryAgain: "ÃŽncearcÄƒ din nou",
    analyzingTitle: "Se analizeazÄƒ trÄƒsÄƒturile...",
    analyzingSubtitle: "Cosmosul reflectÄƒ asupra cÄƒlÄƒtoriei tale.",
    welcomeTitle: "Fiecare chip ascunde o poveste.",
    welcomeSubtitle: "Arta anticÄƒ Al-Ferasa citeÈ™te harta vieÈ›ii tale, scrisÄƒ Ã®n liniile feÈ›ei tale. DescoperÄƒ-È›i cÄƒlÄƒtoria.",
    welcomeBadge: "DescifreazÄƒ-È›i esenÈ›a",
    welcomeFeatureInstant: "Cartografiere facialÄƒ instantÄƒ",
    welcomeFeaturePrivacy: "ConfidenÈ›ialitate pe dispozitiv",
    welcomeFeatureStory: "Povestire la nivel celest",
    welcomeSelfiePrompt: "FÄƒ-È›i o pozÄƒ, lasÄƒ constelaÈ›iile trÄƒsÄƒturilor tale sÄƒ-È›i lumineze harta personalÄƒ.",
    beginReading: "ÃŽncepe citirea",
    learnAbout: "AflÄƒ despre Al-Ferasa",
    privacyFirst: "ConfidenÈ›ialitate Ã®ntÃ¢i: Nicio fotografie nu este stocatÄƒ sau Ã®ncÄƒrcatÄƒ.",
    privacyLinkPrivacy: "ConfidenÈ›ialitate",
    privacyLinkTerms: "Termeni",
    privacyLinkCookies: "Cookie-uri",
    privacyLinkTrust: "Centru de Ã®ncredere",
    cameraInitializing: "Se iniÈ›ializeazÄƒ camera...",
    cameraFrameFace: "ÃŽncadreazÄƒ-È›i faÈ›a Ã®n contur.",
    cameraAlign: "AliniazÄƒ-È›i faÈ›a Ã®n contur.",
    cameraSteady: "Gata de Capturat",
    cameraNoFace: "Te rog aratÄƒ-È›i faÈ›a.",
    cameraMultipleFaces: "Te rog aratÄƒ o singurÄƒ faÈ›Äƒ.",
    cameraMoveCloser: "Apropie-te puÈ›in.",
    cameraMoveBack: "ÃŽndepÄƒrteazÄƒ-te puÈ›in.",
    cameraCenterFace: "CentreazÄƒ-È›i faÈ›a Ã®n contur.",
    cameraErrorTitle: "Eroare CamerÄƒ",
    goBack: "ÃŽnapoi",
    reportAnalyzedOn: "Analizat la",
    reportRevealButton: "DezvÄƒluie Citirea CompletÄƒ",
    reportGenerating: "Se genereazÄƒ...",
    reportRevealCareerButton: "DezvÄƒluie Calea Ã®n CarierÄƒ",
    reportGeneratingCareer: "Se genereazÄƒ cÄƒi...",
    reportRevealPersonalityButton: "DezvÄƒluie Profilul de Personalitate",
    reportKeyStrengths: "Puncte Forte Cheie",
    reportPersonalityProfile: "Profil de Personalitate",
    reportCareerPaths: "CÄƒi Ã®n CarierÄƒ",
    reportMatch: "potrivire",
    reportMotivates: "Ce te motiveazÄƒ",
    reportConsider: "De luat Ã®n considerare",
    reportNewReading: "FÄƒ o altÄƒ citire",
    reportBackToHome: "ÃŽnapoi la Ã®nceput",
    savedReadings: "Citiri Salvate",
    historyTitle: "Citiri Salvate",
    historySubtitle: "RevedeÈ›i hÄƒrÈ›ile vieÈ›ii trecute pentru a reflecta asupra cÄƒlÄƒtoriei È™i creÈ™terii dumneavoastrÄƒ.",
    historyEmpty: "Nu aveÈ›i Ã®ncÄƒ nicio citire salvatÄƒ.",
    historyEmptyNote: "DupÄƒ o citire, aceasta va fi salvatÄƒ automat aici.",
    historyBackToHome: "ÃŽnapoi la AcasÄƒ",
    exportFullReading: "ExportÄƒ Citirea CompletÄƒ",
    reportRevealHarshTruthButton: "DezvÄƒluie AdevÄƒrul Meu Dur",
    reportGeneratingHarshTruth: "Se dezvÄƒluie adevÄƒrul...",
    harshTruthModalTitle: "O ReflecÈ›ie DirectÄƒ",
    harshTruthModalDisclaimer: "AceastÄƒ citire este directÄƒ pentru claritate È™i creÈ™tere. Nu este o judecatÄƒ, ci o observaÈ›ie pentru a Ã®mputernici conÈ™tientizarea de sine. Ia ceea ce rezoneazÄƒ.",
    harshTruthCore: "AdevÄƒrul Fundamental",
    harshTruthObservation: "ObservaÈ›ie",
    harshTruthManifestation: "Cum se ManifestÄƒ",
    harshTruthAdvice: "Sfat AcÈ›ionabil",
    compatibilityScanButton: "Scanare Compatibilitate",
    compatibilityTitle: "SCANARE COMPATIBILITATE",
    compatibilitySubtitle: "ComparÄƒ douÄƒ profiluri pentru a descoperi armonia dintre voi",
    personOne: "PERSOANA UNU",
    personTwo: "PERSOANA DOI",
    readyToScan: "Gata de Scanare",
    tapToScan: "ApasÄƒ butonul de mai jos pentru a deschide camera",
    scanFace: "ScaneazÄƒ Chipul",
    uploadPhoto: "ÃŽncarcÄƒ Fotografie",
    generateHarmonyReport: "GenereazÄƒ Raport de Armonie",
    compatibilityReportTitle: "Raport de Armonie",
    harmonyScore: "Scor de Armonie",
    compatibilitySummary: "SintezÄƒ RelaÈ›ionalÄƒ",
    compatibilityStrengths: "Puncte Forte Combinate",
    compatibilityChallenges: "Zone de CreÈ™tere",
    statusReady: "Gata",
    statusPending: "ÃŽn aÈ™teptare",
    generateFullHarmonyReportButton: "GenereazÄƒ Raport Complet de Armonie",
    generatingFullHarmonyReport: "Se genereazÄƒ raportul complet...",
    fullHarmonyReportTitle: "Raport Complet de Armonie",
    downloadAsPDF: "DescarcÄƒ PDF",
    downloadingPDF: "Se descarcÄƒ...",
    sectionSynthesis: "SintezÄƒ",
    sectionPersonOneAnalysis: "Analiza Persoanei Unu",
    sectionPersonTwoAnalysis: "Analiza Persoanei Doi",
    sectionRelationalDynamics: "Dinamici RelaÈ›ionale",
    subSectionCommunication: "Stil de Comunicare",
    subSectionEmotionalResonance: "RezonanÈ›Äƒ EmoÈ›ionalÄƒ",
    subSectionConflictResolution: "Rezolvarea Conflictelor",
    sectionLongTermPotential: "PotenÈ›ial pe Termen Lung",
    sectionClosingThoughts: "GÃ¢nduri de ÃŽncheiere",
    shareReport: "Distribuie Raportul",
    shareTitle: "Harta Mea de ViaÈ›Äƒ Al-Ferasa",
    shareText: "Uite citirea mea Al-Ferasa AI! Punctele mele forte cheie sunt: {strengths}. DescoperÄƒ-È›i propria hartÄƒ a vieÈ›ii!",
    shareError: "Distribuirea nu este suportatÄƒ pe acest browser.",
    shareTextCopied: "Textul raportului a fost copiat Ã®n clipboard!",
    shareCopyError: "Nu s-a putut copia textul raportului.",
    tourWelcomeTitle: "Bun venit la Al-Ferasa AI",
    tourWelcomeContent: "Aici Ã®ncepe cÄƒlÄƒtoria ta. ApasÄƒ aici pentru a Ã®ncepe o nouÄƒ citire prin scanarea feÈ›ei.",
    tourLanguageTitle: "Alege Limba",
    tourLanguageContent: "PoÈ›i schimba Ã®ntre limbile disponibile oricÃ¢nd din ecranul de pornire.",
    tourLearnTitle: "EÈ™ti curios?",
    tourLearnContent: "ApasÄƒ aici pentru a afla mai multe despre arta anticÄƒ Al-Ferasa È™i cum funcÈ›ioneazÄƒ aceastÄƒ aplicaÈ›ie.",
    tourScanTitle: "Scanarea PerfectÄƒ",
    tourScanContent: "UrmeazÄƒ instrucÈ›iunile de pe ecran pentru a-È›i alinia faÈ›a. CÃ¢nd conturul lumineazÄƒ, apasÄƒ butonul de capturÄƒ.",
    tourReportTitle: "Harta VieÈ›ii Tale",
    tourReportContent: "DupÄƒ analizÄƒ, apare raportul tÄƒu. Acest card aratÄƒ fotografia ta È™i Ã®È›i permite sÄƒ deblochezi citiri mai detaliate.",
    tourPersonalityTitle: "Profilul de Personalitate",
    tourPersonalityContent: "Aici vei gÄƒsi o detaliere a trÄƒsÄƒturilor tale de personalitate de bazÄƒ, conform principiilor Al-Ferasa.",
    tourCareerTitle: "CÄƒi Ã®n CarierÄƒ",
    tourCareerContent: "DescoperÄƒ cÄƒi Ã®n carierÄƒ care se aliniazÄƒ cu punctele tale forte È™i motivaÈ›iile tale Ã®nnÄƒscute.",
    tourEndTitle: "EÈ™ti Gata!",
    tourEndContent: "Ai Ã®nvÄƒÈ›at elementele de bazÄƒ. PoÈ›i Ã®ncepe o nouÄƒ citire oricÃ¢nd. BucurÄƒ-te de cÄƒlÄƒtoria ta de auto-descoperire!",
    tourNext: "UrmÄƒtorul",
    tourPrev: "Anterior",
    tourFinish: "TerminÄƒ",
    tourSkip: "Sari peste tur",
    innerCommandModalTitle: "Comanda InterioarÄƒ",
    reportRevealInnerCommandButton: "DezvÄƒluie Citirea Maestrului Direct",
    reportGeneratingInnerCommand: "Se dezvÄƒluie comanda...",
    clearHistoryButton: "È˜terge Istoric",
    clearHistoryConfirmation: "SunteÈ›i sigur cÄƒ doriÈ›i sÄƒ È™tergeÈ›i permanent toate citirile salvate? AceastÄƒ acÈ›iune nu poate fi anulatÄƒ.",
    clearHistoryError: "Nu s-a putut È™terge istoricul. VÄƒ rugÄƒm Ã®ncercaÈ›i din nou.",
  },
  de: { // Note: German translations for new tour keys are illustrative
    errorCameraAccess: "Kamerazugriff fehlgeschlagen.",
    errorCameraDenied: "Der Kamerazugriff wurde verweigert. Um diese Funktion zu nutzen, erteilen Sie bitte die Kameraberechtigung in den Website-Einstellungen Ihres Browsers und versuchen Sie es dann erneut.",
    errorCameraNotFound: "Keine Kamera gefunden. Bitte stellen Sie sicher, dass eine Kamera angeschlossen und aktiviert ist.",
    errorCameraInUse: "Die Kamera konnte nicht gestartet werden. Sie wird mÃ¶glicherweise von einer anderen Anwendung verwendet oder es liegt ein Hardwareproblem vor. Bitte schlieÃŸen Sie andere Anwendungen, die die Kamera verwenden kÃ¶nnten, und versuchen Sie es erneut.",
    errorApi: "Kommunikation mit der KI fehlgeschlagen. Bitte Ã¼berprÃ¼fe deine Verbindung und versuche es erneut.",
    errorApiModule: "Die Lesung konnte nicht erstellt werden.",
    errorGeneric: "Ein unerwarteter Fehler ist aufgetreten. Bitte versuche es erneut.",
    errorTitle: "Ein Fehler ist aufgetreten",
    tryAgain: "Erneut versuchen",
    analyzingTitle: "Analysiere deine GesichtszÃ¼ge...",
    analyzingSubtitle: "Der Kosmos reflektiert Ã¼ber deine Reise.",
    welcomeTitle: "Jedes Gesicht verbirgt eine Geschichte.",
    welcomeSubtitle: "Die alte Kunst von Al-Ferasa liest die Karte deines Lebens, geschrieben in den Linien deines Gesichts. Entdecke deine Reise.",
    welcomeBadge: "EntschlÃ¼ssele dein Wesen",
    welcomeFeatureInstant: "Sofortiges Face-Mapping",
    welcomeFeaturePrivacy: "Datenschutz auf deinem GerÃ¤t",
    welcomeFeatureStory: "ErzÃ¤hlkunst wie aus den Sternen",
    welcomeSelfiePrompt: "Mach ein Selfie, lass die Sternbilder deiner Merkmale deine persÃ¶nliche Karte erhellen.",
    beginReading: "Lesung beginnen",
    learnAbout: "Ãœber Al-Ferasa lernen",
    privacyFirst: "Datenschutz zuerst: Es werden keine Fotos gespeichert oder hochgeladen.",
    privacyLinkPrivacy: "Datenschutz",
    privacyLinkTerms: "Nutzungsbedingungen",
    privacyLinkCookies: "Cookies",
    privacyLinkTrust: "Trust Center",
    cameraInitializing: "Kamera wird initialisiert...",
    cameraFrameFace: "Rahme dein Gesicht in der Kontur ein.",
    cameraAlign: "Richte dein Gesicht in der Kontur aus.",
    cameraSteady: "Bereit zur Aufnahme",
    cameraNoFace: "Bitte zeige dein Gesicht.",
    cameraMultipleFaces: "Bitte zeige nur ein Gesicht.",
    cameraMoveCloser: "Komm etwas nÃ¤her.",
    cameraMoveBack: "Geh etwas zurÃ¼ck.",
    cameraCenterFace: "Zentriere dein Gesicht in der Kontur.",
    cameraErrorTitle: "Kamerafehler",
    goBack: "ZurÃ¼ck",
    reportAnalyzedOn: "Analysiert am",
    reportRevealButton: "Meine vollstÃ¤ndige Lesung enthÃ¼llen",
    reportGenerating: "Wird generiert...",
    reportRevealCareerButton: "Karrierepfad enthÃ¼llen",
    reportGeneratingCareer: "Pfade werden generiert...",
    reportRevealPersonalityButton: "PersÃ¶nlichkeitsprofil enthÃ¼llen",
    reportKeyStrengths: "SchlÃ¼sselstÃ¤rken",
    reportPersonalityProfile: "PersÃ¶nlichkeitsprofil",
    reportCareerPaths: "Karrierewege",
    reportMatch: "Ãœbereinstimmung",
    reportMotivates: "Was dich motiviert",
    reportConsider: "Zu berÃ¼cksichtigende Aspekte",
    reportNewReading: "Neue Lesung durchfÃ¼hren",
    reportBackToHome: "Zur Startseite",
    savedReadings: "Gespeicherte Lesungen",
    historyTitle: "Gespeicherte Lesungen",
    historySubtitle: "Besuchen Sie Ihre vergangenen Lebenskarten erneut, um Ã¼ber Ihre Reise und Ihr Wachstum nachzudenken.",
    historyEmpty: "Sie haben noch keine gespeicherten Lesungen.",
    historyEmptyNote: "Nach einer Lesung wird sie automatisch hier gespeichert.",
    historyBackToHome: "ZurÃ¼ck zur Startseite",
    exportFullReading: "VollstÃ¤ndige Lesung exportieren",
    reportRevealHarshTruthButton: "Meine harte Wahrheit enthÃ¼llen",
    reportGeneratingHarshTruth: "Wahrheit wird enthÃ¼llt...",
    harshTruthModalTitle: "Eine direkte Reflexion",
    harshTruthModalDisclaimer: "Diese Lesung ist direkt, um Klarheit und Wachstum zu fÃ¶rdern. Es ist kein Urteil, sondern eine Beobachtung, um das Selbstbewusstsein zu stÃ¤rken. Nimm an, was mitschwingt.",
    harshTruthCore: "Die Kernwahrheit",
    harshTruthObservation: "Beobachtung",
    harshTruthManifestation: "Wie es sich manifestiert",
    harshTruthAdvice: "Handlungsempfehlung",
    compatibilityScanButton: "KompatibilitÃ¤ts-Scan",
    compatibilityTitle: "KOMPATIBILITÃ„TS-SCAN",
    compatibilitySubtitle: "Vergleiche zwei Profile, um eure Harmonie zu entdecken",
    personOne: "PERSON EINS",
    personTwo: "PERSON ZWEI",
    readyToScan: "Bereit zum Scannen",
    tapToScan: "Tippe unten, um deine Kamera zu Ã¶ffnen",
    scanFace: "Gesicht scannen",
    uploadPhoto: "Foto hochladen",
    generateHarmonyReport: "Harmonie-Bericht erstellen",
    compatibilityReportTitle: "Harmonie-Bericht",
    harmonyScore: "Harmonie-Wert",
    compatibilitySummary: "Beziehungssynthese",
    compatibilityStrengths: "Kombinierte StÃ¤rken",
    compatibilityChallenges: "Wachstumsbereiche",
    statusReady: "Bereit",
    statusPending: "Ausstehend",
    generateFullHarmonyReportButton: "VollstÃ¤ndigen Harmonie-Bericht erstellen",
    generatingFullHarmonyReport: "VollstÃ¤ndiger Bericht wird erstellt...",
    fullHarmonyReportTitle: "VollstÃ¤ndiger Harmonie-Bericht",
    downloadAsPDF: "Als PDF herunterladen",
    downloadingPDF: "Wird heruntergeladen...",
    sectionSynthesis: "Synthese",
    sectionPersonOneAnalysis: "Analyse von Person Eins",
    sectionPersonTwoAnalysis: "Analyse von Person Zwei",
    sectionRelationalDynamics: "Beziehungsdynamik",
    subSectionCommunication: "Kommunikationsstil",
    subSectionEmotionalResonance: "Emotionale Resonanz",
    subSectionConflictResolution: "KonfliktlÃ¶sung",
    sectionLongTermPotential: "Langzeitpotenzial",
    sectionClosingThoughts: "AbschlieÃŸende Gedanken",
    shareReport: "Bericht teilen",
    shareTitle: "Meine Al-Ferasa Lebenskarte",
    shareText: "Schau dir meine Al-Ferasa KI-Lesung an! Meine HauptstÃ¤rken sind: {strengths}. Entdecke deine eigene Lebenskarte!",
    shareError: "Teilen wird in diesem Browser nicht unterstÃ¼tzt.",
    shareTextCopied: "Berichtstext in die Zwischenablage kopiert!",
    shareCopyError: "Fehler beim Kopieren des Berichtstextes.",
    tourWelcomeTitle: "Willkommen bei Al-Ferasa AI",
    tourWelcomeContent: "Hier beginnt Ihre Reise. Tippen Sie hier, um eine neue Lesung durch Scannen Ihres Gesichts zu starten.",
    tourLanguageTitle: "Sprache wÃ¤hlen",
    tourLanguageContent: "Sie kÃ¶nnen jederzeit vom Startbildschirm aus zwischen den verfÃ¼gbaren Sprachen wechseln.",
    tourLearnTitle: "Neugierig?",
    tourLearnContent: "Tippen Sie hier, um mehr Ã¼ber die alte Kunst von Al-Ferasa und die Funktionsweise dieser App zu erfahren.",
    tourScanTitle: "Der perfekte Scan",
    tourScanContent: "Befolgen Sie die Anweisungen auf dem Bildschirm, um Ihr Gesicht auszurichten. Wenn die Kontur aufleuchtet, drÃ¼cken Sie die Aufnahmetaste.",
    tourReportTitle: "Ihre Lebenskarte",
    tourReportContent: "Nach der Analyse erscheint Ihr Bericht. Diese Karte zeigt Ihr Foto und ermÃ¶glicht es Ihnen, detailliertere Lesungen freizuschalten.",
    tourPersonalityTitle: "PersÃ¶nlichkeitsprofil",
    tourPersonalityContent: "Hier finden Sie eine AufschlÃ¼sselung Ihrer KernpersÃ¶nlichkeitsmerkmale basierend auf den Al-Ferasa-Prinzipien.",
    tourCareerTitle: "Karrierewege",
    tourCareerContent: "Entdecken Sie Karrierewege, die mit Ihren angeborenen StÃ¤rken und Motivationen Ã¼bereinstimmen.",
    tourEndTitle: "Sie sind bereit!",
    tourEndContent: "Sie haben die Grundlagen gelernt. Sie kÃ¶nnen jederzeit eine neue Lesung starten. GenieÃŸen Sie Ihre Reise der Selbstfindung!",
    tourNext: "Weiter",
    tourPrev: "ZurÃ¼ck",
    tourFinish: "Fertig",
    tourSkip: "Tour Ã¼berspringen",
    innerCommandModalTitle: "Der innere Befehl",
    reportRevealInnerCommandButton: "Lesung des Direkten Meisters enthÃ¼llen",
    reportGeneratingInnerCommand: "Befehl wird enthÃ¼llt...",
    clearHistoryButton: "Verlauf lÃ¶schen",
    clearHistoryConfirmation: "MÃ¶chten Sie wirklich alle gespeicherten Lesungen dauerhaft lÃ¶schen? Diese Aktion kann nicht rÃ¼ckgÃ¤ngig gemacht werden.",
    clearHistoryError: "Verlauf konnte nicht gelÃ¶scht werden. Bitte versuchen Sie es erneut.",
  },
  hi: {
    errorCameraAccess: "कैमरा एक्सेस नहीं हो पाया।",
    errorCameraDenied: "कैमरे की अनुमति अस्वीकृत है। कृपया ब्राउज़र की साइट सेटिंग्स में अनुमति दें और पुनः प्रयास करें।",
    errorCameraNotFound: "कोई कैमरा नहीं मिला। सुनिश्चित करें कि कैमरा जुड़ा और सक्रिय है।",
    errorCameraInUse: "कैमरा प्रारंभ नहीं हुआ—शायद कोई अन्य ऐप इसे उपयोग कर रहा है या हार्डवेयर समस्या है। कृपया अन्य ऐप बंद करें और फिर प्रयास करें।",
    errorApi: "AI से संपर्क नहीं हो सका। कृपया कनेक्शन जांचें और दोबारा प्रयास करें।",
    errorApiModule: "रीडिंग तैयार नहीं हो सकी।",
    errorGeneric: "एक अप्रत्याशित त्रुटि हुई। कृपया पुनः प्रयास करें।",
    errorTitle: "त्रुटि हुई",
    tryAgain: "फिर से कोशिश करें",
    analyzingTitle: "आपके नैन-नक्श पढ़े जा रहे हैं...",
    analyzingSubtitle: "ब्रह्मांड आपकी यात्रा पर मनन कर रहा है।",
    welcomeTitle: "हर चेहरा एक अनकही कहानी बयां करता है।",
    welcomeSubtitle: "अल-फेरसा की प्राचीन विद्या आपके चेहरे की रेखाओं में लिखी जीवन-यात्रा पढ़ती है; अपनी राह खोजें।",
    welcomeBadge: "अपनी असलियत को जानें",
    welcomeFeatureInstant: "तुरंत फेस-मैपिंग",
    welcomeFeaturePrivacy: "डिवाइस पर सुरक्षित गोपनीयता",
    welcomeFeatureStory: "आकाशीय स्तर की कथाकला",
    welcomeSelfiePrompt: "एक सेल्फी लें, आपकी विशेषताओं के नक्षत्र आपकी निजी मानचित्र को रोशन करें।",
    beginReading: "रीडिंग आरंभ करें",
    learnAbout: "अल-फेरसा के बारे में",
    privacyFirst: "गोपनीयता प्रथम: आपकी कोई तस्वीर न संग्रहीत होती है, न अपलोड।",
    privacyLinkPrivacy: "गोपनीयता",
    privacyLinkTerms: "नियम",
    privacyLinkCookies: "कुकीज़",
    privacyLinkTrust: "ट्रस्ट सेंटर",
    cameraInitializing: "कैमरा तैयार हो रहा है...",
    cameraFrameFace: "कृपया चेहरे को रूपरेखा में रखें।",
    cameraAlign: "चेहरे को रूपरेखा में समायोजित करें।",
    cameraSteady: "कैप्चर के लिए तैयार",
    cameraNoFace: "कृपया अपना चेहरा दिखाएं।",
    cameraMultipleFaces: "कृपया केवल एक चेहरा दिखाएं।",
    cameraMoveCloser: "थोड़ा और पास आएं।",
    cameraMoveBack: "एक कदम पीछे हों।",
    cameraCenterFace: "चेहरे को रूपरेखा के केंद्र में रखें।",
    cameraErrorTitle: "कैमरा त्रुटि",
    goBack: "वापस जाएं",
    reportAnalyzedOn: "विश्लेषण तिथि",
    reportRevealButton: "मेरी संपूर्ण रीडिंग दिखाएं",
    reportGenerating: "तैयार हो रहा है...",
    reportRevealCareerButton: "करियर पथ दिखाएं",
    reportGeneratingCareer: "करियर पथ तैयार हो रहे हैं...",
    reportRevealPersonalityButton: "व्यक्तित्व प्रोफ़ाइल दिखाएं",
    reportKeyStrengths: "मुख्य शक्तियां",
    reportPersonalityProfile: "व्यक्तित्व प्रोफ़ाइल",
    reportCareerPaths: "करियर पथ",
    reportMatch: "मेल",
    reportMotivates: "क्या आपको प्रेरित करता है",
    reportConsider: "ध्यान देने योग्य बातें",
    reportNewReading: "नई रीडिंग लें",
    reportBackToHome: "मुख्य पृष्ठ पर जाएं",
    savedReadings: "सहेजी रीडिंग्स",
    historyTitle: "सहेजी रीडिंग्स",
    historySubtitle: "अपनी पूर्व रीडिंग्स को दोबारा देखें, यात्रा और विकास पर चिंतन करें।",
    historyEmpty: "अभी तक कोई रीडिंग सहेजी नहीं गई।",
    historyEmptyNote: "रीडिंग पूरी होते ही यह यहां स्वयं सहेज दी जाएगी।",
    historyBackToHome: "मुख्य पृष्ठ पर जाएं",
    exportFullReading: "पूरी रीडिंग निर्यात करें",
    reportRevealHarshTruthButton: "मेरी सच्ची परछाई दिखाएं",
    reportGeneratingHarshTruth: "सच्चाई उजागर हो रही है...",
    harshTruthModalTitle: "एक सीधी झलक",
    harshTruthModalDisclaimer: "यह रीडिंग स्पष्टता और विकास के लिए सीधे कही गई है—यह निर्णय नहीं, जागरूकता का निमंत्रण है। केवल वही अपनाएं जो मन को स्पर्श करे।",
    harshTruthCore: "मूल सत्य",
    harshTruthObservation: "प्रेक्षण",
    harshTruthManifestation: "कैसे प्रकट होता है",
    harshTruthAdvice: "करने योग्य सलाह",
    compatibilityScanButton: "संगति स्कैन",
    compatibilityTitle: "संगति स्कैन",
    compatibilitySubtitle: "दो प्रोफ़ाइलों की ध्वनियों को मिलाकर अपनी हार्मोनी जानें",
    personOne: "व्यक्ति एक",
    personTwo: "व्यक्ति दो",
    readyToScan: "स्कैन के लिए तैयार",
    tapToScan: "कैमरा खोलने हेतु नीचे टैप करें",
    scanFace: "चेहरा स्कैन करें",
    uploadPhoto: "फोटो अपलोड करें",
    generateHarmonyReport: "हार्मनी रिपोर्ट बनाएं",
    compatibilityReportTitle: "हार्मनी रिपोर्ट",
    harmonyScore: "हार्मनी स्कोर",
    compatibilitySummary: "संबंध संक्षेप",
    compatibilityStrengths: "साझा शक्तियां",
    compatibilityChallenges: "विकास के क्षेत्र",
    statusReady: "तैयार",
    statusPending: "प्रतीक्षारत",
    generateFullHarmonyReportButton: "पूरी हार्मनी रिपोर्ट बनाएं",
    generatingFullHarmonyReport: "पूर्ण रिपोर्ट तैयार हो रही है...",
    fullHarmonyReportTitle: "पूर्ण हार्मनी रिपोर्ट",
    downloadAsPDF: "PDF डाउनलोड करें",
    downloadingPDF: "डाउनलोड हो रहा है...",
    sectionSynthesis: "संक्षेप",
    sectionPersonOneAnalysis: "व्यक्ति एक का विश्लेषण",
    sectionPersonTwoAnalysis: "व्यक्ति दो का विश्लेषण",
    sectionRelationalDynamics: "संबंधों की गतिशीलता",
    subSectionCommunication: "संचार शैली",
    subSectionEmotionalResonance: "भावनात्मक अनुनाद",
    subSectionConflictResolution: "विवाद समाधान",
    sectionLongTermPotential: "दीर्घकालिक संभावनाएं",
    sectionClosingThoughts: "समापन विचार",
    shareReport: "रिपोर्ट साझा करें",
    shareTitle: "मेरी अल-फेरसा जीवन-मानचित्र",
    shareText: "मेरी Al-Ferasa AI रीडिंग देखें! मेरी प्रमुख शक्तियां हैं: {strengths}। अपना जीवन-मानचित्र खोजें।",
    shareError: "यह ब्राउज़र साझाकरण का समर्थन नहीं करता।",
    shareTextCopied: "रिपोर्ट पाठ क्लिपबोर्ड में कॉपी हुआ।",
    shareCopyError: "पाठ कॉपी नहीं हो सका।",
    tourWelcomeTitle: "Al-Ferasa AI में स्वागत है",
    tourWelcomeContent: "यहीं से यात्रा शुरू होती है। चेहरा स्कैन कर नई रीडिंग शुरू करने के लिए यहां टैप करें।",
    tourLanguageTitle: "अपनी भाषा चुनें",
    tourLanguageContent: "स्वागत स्क्रीन से कभी भी उपलब्ध भाषाएं बदल सकते हैं।",
    tourLearnTitle: "जिज्ञासु हैं?",
    tourLearnContent: "अल-फेरसा की प्राचीन कला और इस ऐप के रहस्य जानने हेतु यहां टैप करें।",
    tourScanTitle: "सही स्कैन",
    tourScanContent: "स्क्रीन निर्देशों के अनुसार चेहरा संरेखित करें; रूपरेखा जगमगाए तो कैप्चर दबाएं।",
    tourReportTitle: "आपका जीवन-मानचित्र",
    tourReportContent: "विश्लेषण के बाद आपकी रिपोर्ट दिखेगी—यह कार्ड आपका चित्र दिखाकर गहरे अध्याय खोलेगा।",
    tourPersonalityTitle: "व्यक्तित्व प्रोफ़ाइल",
    tourPersonalityContent: "यहां अल-फेरसा सिद्धांतों पर आधारित आपकी मूल व्यक्तित्व विशेषताओं का विस्तार मिलेगा।",
    tourCareerTitle: "करियर पथ",
    tourCareerContent: "ऐसे करियर रास्ते खोजें जो आपकी जन्मजात शक्तियों और प्रेरणाओं से मेल खाते हों।",
    tourEndTitle: "आप तैयार हैं!",
    tourEndContent: "आधार समझ चुके हैं; कभी भी नई रीडिंग शुरू करें। आत्म-यात्रा का आनंद लें।",
    tourNext: "आगे",
    tourPrev: "पीछे",
    tourFinish: "पूर्ण",
    tourSkip: "टूर छोड़ें",
    innerCommandModalTitle: "भीतरी आदेश",
    reportRevealInnerCommandButton: "गूढ़ संदेश प्रकट करें",
    reportGeneratingInnerCommand: "आदेश प्रकट हो रहा है...",
    clearHistoryButton: "इतिहास मिटाएं",
    clearHistoryConfirmation: "क्या आप सभी सहेजी रीडिंग्स स्थायी रूप से हटाना चाहते हैं? यह क्रिया पूर्ववत नहीं होगी।",
    clearHistoryError: "इतिहास मिटाया नहीं जा सका। कृपया पुनः प्रयास करें.",
  },
};

export const t = (key: keyof TranslationKeys, lang: Language): string => {
  return translations[lang]?.[key] || translations['en'][key];
};


