import React from 'react';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import DigitalShield from './DigitalShield';
import LiveDashboard from './LiveDashboard';

export default function HeroSection() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="section"
      style={{ paddingTop: '56px', paddingBottom: '72px' }}
    >
      <div className="container">
        <div className="hero-grid">
          {/* Left Text Column */}
          <div>
            <div className="section-eyebrow">
              <Sparkles size={14} />
              CYBERGUARD AI • NEXT-GEN DEFENSE
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.25rem, 4.7vw, 3.7rem)',
                fontWeight: 700,
                lineHeight: 1.08,
                marginBottom: '20px',
                background:
                  'linear-gradient(135deg, #ffffff 10%, #bae6fd 48%, #c084fc 95%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              THE FUTURE OF CYBERSECURITY IS INTELLIGENT.
            </h1>

            <p
              style={{
                fontSize: 'clamp(1.05rem, 1.5vw, 1.24rem)',
                color: 'var(--text-secondary)',
                maxWidth: '560px',
                marginBottom: '30px',
              }}
            >
              Discover how Machine Learning detects, predicts and prevents cyber threats.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollToSection('what-is-ml')}
              >
                Explore the Technology
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                className="btn-secondary"
                onClick={() => scrollToSection('demo')}
              >
                <Play size={16} color="#00f0ff" />
                Run Threat Simulation
              </button>
            </div>
          </div>

          {/* Right Animated Illustration Column */}
          <div>
            <DigitalShield />
          </div>
        </div>

        {/* Live Cybersecurity Dashboard */}
        <LiveDashboard />
      </div>

      <style>{`
        .hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 36px;
        }
        @media (max-width: 920px) {
          .hero-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-grid p {
            margin-left: auto;
            margin-right: auto;
          }
          .hero-grid > div:first-child > div:last-child {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
}
