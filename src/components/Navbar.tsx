import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../i18n/LanguageContext';
import type { Locale } from '../i18n/translations';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../config/studio';

export type SectionId = 'home' | 'services' | 'work' | 'about' | 'contact';

interface NavbarProps {
  activeSection: SectionId;
  onNavigateSection: (section: SectionId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigateSection }) => {
  const { locale, setLocale, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openMobileMenu = () => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    }
    setMobileOpen(true);
  };

  const closeMobileMenu = () => {
    const dialog = drawerRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setMobileOpen(false);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, section: SectionId) => {
    e.preventDefault();
    closeMobileMenu();
    onNavigateSection(section);
  };

  const navItems: Array<{ id: SectionId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'work', label: t.nav.work },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLocaleSwitch = (next: Locale) => {
    setLocale(next);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#090B0F]/92 backdrop-blur-md border-b border-[#F5F3EF]/10 py-3.5 shadow-[0_14px_40px_-20px_rgba(0,0,0,0.85)]'
            : 'bg-gradient-to-b from-[#090B0F]/85 via-[#090B0F]/40 to-transparent border-b border-transparent py-5 lg:py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[84rem] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: VEYORA DIGITAL Brand Mark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            aria-label="VEYORA DIGITAL — Home"
            className="py-1"
          >
            <BrandLogo variant="light" />
          </a>

          {/* Center: Desktop Primary Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-9">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[0.78rem] font-medium uppercase tracking-[0.2em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F5F3EF]'
                      : 'text-[#9297A1] hover:text-[#F5F3EF]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C8A66A] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Language Switcher (EN / FR) + Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Instant EN / FR / ES Language Switcher */}
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center border border-[#F5F3EF]/14 bg-[#12151B]/80 p-0.5"
            >
              {(['en', 'fr', 'es'] as const).map((code) => {
                const active = locale === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleLocaleSwitch(code)}
                    aria-pressed={active}
                    className={`min-w-[1.85rem] sm:min-w-[2.15rem] px-1.5 sm:px-2 py-1.5 text-[0.65rem] sm:text-[0.68rem] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C8A66A] text-[#090B0F]'
                        : 'text-[#9297A1] hover:text-[#F5F3EF]'
                    }`}
                  >
                    {code.toUpperCase()}
                  </button>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="hidden md:inline-flex items-center gap-2 bg-[#C8A66A] px-5 py-2.5 text-[0.73rem] font-semibold uppercase tracking-[0.2em] text-[#090B0F] transition-all duration-300 hover:bg-[#DFC28E]"
            >
              <span>{t.nav.startProject}</span>
            </a>

            {/* Mobile Hamburger Trigger (48x48 tactile tap target) */}
            <button
              type="button"
              onClick={openMobileMenu}
              aria-label={t.nav.openMenuAria}
              aria-expanded={mobileOpen}
              aria-controls="veyora-mobile-menu"
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center border border-[#F5F3EF]/15 bg-[#12151B]/85 text-[#F5F3EF] transition-colors hover:border-[#C8A66A]/60 cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Native Top-Layer Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        id="veyora-mobile-menu"
        aria-label="Mobile navigation"
        onClose={() => setMobileOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) {
            closeMobileMenu();
          }
        }}
        className="veyora-mobile-drawer lg:hidden"
      >
        <div className="flex h-full w-full justify-end">
          <div className="drawer-panel flex h-full w-[min(24rem,90vw)] flex-col justify-between border-l border-[#C8A66A]/25 bg-[#090B0F] px-6 py-6 text-[#F5F3EF]">
            {/* Top Row */}
            <div>
              <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-5">
                <BrandLogo variant="light" compact />
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label={t.nav.closeMenuAria}
                  autoFocus
                  className="inline-flex h-11 w-11 items-center justify-center border border-[#F5F3EF]/15 bg-[#12151B] text-[#F5F3EF] hover:border-[#C8A66A] cursor-pointer"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              {/* Numbered Editorial Mobile Navigation Links */}
              <nav aria-label="Mobile" className="mt-7 flex flex-col divide-y divide-[#F5F3EF]/8">
                {navItems.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className="group flex items-center justify-between py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs tracking-[0.2em] text-[#C8A66A]">
                          0{idx + 1}
                        </span>
                        <span
                          className={`font-display text-lg uppercase tracking-[0.14em] transition-colors ${
                            isActive ? 'text-[#C8A66A]' : 'text-[#F5F3EF] group-hover:text-[#C8A66A]'
                          }`}
                        >
                          {item.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                          isActive ? 'text-[#C8A66A]' : 'text-[#9297A1]'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Mobile CTA + Language + Direct Contact */}
            <div className="space-y-4 border-t border-[#F5F3EF]/10 pt-5">
              <p className="eyebrow text-[#9297A1]">{t.nav.mobileTagline}</p>

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, 'contact')}
                className="flex w-full items-center justify-center gap-2 bg-[#C8A66A] px-5 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#090B0F] transition-colors hover:bg-[#DFC28E]"
              >
                <span>{t.nav.startProject}</span>
                <span aria-hidden="true">→</span>
              </a>

              <div className="flex items-center justify-between pt-1 text-xs text-[#9297A1]">
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="truncate hover:text-[#F5F3EF] transition-colors"
                >
                  {STUDIO_CONFIG.email}
                </a>
                <a
                  href={buildWhatsAppUrl(t.whatsappFloat.prefillMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-medium text-[#C8A66A] hover:underline"
                >
                  WhatsApp ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
};
