import React from 'react';
import { CheckCircle2, AlertTriangle, Scale } from 'lucide-react';
import { BENEFITS_LIST, CHALLENGES_LIST } from '../data/cyberData';

export default function BenefitsChallengesSection() {
  return (
    <section id="benefits-challenges" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Scale size={14} />
            IMPACT & LIMITATIONS
          </div>
          <h2 className="section-title">Benefits and Challenges</h2>
          <p className="section-subtitle">
            Machine Learning supercharges cyber defense speed and accuracy, while introducing new
            engineering and privacy considerations teams must manage responsibly.
          </p>
        </div>

        <div className="bc-grid">
          {/* Benefits Card */}
          <div
            className="glass-card"
            style={{
              padding: '28px',
              borderColor: 'rgba(16, 185, 129, 0.3)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '11px',
                  display: 'grid',
                  placeItems: 'center',
                  background: 'rgba(16, 185, 129, 0.16)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                }}
              >
                <CheckCircle2 size={21} color="#10b981" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>Key Benefits</h3>
                <span className="mono" style={{ fontSize: '0.75rem', color: '#10b981' }}>
                  DEFENSE ADVANTAGES
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
              {BENEFITS_LIST.map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '12px',
                    background: 'rgba(4, 10, 26, 0.72)',
                    border: '1px solid rgba(16, 185, 129, 0.18)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '6px',
                    }}
                  >
                    <h4 style={{ fontSize: '1.02rem', color: '#f8fafc' }}>{item.title}</h4>
                    <span className="mono" style={{ fontSize: '0.76rem', color: '#10b981', fontWeight: 600 }}>
                      {item.impact}% impact
                    </span>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                    {item.desc}
                  </p>
                  <div
                    style={{
                      height: '6px',
                      borderRadius: '999px',
                      background: 'rgba(148, 163, 184, 0.14)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${item.impact}%`,
                        height: '100%',
                        borderRadius: '999px',
                        background: 'linear-gradient(90deg, #00f0ff, #10b981)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Challenges Card */}
          <div
            className="glass-card"
            style={{
              padding: '28px',
              borderColor: 'rgba(245, 158, 11, 0.3)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '22px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '11px',
                  display: 'grid',
                  placeItems: 'center',
                  background: 'rgba(245, 158, 11, 0.16)',
                  border: '1px solid rgba(245, 158, 11, 0.4)',
                }}
              >
                <AlertTriangle size={21} color="#f59e0b" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>Core Challenges</h3>
                <span className="mono" style={{ fontSize: '0.75rem', color: '#f59e0b' }}>
                  RISK CONSIDERATIONS
                </span>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
              {CHALLENGES_LIST.map((item) => (
                <div
                  key={item.title}
                  style={{
                    padding: '14px 16px',
                    borderRadius: '12px',
                    background: 'rgba(4, 10, 26, 0.72)',
                    border: '1px solid rgba(245, 158, 11, 0.18)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '6px',
                    }}
                  >
                    <h4 style={{ fontSize: '1.02rem', color: '#f8fafc' }}>{item.title}</h4>
                    <span className="mono" style={{ fontSize: '0.76rem', color: '#f59e0b', fontWeight: 600 }}>
                      {item.severity}% priority
                    </span>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '10px' }}>
                    {item.desc}
                  </p>
                  <div
                    style={{
                      height: '6px',
                      borderRadius: '999px',
                      background: 'rgba(148, 163, 184, 0.14)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${item.severity}%`,
                        height: '100%',
                        borderRadius: '999px',
                        background: 'linear-gradient(90deg, #f59e0b, #f43f5e)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .bc-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          align-items: start;
        }
        @media (max-width: 880px) {
          .bc-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
