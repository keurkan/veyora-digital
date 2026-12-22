import React, { useEffect, useState } from 'react';
import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar, type SectionId } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandStatementSection } from './components/BrandStatementSection';
import { ServicesSection } from './components/ServicesSection';
import { IndustriesSection } from './components/IndustriesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ApproachSection } from './components/ApproachSection';
import { WhyAndFounderSection } from './components/WhyAndFounderSection';
import { ContactSection, type InquiryPreset } from './components/ContactSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LegalDialog } from './components/LegalDialog';
import type { InquiryCategoryId, InquiryNeedId } from './i18n/translations';

const SECTION_IDS: SectionId[] = ['home', 'services', 'work', 'about', 'contact'];

const StudioExperience: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [inquiryPreset, setInquiryPreset] = useState<InquiryPreset | null>(null);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(() => {
    if (typeof window !== 'undefined') {
      if (window.location.pathname === '/privacy') return 'privacy';
      if (window.location.pathname === '/terms') return 'terms';
    }
    return null;
  });

  // Track active navigation section smoothly on scroll
  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.32;
      let current: SectionId = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const scrollToSection = (section: SectionId) => {
    const target = document.getElementById(section);
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    setActiveSection(section);
  };

  const handleSelectServiceNeed = (need: InquiryNeedId) => {
    setInquiryPreset({ need, token: Date.now() });
    scrollToSection('contact');
  };

  const handleSelectCategory = (category: InquiryCategoryId) => {
    setInquiryPreset({ category, token: Date.now() });
    scrollToSection('contact');
  };

  const handleInquireFromProject = (preset: {
    category?: InquiryCategoryId;
    need?: InquiryNeedId;
  }) => {
    setInquiryPreset({ ...preset, token: Date.now() });
    scrollToSection('contact');
  };

  const handleOpenLegal = (doc: 'privacy' | 'terms') => {
    setLegalDoc(doc);
  };

  const handleCloseLegal = () => {
    setLegalDoc(null);
    if (
      typeof window !== 'undefined' &&
      (window.location.pathname === '/privacy' || window.location.pathname === '/terms')
    ) {
      window.history.replaceState({}, '', '/');
    }
  };

  return (
    <div className="min-h-screen bg-[#090B0F] text-[#F5F3EF]">
      <Navbar activeSection={activeSection} onNavigateSection={scrollToSection} />

      <main>
        <HeroSection onNavigateSection={scrollToSection} />
        <BrandStatementSection />
        <ServicesSection onSelectServiceNeed={handleSelectServiceNeed} />
        <IndustriesSection onSelectCategory={handleSelectCategory} />
        <PortfolioSection onInquireFromProject={handleInquireFromProject} />
        <ApproachSection />
        <WhyAndFounderSection />
        <ContactSection
          preset={inquiryPreset}
          onOpenPrivacy={() => handleOpenLegal('privacy')}
        />
      </main>

      <FinalCtaAndFooter
        onNavigateSection={scrollToSection}
        onSelectServiceNeed={handleSelectServiceNeed}
        onOpenLegal={handleOpenLegal}
      />

      {/* Persistent Fixed Floating WhatsApp Icon */}
      <FloatingWhatsApp />

      {/* Native Top-Layer Legal Dialog (Privacy Policy & Terms) */}
      <LegalDialog activeDoc={legalDoc} onClose={handleCloseLegal} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <StudioExperience />
    </LanguageProvider>
  );
};

export default App;
