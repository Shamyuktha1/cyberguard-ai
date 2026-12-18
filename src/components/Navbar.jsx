import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, Terminal } from 'lucide-react';
import { NAV_LINKS } from '../data/cyberData';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: scrolled ? 'rgba(3, 6, 18, 0.86)' : 'rgba(3, 6, 18, 0.55)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        borderBottom: scrolled
          ? '1px solid rgba(0, 240, 255, 0.22)'
          : '1px solid rgba(96, 165, 250, 0.1)',
        transition: 'all 0.3s ease',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '72px',
          gap: '16px',
        }}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: '#fff',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '11px',
              background: 'linear-gradient(135deg, rgba(0,240,255,0.22), rgba(168,85,247,0.25))',
              border: '1px solid rgba(0,240,255,0.5)',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0 0 18px rgba(0,240,255,0.25)',
            }}
          >
            <Shield size={20} color="#00f0ff" />
          </div>
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.05rem',
                letterSpacing: '0.04em',
              }}
            >
              CYBERGUARD <span style={{ color: '#00f0ff' }}>AI</span>
            </div>
            <div
              className="mono"
              style={{ fontSize: '0.64rem', color: 'var(--text-secondary)', letterSpacing: '0.08em' }}
            >
              ML SECURITY ENGINE
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="desktop-nav" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                style={{
                  padding: '7px 11px',
                  borderRadius: '8px',
                  fontSize: '0.84rem',
                  fontWeight: isActive ? 600 : 500,
                  textDecoration: 'none',
                  color: isActive ? '#00f0ff' : '#cbd5e1',
                  background: isActive ? 'rgba(0, 240, 255, 0.1)' : 'transparent',
                  border: isActive
                    ? '1px solid rgba(0, 240, 255, 0.28)'
                    : '1px solid transparent',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <a
            href="#demo"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('demo');
            }}
            className="nav-cta"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              padding: '8px 14px',
              borderRadius: '10px',
              fontSize: '0.82rem',
              fontWeight: 600,
              fontFamily: 'var(--font-display)',
              textDecoration: 'none',
              color: '#030612',
              background: 'linear-gradient(135deg, #00f0ff, #3b82f6)',
              boxShadow: '0 0 18px rgba(0, 240, 255, 0.3)',
              whiteSpace: 'nowrap',
            }}
          >
            <Terminal size={15} />
            Try Demo
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            style={{
              display: 'none',
              background: 'rgba(15, 23, 42, 0.75)',
              border: '1px solid rgba(96, 165, 250, 0.3)',
              color: '#e2e8f0',
              borderRadius: '10px',
              padding: '8px',
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          style={{
            padding: '14px 20px 20px',
            borderTop: '1px solid rgba(96, 165, 250, 0.15)',
            background: 'rgba(4, 8, 22, 0.96)',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: '8px',
          }}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                style={{
                  padding: '10px 12px',
                  borderRadius: '10px',
                  fontSize: '0.88rem',
                  fontWeight: isActive ? 600 : 500,
                  textDecoration: 'none',
                  color: isActive ? '#00f0ff' : '#cbd5e1',
                  background: isActive ? 'rgba(0, 240, 255, 0.12)' : 'rgba(15, 23, 42, 0.5)',
                  border: isActive
                    ? '1px solid rgba(0, 240, 255, 0.35)'
                    : '1px solid rgba(96, 165, 250, 0.12)',
                }}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      )}

      <style>{`
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 2px;
        }
        @media (max-width: 1080px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-btn {
            display: inline-flex !important;
          }
        }
        @media (max-width: 480px) {
          .nav-cta {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
