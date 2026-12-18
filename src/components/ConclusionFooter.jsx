import React, { useState, useEffect } from 'react';
import { Shield, ArrowUp, Sparkles, Terminal } from 'lucide-react';
import { NAV_LINKS } from '../data/cyberData';

export default function ConclusionFooter() {
  const [showBackTop, setShowBackTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 9. CONCLUSION */}
      <section id="conclusion" className="section" style={{ paddingBottom: '76px' }}>
        <div className="container">
          <div
            className="glass-card"
            style={{
              padding: 'clamp(32px, 5vw, 58px)',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
              borderColor: 'rgba(0, 240, 255, 0.35)',
              background:
                'linear-gradient(155deg, rgba(12, 24, 56, 0.86), rgba(19, 12, 46, 0.84))',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'radial-gradient(circle at 50% 0%, rgba(0, 240, 255, 0.16), transparent 60%)',
                pointerEvents: 'none',
              }}
            />

            <div className="section-eyebrow" style={{ position: 'relative' }}>
              <Sparkles size={14} />
              CONCLUSION
            </div>

            <h2
              style={{
                position: 'relative',
                fontSize: 'clamp(1.9rem, 4vw, 3rem)',
                fontWeight: 700,
                marginBottom: '18px',
                background: 'linear-gradient(135deg, #ffffff 15%, #00f0ff 55%, #c084fc 95%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              SMARTER SYSTEMS. SAFER DIGITAL FUTURE.
            </h2>

            <p
              style={{
                position: 'relative',
                maxWidth: '720px',
                margin: '0 auto 30px',
                fontSize: '1.08rem',
                color: '#cbd5e1',
              }}
            >
              Machine Learning strengthens modern cybersecurity by identifying threats faster than
              humanly possible, continuously learning from evolving attack patterns, and empowering
              proactive defense before breaches occur.
            </p>

            <div
              style={{
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '14px',
              }}
            >
              <button
                type="button"
                className="btn-primary"
                onClick={() => scrollTo('demo')}
              >
                <Terminal size={17} />
                Revisit Threat Simulator
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => scrollTo('home')}
              >
                <ArrowUp size={17} />
                Back to Top
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer
        style={{
          borderTop: '1px solid rgba(96, 165, 250, 0.16)',
          background: 'rgba(3, 6, 18, 0.92)',
          padding: '42px 0 36px',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '24px',
              marginBottom: '26px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  background: 'rgba(0, 240, 255, 0.12)',
                  border: '1px solid rgba(0, 240, 255, 0.35)',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                <Shield size={20} color="#00f0ff" />
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff' }}>
                  CYBERGUARD AI
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Topic: Role of Machine Learning in Cybersecurity.
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.id);
                  }}
                  style={{
                    fontSize: '0.84rem',
                    color: '#94a3b8',
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(148, 163, 184, 0.12)',
              paddingTop: '18px',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              fontSize: '0.85rem',
              color: '#94a3b8',
            }}
          >
            <span className="mono" style={{ color: '#00f0ff', fontWeight: 600 }}>
              Created for Educational Purposes
            </span>
            <span>Topic: Role of Machine Learning in Cybersecurity</span>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top Button */}
      {showBackTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => scrollTo('home')}
          style={{
            position: 'fixed',
            bottom: '26px',
            right: '26px',
            zIndex: 60,
            width: '48px',
            height: '48px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #00f0ff, #3b82f6, #a855f7)',
            color: '#030612',
            border: 'none',
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            boxShadow: '0 0 24px rgba(0, 240, 255, 0.45)',
            transition: 'transform 0.2s ease',
          }}
        >
          <ArrowUp size={21} strokeWidth={2.5} />
        </button>
      )}
    </>
  );
}
