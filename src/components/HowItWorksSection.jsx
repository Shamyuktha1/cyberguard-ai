import React, { useState, useEffect } from 'react';
import {
  Radio,
  SlidersHorizontal,
  GitBranch,
  AlertTriangle,
  ShieldCheck,
  Play,
  Pause,
  Workflow,
} from 'lucide-react';
import { PIPELINE_STEPS } from '../data/cyberData';

const STEP_ICONS = [Radio, SlidersHorizontal, GitBranch, AlertTriangle, ShieldCheck];

export default function HowItWorksSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PIPELINE_STEPS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [autoPlay]);

  const current = PIPELINE_STEPS[activeIdx];

  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Workflow size={14} />
            5-STAGE PIPELINE
          </div>
          <h2 className="section-title">How Does It Work?</h2>
          <p className="section-subtitle">
            Follow how raw security telemetry transforms into an automated defense decision in
            milliseconds. Click any stage to inspect the data flow.
          </p>
        </div>

        {/* Auto-play Controls */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '28px' }}>
          <button
            type="button"
            onClick={() => setAutoPlay((p) => !p)}
            className="btn-secondary"
            style={{ padding: '8px 18px', fontSize: '0.84rem' }}
          >
            {autoPlay ? <Pause size={15} color="#00f0ff" /> : <Play size={15} color="#00f0ff" />}
            {autoPlay ? 'Auto-Animating Pipeline' : 'Animation Paused (Click to Resume)'}
          </button>
        </div>

        {/* Step Nodes */}
        <div className="pipeline-track">
          {PIPELINE_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            const isActive = idx === activeIdx;
            const isPassed = idx < activeIdx;

            return (
              <React.Fragment key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveIdx(idx);
                    setAutoPlay(false);
                  }}
                  className="glass-card"
                  style={{
                    textAlign: 'left',
                    padding: '18px',
                    cursor: 'pointer',
                    borderColor: isActive
                      ? item.accent
                      : isPassed
                      ? 'rgba(0, 240, 255, 0.35)'
                      : 'rgba(96, 165, 250, 0.16)',
                    boxShadow: isActive ? `0 0 28px ${item.accent}35` : undefined,
                    transform: isActive ? 'translateY(-6px)' : 'none',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '12px',
                    }}
                  >
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '11px',
                        display: 'grid',
                        placeItems: 'center',
                        background: `${item.accent}20`,
                        border: `1px solid ${item.accent}66`,
                      }}
                    >
                      <Icon size={20} color={item.accent} />
                    </div>
                    <span
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: isActive ? item.accent : 'var(--text-muted)',
                      }}
                    >
                      0{item.step}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.03rem', color: '#f8fafc', marginBottom: '6px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                    {item.shortDesc}
                  </p>

                  {isActive && (
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '3px',
                        background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)`,
                      }}
                    />
                  )}
                </button>
              </React.Fragment>
            );
          })}
        </div>

        {/* Active Stage Inspector */}
        <div
          key={current.id}
          className="glass-card fade-in-up"
          style={{
            marginTop: '24px',
            padding: '26px',
            borderColor: `${current.accent}55`,
          }}
        >
          <div className="stage-detail-grid">
            <div>
              <div
                className="mono"
                style={{
                  fontSize: '0.76rem',
                  color: current.accent,
                  marginBottom: '6px',
                  fontWeight: 600,
                }}
              >
                STAGE 0{current.step} // {current.title.toUpperCase()}
              </div>
              <h3 style={{ fontSize: '1.35rem', color: '#fff', marginBottom: '10px' }}>
                {current.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                {current.detail}
              </p>
            </div>

            <div
              style={{
                background: 'rgba(3, 6, 18, 0.85)',
                border: `1px solid ${current.accent}3a`,
                borderRadius: '12px',
                padding: '16px',
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  marginBottom: '8px',
                }}
              >
                LIVE STAGE TELEMETRY SNAPSHOT
              </div>
              <pre
                className="mono"
                style={{
                  fontSize: '0.8rem',
                  color: '#e2e8f0',
                  overflowX: 'auto',
                  lineHeight: 1.55,
                }}
              >
                {JSON.stringify(current.samplePayload, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .pipeline-track {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 14px;
        }
        .stage-detail-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 24px;
          align-items: center;
        }
        @media (max-width: 1024px) {
          .pipeline-track {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 720px) {
          .pipeline-track {
            grid-template-columns: 1fr;
          }
          .stage-detail-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
