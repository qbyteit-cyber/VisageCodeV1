import React, { useState, useRef, useEffect } from 'react';
import type { HistoricalReport, Language, PersonalityCheck, TraitName } from '../types';
import { CareerIcon, KeyStrengthsIcon, MotivatesIcon, ConsiderIcon, ShareIcon, InfoIcon } from './icons';
import { t } from '../lib/translations';
import { blendScore } from '../lib/personalityCheck';
import './ReportView.css';
import AnimatedCard from './AnimatedCard';
import InfoTooltip from './InfoTooltip';
import SpeechPlayButton from './SpeechPlayButton';

interface ReportViewProps {
  report: HistoricalReport;
  onNewReading: () => void;
  onBackToHome: () => void;
  language: Language;
  onRevealFullReading: () => void;
  isFullReadingLoading: boolean;
  fullReadingError: string;
  onRevealCareerPath: () => void;
  isCareerReadingLoading: boolean;
  careerReadingError: string;
  onRevealHarshTruth: () => void;
  isHarshTruthLoading: boolean;
  harshTruthError: string;
  onRevealInnerCommand: () => void;
  isInnerCommandLoading: boolean;
  innerCommandError: string;
  onStartCompatibilityScan: () => void;
  personalityCheck: PersonalityCheck | null;
  onOpenPersonalityCheck: () => void;
}

const traitDescriptions: Record<TraitName, string> = {
    'Leadership': 'How naturally you take charge and guide others.',
    'Openness': 'How curious, imaginative and open to new ideas you are.',
    'Analytical Reasoning': 'How strongly you rely on logic and structured thinking.',
    'Sociability': 'How much you enjoy interaction, sharing and group energy.',
    'Intuition': 'How much you trust gut feelings and subtle inner signals.',
    'Conscientiousness': 'How disciplined, organised and follow-through-oriented you are.',
    'Empathy': 'How easily you feel and understand other people’s emotions.',
    'Resilience': 'How well you bounce back from stress and setbacks.',
    'Emotional Stability': 'How steady you stay emotionally when life gets intense.',
};

