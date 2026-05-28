
import React, { useState, useCallback, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import CameraScan from './components/CameraScan';
import ReportView from './components/ReportView';
import LoadingSpinner from './components/LoadingSpinner';
import { getOrCreateFaceSnapshot, generateLifeMap, generateFullReading, generateCareerReading, generateHarshTruthReading, generateCompatibilityReading, generateFullCompatibilityReading, generateInnerCommandReading } from './services/geminiService';
import type { HistoricalReport, Language, CompatibilityReport, FullCompatibilityReport, LegalRoute } from './types';
import LegalPage from './components/LegalPage';
import { FaceIcon } from './components/icons';
import { t } from './lib/translations';
import HistoryView from './components/HistoryView';
import FullReadingModal from './components/FullReadingModal';
import HarshTruthModal from './components/HarshTruthModal';
import CompatibilityScan from './components/CompatibilityScan';
import CompatibilityReportModal from './components/CompatibilityReportModal';
import FullCompatibilityReportModal from './components/FullCompatibilityReportModal';
import CareerReadingModal from './components/CareerReadingModal';
import OnboardingTour from './components/OnboardingTour';
import type { TourStep } from './components/OnboardingTour';
import InnerCommandModal from './components/InnerCommandModal';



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

  // State for "Inner Command" feature
  const [isInnerCommandLoading, setIsInnerCommandLoading] = useState(false);
  const [innerCommandError, setInnerCommandError] = useState('');
  const [isInnerCommandModalVisible, setIsInnerCommandModalVisible] = useState(false);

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
  // Inline loading overlay for vortex animation

  const legalPages: Record<LegalRoute, { title: string; sections: { heading: string; body: React.ReactNode }[] }> = {
    '/privacy': {
      title: 'Privacy',
      sections: [
        {
          heading: 'General Privacy Policy',
          body: (
            <>
              <p><strong>Who we are</strong><br />Al-Ferasa is a browser-based face-reading experience operated by QByte IT SRL (“we”, “us”, “our”), a company based in Romania. This policy explains how we handle personal data when you use our website and app (collectively, the “Service”).<br />If you have any questions, you can contact us at contact@qbyte-it.com.</p>
              <p><strong>What data we collect</strong><br />When you use Al-Ferasa, we may process:</p>
              <ul>
                <li>Face photo data – a selfie you capture with your device camera inside the app.</li>
                <li>AI-generated readings – text outputs generated by our AI models (e.g. Life Map report, full reading, career path, harsh truth, inner command, compatibility).</li>
                <li>Derived facial traits – structured JSON describing facial traits extracted from your image by the AI.</li>
                <li>Local usage data – saved history entries, cached traits, and onboarding flags stored in your browser’s localStorage (for example alferasaFaceSnapshots_v1, alferasaHistory, alferasaTourCompleted).</li>
                <li>Technical data – basic information such as browser type, approximate region inferred from IP, timestamps and error messages that may be logged temporarily by our infrastructure provider when the API is called.</li>
              </ul>
              <p>We do not have a login system and do not create user accounts. All saved readings and images are stored locally in your browser, not in a central database that we control.</p>
              <p><strong>How we use your data (purposes and legal basis)</strong><br />We use your data to:</p>
              <ul>
                <li>Provide the core experience – capturing your selfie, extracting facial traits and generating readings such as personality, career and compatibility reports.</li>
                <li>Show your Saved Readings and history locally on your device.</li>
                <li>Improve stability and security – for example by monitoring error responses or abuse of the API in an aggregated way.</li>
              </ul>
              <p>For the processing of your face photo and the generation of readings, we rely on your explicit consent, which you give when you decide to take a photo and request a reading after being informed about how the app works. For limited technical logging and security by our infrastructure providers, we rely on our legitimate interests in operating a secure and reliable service, in a way that does not override your rights and freedoms.</p>
              <p><strong>Who we share data with</strong><br />We do not sell your personal data. We share it only with:</p>
              <ul>
                <li>AI service provider (Google Gemini) – to transform your selfie into facial traits and to generate readings, as described in the “Biometric & Face Data Policy” below.</li>
                <li>Hosting provider (e.g. Vercel) – to run the /api/generate serverless function that proxies requests to Gemini.</li>
                <li>Content delivery networks – for loading MediaPipe’s on-device face alignment models.</li>
              </ul>
              <p>These providers may be located outside the European Economic Area. Where personal data is transferred internationally, we rely on appropriate safeguards required by law (such as standard contractual clauses) as set out in their terms.</p>
              <p><strong>Your rights</strong><br />Depending on your location, you may have the right to:</p>
              <ul>
                <li>request access to your personal data;</li>
                <li>request correction of inaccurate data;</li>
                <li>request deletion of data, or restriction of processing;</li>
                <li>object to certain types of processing;</li>
                <li>withdraw consent at any time (this will not affect processing already carried out);</li>
                <li>lodge a complaint with your local data protection authority.</li>
              </ul>
              <p>Because we do not operate central user accounts or a backend database of your readings, most of the data we process (including your saved readings and images) is under your direct control in your browser. You can clear this data yourself at any time by using the Clear History function or by clearing your browser’s local storage. For any questions or to exercise your rights beyond this, contact us at contact@qbyte-it.com.</p>
            </>
          )
        },
        {
          heading: 'Biometric & Face Data Policy',
          body: (
            <>
              <p><strong>How your selfie is processed</strong><br />When you choose “Begin Reading”, the app requests access to your device camera via the standard browser permission prompt. If you allow access, the app shows a live preview with on-device face alignment hints using MediaPipe, running locally in your browser.</p>
              <p>When you tap the capture button:</p>
              <ul>
                <li>The current frame is drawn to a canvas, flipped, and encoded as a base64 JPEG (data:image/jpeg;base64).</li>
                <li>This encoded image is sent in encrypted form (HTTPS) to our serverless endpoint /api/generate with the action extractTraits.</li>
                <li>The endpoint uses Google Gemini 2.5 Pro to extract structured facial traits (FaceTraits JSON) from the image and returns this JSON to your browser.</li>
                <li>Your browser optionally stores these traits in localStorage along with a hash of the image to avoid re-sending the same face in future.</li>
              </ul>
              <p>For other readings (Life Map, full reading, career, harsh truth, inner command, compatibility), only the traits JSON and text prompts are sent to Gemini; the full image is not resent.</p>
              <p><strong>Special-category and biometric data</strong><br />Your selfie and the derived facial traits can be considered biometric or special-category data under data protection law. We process this type of data only with your explicit consent, which you give when you choose to provide a selfie for analysis. You are free not to use the camera and can still access some informational parts of the Service without providing a photo.</p>
              <p>We do not:</p>
              <ul>
                <li>use your selfie to perform facial recognition against external databases;</li>
                <li>build a persistent biometric template intended to identify you across services;</li>
                <li>attempt to infer or label sensitive attributes such as race or ethnicity, religion, health status, disability, sexual orientation, political opinions or alleged criminal history from your face.</li>
              </ul>
              <p>Our readings are focused on self-reflection and personality-style interpretations and are not medical, psychological, legal or financial advice.</p>
              <p><strong>Use of Google Gemini</strong><br />To provide the Service, we rely on Google Gemini models (Gemini 2.5 Pro and Gemini Flash) via the official @google/genai SDK. When you request a reading:</p>
              <ul>
                <li>For extractTraits, your selfie (base64 JPEG) plus textual instructions are sent from our serverless API to Google’s servers.</li>
                <li>For other actions, only the traits JSON and prompt text are sent.</li>
              </ul>
              <p>Google processes this content in order to return JSON responses to us. Depending on the configuration and Google’s own policies, your content may be temporarily stored in logs for security, abuse prevention and reliability. We do not allow Google to use this content to contact you directly or to create advertising profiles about you.</p>
              <p><strong>Where your selfie is stored</strong></p>
              <ul>
                <li><strong>On our servers:</strong> the selfie is processed in memory by the /api/generate function and forwarded to Gemini for the trait extraction step. We do not store your image in any database or file store on our servers.</li>
                <li><strong>In your browser:</strong> your selfie is stored as part of the alferasaHistory entry in your localStorage so that you can see it in your Saved Readings gallery. This means the image remains on your device until you clear it (see “Data Retention & Deletion Policy” below). We do not have direct access to your browser’s localStorage.</li>
              </ul>
            </>
          )
        },
        {
          heading: 'Data Retention & Deletion Policy',
          body: (
            <>
              <p><strong>Where your data lives</strong><br />Al-Ferasa is implemented as a single-page application (SPA) with no login or central user accounts. Almost all persistent data (including your selfie thumbnails and readings) is stored locally in your browser’s localStorage on the device you use. We do not run a user database on our servers.</p>
              <p><strong>How long we keep different types of data</strong></p>
              <p><em>Selfies & readings in your history</em></p>
              <p>Your captured image (base64 JPEG) and the corresponding readings (Life Map, full reading, career path, harsh truth, inner command, compatibility) are stored in localStorage as part of alferasaHistory.</p>
              <p>This data stays on your device until you clear it via the “Clear History” option in the app or by clearing your browser storage. We do not automatically expire these entries yet.</p>
              <p><em>Traits cache (alferasaFaceSnapshots_v1)</em></p>
              <p>We store a hash of your image and the extracted traits JSON so that we don’t have to re-send the same face image to Gemini every time.</p>
              <p>This cache currently has no automatic expiry and remains in your localStorage until you manually clear it (for example, via browser settings or developer tools). Future versions of the app may add an in-app “Clear cache” feature.</p>
              <p><em>On the server / Gemini side</em></p>
              <p>Our serverless function processes requests in memory and does not persist your data to any database.</p>
              <p>Google Gemini may temporarily store request and response data for security, abuse prevention and reliability, according to Google’s own terms and retention policies. We do not control those logs directly.</p>
              <p><em>Technical logs and console output</em></p>
              <p>We do not use custom analytics or logging services. The code uses console.error / console.warn for debugging, which may appear in your browser developer tools. Our hosting provider may keep minimal technical logs (IP, timestamps, response codes) for short periods as part of normal operations.</p>
              <p><strong>How you can delete your data</strong></p>
              <ul>
                <li>Inside the app: use the Clear History option to remove your Saved Readings (alferasaHistory) from your browser. This will remove stored images and associated readings from that device.</li>
                <li>In your browser: you can clear all localStorage data for the site via your browser’s privacy/settings panel, which will also remove the trait cache (alferasaFaceSnapshots_v1).</li>
              </ul>
              <p>Because we do not maintain central user accounts or a backend database of your readings, we generally cannot delete data stored in your browser for you. If you have questions or concerns about deletion beyond what you can control locally, contact us at contact@qbyte-it.com and we will explain the current technical limits and options.</p>
            </>
          )
        },
      ],
    },
    '/terms': {
      title: 'Terms of Use',
      sections: [
        {
          heading: '1. About Al-Ferasa and These Terms',
          body: (
            <>
              <p>Al-Ferasa is a browser-based face-reading experience operated by QByte IT SRL (“we”, “us”, “our”). The Service captures a selfie, extracts facial traits and generates AI-based readings such as personality, career and compatibility reports.</p>
              <p>These Terms of Use (“Terms”) govern your use of the Al-Ferasa website and app (the “Service”). By accessing or using the Service, you agree to these Terms. If you do not agree, you must not use the Service.</p>
            </>
          )
        },
        {
          heading: '2. Eligibility and Age Restrictions',
          body: (
            <>
              <p>You may use the Service only if you:</p>
              <ul>
                <li>are at least 18 years old, or older if required by the laws of your country; and</li>
                <li>have the legal capacity to enter into a binding agreement.</li>
              </ul>
              <p>You must not upload or provide images of children or minors. If we become aware that the Service has been used with images of minors, we may take steps to block further use and, where technically possible, to remove related data.</p>
            </>
          )
        },
        {
          heading: '3. Nature of Readings and No Professional Advice',
          body: (
            <>
              <p>Al-Ferasa uses artificial intelligence models (including Google Gemini 2.5 Pro and Gemini Flash) to generate interpretative readings from your selfie and textual prompts. These readings may include, for example, Life Map reports, full readings, career path readings, “harsh truth” readings, “inner command” / blunt master readings and compatibility scans.</p>
              <p>The readings are probabilistic and subjective. They may be incomplete, biased or inaccurate. They are provided solely for self-reflection and entertainment. The Service does not provide:</p>
              <ul>
                <li>medical, psychological or psychiatric advice;</li>
                <li>legal, financial or investment advice;</li>
                <li>professional human resources, hiring, or credit-scoring assessments.</li>
              </ul>
              <p>You must not rely on any reading as the sole basis for important decisions affecting your health, finances, career, relationships or other significant interests. Always seek advice from qualified professionals. You remain solely responsible for your decisions and actions.</p>
            </>
          )
        },
        {
          heading: '4. Acceptable Use and User Responsibilities',
          body: (
            <>
              <p>When using the Service, you agree that you will:</p>
              <ul>
                <li>only upload selfies that you have the right to use;</li>
                <li>respect other people’s privacy and not upload images of other individuals without their informed consent;</li>
                <li>comply with all applicable laws and these Terms.</li>
              </ul>
              <p>You agree that you will not:</p>
              <ul>
                <li>use the Service to evaluate, profile or make decisions about employees, job candidates, students, tenants, customers or any other third parties in a way that affects their rights or opportunities;</li>
                <li>use readings to infer or promote conclusions about anyone’s race or ethnicity, religion, health status, disability, sexual orientation, political opinions or alleged criminal history;</li>
                <li>use the Service for any illegal, harmful, defamatory, harassing, hateful, discriminatory, fraudulent or abusive purpose;</li>
                <li>attempt to reverse engineer, decompile or otherwise access the source code, models or underlying systems of the Service beyond what is permitted by law;</li>
                <li>circumvent security measures or interfere with the normal functioning of the Service;</li>
                <li>use bots, scrapers or other automated tools to access or copy the Service without our written permission.</li>
              </ul>
              <p>We may suspend or restrict access to the Service if we reasonably believe that you are misusing it or violating these Terms.</p>
            </>
          )
        },
        {
          heading: '5. Paid Features, Subscriptions and Refunds',
          body: (
            <>
              <p>At present, Al-Ferasa is offered as a free browser-based experience with no paid subscription features implemented in code. If we introduce paid features or subscriptions in the future, we will update these Terms and provide clear information about pricing, billing and refund rules before you are charged.</p>
              <p>For any future in-app purchases or subscriptions through app stores (such as Google Play), billing and refunds will be handled primarily by the store provider under its terms and policies.</p>
            </>
          )
        },
        {
          heading: '6. Intellectual Property',
          body: (
            <>
              <p>The Service, including its software, user interface, visual design, text, graphics, logos and other content (“Al-Ferasa Content”), is owned by us or our licensors and is protected by intellectual property laws.</p>
              <p>Subject to your compliance with these Terms, we grant you a limited, non-exclusive, non-transferable, revocable licence to use the Service for your personal, non-commercial purposes. You do not acquire ownership rights in the Service or the Al-Ferasa Content.</p>
              <p>You may share screenshots or snippets of your readings for personal or social purposes, provided that you do not misrepresent them as factual assessments about others and do not remove or obscure our branding or copyright notices. You must not sell, resell, or commercially exploit the Service or its content without our prior written consent.</p>
            </>
          )
        },
        {
          heading: '7. Limitation of Liability',
          body: (
            <>
              <p>The Service is provided on an “as is” and “as available” basis, without any express or implied warranties, including but not limited to fitness for a particular purpose, accuracy or non-infringement. We do not guarantee that the Service will be error-free, uninterrupted or that readings will be accurate or suitable for your needs.</p>
              <p>To the extent permitted by law, we and our directors, employees and service providers shall not be liable for:</p>
              <ul>
                <li>any indirect, incidental, special or consequential damages; or</li>
                <li>any loss of profits, revenue, data, goodwill or business opportunities, arising out of or in connection with your use of the Service.</li>
              </ul>
              <p>To the extent permitted by law, our total aggregate liability for all claims relating to the Service shall be limited to the greater of: (a) the amount you paid us (if any) for using the Service in the three months prior to the event giving rise to the claim, or (b) 50 EUR.</p>
              <p>Nothing in these Terms excludes or limits liability that cannot be excluded or limited under applicable law.</p>
            </>
          )
        },
        {
          heading: '8. Changes to the Service and to These Terms',
          body: (
            <>
              <p>We may update or change the Service over time, for example by adding new features, changing the user interface or discontinuing parts of the Service. We may also update these Terms to reflect changes in the Service, in the law or in our business practices.</p>
              <p>When we make material changes, we will update the “last updated” date on this page and may display a notice within the Service. If you continue to use the Service after changes take effect, you will be deemed to have accepted the updated Terms.</p>
            </>
          )
        },
        {
          heading: '9. Governing Law and Contact',
          body: (
            <>
              <p>These Terms are governed by the laws of Romania, without regard to conflict-of-law rules. The courts of Romania shall have non-exclusive jurisdiction over any disputes arising out of or in connection with these Terms or your use of the Service.</p>
              <p>If you have questions about these Terms, you can contact us at:<br />QByte IT SRL – contact@qbyte-it.com</p>
            </>
          )
        },
      ],
    },
    '/cookies': {
      title: 'Cookies',
      sections: [
        {
          heading: 'Cookie & Tracking Policy',
          body: (
            <>
              <p><strong>What technologies we use</strong><br />The Al-Ferasa website and app may use local storage and similar browser technologies to remember information on your device. While they are not “cookies” in the narrow technical sense, they serve a similar purpose (for example, remembering your completed tour or your saved readings).</p>
              <p><strong>What we store on your device</strong><br />In the current version of Al-Ferasa, we use:</p>
              <ul>
                <li>Local storage keys such as alferasaHistory – store your captured image data (base64 JPEG) and the AI-generated readings so you can revisit them in your history.</li>
                <li>alferasaFaceSnapshots_v1 – stores a hash of your selfie and the extracted facial traits JSON so we don’t have to re-send the same image to the AI every time.</li>
                <li>alferasaTourCompleted – remembers whether you have completed the onboarding tour so we don’t show it repeatedly.</li>
              </ul>
              <p>This data stays on your device until you clear it using the app’s Clear History function or your browser’s storage settings. We do not have direct access to your browser’s local storage.</p>
              <p><strong>Third-party cookies and analytics</strong><br />We currently do not use third-party analytics or advertising cookies (such as Google Analytics or ad networks) in the app code. Our hosting and infrastructure providers may set their own essential cookies for security and load balancing when you access the site; these are controlled by the providers and are necessary for the website to function.</p>
              <p>If we introduce analytics or additional tracking technologies in the future, we will update this policy and, where required by law, request your consent before activating non-essential cookies.</p>
              <p><strong>Managing storage and cookies</strong><br />You can control or delete stored data in several ways:</p>
              <ul>
                <li>Use the Clear History control in the app to remove your Saved Readings from alferasaHistory.</li>
                <li>Use your browser’s privacy or site settings to clear local storage and cookies for the site.</li>
              </ul>
              <p>Please note that if you clear this data, you may lose your saved readings and may need to complete the onboarding tour again.</p>
            </>
          )
        },
      ],
    },
    '/trust-center': {
      title: 'Trust Center',
      sections: [
        {
          heading: 'Security',
          body: (
            <>
              <p>We take reasonable steps to keep the Al-Ferasa Service secure:</p>
              <ul>
                <li>Transport security – communication between your browser, our serverless API and Google Gemini occurs over HTTPS/TLS.</li>
                <li>Minimal backend storage – our /api/generate endpoint processes your data in memory and does not store selfies or readings in a database.</li>
                <li>Local storage model – your saved readings and images are stored in your own browser’s local storage, reducing the impact of a central server breach.</li>
                <li>Secrets handling – the Gemini API key is stored in server-side environment variables and is not exposed in the public client bundle.</li>
                <li>Dependable infrastructure – we use reputable cloud providers to host the Service and rely on their built-in security and resilience features.</li>
              </ul>
              <p>No system is perfectly secure, but we aim to keep the attack surface small and to avoid collecting data we do not need.</p>
            </>
          )
        },
        {
          heading: 'AI Transparency',
          body: (
            <>
              <p><strong>How AI is used</strong><br />Al-Ferasa uses machine-learning models – specifically Google Gemini 2.5 Pro and Gemini Flash – to:</p>
              <ul>
                <li>extract structured facial traits from your selfie; and</li>
                <li>generate text-based readings such as Life Map reports, full personality readings, career path suggestions, harsh truths, inner command (blunt master) readings and compatibility scans.</li>
              </ul>
              <p>The technical flow is:</p>
              <ul>
                <li>Your browser captures a selfie and encodes it as a base64 JPEG.</li>
                <li>The image is sent via our /api/generate endpoint to Gemini 2.5 Pro to produce FaceTraits JSON.</li>
                <li>For additional readings, only the traits JSON and text prompts are sent to Gemini (no new image).</li>
                <li>The AI returns structured JSON, which your browser stores and renders in the UI.</li>
              </ul>
              <p><strong>What the AI does not do</strong></p>
              <ul>
                <li>It does not perform facial recognition against external databases to identify you in the real world.</li>
                <li>It does not intentionally infer or label sensitive categories such as race or ethnicity, religion, health status, disability, sexual orientation, political orientation or alleged criminal history.</li>
                <li>It is not used for HR, law enforcement, education grading or other high-stakes decisions.</li>
              </ul>
              <p><strong>Limitations and bias</strong><br />AI-generated content is inherently imperfect and may reflect biases present in training data. Different prompts or re-runs can produce different readings from the same image. Readings should therefore be treated as subjective suggestions, not as factual descriptions or professional evaluations.<br />We encourage you to read the Terms of Use and Privacy Policy to understand these limitations before relying on any reading.</p>
            </>
          )
        },
        {
          heading: 'Incident Response',
          body: (
            <>
              <p>Our architecture minimises central data storage, but we still take potential security issues seriously. If we become aware of a security incident that significantly affects the operation of the Service or the confidentiality of personal data processed by our backend:</p>
              <ul>
                <li>we will investigate the incident and take reasonable steps to contain and remediate it;</li>
                <li>we will work with our infrastructure and AI service providers to understand the scope and impact;</li>
                <li>where required by law, we will notify the relevant data protection authority; and</li>
                <li>where the incident is likely to result in a high risk to individuals’ rights and freedoms, we will inform affected users without undue delay, using appropriate channels.</li>
              </ul>
              <p>If you suspect unauthorised access to your data or any unusual behaviour in the Service, please contact us at contact@qbyte-it.com.</p>
            </>
          )
        },
        {
          heading: 'Imprint / Company Information',
          body: (
            <>
              <p><strong>Imprint / Company Information</strong><br />The Al-Ferasa Service is provided by:<br />QByte IT SRL<br />Romania, Selimbar, Ana Aslan 12<br />Email: contact@qbyte-it.com<br />Phone: +40 751 847 155</p>
            </>
          )
        },
      ],
    },
  };


  const tourSteps: TourStep[] = [
    { selector: '[data-tour-id="begin-reading-btn"]', title: t('tourWelcomeTitle', language), content: t('tourWelcomeContent', language) },
    { selector: '[data-tour-id="language-selector"]', title: t('tourLanguageTitle', language), content: t('tourLanguageContent', language) },
    { selector: '[data-tour-id="learn-more-btn"]', title: t('tourLearnTitle', language), content: t('tourLearnContent', language) },
    { selector: '[data-tour-id="camera-feedback"]', title: t('tourScanTitle', language), content: t('tourScanContent', language), requiresAppState: AppState.Scanning },
    { selector: '[data-tour-id="report-image-card"]', title: t('tourReportTitle', language), content: t('tourReportContent', language), requiresAppState: AppState.Results },
    { selector: '[data-tour-id="personality-profile-card"]', title: t('tourPersonalityTitle', language), content: t('tourPersonalityContent', language), requiresAppState: AppState.Results },
    { selector: '[data-tour-id="career-paths-card"]', title: t('tourCareerTitle', language), content: t('tourCareerContent', language), requiresAppState: AppState.Results },
    { selector: '[data-tour-id="new-reading-btn"]', title: t('tourEndTitle', language), content: t('tourEndContent', language), requiresAppState: AppState.Results }
  ];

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
  }, []);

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
  const handleStartScan = useCallback(async () => {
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

  const handleCapture = useCallback(async (imageData: string) => {
    if (compatibilityScanTarget) {
      handleCompatibilityCapture(imageData);
      return;
    }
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
      const updatedHistory = [newHistoricalReport, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('alferasaHistory', JSON.stringify(updatedHistory));
      setAppState(AppState.Results);
      if (isTourActive) {
        handleNextStep();
      }
    } catch (err) {
      console.error("Failed to generate life map:", err);
      setError(t('errorApi', language));
      setAppState(AppState.Error);
    }
  }, [history, language, compatibilityScanTarget, handleCompatibilityCapture, isTourActive, handleNextStep]);

  const handleNewReading = useCallback(() => {
    if (isTourActive) {
      handleNextStep();
      return;
    }
    setCurrentReport(null);
    setFullReadingError('');
    setCareerReadingError('');
    setHarshTruthError('');
    setInnerCommandError('');
    handleStartScan();
  }, [isTourActive, handleNextStep, handleStartScan]);

  const handleReset = useCallback(() => {
    setError('');
    setFullReadingError('');
    setCareerReadingError('');
    setHarshTruthError('');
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
    if (!personOneImage || !personTwoImage) return;
    setAppState(AppState.CompatibilityAnalyzing);
    setIsCompatibilityLoading(true);
    setCompatibilityError('');
    try {
      // OPTIMIZATION: Get snapshots for both people
      const snapshotOne = await getOrCreateFaceSnapshot(personOneImage);
      const snapshotTwo = await getOrCreateFaceSnapshot(personTwoImage);

      // Pass traits to the service function
      const report = await generateCompatibilityReading(snapshotOne.traitsJson, snapshotTwo.traitsJson, language);
      setCompatibilityReport(report);
    } catch (err) {
      console.error("Failed to generate compatibility report:", err);
      setCompatibilityError(t('errorApiModule', language));
    } finally {
      setIsCompatibilityLoading(false);
      setAppState(AppState.CompatibilityScanning);
    }
  }, [personOneImage, personTwoImage, language]);

  const handleGenerateFullCompatibility = useCallback(async () => {
    if (!personOneImage || !personTwoImage) return;
    setIsFullCompatibilityLoading(true);
    setFullCompatibilityError('');
    try {
      // OPTIMIZATION: Get snapshots for both people
      const snapshotOne = await getOrCreateFaceSnapshot(personOneImage);
      const snapshotTwo = await getOrCreateFaceSnapshot(personTwoImage);

      // Pass traits to the service function
      const report = await generateFullCompatibilityReading(snapshotOne.traitsJson, snapshotTwo.traitsJson, language);
      setFullCompatibilityReport(report);
    } catch (err) {
      console.error("Failed to generate full compatibility report:", err);
      setFullCompatibilityError(t('errorApiModule', language));
    } finally {
      setIsFullCompatibilityLoading(false);
    }
  }, [personOneImage, personTwoImage, language]);

  const handleCloseCompatibilityReport = useCallback(() => setCompatibilityReport(null), []);
  const handleCloseFullCompatibilityReport = useCallback(() => setFullCompatibilityReport(null), []);
  const handleBackToResults = useCallback(() => setAppState(AppState.Results), []);

  const renderContent = () => {
    switch (appState) {
      case AppState.Welcome:
        return <WelcomeScreen onStartScan={handleBeginReadingClick} onUploadPhoto={handleCapture} onViewHistory={handleViewHistory} language={language} onLanguageChange={setLanguage} onNavigate={handleNavigate} />;
      case AppState.Scanning:
        return <CameraScan onCapture={handleCapture} onBack={compatibilityScanTarget ? () => setAppState(AppState.CompatibilityScanning) : handleBackToWelcome} language={language} />;
      case AppState.Analyzing:
      case AppState.CompatibilityAnalyzing:
        return (
          <div className="screen-center">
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
            />
            {isFullReadingModalVisible && currentReport.fullReading && <FullReadingModal report={currentReport.fullReading} onClose={handleCloseFullReading} language={language} />}
            {isHarshTruthModalVisible && currentReport.harshTruth && <HarshTruthModal reading={currentReport.harshTruth} onClose={handleCloseHarshTruth} language={language} />}
            {isCareerModalVisible && currentReport.careerReading && <CareerReadingModal report={currentReport.careerReading} snapshot={currentReport?.snapshot} onClose={handleCloseCareerReading} language={language} />}
            {isInnerCommandModalVisible && currentReport.innerCommand && <InnerCommandModal reading={currentReport.innerCommand} onClose={handleCloseInnerCommand} language={language} />}
          </>
        );
      case AppState.History:
        return <HistoryView onSelectReport={handleSelectReportFromHistory} onBack={handleBackToWelcome} language={language} />;
      case AppState.CompatibilityScanning:
        return (
          <>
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
            />
            {compatibilityReport && (
              <CompatibilityReportModal
                report={compatibilityReport}
                onClose={handleCloseCompatibilityReport}
                language={language}
                onGenerateFullReport={handleGenerateFullCompatibility}
                isGeneratingFullReport={isFullCompatibilityLoading}
                fullReportError={fullCompatibilityError}
              />
            )}
            {fullCompatibilityReport && (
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
          <div className="screen-center" style={{ padding: '2rem' }}>
            <FaceIcon style={{ width: '5rem', height: '5rem', color: '#F87171', marginBottom: '1rem' }} />
            <h2 style={{ color: '#F87171', marginBottom: '0.5rem' }}>{t('errorTitle', language)}</h2>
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
        return <WelcomeScreen onStartScan={handleBeginReadingClick} onUploadPhoto={handleCapture} onViewHistory={handleViewHistory} language={language} onLanguageChange={setLanguage} onNavigate={handleNavigate} />;
    }
  };

  if (route !== '/') {
    const legalPage = legalPages[route as LegalRoute];
    return (
      <div className="app-container">
        <main>
          <LegalPage
            title={legalPage.title}
            sections={legalPage.sections}
            onNavigateHome={(event) => handleNavigate('/', event)}
          />
        </main>
      </div>
    );
  }

  return (
    <>
      <div className="app-container">
        <main>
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
      </div>

    </>
  );
};

export default App;
