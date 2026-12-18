import React, { useState } from 'react';
import { Landmark, Mail, Cloud, Building2, Fingerprint, Globe2 } from 'lucide-react';
import { REAL_WORLD_DOMAINS } from '../data/cyberData';

const DOMAIN_ICONS = {
  banking: Landmark,
  email: Mail,
  cloud: Cloud,
  enterprise: Building2,
  identity: Fingerprint,
};

const ACCENT_HEX = {
  cyan: '#00f0ff',
  blue: '#3b82f6',
  purple: '#a855f7',
  emerald: '#10b981',
  amber: '#f59e0b',
};

export default function RealWorldSection() {
  const [activeId, setActiveId] = useState(REAL_WORLD_DOMAINS[0].id);
  const activeDomain = REAL_WORLD_DOMAINS.find((d) => d.id === activeId) || REAL_WORLD_DOMAINS[0];
  const ActiveIcon = DOMAIN_ICONS[activeDomain.id];
  const activeColor = ACCENT_HEX[activeDomain.accent];

  return (
    <section id="real-world" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Globe2 size={14} />
            INDUSTRY ADOPTION
          </div>
          <h2 className="section-title">Real-World Applications</h2>
          <p className="section-subtitle">
            See how Machine Learning safeguards critical sectors—from global banking rails to
            cloud workloads and user identities.
          </p>
        </div>

        {/* Interactive Sector Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '26px',
          }}
        >
          {REAL_WORLD_DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id];
            const color = ACCENT_HEX[domain.accent];
            const isActive = domain.id === activeId;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => setActiveId(domain.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '10px 16px',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-display)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  color: isActive ? '#ffffff' : '#94a3b8',
                  background: isActive ? `${color}22` : 'rgba(15, 23, 42, 0.65)',
                  border: isActive ? `1px solid ${color}` : '1px solid rgba(96, 165, 250, 0.18)',
                  boxShadow: isActive ? `0 0 22px ${color}2a` : 'none',
                  transition: 'all 0.2s ease',
                }}
              >
                <Icon size={17} color={isActive ? color : '#94a3b8'} />
                {domain.title}
              </button>
            );
          })}
        </div>

        {/* Featured Active Domain Spotlight */}
        <div
          key={activeDomain.id}
          className="glass-card fade-in-up"
          style={{
            padding: '28px',
            marginBottom: '24px',
            borderColor: `${activeColor}55`,
          }}
        >
          <div className="spotlight-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    display: 'grid',
                    placeItems: 'center',
                    background: `${activeColor}20`,
                    border: `1px solid ${activeColor}66`,
                  }}
                >
                  <ActiveIcon size={24} color={activeColor} />
                </div>
                <div>
                  <div className="mono" style={{ fontSize: '0.74rem', color: activeColor }}>
                    SECTOR SPOTLIGHT
                  </div>
                  <h3 style={{ fontSize: '1.4rem', color: '#fff' }}>{activeDomain.title}</h3>
                </div>
              </div>

              <div style={{ display: 'grid', gap: '12px' }}>
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: 'rgba(244, 63, 94, 0.08)',
                    border: '1px solid rgba(244, 63, 94, 0.25)',
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.72rem', color: '#fda4af', marginBottom: '3px' }}>
                    THREAT CHALLENGE
                  </div>
                  <p style={{ fontSize: '0.91rem', color: '#e2e8f0' }}>{activeDomain.challenge}</p>
                </div>

                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: 'rgba(0, 240, 255, 0.08)',
                    border: `1px solid ${activeColor}40`,
                  }}
                >
                  <div className="mono" style={{ fontSize: '0.72rem', color: activeColor, marginBottom: '3px' }}>
                    HOW MACHINE LEARNING HELPS
                  </div>
                  <p style={{ fontSize: '0.91rem', color: '#f8fafc' }}>{activeDomain.solution}</p>
                </div>
              </div>
            </div>

            <div
              style={{
                padding: '24px',
                borderRadius: '16px',
                background: 'rgba(3, 6, 18, 0.78)',
                border: `1px solid ${activeColor}40`,
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <div className="mono" style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                {activeDomain.metricLabel.toUpperCase()}
              </div>
              <div
                className="mono"
                style={{
                  fontSize: 'clamp(2.2rem, 4vw, 3.1rem)',
                  fontWeight: 700,
                  color: activeColor,
                  textShadow: `0 0 24px ${activeColor}55`,
                }}
              >
                {activeDomain.metricValue}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Typical enterprise benchmark with ML-driven monitoring
              </div>
            </div>
          </div>
        </div>

        {/* All 5 Compact Summary Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))',
            gap: '16px',
          }}
        >
          {REAL_WORLD_DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id];
            const color = ACCENT_HEX[domain.accent];
            const isSelected = domain.id === activeId;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => setActiveId(domain.id)}
                className="glass-card glass-card-hover"
                style={{
                  textAlign: 'left',
                  padding: '18px',
                  cursor: 'pointer',
                  borderColor: isSelected ? color : undefined,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Icon size={20} color={color} />
                  <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color }}>
                    {domain.metricValue}
                  </span>
                </div>
                <div style={{ fontWeight: 600, fontSize: '1rem', color: '#f8fafc' }}>{domain.title}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {domain.metricLabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        .spotlight-grid {
          display: grid;
          grid-template-columns: 1.5fr 0.8fr;
          gap: 24px;
          align-items: stretch;
        }
        @media (max-width: 820px) {
          .spotlight-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
