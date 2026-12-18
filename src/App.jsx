import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WhatIsMlSection from './components/WhatIsMlSection';
import HowItWorksSection from './components/HowItWorksSection';
import ApplicationsSection from './components/ApplicationsSection';
import ThreatDemoSection from './components/ThreatDemoSection';
import TechniquesSection from './components/TechniquesSection';
import BenefitsChallengesSection from './components/BenefitsChallengesSection';
import RealWorldSection from './components/RealWorldSection';
import ConclusionFooter from './components/ConclusionFooter';
import { NAV_LINKS } from './data/cyberData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="cyber-grid-bg" aria-hidden="true" />
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <WhatIsMlSection />
        <HowItWorksSection />
        <ApplicationsSection />
        <ThreatDemoSection />
        <TechniquesSection />
        <BenefitsChallengesSection />
        <RealWorldSection />
      </main>
      <ConclusionFooter />
    </>
  );
}
