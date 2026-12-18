import React from 'react';
import { Cpu } from 'lucide-react';
import { ML_TECHNIQUES } from '../data/cyberData';

const ACCENT_HEX = {
  cyan: '#00f0ff',
  blue: '#3b82f6',
  purple: '#a855f7',
  emerald: '#10b981',
};

function TechniqueMiniVisual({ id, color }) {
  if (id === 'supervised') {
    return (
      <svg viewBox="0 0 220 76" style={{ width: '100%', height: '72px' }}>
        <line x1="20" y1="64" x2="200" y2="12" stroke={color} strokeWidth="2" strokeDasharray="5 4" />
        {[
          [38, 22], [58, 30], [75, 18], [92, 26],
        ].map(([x, y], i) => (
          <circle key={`s-${i}`} cx={x} cy={y} r="5" fill="#10b981" />
        ))}
        {[
          [134, 52], [156, 46], [176, 58], [148, 62],
        ].map(([x, y], i) => (
          <rect key={`t-${i}`} x={x - 4} y={y - 4} width="8" height="8" rx="2" fill="#f43f5e" />
        ))}
        <text x="16" y="14" fill="#6ee7b7" fontSize="9" fontFamily="monospace">Safe</text>
        <text x="172" y="71" fill="#fda4af" fontSize="9" fontFamily="monospace">Threat</text>
      </svg>
    );
  }
  if (id === 'unsupervised') {
    return (
      <svg viewBox="0 0 220 76" style={{ width: '100%', height: '72px' }}>
        <circle cx="64" cy="38" r="24" fill={`${color}18`} stroke={color} strokeDasharray="4 3" />
        <circle cx="156" cy="40" r="22" fill="rgba(168,85,247,0.16)" stroke="#a855f7" strokeDasharray="4 3" />
        {[
          [55, 32], [68, 44], [74, 30], [56, 48],
        ].map(([x, y], i) => (
          <circle key={`c1-${i}`} cx={x} cy={y} r="3.5" fill={color} />
        ))}
        {[
          [148, 34], [162, 42], [154, 49], [166, 33],
        ].map(([x, y], i) => (
          <circle key={`c2-${i}`} cx={x} cy={y} r="3.5" fill="#c084fc" />
        ))}
        <circle cx="112" cy="18" r="4.5" fill="#f59e0b" />
        <text x="95" y="11" fill="#fcd34d" fontSize="8.5" fontFamily="monospace">Outlier</text>
      </svg>
    );
  }
  if (id === 'deep-learning') {
    return (
      <svg viewBox="0 0 220 76" style={{ width: '100%', height: '72px' }}>
        {[20, 40, 60].map((y1, i) =>
          [16, 38, 60].map((y2, j) => (
            <line
              key={`l1-${i}-${j}`}
              x1="44"
              y1={y1}
              x2="110"
              y2={y2}
              stroke="rgba(168,85,247,0.35)"
              strokeWidth="1.2"
            />
          ))
        )}
        {[16, 38, 60].map((y2, i) =>
          [26, 52].map((y3, j) => (
            <line
              key={`l2-${i}-${j}`}
              x1="110"
              y1={y2}
              x2="176"
              y2={y3}
              stroke="rgba(0,240,255,0.4)"
              strokeWidth="1.2"
            />
          ))
        )}
        {[20, 40, 60].map((y, i) => (
          <circle key={`n1-${i}`} cx="44" cy={y} r="4.5" fill="#3b82f6" />
        ))}
        {[16, 38, 60].map((y, i) => (
          <circle key={`n2-${i}`} cx="110" cy={y} r="5" fill={color} />
        ))}
        {[26, 52].map((y, i) => (
          <circle key={`n3-${i}`} cx="176" cy={y} r="5" fill="#00f0ff" />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 76" style={{ width: '100%', height: '72px' }}>
      <path
        d="M 12 50 Q 45 48, 70 46 T 118 47 L 136 14 L 152 48 Q 180 50, 208 48"
        fill="none"
        stroke={color}
        strokeWidth="2.4"
      />
      <line x1="12" y1="32" x2="208" y2="32" stroke="#f59e0b" strokeDasharray="4 4" strokeWidth="1.2" />
      <circle cx="136" cy="14" r="5" fill="#f43f5e" />
      <text x="145" y="17" fill="#fda4af" fontSize="9" fontFamily="monospace">Anomaly!</text>
    </svg>
  );
}

export default function TechniquesSection() {
  return (
    <section id="techniques" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Cpu size={14} />
            ALGORITHMIC FOUNDATIONS
          </div>
          <h2 className="section-title">Machine Learning Techniques</h2>
          <p className="section-subtitle">
            Security platforms combine four core Machine Learning approaches to handle known
            threats, unknown attacks, and complex behavioral data.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '20px',
          }}
        >
          {ML_TECHNIQUES.map((tech) => {
            const color = ACCENT_HEX[tech.accent];
            return (
              <article
                key={tech.id}
                className="glass-card glass-card-hover"
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>{tech.title}</h3>
                  <span
                    className="mono"
                    style={{
                      fontSize: '0.7rem',
                      padding: '4px 9px',
                      borderRadius: '999px',
                      background: `${color}18`,
                      color,
                      border: `1px solid ${color}45`,
                    }}
                  >
                    {tech.tag}
                  </span>
                </div>

                <div
                  style={{
                    borderRadius: '12px',
                    background: 'rgba(3, 6, 18, 0.72)',
                    border: '1px solid rgba(96, 165, 250, 0.14)',
                    padding: '8px',
                  }}
                >
                  <TechniqueMiniVisual id={tech.id} color={color} />
                </div>

                <p style={{ fontSize: '0.91rem', color: 'var(--text-secondary)' }}>
                  {tech.summary}
                </p>

                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: 'rgba(15, 23, 42, 0.65)',
                    borderLeft: `3px solid ${color}`,
                    fontSize: '0.84rem',
                    color: '#e2e8f0',
                  }}
                >
                  <strong style={{ color }}>Example: </strong>
                  {tech.example}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: 'auto' }}>
                  {tech.algorithms.map((alg) => (
                    <span
                      key={alg}
                      className="mono"
                      style={{
                        fontSize: '0.72rem',
                        padding: '4px 8px',
                        borderRadius: '7px',
                        background: 'rgba(3, 6, 18, 0.85)',
                        border: '1px solid rgba(148, 163, 184, 0.2)',
                        color: '#cbd5e1',
                      }}
                    >
                      {alg}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
