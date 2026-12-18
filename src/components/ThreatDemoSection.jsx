import React, { useState } from 'react';
import {
  Terminal,
  AlertCircle,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  ScanSearch,
  CheckCircle2,
  Info,
  RotateCcw,
} from 'lucide-react';
import { SAMPLE_ACTIVITIES, analyzeSimulatedActivity } from '../utils/threatSimulator';

const RISK_STYLES = {
  emerald: {
    hex: '#10b981',
    bg: 'rgba(16, 185, 129, 0.14)',
    border: 'rgba(16, 185, 129, 0.45)',
  },
  amber: {
    hex: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.14)',
    border: 'rgba(245, 158, 11, 0.45)',
  },
  rose: {
    hex: '#f43f5e',
    bg: 'rgba(244, 63, 94, 0.15)',
    border: 'rgba(244, 63, 94, 0.5)',
  },
};

export default function ThreatDemoSection() {
  const [selectedPreset, setSelectedPreset] = useState(SAMPLE_ACTIVITIES[1].id);
  const [formState, setFormState] = useState(SAMPLE_ACTIVITIES[1].params);
  const [result, setResult] = useState(() => analyzeSimulatedActivity(SAMPLE_ACTIVITIES[1].params));
  const [scanning, setScanning] = useState(false);
  const [history, setHistory] = useState([]);

  const runAnalysis = (paramsToAnalyze) => {
    setScanning(true);
    setTimeout(() => {
      const nextResult = analyzeSimulatedActivity(paramsToAnalyze);
      setResult(nextResult);
      setScanning(false);
      setHistory((prev) => [
        {
          id: Date.now(),
          summary: paramsToAnalyze.activityText.slice(0, 62) + (paramsToAnalyze.activityText.length > 62 ? '...' : ''),
          ...nextResult,
        },
        ...prev.slice(0, 3),
      ]);
    }, 420);
  };

  const handlePresetSelect = (preset) => {
    setSelectedPreset(preset.id);
    setFormState(preset.params);
    runAnalysis(preset.params);
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    setSelectedPreset('custom');
    runAnalysis(formState);
  };

  const handleReset = () => {
    handlePresetSelect(SAMPLE_ACTIVITIES[0]);
  };

  const riskTheme = RISK_STYLES[result.riskColor] || RISK_STYLES.emerald;
  const circumference = 2 * Math.PI * 42;
  const strokeDashoffset = circumference - (result.riskScore / 100) * circumference;

  return (
    <section id="demo" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Terminal size={14} />
            INTERACTIVE SIMULATION
          </div>
          <h2 className="section-title">Interactive Threat Detection Demo</h2>
          <p className="section-subtitle">
            Select a sample security event or customize activity parameters below to see how an
            ML-inspired scoring pipeline classifies risk and recommends containment actions.
          </p>
        </div>

        {/* Mandatory Educational Simulation Notice */}
        <div
          style={{
            marginBottom: '24px',
            padding: '12px 18px',
            borderRadius: '12px',
            background: 'rgba(59, 130, 246, 0.1)',
            border: '1px solid rgba(0, 240, 255, 0.32)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <Info size={18} color="#00f0ff" style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '0.9rem', color: '#e2e8f0' }}>
            <strong style={{ color: '#00f0ff' }}>Educational Simulation Mode:</strong> This
            interactive demo uses deterministic rule-based logic to illustrate how ML security
            models score behaviors—it is <strong>not</strong> a live network or device security
            scanner.
          </span>
        </div>

        <div className="demo-grid">
          {/* Left Column: Controls & Sample Activity Selector */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '16px',
              }}
            >
              <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>1. Choose or Enter Activity</h3>
              <button
                type="button"
                onClick={handleReset}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  background: 'transparent',
                  border: 'none',
                  color: '#94a3b8',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                }}
              >
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            {/* 4 Required Sample Activity Presets */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '10px',
                marginBottom: '20px',
              }}
            >
              {SAMPLE_ACTIVITIES.map((preset) => {
                const active = selectedPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handlePresetSelect(preset)}
                    style={{
                      textAlign: 'left',
                      padding: '12px',
                      borderRadius: '11px',
                      cursor: 'pointer',
                      background: active
                        ? 'rgba(0, 240, 255, 0.14)'
                        : 'rgba(15, 23, 42, 0.68)',
                      border: active
                        ? '1px solid #00f0ff'
                        : '1px solid rgba(96, 165, 250, 0.2)',
                      color: '#f8fafc',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: '4px' }}>
                      {preset.label}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      {preset.description}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom Activity Form */}
            <form onSubmit={handleCustomSubmit} style={{ display: 'grid', gap: '14px' }}>
              <div>
                <label
                  htmlFor="activity-input"
                  style={{
                    display: 'block',
                    fontSize: '0.82rem',
                    color: '#cbd5e1',
                    marginBottom: '6px',
                    fontWeight: 500,
                  }}
                >
                  Activity Event Description (Editable)
                </label>
                <textarea
                  id="activity-input"
                  rows={2}
                  value={formState.activityText}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, activityText: e.target.value }))
                  }
                  placeholder="Describe a simulated login, IP access, or data transfer..."
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: 'rgba(3, 6, 18, 0.85)',
                    border: '1px solid rgba(96, 165, 250, 0.28)',
                    color: '#f1f5f9',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.82rem',
                    resize: 'vertical',
                  }}
                />
              </div>

              <div className="demo-inputs-row">
                <div>
                  <label
                    htmlFor="failed-attempts"
                    style={{ display: 'block', fontSize: '0.78rem', color: '#94a3b8', marginBottom: '4px' }}
                  >
                    Failed Logins: <strong style={{ color: '#00f0ff' }}>{formState.failedAttempts}</strong>
                  </label>
                  <input
                    id="failed-attempts"
                    type="range"
                    min="0"
                    max="20"
                    value={formState.failedAttempts}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, failedAttempts: Number(e.target.value) }))
                    }
                    style={{ width: '100%', accentColor: '#00f0ff' }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="transfer-mb"
                    style={{ display: 'block', fontSize: '0.78rem', color: '#94a3b8', marginBottom: '4px' }}
                  >
                    Data Transfer (MB):{' '}
                    <strong style={{ color: '#a855f7' }}>
                      {Number(formState.dataTransferMb).toLocaleString()}
                    </strong>
                  </label>
                  <input
                    id="transfer-mb"
                    type="range"
                    min="1"
                    max="6000"
                    step="50"
                    value={formState.dataTransferMb}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, dataTransferMb: Number(e.target.value) }))
                    }
                    style={{ width: '100%', accentColor: '#a855f7' }}
                  />
                </div>
              </div>

              <div className="demo-inputs-row">
                <div>
                  <label
                    htmlFor="ip-reputation"
                    style={{ display: 'block', fontSize: '0.78rem', color: '#94a3b8', marginBottom: '4px' }}
                  >
                    Source IP Reputation
                  </label>
                  <select
                    id="ip-reputation"
                    value={formState.ipReputation}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, ipReputation: e.target.value }))
                    }
                    style={{
                      width: '100%',
                      padding: '9px 10px',
                      borderRadius: '9px',
                      background: 'rgba(3, 6, 18, 0.9)',
                      border: '1px solid rgba(96, 165, 250, 0.28)',
                      color: '#f1f5f9',
                      fontSize: '0.84rem',
                    }}
                  >
                    <option value="trusted">Trusted Corporate IP</option>
                    <option value="unknown">Unknown External IP</option>
                    <option value="suspicious">Suspicious Proxy / VPN</option>
                    <option value="malicious">Known Malicious / Tor Exit</option>
                  </select>
                </div>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 12px',
                    borderRadius: '9px',
                    background: 'rgba(3, 6, 18, 0.72)',
                    border: '1px solid rgba(96, 165, 250, 0.2)',
                    cursor: 'pointer',
                    alignSelf: 'end',
                    fontSize: '0.84rem',
                    color: '#e2e8f0',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={formState.unusualHour}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, unusualHour: e.target.checked }))
                    }
                    style={{ accentColor: '#00f0ff', width: '16px', height: '16px' }}
                  />
                  Off-Hours Access (2 AM)
                </label>
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '4px' }}>
                <ScanSearch size={18} />
                {scanning ? 'Analyzing Behavioral Signals...' : 'Analyze Simulated Activity'}
              </button>
            </form>
          </div>

          {/* Right Column: Simulated Analysis Output */}
          <div
            className="glass-card"
            style={{
              padding: '24px',
              borderColor: riskTheme.border,
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
              <h3 style={{ fontSize: '1.15rem', color: '#fff' }}>2. Simulation Detection Output</h3>
              <span
                className="mono"
                style={{
                  fontSize: '0.72rem',
                  padding: '4px 10px',
                  borderRadius: '999px',
                  background: riskTheme.bg,
                  color: riskTheme.hex,
                  border: `1px solid ${riskTheme.border}`,
                  fontWeight: 700,
                }}
              >
                SIMULATION RESULT • {result.analyzedAt}
              </span>
            </div>

            {scanning ? (
              <div
                style={{
                  minHeight: '280px',
                  display: 'grid',
                  placeItems: 'center',
                  textAlign: 'center',
                  gap: '12px',
                }}
              >
                <Sparkles size={34} color="#00f0ff" style={{ animation: 'pulseGlow 1s infinite' }} />
                <div className="mono" style={{ color: '#00f0ff', fontSize: '0.9rem' }}>
                  Computing feature vectors & anomaly score...
                </div>
              </div>
            ) : (
              <div className="fade-in-up" style={{ display: 'grid', gap: '16px' }}>
                {/* Top Summary: Radial Gauge + Classification */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '20px',
                    flexWrap: 'wrap',
                    padding: '16px',
                    borderRadius: '14px',
                    background: 'rgba(3, 6, 18, 0.78)',
                    border: `1px solid ${riskTheme.border}`,
                  }}
                >
                  {/* Radial Risk Score Gauge */}
                  <div style={{ position: 'relative', width: '98px', height: '98px', flexShrink: 0 }}>
                    <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke="rgba(148, 163, 184, 0.16)"
                        strokeWidth="8"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        fill="none"
                        stroke={riskTheme.hex}
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        style={{ transition: 'stroke-dashoffset 0.5s ease' }}
                      />
                    </svg>
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'grid',
                        placeItems: 'center',
                        textAlign: 'center',
                      }}
                    >
                      <div>
                        <div className="mono" style={{ fontSize: '1.3rem', fontWeight: 700, color: '#fff' }}>
                          {result.riskScore}
                        </div>
                        <div className="mono" style={{ fontSize: '0.62rem', color: '#94a3b8' }}>
                          RISK / 100
                        </div>
                      </div>
                    </div>
                  </div>

                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      {result.riskColor === 'emerald' ? (
                        <ShieldCheck size={20} color={riskTheme.hex} />
                      ) : result.riskColor === 'amber' ? (
                        <AlertCircle size={20} color={riskTheme.hex} />
                      ) : (
                        <ShieldAlert size={20} color={riskTheme.hex} />
                      )}
                      <span
                        className="mono"
                        style={{ fontSize: '0.8rem', fontWeight: 700, color: riskTheme.hex }}
                      >
                        RISK LEVEL: {result.riskLevel.toUpperCase()}
                      </span>
                    </div>

                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Threat Classification</div>
                    <div style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>
                      {result.classification}
                    </div>
                  </div>
                </div>

                {/* Explanation */}
                <div
                  style={{
                    padding: '14px 16px',
                    borderRadius: '12px',
                    background: 'rgba(15, 23, 42, 0.6)',
                    border: '1px solid rgba(96, 165, 250, 0.16)',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.75rem', color: '#00f0ff', marginBottom: '5px' }}>
                    EXPLANATION
                  </div>
                  <p style={{ fontSize: '0.91rem', color: '#e2e8f0', marginBottom: '10px' }}>
                    {result.explanation}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {result.signals.map((sig, i) => (
                      <span
                        key={i}
                        className="mono"
                        style={{
                          fontSize: '0.72rem',
                          padding: '4px 8px',
                          borderRadius: '6px',
                          background: 'rgba(3, 6, 18, 0.8)',
                          border: '1px solid rgba(148, 163, 184, 0.22)',
                          color: '#cbd5e1',
                        }}
                      >
                        • {sig}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommended Action */}
                <div
                  style={{
                    padding: '14px 16px',
                    borderRadius: '12px',
                    background: riskTheme.bg,
                    border: `1px solid ${riskTheme.border}`,
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      fontSize: '0.75rem',
                      color: riskTheme.hex,
                      marginBottom: '5px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontWeight: 700,
                    }}
                  >
                    <CheckCircle2 size={15} />
                    RECOMMENDED SECURITY ACTION
                  </div>
                  <p style={{ fontSize: '0.91rem', color: '#f8fafc' }}>{result.recommendedAction}</p>
                </div>
              </div>
            )}

            {/* Recent Simulated Checks */}
            {history.length > 0 && (
              <div style={{ borderTop: '1px solid rgba(148, 163, 184, 0.14)', paddingTop: '12px' }}>
                <div className="mono" style={{ fontSize: '0.72rem', color: '#94a3b8', marginBottom: '8px' }}>
                  RECENT SIMULATED TESTS
                </div>
                <div style={{ display: 'grid', gap: '6px' }}>
                  {history.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '10px',
                        fontSize: '0.78rem',
                        padding: '6px 10px',
                        borderRadius: '8px',
                        background: 'rgba(3, 6, 18, 0.55)',
                      }}
                    >
                      <span style={{ color: '#cbd5e1', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.summary}
                      </span>
                      <span
                        className="mono"
                        style={{
                          color: RISK_STYLES[item.riskColor]?.hex || '#00f0ff',
                          flexShrink: 0,
                          fontWeight: 600,
                        }}
                      >
                        {item.riskLevel} ({item.riskScore})
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .demo-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          align-items: start;
        }
        .demo-inputs-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }
        @media (max-width: 960px) {
          .demo-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 520px) {
          .demo-inputs-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
