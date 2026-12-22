import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../i18n/LanguageContext';
import type { SectionId } from './Navbar';
import type { InquiryNeedId } from '../i18n/translations';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../config/studio';
import { Reveal } from './Reveal';

interface FinalCtaAndFooterProps {
  onNavigateSection: (section: SectionId) => void;
  onSelectServiceNeed: (need: InquiryNeedId) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export const FinalCtaAndFooter: React.FC<FinalCtaAndFooterProps> = ({
  onNavigateSection,
  onSelectServiceNeed,
  onOpenLegal,
}) => {
  const { t } = useLanguage();

  const navLinks: Array<{ id: SectionId; label: string }> = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'work', label: t.nav.work },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const socialPlatforms = [
    { name: 'Instagram', url: STUDIO_CONFIG.instagramUrl },
    { name: 'LinkedIn', url: STUDIO_CONFIG.linkedinUrl },
  ];

  return (
    <>
      {/* 15. FINAL CTA SECTION */}
      <section className="relative overflow-hidden bg-[#090B0F] py-28 sm:py-36 border-b border-[#F5F3EF]/10 text-[#F5F3EF]">
        {/* Subtle Concentric Champagne Gold Architectural Arcs */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 500"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
        >
          <circle cx="600" cy="520" r="320" stroke="#C8A66A" strokeOpacity="0.22" />
          <circle cx="600" cy="520" r="460" stroke="#C8A66A" strokeOpacity="0.14" />
          <circle cx="600" cy="520" r="600" stroke="#F5F3EF" strokeOpacity="0.06" />
        </svg>

        <Reveal className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
          <span className="eyebrow text-[#C8A66A]">{t.finalCta.eyebrow}</span>
          <h2 className="mt-5 font-display text-[2.1rem] sm:text-[3.1rem] lg:text-[3.8rem] font-semibold leading-[1.08] tracking-[-0.025em] uppercase text-[#F5F3EF]">
            {t.finalCta.headline}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base sm:text-lg leading-[1.7] text-[#9297A1]">
            {t.finalCta.supporting}
          </p>

          <div className="mt-10 flex justify-center">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('contact');
              }}
              className="group inline-flex min-h-[54px] items-center gap-3 bg-[#C8A66A] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#090B0F] transition-all duration-300 hover:bg-[#DFC28E]"
            >
              <span>{t.finalCta.button}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>
      </section>

      {/* 16. REFINED FOOTER (Clear bottom & right breathing room so floating WhatsApp icon never overlaps links) */}
      <footer className="bg-[#090B0F] text-[#F5F3EF] pt-20 pb-28 sm:pb-28">
        <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 pb-16 lg:grid-cols-12 border-b border-[#F5F3EF]/10">
            {/* Brand Column */}
            <div className="lg:col-span-4">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('home');
                }}
                aria-label="VEYORA DIGITAL — Top"
              >
                <BrandLogo variant="light" />
              </a>
              <p className="mt-5 max-w-xs text-sm leading-[1.7] text-[#9297A1]">
                {t.footer.tagline}
              </p>
            </div>

            {/* Navigation Column */}
            <div className="sm:col-span-6 lg:col-span-2">
              <h3 className="eyebrow text-[#C8A66A]">{t.footer.navHeading}</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {navLinks.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSection(item.id);
                      }}
                      className="text-[#9297A1] transition-colors hover:text-[#F5F3EF]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column */}
            <div className="sm:col-span-6 lg:col-span-3">
              <h3 className="eyebrow text-[#C8A66A]">{t.footer.servicesHeading}</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {t.footer.servicesList.map((svc) => (
                  <li key={svc.label}>
                    <button
                      type="button"
                      onClick={() => onSelectServiceNeed(svc.need)}
                      className="text-left text-[#9297A1] transition-colors hover:text-[#F5F3EF] cursor-pointer"
                    >
                      {svc.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Social Column */}
            <div className="lg:col-span-3 space-y-7">
              <div>
                <h3 className="eyebrow text-[#C8A66A]">{t.footer.contactHeading}</h3>
                <ul className="mt-5 space-y-3 text-sm text-[#9297A1]">
                  <li className="text-[#F5F3EF]">{t.footer.location}</li>
                  <li>
                    <a
                      href={`mailto:${STUDIO_CONFIG.email}`}
                      className="break-all transition-colors hover:text-[#C8A66A]"
                    >
                      {STUDIO_CONFIG.email}
                    </a>
                  </li>
                  <li>
                    <a
                      href={buildWhatsAppUrl(t.whatsappFloat.prefillMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#F5F3EF] transition-colors hover:text-[#C8A66A]"
                    >
                      <span>{t.footer.whatsappDirect}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A66A]" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>

              {/* Social Profiles: Live link if configured via env, honest non-dead badge if not yet published */}
              <div>
                <h3 className="eyebrow text-[#C8A66A]">{t.footer.socialHeading}</h3>
                <ul className="mt-4 flex flex-wrap gap-4 text-sm">
                  {socialPlatforms.map((platform) =>
                    platform.url ? (
                      <li key={platform.name}>
                        <a
                          href={platform.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#9297A1] hover:text-[#F5F3EF] transition-colors"
                        >
                          <span>{platform.name}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A66A]" aria-hidden="true" />
                        </a>
                      </li>
                    ) : (
                      <li
                        key={platform.name}
                        title={t.footer.socialUnconfiguredHint}
                        className="inline-flex items-center gap-2 text-[#9297A1]"
                      >
                        <span>{platform.name}</span>
                        <span className="border border-[#F5F3EF]/12 px-1.5 py-0.5 font-mono text-[0.58rem] uppercase tracking-wider text-[#9297A1]/80">
                          {t.footer.socialSoon}
                        </span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Copyright Row */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[#9297A1]">
            <p>{t.footer.copyright}</p>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="hover:text-[#F5F3EF] transition-colors cursor-pointer"
              >
                {t.footer.privacyPolicy}
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="hover:text-[#F5F3EF] transition-colors cursor-pointer"
              >
                {t.footer.termsConditions}
              </button>
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('home');
                }}
                className="text-[#C8A66A] hover:text-[#DFC28E] transition-colors"
              >
                {t.footer.backToTop}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