const ReportView: React.FC<ReportViewProps> = ({ 
    report, 
    onNewReading, 
    onBackToHome, 
    language, 
    onRevealFullReading, 
    isFullReadingLoading, 
    fullReadingError,
    onRevealCareerPath,
    isCareerReadingLoading,
    careerReadingError,
    onRevealHarshTruth,
    isHarshTruthLoading,
    harshTruthError,
  onRevealInnerCommand,
  isInnerCommandLoading,
  innerCommandError,
  onStartCompatibilityScan,
  personalityCheck,
  onOpenPersonalityCheck,
}) => {
  const [isPersonalityReadingVisible, setIsPersonalityReadingVisible] = useState(false);
  const [isSynthesisExpanded, setIsSynthesisExpanded] = useState(false);
  const [isGuidanceExpanded, setIsGuidanceExpanded] = useState(false);
  const [hasAnimatedTraits, setHasAnimatedTraits] = useState(false);
  const traitSectionRef = useRef<HTMLDivElement | null>(null);
  const [activeTooltip, setActiveTooltip] = useState<TraitName | null>(null);
  const infoButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const node = traitSectionRef.current;
    if (!node || hasAnimatedTraits) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasAnimatedTraits(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [hasAnimatedTraits]);

  const handleShare = async () => {
    const strengthsText = report.strengths.join(', ');
    const textToShare = t('shareText', language).replace('{strengths}', strengthsText);
    const titleToShare = t('shareTitle', language);

    if (navigator.share) {
        try {
            await navigator.share({
                title: titleToShare,
                text: textToShare,
            });
        } catch (error) {
            console.error('Error sharing report:', error);
            // User might have cancelled the share dialog, so no alert.
        }
    } else if (navigator.clipboard) {
        try {
            await navigator.clipboard.writeText(textToShare);
            alert(t('shareTextCopied', language));
        } catch (err) {
            console.error('Failed to copy text: ', err);
            alert(t('shareCopyError', language));
        }
    } else {
        alert(t('shareError', language));
    }
  };


  return (
    <div className="animate-fade-in-scale report-view-container">
      <div className="topRow">
        {/* Column 1 */}
        <aside className="report-column lf-column reading-column--left">
          <div className="leftColumn">
            <AnimatedCard data-tour-id="report-image-card" className="card card--profile reading-card" delay={0}>
              <div
                className="profile-photo selfie-frame"
                style={{ backgroundImage: `url(${report.image})` }}
                aria-label="User analysis"
              />
              <p className="profile-date">
                {t('reportAnalyzedOn', language)} {new Date(report.date).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}
              </p>
              <div className="card-actions">
                <button
                    onClick={onRevealFullReading}
                    disabled={isFullReadingLoading || isCareerReadingLoading || isHarshTruthLoading || isInnerCommandLoading}
                    className="btn lf-btn btn--primary"
                >
                    {isFullReadingLoading ? t('reportGenerating', language) : t('reportRevealButton', language)}
                </button>
                {fullReadingError && <p className="report-error-message">{fullReadingError}</p>}
                <button
                    onClick={onRevealCareerPath}
                    disabled={isCareerReadingLoading || isFullReadingLoading || isHarshTruthLoading || isInnerCommandLoading}
                    className="btn lf-btn btn--secondary"
                >
                    {isCareerReadingLoading ? t('reportGeneratingCareer', language) : t('reportRevealCareerButton', language)}
                </button>
                {careerReadingError && <p className="report-error-message">{careerReadingError}</p>}
                <button
                    onClick={onRevealHarshTruth}
                    disabled={isCareerReadingLoading || isFullReadingLoading || isHarshTruthLoading || isInnerCommandLoading}
                    className="btn lf-btn btn--secondary"
                >
                    {isHarshTruthLoading ? t('reportGeneratingHarshTruth', language) : t('reportRevealHarshTruthButton', language)}
                </button>
                {harshTruthError && <p className="report-error-message">{harshTruthError}</p>}
                <button
                    onClick={onRevealInnerCommand}
                    disabled={isCareerReadingLoading || isFullReadingLoading || isHarshTruthLoading || isInnerCommandLoading}
                    className="btn lf-btn btn--secondary"
                >
                    {isInnerCommandLoading ? t('reportGeneratingInnerCommand', language) : t('reportRevealInnerCommandButton', language)}
                </button>
                {innerCommandError && <p className="report-error-message">{innerCommandError}</p>}
                <button
                    onClick={onStartCompatibilityScan}
                    disabled={isCareerReadingLoading || isFullReadingLoading || isHarshTruthLoading || isInnerCommandLoading}
                    className="btn lf-btn btn--ghost"
                >
                    {t('compatibilityScanButton', language)}
                </button>
              </div>
            </AnimatedCard>

            <div className="traitsStack">
              <AnimatedCard className="card card--info" delay={150}>
                <div className="card-header lf-card-header">
                  <div className="card-icon">
                    <KeyStrengthsIcon className="icon" />
                  </div>
                  <h3 className="card-title">{t('reportKeyStrengths', language)}</h3>
                </div>
                <ul className="bullet-list">
                  {report.strengths.map((strength) => (
                    <li key={strength}>{strength}</li>
                  ))}
                </ul>
              </AnimatedCard>
              
              <AnimatedCard className="card card--info" delay={250}>
                  <div className="card-header lf-card-header">
                    <div className="card-icon">
                      <MotivatesIcon className="icon" />
                    </div>
                    <h3 className="card-title">{t('reportMotivates', language)}</h3>
                  </div>
                  <ul className="bullet-list">
                    {report.motivations.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
              </AnimatedCard>
              <AnimatedCard className="card card--info" delay={300}>
                  <div className="card-header lf-card-header">
                    <div className="card-icon">
                      <ConsiderIcon className="icon" />
                    </div>
                    <h3 className="card-title">{t('reportConsider', language)}</h3>
                  </div>
                  <ul className="bullet-list">
                      {report.thingsToConsider.map((item) => (
                          <li key={item.title}>
                              <strong>{item.title}</strong>
                              <p className="bullet-subtext">{item.description}</p>
                          </li>
                      ))}
                  </ul>
              </AnimatedCard>
            </div>
          </div>
        </aside>

        {/* Column 2 */}
        <div className="report-column">
          <AnimatedCard data-tour-id="personality-profile-card" className="glass-panel reading-card reading-card--primary personality-card" delay={100}>
              <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <h3 className="reading-title">{t('reportPersonalityProfile', language)}</h3>
                  {personalityCheck && (
                    <span className="pc-refined-badge" title={t('personalityCheckRefinedBadge', language)}>
                      ✓ {t('personalityCheckRefinedBadge', language)}
                    </span>
                  )}
              </div>
              <div className="progress-list" ref={traitSectionRef}>
                  {(() => {
                    const history = report.personalityCheckHistory ?? [];
                    const prevCheck = history.length >= 2 ? history[history.length - 2] : null;
                    return report.personalityProfile.traits.map(({ name, score }) => {
                      const selfScore = personalityCheck?.computedScores[name];
                      const displayScore = blendScore(score, selfScore);
                      const isRefined = typeof selfScore === 'number';
                      const prevSelfScore = prevCheck?.computedScores[name];
                      const prevDisplay = typeof prevSelfScore === 'number' ? blendScore(score, prevSelfScore) : null;
                      const delta = prevDisplay !== null ? displayScore - prevDisplay : 0;
                      return (
                      <div key={name} className="progress-item-wrapper">
                          <div className="progress-item-header">
                              <div className="progress-item-name">
                                  <span>{name}</span>
                                   <button
                                      // FIX: Use a block body for the ref callback to ensure a void return type, as React expects.
                                      ref={el => {infoButtonRefs.current[name] = el;}}
                                      className="info-btn"
                                      onClick={(e) => {
                                          e.stopPropagation();
                                          setActiveTooltip(name === activeTooltip ? null : name);
                                      }}
                                      aria-label={`More info about ${name}`}
                                  >
                                      <InfoIcon />
                                  </button>
                                  {isRefined && <span className="pc-refined-dot" aria-hidden="true" title={t('personalityCheckRefinedBadge', language)}>•</span>}
                                  {delta !== 0 && (
                                    <span className={`pc-delta${delta > 0 ? ' pc-delta-up' : ' pc-delta-down'}`} title={t('personalityCheckRefinedBadge', language)}>
                                      {delta > 0 ? '↑' : '↓'}{Math.abs(delta)}
                                    </span>
                                  )}
                              </div>
                              <span className="progress-score">{displayScore}%</span>
                          </div>
                          <div className="progress-track">
                              <div className="progress-fill" style={{ width: hasAnimatedTraits ? `${displayScore}%` : '0%' }}></div>
                          </div>
                      </div>
                      );
                    });
                  })()}
              </div>
              <div className="pc-cta-row">
                <button onClick={onOpenPersonalityCheck} className="btn btn--ghost pc-cta">
                  {personalityCheck ? `✓ ${t('personalityCheckRetake', language)}` : `✨ ${t('personalityCheckCta', language)}`}
                </button>
                {(() => {
                  if (!personalityCheck) return null;
                  const daysSince = Math.floor((Date.now() - new Date(personalityCheck.takenAt).getTime()) / 86400000);
                  if (daysSince < 90) return null;
                  return (
                    <p className="pc-retake-nudge">
                      {t('pcRetakeNudge', language)} · <span className="pc-retake-meta">{t('pcLastTakenDays', language).replace('{n}', String(daysSince))}</span>
                    </p>
                  );
                })()}
              </div>

              {isPersonalityReadingVisible ? (
                <div className="personality-reading animate-fade-in-scale">
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.85rem' }}>
                      <SpeechPlayButton
                        text={`${report.personalityProfile.reading.personality_synthesis} ${report.personalityProfile.reading.life_guidance} ${report.personalityProfile.reading.closing_affirmation}`}
                        language={language}
                      />
                    </div>
                    <div className={`reading-section ${isSynthesisExpanded ? 'expanded' : 'collapsed'}`}>
                      <h4>{t('rvPersonalitySynthesis', language)}</h4>
                      <p>{report.personalityProfile.reading.personality_synthesis}</p>
                      <button
                        className="btn btn--ghost section-toggle"
                        onClick={() => setIsSynthesisExpanded(!isSynthesisExpanded)}
                      >
                        {isSynthesisExpanded ? t('rvHideInsight', language) : t('rvShowInsight', language)}
                      </button>
                    </div>
                    <div className={`reading-section ${isGuidanceExpanded ? 'expanded' : 'collapsed'}`}>
                      <h4>{t('rvLifeGuidance', language)}</h4>
                      <p>{report.personalityProfile.reading.life_guidance}</p>
                      <button
                        className="btn btn--ghost section-toggle"
                        onClick={() => setIsGuidanceExpanded(!isGuidanceExpanded)}
                      >
                        {isGuidanceExpanded ? t('rvHideInsight', language) : t('rvShowInsight', language)}
                      </button>
                    </div>
                    <blockquote className="affirmation">
                        <p>"{report.personalityProfile.reading.closing_affirmation}"</p>
                    </blockquote>
                </div>
              ) : (
                <div className="reveal-reading-container">
                  <button
                    onClick={() => setIsPersonalityReadingVisible(true)}
                    className="btn btn--secondary"
                  >
                    {t('reportRevealPersonalityButton', language)}
                  </button>
                </div>
              )}
          </AnimatedCard>
        </div>
        
        {/* Column 3 */}
        <div className="report-column">
          <AnimatedCard data-tour-id="career-paths-card" className="glass-panel reading-card career-card" delay={200}>
              <div className="card-header">
                  <CareerIcon className="icon" />
                  <h3 className="reading-title">{t('reportCareerPaths', language)}</h3>
              </div>
              <div className="career-paths-list">
                  {report.careerPaths.map(path => (
                      <div key={path.area} className="career-path-item">
                          <div className="career-path-header">
                              <h4>{path.area}</h4>
                              <span className="match-badge">{path.match}% {t('reportMatch', language)}</span>
                          </div>
                          <p className="career-path-description">{path.description}</p>
                          
                          <div className="career-path-details">
                              <div className="detail-group">
                                  <h5>{t('rvKeySkills', language)}</h5>
                                  <div className="tags-container">
                                      {path.keySkills.map(skill => <span key={skill} className="chip chip-skill">{skill}</span>)}
                                  </div>
                              </div>
                              <div className="detail-group">
                                  <h5>{t('rvWorkLifeBalance', language)}</h5>
                                  <p>{path.workLifeBalance}</p>
                              </div>
                              <div className="detail-group" style={{ gridColumn: '1 / -1' }}>
                                  <h5>{t('rvEarningPotential', language)}</h5>
                                  <p>{path.earningPotential}</p>
                              </div>
                          </div>

                          <div className="tags-container job-tags-container">
                              {path.jobs.map(job => (
                                  <span key={job} className="chip chip-job">{job}</span>
                              ))}
                          </div>
                      </div>
                  ))}
              </div>
          </AnimatedCard>
        </div>
      </div>
       <div className="report-actions">
            <button data-tour-id="new-reading-btn" onClick={onNewReading} className="btn btn-primary">{t('reportNewReading', language)}</button>
            <button onClick={handleShare} className="btn btn-secondary">
              <ShareIcon style={{ width: '1.25rem', height: '1.25rem' }}/>
              {t('shareReport', language)}
            </button>
            <button onClick={onBackToHome} className="btn btn-secondary">{t('reportBackToHome', language)}</button>
        </div>
        {activeTooltip && (
            <InfoTooltip
                title={activeTooltip}
                description={traitDescriptions[activeTooltip]}
                evidence={report.personalityProfile.traits.find(t => t.name === activeTooltip)?.evidence}
                refinedByCheck={typeof personalityCheck?.computedScores[activeTooltip] === 'number'}
                language={language}
                targetElement={infoButtonRefs.current[activeTooltip]}
                onClose={() => setActiveTooltip(null)}
            />
        )}
    </div>
  );
};

export default ReportView;
