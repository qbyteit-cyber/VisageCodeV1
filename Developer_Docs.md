# Al-Ferasa AI: Developer Documentation

This document provides a technical overview of the Al-Ferasa AI application, covering its architecture, AI service layer, and key components.

## Core Architecture

The application is a single-page application (SPA) built with React and TypeScript. It follows a component-based architecture and manages its state within the main `App.tsx` component.

### State Management

State is managed using React's `useState` and `useCallback` hooks within the top-level `App.tsx` component. The primary state variable is `appState`, which is an enum (`AppState`) that controls which screen or view is currently rendered. This simple, centralized state machine approach is sufficient for the application's complexity and avoids the need for external state management libraries.

Key state categories include:
- **`appState`**: Controls the overall view (e.g., `Welcome`, `Scanning`, `Results`).
- **`currentReport`**: Holds the data for the currently displayed Life Map report.
- **`history`**: An array of previously generated reports, persisted in `localStorage`.
- **Modal States**: Boolean flags for each modal (e.g., `isFullReadingLoading`, `isDevDocsVisible`) to control their visibility.

## AI Service Layer (`geminiService.ts`)

All interactions with the Google Gemini API are encapsulated within `services/geminiService.ts`. This file is responsible for constructing prompts, calling the API, and parsing the JSON responses.

### Latency Optimization Strategy

To ensure a fast user experience, especially for subsequent readings, a two-pronged optimization strategy is employed: **Feature Caching** and **Model Tiering**.

### 1. Feature Caching (`getOrCreateFaceSnapshot`)

The most time-consuming and expensive operation is the initial analysis of an image to extract facial landmarks. To avoid repeating this process, the app uses a caching mechanism.

- **First Scan**: When a new image is captured, it is sent to the powerful `gemini-2.5-pro` model once to extract a detailed, objective JSON description of the facial traits (`FaceTraits`).
- **Hashing**: A SHA-256 hash of the image data is computed to serve as a unique cache key.
- **Caching**: The resulting traits JSON, along with the image hash, is stored as a `FaceSnapshot` object in the browser's `localStorage`.
- **Subsequent Readings**: For any future reading (Full Reading, Career Path, etc.) for the same image, the app retrieves the cached `FaceSnapshot` from `localStorage` using the image hash. The text-based `traitsJson` is then passed to the Gemini API, completely bypassing the need for image analysis and significantly reducing latency.

### 2. Model Tiering

The app uses different Gemini models based on the complexity and requirements of the task:

- **`gemini-2.5-pro`**: Used for high-quality, one-time tasks where accuracy and detail are critical.
  - **Use Case**: The initial `extractFacialTraits` function.
  - **Use Case**: Premium, deep-dive features like the `Full Reading`, `Full Compatibility Report`, and `Inner Command` reading.

- **`gemini-flash-lite-latest`**: A faster and more cost-effective model used for generating the standard readings from the cached text-based traits.
  - **Use Case**: Generating the main `LifeMapReport`, `CareerReadingReport`, `HarshTruthReport`, and initial `CompatibilityReport`.

This tiered approach ensures that the initial, unavoidable latency of image analysis is handled by a powerful model, while all subsequent, text-based interactions are lightning-fast.

### Robust JSON Parsing

