import React, { useState } from 'react';
import { FaceIcon, CheckCircleIcon, ShareIcon } from './icons';
import { t } from '../lib/translations';
import type { FaceTraits, Language } from '../types';
import { buildInviteUrl } from '../lib/inviteLink';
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
    /** Sender's traits decoded from an invite link — fills the second person automatically. */
    inviteFriendTraits?: FaceTraits | null;
    /** Current user's own traits, used to build a Share-invite link for friends. */
    senderTraits?: FaceTraits | null;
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
                    name="compat-photo-upload"
                    ref={fileInputRef}
                    style={{ display: 'none' }}
                    accept="image/png, image/jpeg"
                    onChange={handleFileChange}
                />
            </div>
        </div>
    );
};


const InviteProfileBox: React.FC<{ language: Language }> = ({ language }) => (
    <div className="profile-container">
        <h3>{t('personTwo', language)}</h3>
        <div className="profile-box has-image">
            <div className="profile-placeholder profile-placeholder-invite">
                <div className="invite-sigil">✦</div>
                <h4>{t('inviteFromFriend', language)}</h4>
                <p>{t('inviteTraitSketch', language)}</p>
            </div>
            <div className="profile-status-overlay loaded">
                <CheckCircleIcon />
                <span>{t('statusReady', language)}</span>
            </div>
        </div>
    </div>
);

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
    inviteFriendTraits,
    senderTraits,
}) => {
    const [shareStatus, setShareStatus] = useState<'idle' | 'copied'>('idle');
    const canGenerate = personOne.image && (personTwo.image || inviteFriendTraits);
    const canShare = !!senderTraits;

    const handleShareInvite = async () => {
        if (!senderTraits) return;
        const url = buildInviteUrl(senderTraits);
        const shareText = t('inviteShareText', language);

        const nav = navigator as Navigator & { share?: (data: ShareData) => Promise<void> };
        if (nav.share) {
            try {
                await nav.share({ title: t('inviteShareTitle', language), text: shareText, url });
                return;
            } catch {
                /* user cancelled; fall through to copy */
            }
        }
        try {
            await navigator.clipboard.writeText(url);
            setShareStatus('copied');
            window.setTimeout(() => setShareStatus('idle'), 2500);
        } catch {
            window.prompt(t('inviteCopyManual', language), url);
        }
    };

    return (
        <div className="compatibility-container animate-fade-in-scale">
            <div className="compatibility-header">
                <h1>{t('compatibilityTitle', language)}</h1>
                <p>{t('compatibilitySubtitle', language)}</p>
                {inviteFriendTraits && (
                    <p className="invite-banner">{t('inviteReceivedBanner', language)}</p>
                )}
            </div>
            <div className="scan-area">
                <ProfileBox person="one" data={personOne} onScan={onScan} onUpload={onUpload} language={language} />
                {inviteFriendTraits ? (
                    <InviteProfileBox language={language} />
                ) : (
                    <ProfileBox person="two" data={personTwo} onScan={onScan} onUpload={onUpload} language={language} />
                )}
            </div>
            <div className="generate-section">
                {canGenerate && (
                    <button className="btn btn-primary generate-btn" onClick={onGenerate} disabled={isGenerating}>
                        {isGenerating ? t('reportGenerating', language) : t('generateHarmonyReport', language)}
                    </button>
                )}
                {error && <p className="report-error-message">{error}</p>}
                {canShare && !inviteFriendTraits && (
                    <div className="invite-share-row">
                        <button className="btn btn-secondary" onClick={handleShareInvite}>
                            <ShareIcon style={{ width: '1.15rem', height: '1.15rem' }} />
                            {shareStatus === 'copied' ? t('inviteLinkCopied', language) : t('inviteShareButton', language)}
                        </button>
                        <p className="invite-privacy-note">{t('invitePrivacyNote', language)}</p>
                    </div>
                )}
            </div>
            <div className="report-actions">
                <button onClick={onBack} className="btn btn-secondary">{t('goBack', language)}</button>
            </div>
        </div>
    );
};

export default CompatibilityScan;
