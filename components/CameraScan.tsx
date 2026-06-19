
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { FaceDetector, FilesetResolver, Detection } from '@mediapipe/tasks-vision';
import { FaceIcon } from './icons';
import type { Language } from '../types';
import { t } from '../lib/translations';

interface CameraScanProps {
  onCapture: (imageData: string) => void;
  onBack: () => void;
  language: Language;
}

const OPTIMAL_FACE_WIDTH_PERCENT = 0.5; // Target face width relative to video width
const TOLERANCE = 0.15; // Tolerance for size and position checks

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

const CameraScan: React.FC<CameraScanProps> = ({ onCapture, onBack, language }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameId = useRef<number | null>(null);
  const faceDetectorRef = useRef<FaceDetector | null>(null);
  const isCapturingRef = useRef(false);
  const detectionLoopRef = useRef<() => void>(() => {});

  const [error, setError] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string>(t('cameraFrameFace', language));

  const [isAligned, setIsAligned] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);

  // Initialize MediaPipe Face Detector
  useEffect(() => {
    const initFaceDetector = async () => {
      try {
        const vision = await FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/wasm");
        const detector = await FaceDetector.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath: `https://storage.googleapis.com/mediapipe-models/face_detector/blaze_face_short_range/float16/1/blaze_face_short_range.tflite`,
            delegate: "GPU",
          },
          runningMode: 'VIDEO',
        });
        faceDetectorRef.current = detector;
      } catch (e) {
        console.error("Failed to initialize face detector:", e);
        setError("Could not load face detection model.");
      }
    };
    initFaceDetector();
  }, []);

  const handleActualCapture = useCallback(() => {
    const video = videoRef.current;
    // Only capture once the video actually has a decoded frame, otherwise we'd
    // emit a black image. If not ready, abort the attempt so the user can retry.
    if (!video || video.videoWidth === 0 || video.readyState < 2) {
      isCapturingRef.current = false;
      setIsCapturing(false);
      return;
    }
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      isCapturingRef.current = false;
      setIsCapturing(false);
      return;
    }
    ctx.translate(canvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    onCapture(canvas.toDataURL('image/jpeg', 0.8));
  }, [onCapture]);

  const handleManualCapture = useCallback(() => {
    if (videoRef.current && !isCapturingRef.current) {
      if (navigator.vibrate) {
        navigator.vibrate(100);
      }
      isCapturingRef.current = true;
      setIsCapturing(true);
      setTimeout(() => {
        handleActualCapture();
      }, 300); // Wait for flash animation
    }
  }, [handleActualCapture]);


  const checkAlignment = useCallback((detections: Detection[]) => {
      const video = videoRef.current;
      if (!video) return;

      if (detections.length === 0) {
          setFeedbackMessage(t('cameraNoFace', language));
          setIsAligned(false);
          return;
      }
      if (detections.length > 1) {
          setFeedbackMessage(t('cameraMultipleFaces', language));
          setIsAligned(false);
          return;
      }
      
      const bbox = detections[0].boundingBox;
      if (!bbox) return;

      const faceWidth = bbox.width / video.videoWidth;
      const faceCenterX = (bbox.originX + bbox.width / 2) / video.videoWidth;

      const isSizeOk = Math.abs(faceWidth - OPTIMAL_FACE_WIDTH_PERCENT) < TOLERANCE;
      const isPositionOk = Math.abs(faceCenterX - 0.5) < TOLERANCE;

      if (!isSizeOk) {
          setFeedbackMessage(faceWidth < OPTIMAL_FACE_WIDTH_PERCENT ? t('cameraMoveCloser', language) : t('cameraMoveBack', language));
          setIsAligned(false);
      } else if (!isPositionOk) {
          setFeedbackMessage(t('cameraCenterFace', language));
          setIsAligned(false);
      } else {
          setFeedbackMessage(t('cameraSteady', language));
          setIsAligned(true);
      }
  }, [language]);

  const detectionLoop = useCallback(() => {
    const video = videoRef.current;
    const detector = faceDetectorRef.current;
    if (video && video.videoWidth > 0 && detector && !isCapturingRef.current) {
      const detections = detector.detectForVideo(video, Date.now()).detections;
      checkAlignment(detections);
    }
    // Reschedule via the ref so the latest loop (e.g. after a language change)
    // runs without needing to re-acquire the camera.
    animationFrameId.current = requestAnimationFrame(() => detectionLoopRef.current());
  }, [checkAlignment]);

  useEffect(() => {
    detectionLoopRef.current = detectionLoop;
  }, [detectionLoop]);

  // Acquire the camera exactly once for the lifetime of this screen. The stream
  // must NOT be torn down on re-render (e.g. when tapping the shutter), or the
  // capture would draw from a dead stream and produce a black image.
  useEffect(() => {
    let cancelled = false;

    const enableCamera = async () => {
      try {
        const stream = await getCameraStream();
        if (cancelled) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }
        streamRef.current = stream;
        const video = videoRef.current;
        if (video) {
          video.srcObject = stream;
          try {
            await video.play();
          } catch {
            /* play() can reject on a race; the live preview still renders */
          }
          if (animationFrameId.current == null) {
            animationFrameId.current = requestAnimationFrame(() => detectionLoopRef.current());
          }
        }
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
        if (!cancelled) setError(errorMessage);
      }
    };

    enableCamera();

    return () => {
      cancelled = true;
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
        animationFrameId.current = null;
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);


  if (error) {
    return (
      <div className="screen-center" style={{ padding: '1rem' }}>
        <FaceIcon style={{ width: '5rem', height: '5rem', color: '#F87171', marginBottom: '1rem' }} />
        <h2 className="heading-plain" style={{ color: '#F87171', marginBottom: '0.5rem' }}>{t('cameraErrorTitle', language)}</h2>
        <p style={{ color: 'var(--color-text)', maxWidth: '450px' }}>{error}</p>
        <button onClick={onBack} className="btn btn-primary" style={{ marginTop: '2rem' }}>{t('goBack', language)}</button>
      </div>
    );
  }

  return (
    <div className="screen-center">
      <style>{`
        .btn-capture {
          width: 5rem;
          height: 5rem;
          border-radius: 50%;
          border: 3px solid rgba(217, 178, 95, 0.65);
          background: rgba(6, 10, 20, 0.6);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0;
          transition: all 0.2s ease;
          transform: scale(1);
          box-shadow: 0 12px 30px rgba(217, 178, 95, 0.18);
        }
        .btn-capture:disabled {
          border-color: rgba(217, 178, 95, 0.25);
          cursor: not-allowed;
          opacity: 0.7;
        }
        .btn-capture:not(:disabled):hover {
          border-color: var(--gold);
          transform: scale(1.06);
          box-shadow: 0 18px 36px rgba(217, 178, 95, 0.28);
        }
        .btn-capture:not(:disabled):active {
          transform: scale(0.96);
          transition-duration: 0.1s;
        }
        .btn-capture-inner {
          width: 4rem;
          height: 4rem;
          border-radius: 50%;
          background: linear-gradient(145deg, var(--gold), #f2e3bd);
          box-shadow: inset 0 0 0 2px rgba(6, 10, 20, 0.3);
          transition: all 0.2s ease;
        }
        .btn-capture:not(:disabled):hover .btn-capture-inner {
          background: linear-gradient(145deg, #f9edca, var(--gold));
        }
        .btn-capture:disabled .btn-capture-inner {
           background: rgba(217, 178, 95, 0.25);
        }
      `}</style>
      <h2 data-tour-id="camera-feedback" aria-live="assertive" aria-atomic="true" style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem', minHeight: '2.4rem' }}>
        {feedbackMessage}
      </h2>
      
      <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: '24rem',
          aspectRatio: '1 / 1',
          borderRadius: '50%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 40px rgba(217, 178, 95, 0.28), inset 0 0 22px rgba(5, 7, 16, 0.85)',
          border: '2px solid rgba(217, 178, 95, 0.55)',
          background: 'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.04), transparent 65%)'
      }}>
        <video ref={videoRef} autoPlay playsInline muted style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}></video>
        
        <svg
          viewBox="0 0 100 125"
          style={{
            position: 'absolute',
            width: '70%',
            height: '80%',
            top: '10%',
            left: '15%',
            stroke: isAligned ? 'var(--accent-primary)' : 'rgba(255, 255, 255, 0.4)',
            strokeWidth: 2,
            fill: 'none',
            strokeLinecap: 'round',
            transition: 'stroke 0.3s ease-in-out, transform 0.3s ease-in-out, filter 0.3s ease-in-out',
            transform: isAligned ? 'scale(1.03)' : 'scale(1)',
            filter: isAligned ? 'drop-shadow(0 0 10px var(--accent-primary))' : 'none',
            pointerEvents: 'none',
          }}
        >
            <path d="M50,5 C85,5 95,40 95,70 C95,100 75,120 50,120 C25,120 5,100 5,70 C5,40 15,5 50,5 Z" />
        </svg>

        {isCapturing && (<div className="animate-flash" style={{ position: 'absolute', inset: 0, background: 'white', zIndex: 20 }}></div>)}

        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', color: 'var(--accent-primary)', opacity: 0.3 }} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="0.5"/>
            <path d="M50 2V6" stroke="currentColor" strokeWidth="0.5"/>
            <path d="M50 98V94" stroke="currentColor" strokeWidth="0.5"/>
            <path d="M98 50H94" stroke="currentColor" strokeWidth="0.5"/>
            <path d="M2 50H6" stroke="currentColor" strokeWidth="0.5"/>
        </svg>
      </div>
      
      <div style={{ marginTop: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={handleManualCapture}
          className="btn-capture"
          disabled={!isAligned || isCapturing}
          aria-label={t('ariaTakePicture', language)}
        >
          <div className="btn-capture-inner"></div>
        </button>
        <button onClick={onBack} className="btn btn-secondary">{t('goBack', language)}</button>
      </div>
    </div>
  );
};

export default CameraScan;
