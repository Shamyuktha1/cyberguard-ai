import React from 'react';
import { ShieldCheck, Cpu, Lock } from 'lucide-react';

export default function DigitalShield() {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '410px',
        aspectRatio: '1 / 1',
        margin: '0 auto',
        display: 'grid',
        placeItems: 'center',
      }}
      aria-label="Animated AI Cybersecurity Shield Illustration"
    >
      {/* Ambient Radial Aura */}
      <div
        style={{
          position: 'absolute',
          inset: '12%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(0, 240, 255, 0.22) 0%, rgba(168, 85, 247, 0.16) 45%, transparent 72%)',
          filter: 'blur(26px)',
          animation: 'pulseGlow 4.5s ease-in-out infinite',
        }}
      />

      {/* Rotating SVG Orbital Rings + Digital Shield */}
      <svg
        viewBox="0 0 360 360"
        style={{ width: '100%', height: '100%', overflow: 'visible' }}
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f0ff" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="shieldFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0, 240, 255, 0.22)" />
            <stop offset="100%" stopColor="rgba(168, 85, 247, 0.08)" />
          </linearGradient>
          <clipPath id="shieldClip">
            <path d="M180 62 L272 98 V176 C272 238 228 282 180 302 C132 282 88 238 88 176 V98 Z" />
          </clipPath>
        </defs>

        {/* Outer Dashed Orbit */}
        <g style={{ transformOrigin: '180px 180px', animation: 'spinSlow 28s linear infinite' }}>
          <circle
            cx="180"
            cy="180"
            r="160"
            fill="none"
            stroke="rgba(0, 240, 255, 0.24)"
            strokeWidth="1.5"
            strokeDasharray="8 10"
          />
          <circle cx="180" cy="20" r="5" fill="#00f0ff" />
          <circle cx="340" cy="180" r="4" fill="#a855f7" />
          <circle cx="180" cy="340" r="4" fill="#3b82f6" />
        </g>

        {/* Middle Reverse Orbit */}
        <g style={{ transformOrigin: '180px 180px', animation: 'spinReverse 20s linear infinite' }}>
          <circle
            cx="180"
            cy="180"
            r="132"
            fill="none"
            stroke="rgba(168, 85, 247, 0.28)"
            strokeWidth="1.5"
            strokeDasharray="24 14"
          />
          <circle cx="48" cy="180" r="4.5" fill="#00f0ff" />
          <circle cx="274" cy="87" r="4" fill="#10b981" />
        </g>

        {/* Hexagonal Core Aura */}
        <polygon
          points="180,46 296,113 296,247 180,314 64,247 64,113"
          fill="none"
          stroke="rgba(59, 130, 246, 0.2)"
          strokeWidth="1"
        />

        {/* Shield Body */}
        <g style={{ animation: 'floatSlow 5s ease-in-out infinite' }}>
          <path
            d="M180 62 L272 98 V176 C272 238 228 282 180 302 C132 282 88 238 88 176 V98 Z"
            fill="url(#shieldFill)"
            stroke="url(#shieldGrad)"
            strokeWidth="3"
          />

          {/* Inner Shield Border */}
          <path
            d="M180 78 L256 108 V174 C256 226 218 264 180 282 C142 264 104 226 104 174 V108 Z"
            fill="rgba(4, 10, 28, 0.68)"
            stroke="rgba(0, 240, 255, 0.3)"
            strokeWidth="1.2"
          />

          {/* Neural Nodes Inside Shield */}
          <g stroke="rgba(0, 240, 255, 0.45)" strokeWidth="1.4">
            <line x1="180" y1="126" x2="138" y2="164" />
            <line x1="180" y1="126" x2="222" y2="164" />
            <line x1="138" y1="164" x2="152" y2="218" />
            <line x1="222" y1="164" x2="208" y2="218" />
            <line x1="138" y1="164" x2="222" y2="164" />
            <line x1="152" y1="218" x2="208" y2="218" />
            <line x1="180" y1="126" x2="180" y2="186" />
            <line x1="180" y1="186" x2="152" y2="218" />
            <line x1="180" y1="186" x2="208" y2="218" />
          </g>

          {[
            [180, 126, '#00f0ff'],
            [138, 164, '#3b82f6'],
            [222, 164, '#a855f7'],
            [180, 186, '#00f0ff'],
            [152, 218, '#10b981'],
            [208, 218, '#3b82f6'],
          ].map(([cx, cy, color], idx) => (
            <g key={idx}>
              <circle cx={cx} cy={cy} r="6.5" fill={color} opacity="0.25" />
              <circle cx={cx} cy={cy} r="3.5" fill={color} />
            </g>
          ))}

          {/* Laser Scan Sweep Clipped Inside Shield */}
          <g clipPath="url(#shieldClip)">
            <rect
              x="80"
              y="100"
              width="200"
              height="36"
              fill="url(#shieldGrad)"
              opacity="0.16"
              style={{ animation: 'scanSweep 3.4s ease-in-out infinite' }}
            />
          </g>
        </g>
      </svg>

      {/* Floating Telemetry Pills */}
      <div
        className="glass-card"
        style={{
          position: 'absolute',
          top: '8%',
          left: '-2%',
          padding: '8px 12px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.75rem',
          borderColor: 'rgba(16, 185, 129, 0.45)',
          animation: 'floatSlow 4.2s ease-in-out infinite',
        }}
      >
        <ShieldCheck size={16} color="#10b981" />
        <span className="mono" style={{ color: '#e2e8f0' }}>
          Zero-Day Shield
        </span>
      </div>

      <div
        className="glass-card"
        style={{
          position: 'absolute',
          bottom: '12%',
          right: '-2%',
          padding: '8px 12px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '0.75rem',
          borderColor: 'rgba(0, 240, 255, 0.4)',
          animation: 'floatSlow 4.8s ease-in-out infinite 0.7s',
        }}
      >
        <Cpu size={16} color="#00f0ff" />
        <span className="mono" style={{ color: '#e2e8f0' }}>
          Neural Inference: Active
        </span>
      </div>

      <div
        className="glass-card"
        style={{
          position: 'absolute',
          bottom: '4%',
          left: '8%',
          padding: '6px 11px',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.72rem',
          borderColor: 'rgba(168, 85, 247, 0.4)',
        }}
      >
        <Lock size={14} color="#c084fc" />
        <span className="mono" style={{ color: '#cbd5e1' }}>
          99.4% Precision
        </span>
      </div>
    </div>
  );
}
