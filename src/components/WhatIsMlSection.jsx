import React from 'react';
import { Database, Network, Radar, ShieldCheck, BrainCircuit, ArrowRightLeft } from 'lucide-react';
import { WHAT_IS_ML_PILLARS } from '../data/cyberData';

const ICONS = {
  analyze: Database,
  patterns: Network,
  unusual: Radar,
  prevent: ShieldCheck,
};

const ACCENT_HEX = {
  cyan: '#00f0ff',
  blue: '#3b82f6',
  purple: '#a855f7',
  emerald: '#10b981',
};

export default function WhatIsMlSection() {
  return (
    <section id="what-is-ml" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <BrainCircuit size={14} />
            CORE CONCEPT
          </div>
          <h2 className="section-title">What Is Machine Learning in Cybersecurity?</h2>
          <p className="section-subtitle">
            Instead of relying solely on fixed human-written rules, Machine Learning learns from
            historical and live security data to recognize evolving attacks automatically.
          </p>
        </div>

        {/* 4 Pillar Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(245px, 1fr))',
            gap: '20px',
            marginBottom: '36px',
          }}
        >
          {WHAT_IS_ML_PILLARS.map((item) => {
            const Icon = ICONS[item.id];
            const color = ACCENT_HEX[item.accent];
            return (
              <article
                key={item.id}
                className="glass-card glass-card-hover"
                style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '13px',
                    display: 'grid',
                    placeItems: 'center',
                    background: `${color}18`,
                    border: `1px solid ${color}4d`,
                    boxShadow: `0 0 20px ${color}22`,
                  }}
                >
                  <Icon size={23} color={color} />
                </div>

                <h3 style={{ fontSize: '1.16rem', color: '#f8fafc' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.93rem', flex: 1 }}>
                  {item.summary}
                </p>

                <div
                  className="mono"
                  style={{
                    fontSize: '0.75rem',
                    color,
                    paddingTop: '10px',
                    borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                  }}
                >
                  {item.metric}
                </div>
              </article>
            );
          })}
        </div>

        {/* Visual Comparison Card: Static Rules vs Adaptive ML */}
        <div
          className="glass-card"
          style={{
            padding: '28px',
            borderColor: 'rgba(168, 85, 247, 0.28)',
          }}
        >
          <div className="compare-grid">
            {/* Traditional */}
            <div
              style={{
                padding: '20px',
                borderRadius: '14px',
                background: 'rgba(15, 23, 42, 0.65)',
                border: '1px solid rgba(148, 163, 184, 0.2)',
              }}
            >
              <div
                className="mono"
                style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '8px' }}
              >
                TRADITIONAL SECURITY
              </div>
              <h4 style={{ fontSize: '1.15rem', marginBottom: '12px', color: '#e2e8f0' }}>
                Static Signatures & Manual Rules
              </h4>
              <svg viewBox="0 0 280 76" style={{ width: '100%', height: '72px', marginBottom: '8px' }}>
                <rect x="6" y="18" width="76" height="40" rx="8" fill="#1e293b" stroke="#64748b" />
                <text x="44" y="42" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
                  Known Virus
                </text>
                <line x1="82" y1="38" x2="114" y2="38" stroke="#64748b" strokeWidth="2" />
                <rect x="114" y="18" width="72" height="40" rx="8" fill="#1e293b" stroke="#64748b" />
                <text x="150" y="42" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
                  IF/ELSE Rule
                </text>
                <line x1="186" y1="38" x2="212" y2="38" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 3" />
                <rect x="212" y="18" width="62" height="40" rx="8" fill="rgba(244,63,94,0.15)" stroke="#f43f5e" />
                <text x="243" y="42" textAnchor="middle" fill="#fda4af" fontSize="10" fontFamily="monospace">
                  Missed New
                </text>
              </svg>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Only blocks threats that security teams have already seen and written rules for.
              </p>
            </div>

            {/* Center Connector */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'rgba(0, 240, 255, 0.12)',
                  border: '1px solid rgba(0, 240, 255, 0.35)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <ArrowRightLeft size={18} color="#00f0ff" />
              </div>
            </div>

            {/* ML Powered */}
            <div
              style={{
                padding: '20px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, rgba(0,240,255,0.08), rgba(168,85,247,0.1))',
                border: '1px solid rgba(0, 240, 255, 0.36)',
              }}
            >
              <div
                className="mono"
                style={{ fontSize: '0.75rem', color: '#00f0ff', marginBottom: '8px' }}
              >
                MACHINE LEARNING DEFENSE
              </div>
              <h4 style={{ fontSize: '1.15rem', marginBottom: '12px', color: '#ffffff' }}>
                Self-Learning Behavioral Intelligence
              </h4>
              <svg viewBox="0 0 280 76" style={{ width: '100%', height: '72px', marginBottom: '8px' }}>
                <rect x="6" y="18" width="76" height="40" rx="8" fill="rgba(0,240,255,0.12)" stroke="#00f0ff" />
                <text x="44" y="42" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontFamily="monospace">
                  Live Signals
                </text>
                <line x1="82" y1="38" x2="112" y2="38" stroke="#00f0ff" strokeWidth="2" />
                <rect x="112" y="14" width="76" height="48" rx="10" fill="rgba(168,85,247,0.18)" stroke="#a855f7" />
                <text x="150" y="36" textAnchor="middle" fill="#f3e8ff" fontSize="10.5" fontFamily="monospace">
                  ML Model
                </text>
                <text x="150" y="50" textAnchor="middle" fill="#00f0ff" fontSize="9.5" fontFamily="monospace">
                  Adapts Live
                </text>
                <line x1="188" y1="38" x2="212" y2="38" stroke="#10b981" strokeWidth="2" />
                <rect x="212" y="18" width="62" height="40" rx="8" fill="rgba(16,185,129,0.16)" stroke="#10b981" />
                <text x="243" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="10" fontFamily="monospace">
                  Blocked!
                </text>
              </svg>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                Continuously adapts to new attacker tactics and catches unknown anomalies in real time.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .compare-grid {
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          gap: 18px;
          align-items: center;
        }
        @media (max-width: 820px) {
          .compare-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
