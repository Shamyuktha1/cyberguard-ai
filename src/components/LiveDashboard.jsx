import React, { useState, useEffect } from 'react';
import { Activity, ShieldAlert, Cpu, Zap, Play, Pause } from 'lucide-react';

const INITIAL_SERIES = [22, 28, 25, 42, 34, 68, 48, 31, 39, 76, 44, 29];
const FEED_EVENTS = [
  { tag: 'BLOCKED', text: 'Credential stuffing burst quarantined (IP 185.220.101.4)', color: '#f43f5e' },
  { tag: 'VERIFIED', text: 'Zero-trust OAuth session validated (Confidence 99.6%)', color: '#10b981' },
  { tag: 'FLAGGED', text: 'Anomalous outbound transfer spike isolated (Port 443)', color: '#f59e0b' },
  { tag: 'MITIGATED', text: 'Polymorphic malware signature neutralized in 14ms', color: '#00f0ff' },
  { tag: 'SCANNED', text: '14,820 email headers inspected via NLP phishing filter', color: '#a855f7' },
];

export default function LiveDashboard() {
  const [series, setSeries] = useState(INITIAL_SERIES);
  const [packetsAnalyzed, setPacketsAnalyzed] = useState(148920);
  const [threatsBlocked, setThreatsBlocked] = useState(1284);
  const [feedIndex, setFeedIndex] = useState(0);
  const [isLive, setIsLive] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => {
    if (!isLive) return;
    const timer = setInterval(() => {
      setSeries((prev) => {
        const nextVal = Math.round(18 + Math.random() * 68);
        return [...prev.slice(1), nextVal];
      });
      setPacketsAnalyzed((p) => p + Math.floor(320 + Math.random() * 680));
      setThreatsBlocked((t) => (Math.random() > 0.45 ? t + 1 : t));
      setFeedIndex((i) => (i + 1) % FEED_EVENTS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [isLive]);

  const width = 520;
  const height = 148;
  const padX = 12;
  const padY = 16;

  const points = series.map((val, idx) => {
    const x = padX + (idx / (series.length - 1)) * (width - padX * 2);
    const y = height - padY - (val / 100) * (height - padY * 2);
    return { x, y, val };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height - padY} L ${points[0].x.toFixed(1)} ${height - padY} Z`;

  const currentFeed = FEED_EVENTS[feedIndex];

  return (
    <div
      className="glass-card"
      style={{
        marginTop: '48px',
        padding: '24px',
        borderColor: 'rgba(0, 240, 255, 0.28)',
      }}
    >
      {/* Top Status Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '20px',
          paddingBottom: '14px',
          borderBottom: '1px solid rgba(96, 165, 250, 0.14)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: isLive ? '#10b981' : '#f59e0b',
              boxShadow: isLive ? '0 0 12px #10b981' : '0 0 12px #f59e0b',
            }}
          />
          <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 600, color: '#e2e8f0' }}>
            CYBERGUARD TELEMETRY STREAM // SIMULATED LIVE SOC VIEW
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsLive((prev) => !prev)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            borderRadius: '8px',
            background: 'rgba(15, 23, 42, 0.8)',
            border: '1px solid rgba(0, 240, 255, 0.3)',
            color: '#00f0ff',
            fontSize: '0.78rem',
            fontFamily: 'var(--font-mono)',
            cursor: 'pointer',
          }}
        >
          {isLive ? <Pause size={13} /> : <Play size={13} />}
          {isLive ? 'Live Stream' : 'Paused'}
        </button>
      </div>

      {/* KPI Grid + Animated Chart */}
      <div className="live-dash-grid">
        {/* 4 Compact Stat Tiles */}
        <div className="live-kpi-grid">
          <div className="kpi-tile">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="kpi-label">Events Analyzed</span>
              <Activity size={16} color="#00f0ff" />
            </div>
            <div className="kpi-value mono">{packetsAnalyzed.toLocaleString()}</div>
            <div className="kpi-sub" style={{ color: '#00f0ff' }}>+480/sec stream</div>
          </div>

          <div className="kpi-tile">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="kpi-label">Threats Blocked</span>
              <ShieldAlert size={16} color="#f43f5e" />
            </div>
            <div className="kpi-value mono">{threatsBlocked.toLocaleString()}</div>
            <div className="kpi-sub" style={{ color: '#10b981' }}>100% auto-contained</div>
          </div>

          <div className="kpi-tile">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="kpi-label">Model Accuracy</span>
              <Cpu size={16} color="#a855f7" />
            </div>
            <div className="kpi-value mono">99.4%</div>
            <div className="kpi-sub" style={{ color: '#c084fc' }}>Ensemble classifier</div>
          </div>

          <div className="kpi-tile">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="kpi-label">Avg Detection</span>
              <Zap size={16} color="#3b82f6" />
            </div>
            <div className="kpi-value mono">12 ms</div>
            <div className="kpi-sub" style={{ color: '#60a5fa' }}>Sub-second response</div>
          </div>
        </div>

        {/* Real-time Anomaly Wave Graph */}
        <div
          style={{
            background: 'rgba(4, 9, 24, 0.72)',
            border: '1px solid rgba(59, 130, 246, 0.2)',
            borderRadius: '14px',
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#e2e8f0' }}>
              Network Anomaly Score Index
            </span>
            <span className="mono" style={{ fontSize: '0.76rem', color: '#00f0ff' }}>
              {hoveredIdx !== null
                ? `Sample #${hoveredIdx + 1}: ${series[hoveredIdx]}% risk`
                : `Current: ${series[series.length - 1]}%`}
            </span>
          </div>

          <svg viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '138px' }}>
            <defs>
              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#00f0ff" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>

            {/* Horizontal Threshold Grid */}
            {[0.25, 0.5, 0.75].map((ratio) => {
              const y = height - padY - ratio * (height - padY * 2);
              return (
                <line
                  key={ratio}
                  x1={padX}
                  y1={y}
                  x2={width - padX}
                  y2={y}
                  stroke="rgba(148, 163, 184, 0.14)"
                  strokeDasharray="4 4"
                />
              );
            })}

            <path d={areaPath} fill="url(#areaGrad)" />
            <path
              d={linePath}
              fill="none"
              stroke="url(#lineStroke)"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {points.map((pt, idx) => (
              <g
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={hoveredIdx === idx ? 6 : 3.5}
                  fill={pt.val > 65 ? '#f43f5e' : '#00f0ff'}
                  stroke="#030612"
                  strokeWidth="1.5"
                />
              </g>
            ))}
          </svg>

          {/* Live Event Ticker */}
          <div
            style={{
              marginTop: '10px',
              padding: '8px 12px',
              borderRadius: '10px',
              background: 'rgba(12, 22, 48, 0.8)',
              border: '1px solid rgba(96, 165, 250, 0.16)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              overflow: 'hidden',
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '6px',
                background: `${currentFeed.color}22`,
                color: currentFeed.color,
                border: `1px solid ${currentFeed.color}55`,
                flexShrink: 0,
              }}
            >
              {currentFeed.tag}
            </span>
            <span
              className="mono"
              style={{
                fontSize: '0.76rem',
                color: '#cbd5e1',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {currentFeed.text}
            </span>
          </div>
        </div>
      </div>

      <style>{`
        .live-dash-grid {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 18px;
        }
        .live-kpi-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        .kpi-tile {
          background: rgba(4, 9, 24, 0.72);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 14px;
          padding: 14px 16px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 6px;
        }
        .kpi-label {
          font-size: 0.78rem;
          color: var(--text-secondary);
          font-weight: 500;
        }
        .kpi-value {
          font-size: 1.45rem;
          font-weight: 700;
          color: #f8fafc;
        }
        .kpi-sub {
          font-size: 0.74rem;
          font-family: var(--font-mono);
        }
        @media (max-width: 900px) {
          .live-dash-grid {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 480px) {
          .live-kpi-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
