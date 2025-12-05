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
    welcomeSubtitle: "Arta antică Al-Ferasa citește harta vieții tale, scrisă în liniile feței tale. Descoperă-ți călătoria.",
    welcomeBadge: "Descifrează-ți esența",
    welcomeFeatureInstant: "Cartografiere facială instantă",
    welcomeFeaturePrivacy: "Confidențialitate pe dispozitiv",
    welcomeFeatureStory: "Povestire la nivel celest",
    welcomeSelfiePrompt: "Fă-ți o poză, lasă constelațiile trăsăturilor tale să-ți lumineze harta personală.",
    beginReading: "Începe citirea",
    learnAbout: "Află despre Al-Ferasa",
    privacyFirst: "Confidențialitate întâi: Nicio fotografie nu este stocată sau încărcată.",
    privacyLinkPrivacy: "Confidențialitate",
    privacyLinkTerms: "Termeni",
    privacyLinkCookies: "Cookie-uri",
    privacyLinkTrust: "Centru de încredere",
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
    historySubtitle: "Revedeți hărțile vieții trecute pentru a reflecta asupra călătoriei și creșterii dumneavoastră.",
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
    compatibilityScanButton: "Scanare Compatibilitate",
    compatibilityTitle: "SCANARE COMPATIBILITATE",
    compatibilitySubtitle: "Compară două profiluri pentru a descoperi armonia dintre voi",
    personOne: "PERSOANA UNU",
    personTwo: "PERSOANA DOI",
    readyToScan: "Gata de Scanare",
    tapToScan: "Apasă butonul de mai jos pentru a deschide camera",
    scanFace: "Scanează Chipul",
    uploadPhoto: "Încarcă Fotografie",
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
    shareReport: "Distribuie Raportul",
    shareTitle: "Harta Mea de Viață Al-Ferasa",
    shareText: "Uite citirea mea Al-Ferasa AI! Punctele mele forte cheie sunt: {strengths}. Descoperă-ți propria hartă a vieții!",
    shareError: "Distribuirea nu este suportată pe acest browser.",
    shareTextCopied: "Textul raportului a fost copiat în clipboard!",
    shareCopyError: "Nu s-a putut copia textul raportului.",
    tourWelcomeTitle: "Bun venit la Al-Ferasa AI",
    tourWelcomeContent: "Aici începe călătoria ta. Apasă aici pentru a începe o nouă citire prin scanarea feței.",
    tourLanguageTitle: "Alege Limba",
    tourLanguageContent: "Poți schimba între limbile disponibile oricând din ecranul de pornire.",
    tourLearnTitle: "Ești curios?",
    tourLearnContent: "Apasă aici pentru a afla mai multe despre arta antică Al-Ferasa și cum funcționează această aplicație.",
    tourScanTitle: "Scanarea Perfectă",
    tourScanContent: "Urmează instrucțiunile de pe ecran pentru a-ți alinia fața. Când conturul luminează, apasă butonul de captură.",
    tourReportTitle: "Harta Vieții Tale",
    tourReportContent: "După analiză, apare raportul tău. Acest card arată fotografia ta și îți permite să deblochezi citiri mai detaliate.",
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
    innerCommandModalTitle: "Comanda Interioară",
    reportRevealInnerCommandButton: "Dezvăluie Citirea Maestrului Direct",
    reportGeneratingInnerCommand: "Se dezvăluie comanda...",
    clearHistoryButton: "Șterge Istoric",
    clearHistoryConfirmation: "Sunteți sigur că doriți să ștergeți permanent toate citirile salvate? Această acțiune nu poate fi anulată.",
    clearHistoryError: "Nu s-a putut șterge istoricul. Vă rugăm încercați din nou.",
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
    welcomeBadge: "Entschlüssele dein Wesen",
    welcomeFeatureInstant: "Sofortiges Face-Mapping",
    welcomeFeaturePrivacy: "Datenschutz auf deinem Gerät",
    welcomeFeatureStory: "Erzählkunst wie aus den Sternen",
    welcomeSelfiePrompt: "Mach ein Selfie, lass die Sternbilder deiner Merkmale deine persönliche Karte erhellen.",
    beginReading: "Lesung beginnen",
    learnAbout: "Über Al-Ferasa lernen",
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
    historySubtitle: "Besuchen Sie Ihre vergangenen Lebenskarten erneut, um über Ihre Reise und Ihr Wachstum nachzudenken.",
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
    compatibilityScanButton: "Kompatibilitäts-Scan",
    compatibilityTitle: "KOMPATIBILITÄTS-SCAN",
    compatibilitySubtitle: "Vergleiche zwei Profile, um eure Harmonie zu entdecken",
    personOne: "PERSON EINS",
    personTwo: "PERSON ZWEI",
    readyToScan: "Bereit zum Scannen",
    tapToScan: "Tippe unten, um deine Kamera zu öffnen",
    scanFace: "Gesicht scannen",
    uploadPhoto: "Foto hochladen",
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
    shareReport: "Bericht teilen",
    shareTitle: "Meine Al-Ferasa Lebenskarte",
    shareText: "Schau dir meine Al-Ferasa KI-Lesung an! Meine Hauptstärken sind: {strengths}. Entdecke deine eigene Lebenskarte!",
    shareError: "Teilen wird in diesem Browser nicht unterstützt.",
    shareTextCopied: "Berichtstext in die Zwischenablage kopiert!",
    shareCopyError: "Fehler beim Kopieren des Berichtstextes.",
    tourWelcomeTitle: "Willkommen bei Al-Ferasa AI",
    tourWelcomeContent: "Hier beginnt Ihre Reise. Tippen Sie hier, um eine neue Lesung durch Scannen Ihres Gesichts zu starten.",
    tourLanguageTitle: "Sprache wählen",
    tourLanguageContent: "Sie können jederzeit vom Startbildschirm aus zwischen den verfügbaren Sprachen wechseln.",
    tourLearnTitle: "Neugierig?",
    tourLearnContent: "Tippen Sie hier, um mehr über die alte Kunst von Al-Ferasa und die Funktionsweise dieser App zu erfahren.",
    tourScanTitle: "Der perfekte Scan",
    tourScanContent: "Befolgen Sie die Anweisungen auf dem Bildschirm, um Ihr Gesicht auszurichten. Wenn die Kontur aufleuchtet, drücken Sie die Aufnahmetaste.",
    tourReportTitle: "Ihre Lebenskarte",
    tourReportContent: "Nach der Analyse erscheint Ihr Bericht. Diese Karte zeigt Ihr Foto und ermöglicht es Ihnen, detailliertere Lesungen freizuschalten.",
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
    innerCommandModalTitle: "Der innere Befehl",
    reportRevealInnerCommandButton: "Lesung des Direkten Meisters enthüllen",
    reportGeneratingInnerCommand: "Befehl wird enthüllt...",
    clearHistoryButton: "Verlauf löschen",
    clearHistoryConfirmation: "Möchten Sie wirklich alle gespeicherten Lesungen dauerhaft löschen? Diese Aktion kann nicht rückgängig gemacht werden.",
    clearHistoryError: "Verlauf konnte nicht gelöscht werden. Bitte versuchen Sie es erneut.",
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


