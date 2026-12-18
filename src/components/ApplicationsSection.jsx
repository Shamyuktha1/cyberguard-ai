import React, { useState } from 'react';
import {
  Bug,
  MailWarning,
  Network,
  CreditCard,
  ShieldBan,
  UserCheck,
  Layers,
  ChevronRight,
} from 'lucide-react';
import { ML_APPLICATIONS } from '../data/cyberData';

const APP_ICONS = {
  malware: Bug,
  phishing: MailWarning,
  intrusion: Network,
  fraud: CreditCard,
  spam: ShieldBan,
  uba: UserCheck,
};

const ACCENT_HEX = {
  cyan: '#00f0ff',
  blue: '#3b82f6',
  purple: '#a855f7',
  emerald: '#10b981',
  amber: '#f59e0b',
  rose: '#f43f5e',
};

export default function ApplicationsSection() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <section id="applications" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Layers size={14} />
            DEFENSE CAPABILITIES
          </div>
          <h2 className="section-title">Applications of Machine Learning</h2>
          <p className="section-subtitle">
            Explore how AI models protect every layer of modern digital infrastructure. Click any
            card to reveal the key signals inspected by the model.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {ML_APPLICATIONS.map((app) => {
            const Icon = APP_ICONS[app.id];
            const color = ACCENT_HEX[app.accent];
            const isSelected = selectedId === app.id;

            return (
              <button
                type="button"
                key={app.id}
                onClick={() => setSelectedId(isSelected ? null : app.id)}
                className="glass-card glass-card-hover app-card"
                style={{
                  textAlign: 'left',
                  padding: '24px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                  borderColor: isSelected ? color : undefined,
                  boxShadow: isSelected ? `0 0 28px ${color}2e` : undefined,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    className="app-icon-box"
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '14px',
                      display: 'grid',
                      placeItems: 'center',
                      background: `${color}1a`,
                      border: `1px solid ${color}4d`,
                      transition: 'transform 0.3s ease',
                    }}
                  >
                    <Icon size={24} color={color} />
                  </div>

                  <span
                    className="mono"
                    style={{
                      fontSize: '0.73rem',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      background: `${color}18`,
                      color,
                      border: `1px solid ${color}44`,
                    }}
                  >
                    {app.stat}
                  </span>
                </div>

                <div>
                  <h3 style={{ fontSize: '1.18rem', color: '#f8fafc', marginBottom: '8px' }}>
                    {app.title}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    {app.shortDesc}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '12px',
                    borderTop: '1px solid rgba(148, 163, 184, 0.14)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: isSelected ? color : '#94a3b8',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-mono)',
                  }}
                >
                  <span>{isSelected ? 'ML Features Inspected' : 'Inspect ML Signals'}</span>
                  <ChevronRight
                    size={16}
                    style={{
                      transform: isSelected ? 'rotate(90deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                    }}
                  />
                </div>

                {isSelected && (
                  <div
                    className="fade-in-up"
                    style={{
                      padding: '10px 12px',
                      borderRadius: '10px',
                      background: 'rgba(3, 6, 18, 0.72)',
                      border: `1px solid ${color}40`,
                      fontSize: '0.82rem',
                      color: '#e2e8f0',
                    }}
                  >
                    <span className="mono" style={{ color, fontWeight: 600 }}>
                      Signals:{' '}
                    </span>
                    {app.signal}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <style>{`
        .app-card:hover .app-icon-box {
          transform: scale(1.08) rotate(-3deg);
        }
      `}</style>
    </section>
  );
}
