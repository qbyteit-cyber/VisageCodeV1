import React from 'react';
import { FaceIcon, CheckCircleIcon } from './icons';
import { t } from '../lib/translations';
import type { Language } from '../types';
import './CompatibilityScan.css';

interface ProfileData {
    image: string | null;
}

interface CompatibilityScanProps {
    personOne: ProfileData;
    personTwo: ProfileData;
    onScan: (person: 'one' | 'two') => void;
    onUpload: (person: 'one' | 'two', imageData: string) => void;
    onGenerate: () => void;
    onBack: () => void;
    language: Language;
    isGenerating: boolean;
    error: string;
}

const ProfileBox: React.FC<{
    person: 'one' | 'two';
    data: ProfileData;
    onScan: (person: 'one' | 'two') => void;
    onUpload: (person: 'one' | 'two', imageData: string) => void;
    language: Language;
}> = ({ person, data, onScan, onUpload, language }) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                onUpload(person, e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="profile-container">
            <h3>{person === 'one' ? t('personOne', language) : t('personTwo', language)}</h3>
            <div className={`profile-box ${data.image ? 'has-image' : ''}`}>
                {data.image ? (
                    <>
                        <img src={data.image} alt={`Person ${person}`} className="profile-image" loading="lazy" decoding="async" />
                        <div className="profile-status-overlay loaded">
                            <CheckCircleIcon />
                            <span>{t('statusReady', language)}</span>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="profile-placeholder">
                            <FaceIcon />
                            <h4>{t('readyToScan', language)}</h4>
                            <p>{t('tapToScan', language)}</p>
                        </div>
                        <div className="profile-status-overlay pending">
                            <span>{t('statusPending', language)}</span>
                        </div>
                    </>
                )}
            </div>
            <div className="profile-actions">
                <button className="btn btn-primary" onClick={() => onScan(person)}>
                    {t('scanFace', language)}
                </button>
                <button className="btn btn-secondary" onClick={handleUploadClick}>
                    {t('uploadPhoto', language)}
                </button>
                <input
                    type="file"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    accept="image/png, image/jpeg"
                    onChange={handleFileChange}
                />
            </div>
        </div>
    );
};


const CompatibilityScan: React.FC<CompatibilityScanProps> = ({
    personOne,
    personTwo,
    onScan,
    onUpload,
    onGenerate,
    onBack,
    language,
    isGenerating,
    error,
}) => {
    const canGenerate = personOne.image && personTwo.image;

    return (
        <div className="compatibility-container animate-fade-in-scale">
            <div className="compatibility-header">
                <h1>{t('compatibilityTitle', language)}</h1>
                <p>{t('compatibilitySubtitle', language)}</p>
            </div>
            <div className="scan-area">
                <ProfileBox person="one" data={personOne} onScan={onScan} onUpload={onUpload} language={language} />
                <ProfileBox person="two" data={personTwo} onScan={onScan} onUpload={onUpload} language={language} />
            </div>
            <div className="generate-section">
                {canGenerate && (
                    <button className="btn btn-primary generate-btn" onClick={onGenerate} disabled={isGenerating}>
                        {isGenerating ? t('reportGenerating', language) : t('generateHarmonyReport', language)}
                    </button>
                )}
                 {error && <p className="report-error-message">{error}</p>}
            </div>
             <div className="report-actions">
                <button onClick={onBack} className="btn btn-secondary">{t('goBack', language)}</button>
            </div>
        </div>
    );
};

export default CompatibilityScan;