The `extractAndParseJson` utility function is used to handle all responses from the Gemini API. It makes the app more resilient by cleaning the raw text response before parsing:
- It strips markdown code fences (``````json ... `````).
- It removes any text outside the main JSON object.
- It removes trailing commas to prevent common parsing errors.

## Component Breakdown

- **`App.tsx`**: The root component that manages all application state and orchestrates the user flow.
- **`WelcomeScreen.tsx`**: The initial landing screen.
- **`CameraScan.tsx`**: Handles the live camera feed and face detection using `@mediapipe/tasks-vision`. It provides real-time feedback to the user to ensure a well-framed photo.
- **`ReportView.tsx`**: The main results screen. It uses a responsive grid layout to display the various cards of the Life Map report. It also serves as the hub for accessing more detailed modal-based readings.
- **Modal Components**:
  - `FullReadingModal.tsx`
  - `CareerReadingModal.tsx`
  - `HarshTruthReport.tsx`
  - `InnerCommandModal.tsx`
  - `CompatibilityReportModal.tsx`
  - `DeveloperDocsModal.tsx`
  
  Each modal is a self-contained component responsible for displaying a specific type of detailed report. They are rendered on top of the `ReportView` or `CompatibilityScan` screens.

## How It's Built

- **Framework**: React with TypeScript.
- **Build Tool**: Vite (inferred from `index.html` setup).
- **AI Integration**: The `@google/genai` SDK is the exclusive interface to Google Gemini models.
- **On-Device Vision**: `@mediapipe/tasks-vision` is used for real-time, on-device face detection during the scanning phase. This is crucial for the app's privacy-first approach, as it allows for alignment feedback without streaming video to a server.
- **Styling**: A combination of global styles in `index.html` using CSS custom variables for theming, and component-specific CSS files for modularity. The aesthetic is designed to be dark, mystical, and premium.
- **State Management**: Local component state managed via React Hooks (`useState`, `useEffect`, etc.) centralized in the `App.tsx` component. This avoids the overhead of external libraries like Redux for an app of this scope.
- **Persistence**: Browser `localStorage` is used for two key purposes:
    1.  Persisting the user's reading history (`alferasaHistory`).
    2.  Caching the facial feature data (`FaceSnapshot`) to optimize latency (`alferasaFaceSnapshots_v1`).

## How It Behaves

The application is designed as a seamless, linear journey from curiosity to self-reflection.

1.  **Welcome**: The user is greeted with a title screen. They can choose to begin a reading, view their history, learn about Al-Ferasa, or view these developer docs. Language selection is also available.
2.  **Scan**: The camera view opens. The app uses MediaPipe to provide real-time feedback, instructing the user to move closer, move back, or center their face. A glowing outline indicates when the position is optimal. The user then manually triggers the capture.
3.  **Analysis**:
    - A loading screen appears.
    - The app computes a SHA-256 hash of the captured image.
    - It checks `localStorage` for an existing `FaceSnapshot` with that hash.
    - **Cache Miss (First time seeing image)**: The image is sent to `gemini-2.5-pro` to extract textual `FaceTraits`. This result is saved to `localStorage` as a `FaceSnapshot`.
    - **Cache Hit (Image has been seen before)**: The existing `FaceSnapshot` is retrieved directly from `localStorage`.
4.  **Report Generation**: The app now has the textual `FaceTraits`. It sends these traits to the fast `gemini-flash-lite-latest` model to generate the initial Life Map.
5.  **Results**: The `ReportView` screen displays the generated report in a multi-column layout. The user can see their personality profile, strengths, motivations, and potential career paths.
6.  **Deep Dives**: From the report screen, the user can unlock additional, more detailed readings (e.g., "Full Reading", "Harsh Truth"). These appear in modals and typically use `gemini-2.5-pro` for higher-quality analysis, but they still leverage the cached textual traits, making them feel fast to generate.
7.  **History**: All generated reports are automatically saved to `localStorage` and can be accessed from the Welcome screen.

## How It Should Talk to Users

The tone of voice is a critical part of the user experience. It should be consistent, ethical, and aligned with the app's mystical yet modern identity.

- **Core Tone**: The primary voice is that of a wise, modern guide. It should sound insightful, encouraging, and focused on self-reflection. It blends the mystique of ancient wisdom with the clarity of modern personality psychology.
- **Ethical Language**: All AI-generated text **must** use hedged, non-deterministic language.
  - **Use**: "May indicate," "tends to suggest," "often associated with," "potential for."
  - **Avoid**: "You are," "this means," "you will be."
- **Focus on Growth**: The narrative should always be empowering and centered on personal growth. It should highlight natural tendencies and potential, not prescribe a fixed destiny.
- **Specific Personas**: Different features adopt slightly different personas to enhance the experience:
  - **Life Map / Full Reading**: The core "wise guide" persona. Encouraging and insightful.
  - **Harsh Truth**: "The Unflinching Mirror." The tone is direct, sharp, and devoid of platitudes, designed to deliver a single, difficult truth for the purpose of genuine growth.
  - **Inner Command**: "The Blunt Master." The tone is stoic, severe, and focused on self-mastery and discipline. It is direct and authoritative, offering a single mandate for the user to follow.
- **Disclaimers**: Every reading must clarify that it is for personal insight and inspiration only, not as a scientific or medical diagnosis. This is a crucial ethical and legal safeguard.