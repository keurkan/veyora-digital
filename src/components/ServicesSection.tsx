import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { InquiryNeedId, ServiceItemCopy } from '../i18n/translations';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectServiceNeed: (need: InquiryNeedId) => void;
}

/**
 * Bespoke Visual Specimen for each of the 4 services so NO two services look like the same card.
 * Each combines architectural styling, domain-specific visual artifacts, and subtle hover polish.
 */
const ServiceVisualSpecimen: React.FC<{ index: number; tag: string }> = ({ index, tag }) => {
  if (index === 0) {
    // SERVICE 01 — Architectural Editorial Website Specimen + Macro Stone/Brass Photography
    return (
      <div className="relative overflow-hidden border border-[#F5F3EF]/12 bg-[#12151B]">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src="/images/svc-architecture.jpg"
            alt="Architectural dark smoked glass, fluted basalt stone and brushed champagne gold inlay"
            width={900}
            height={560}
            loading="lazy"
            className="h-full w-full object-cover opacity-65 transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#090B0F] via-[#090B0F]/65 to-transparent" />

          {/* Floating Browser Grid Specimen */}
          <div className="absolute inset-4 sm:inset-7 flex flex-col justify-between border border-[#C8A66A]/30 bg-[#090B0F]/85 backdrop-blur-sm p-4 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#C8A66A]" />
                <span className="h-2 w-2 rounded-full bg-[#F5F3EF]/25" />
                <span className="h-2 w-2 rounded-full bg-[#F5F3EF]/25" />
              </div>
              <span className="font-mono text-[0.62rem] tracking-[0.2em] text-[#9297A1]">
                EN · FR · ES · SEO READY
              </span>
            </div>

            <div className="my-auto py-3">
              <div className="h-1.5 w-14 bg-[#C8A66A]/80" />
              <div className="mt-3 font-display text-sm sm:text-base uppercase tracking-[0.14em] text-[#F5F3EF]">
                DIGITAL FLAGSHIP ARCHITECTURE
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                <div className="h-11 border border-[#F5F3EF]/12 bg-[#12151B]/90 p-2">
                  <div className="h-1 w-6 bg-[#C8A66A]/60" />
                  <div className="mt-2 h-1 w-10 bg-[#F5F3EF]/25" />
                </div>
                <div className="h-11 border border-[#C8A66A]/35 bg-[#C8A66A]/10 p-2">
                  <div className="h-1 w-8 bg-[#C8A66A]" />
                  <div className="mt-2 h-1 w-12 bg-[#F5F3EF]/40" />
                </div>
                <div className="h-11 border border-[#F5F3EF]/12 bg-[#12151B]/90 p-2">
                  <div className="h-1 w-7 bg-[#C8A66A]/60" />
                  <div className="mt-2 h-1 w-9 bg-[#F5F3EF]/25" />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[0.62rem] font-mono uppercase tracking-[0.2em] text-[#C8A66A]">
              <span>{tag}</span>
              <span>99+ PERF</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    // SERVICE 02 — Tactile Booking & Reservation Flow Specimen
    return (
      <div className="relative border border-[#C8A66A]/28 bg-gradient-to-br from-[#12151B] via-[#090B0F] to-[#12151B] p-5 sm:p-8">
        <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-4">
          <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#C8A66A]">
            {tag}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.18em] text-[#F5F3EF]/75">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            LIVE FLOW
          </span>
        </div>

        {/* Simulated Luxury Riad / Appointment Booking Module */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="border border-[#F5F3EF]/12 bg-[#090B0F] p-3.5">
            <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-[#9297A1]">
              CHECK-IN / DATE
            </span>
            <span className="mt-1.5 block font-display text-sm text-[#F5F3EF]">
              14 Nov · 19:30
            </span>
          </div>
          <div className="border border-[#F5F3EF]/12 bg-[#090B0F] p-3.5">
            <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-[#9297A1]">
              EXPERIENCE / SUITE
            </span>
            <span className="mt-1.5 block font-display text-sm text-[#C8A66A]">
              Courtyard Suite · 2 Guests
            </span>
          </div>
        </div>

        {/* Time Slot Strip */}
        <div className="mt-3 grid grid-cols-4 gap-2">
          {['18:00', '19:30', '20:30', '21:15'].map((slot, i) => (
            <div
              key={slot}
              className={`py-2 text-center font-mono text-xs ${
                i === 1
                  ? 'border border-[#C8A66A] bg-[#C8A66A]/15 text-[#C8A66A]'
                  : 'border border-[#F5F3EF]/10 bg-[#090B0F]/60 text-[#9297A1]'
              }`}
            >
              {slot}
            </div>
          ))}
        </div>

        {/* Instant Confirmation / WhatsApp Handoff Bar */}
        <div className="mt-4 flex items-center justify-between border border-[#C8A66A]/35 bg-[#C8A66A]/10 px-4 py-3">
          <span className="text-xs font-medium tracking-[0.12em] uppercase text-[#F5F3EF]">
            Instant Booking & WhatsApp Sync
          </span>
          <span className="font-mono text-xs text-[#C8A66A]">→</span>
        </div>
      </div>
    );
  }

  if (index === 2) {
    // SERVICE 03 — Interactive QR Menu & Digital Catalog Specimen
    return (
      <div className="relative overflow-hidden border border-[#F5F3EF]/12 bg-[#090B0F] p-5 sm:p-7">
        <div className="grid gap-4 sm:grid-cols-12 items-center">
          {/* QR & Table Badge */}
          <div className="sm:col-span-5 flex flex-col justify-between border border-[#C8A66A]/30 bg-[#12151B] p-4">
            <div className="grid grid-cols-5 gap-1 w-16 h-16 p-2 border border-[#C8A66A]/40 bg-[#090B0F]">
              {Array.from({ length: 25 }).map((_, idx) => (
                <span
                  key={idx}
                  className={
                    idx % 2 === 0 || idx === 3 || idx === 21
                      ? 'bg-[#C8A66A]'
                      : 'bg-transparent'
                  }
                />
              ))}
            </div>
            <div className="mt-4">
              <span className="block font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[#C8A66A]">
                QR TABLE 07
              </span>
              <span className="mt-1 block font-display text-xs uppercase tracking-[0.12em] text-[#F5F3EF]">
                Interactive Menu & Catalog
              </span>
            </div>
          </div>

          {/* Digital Catalog Cards */}
          <div className="sm:col-span-7 space-y-2.5">
            {[
              { title: 'Signature Tasting Selection', meta: 'EN / FR · 145 MAD' },
              { title: 'Private Collection Lookbook', meta: 'Interactive Filter · Instant Enquiry' },
              { title: 'Curated Service Menu', meta: 'Mobile-First · Zero App Download' },
            ].map((row, idx) => (
              <div
                key={row.title}
                className={`flex items-center justify-between border px-3.5 py-3 ${
                  idx === 0
                    ? 'border-[#C8A66A]/45 bg-[#12151B]'
                    : 'border-[#F5F3EF]/10 bg-[#12151B]/50'
                }`}
              >
                <div>
                  <p className="font-display text-xs font-medium text-[#F5F3EF]">{row.title}</p>
                  <p className="mt-0.5 text-[0.68rem] text-[#9297A1]">{row.meta}</p>
                </div>
                <span className="font-mono text-xs text-[#C8A66A]">0{idx + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // SERVICE 04 — Custom Digital Solutions Architectural Workflow Schematic
  return (
    <div className="relative overflow-hidden border border-[#F5F3EF]/14 bg-[#12151B] p-6 sm:p-8">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[0.64rem] uppercase tracking-[0.22em] text-[#C8A66A]">
          {tag}
        </span>
        <span className="font-mono text-[0.64rem] text-[#9297A1]">SYS · V4</span>
      </div>

      {/* Modular Architecture Nodes */}
      <div className="mt-6 grid grid-cols-3 gap-3 items-center">
        <div className="border border-[#F5F3EF]/15 bg-[#090B0F] p-3.5">
          <span className="font-mono text-[0.6rem] text-[#C8A66A]">01 INPUT</span>
          <p className="mt-1 font-display text-xs uppercase text-[#F5F3EF]">Client Journey</p>
        </div>
        <div className="border border-[#C8A66A]/50 bg-[#C8A66A]/10 p-3.5 text-center">
          <span className="font-mono text-[0.6rem] text-[#C8A66A]">02 CORE</span>
          <p className="mt-1 font-display text-xs uppercase text-[#F5F3EF]">Custom Logic</p>
        </div>
        <div className="border border-[#F5F3EF]/15 bg-[#090B0F] p-3.5">
          <span className="font-mono text-[0.6rem] text-[#C8A66A]">03 ACTION</span>
          <p className="mt-1 font-display text-xs uppercase text-[#F5F3EF]">Operations</p>
        </div>
      </div>

      <div className="mt-4 h-px w-full bg-gradient-to-r from-transparent via-[#C8A66A]/50 to-transparent" />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[0.68rem] uppercase tracking-[0.18em] text-[#9297A1]">
        <span>Tailored Architecture</span>
        <span className="text-[#C8A66A]">·</span>
        <span>Scalable Workflows</span>
        <span className="text-[#C8A66A]">·</span>
        <span>Continuous Evolution</span>
      </div>
    </div>
  );
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceNeed }) => {
  const { t } = useLanguage();

  const renderServiceLayout = (service: ServiceItemCopy, index: number) => {
    // Distinct editorial layouts per service so the section feels art-directed, never repetitive cards
    const isReversed = index % 2 === 1;
    const isBandStyle = index === 2;
    const isBlueprintStyle = index === 3;

    return (
      <Reveal
        key={service.id}
        as="article"
        className={`group relative ${
          isBandStyle
            ? 'border border-[#F5F3EF]/12 bg-[#12151B]/75 p-6 sm:p-10 lg:p-12'
            : isBlueprintStyle
            ? 'border-t border-b border-[#C8A66A]/28 bg-gradient-to-r from-[#090B0F] via-[#12151B]/60 to-[#090B0F] py-12 sm:py-16 px-5 sm:px-10'
            : 'border-t border-[#F5F3EF]/12 pt-12 sm:pt-16'
        }`}
      >
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Narrative & Features Column */}
          <div
            className={`lg:col-span-6 ${
              isReversed ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <div className="flex items-baseline gap-4">
              <span className="font-display text-3xl sm:text-4xl font-light tracking-tight text-[#C8A66A]">
                {service.number}
              </span>
              <span className="h-px w-10 bg-[#C8A66A]/45" />
              <span className="eyebrow text-[#9297A1]">SERVICE {service.number}</span>
            </div>

            <h3 className="mt-5 font-display text-2xl sm:text-[1.85rem] font-semibold leading-[1.18] tracking-[-0.015em] uppercase text-[#F5F3EF]">
              {service.title}
            </h3>

            <p className="mt-4 text-base sm:text-[1.05rem] leading-[1.7] text-[#9297A1]">
              {service.description}
            </p>

            {/* Capability List */}
            <div className="mt-7 border-t border-[#F5F3EF]/10 pt-6">
              <p className="eyebrow text-[#C8A66A]">{service.includesLabel}</p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {service.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm leading-snug text-[#F5F3EF]/85"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A66A]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actionable Service CTA -> Pre-fills inquiry form need & scrolls to #contact */}
            <div className="mt-8">
              <button
                type="button"
                onClick={() => onSelectServiceNeed(service.linkedNeed)}
                className="group/btn inline-flex min-h-[48px] items-center gap-3 border border-[#C8A66A]/45 bg-[#C8A66A]/10 px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#F5F3EF] transition-all duration-300 hover:border-[#C8A66A] hover:bg-[#C8A66A] hover:text-[#090B0F] cursor-pointer"
              >
                <span>{service.ctaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          {/* Bespoke Visual Column */}
          <div
            className={`lg:col-span-6 ${
              isReversed ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <ServiceVisualSpecimen index={index} tag={service.specimenTag} />
          </div>
        </div>
      </Reveal>
    );
  };

  return (
    <section
      id="services"
      className="relative bg-[#090B0F] py-24 sm:py-32 lg:py-36 text-[#F5F3EF]"
    >
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <Reveal className="max-w-3xl">
          <span className="eyebrow text-[#C8A66A]">{t.services.eyebrow}</span>
          <h2 className="mt-4 font-display text-[2rem] sm:text-[2.75rem] lg:text-[3.3rem] font-semibold leading-[1.1] tracking-[-0.02em] uppercase text-[#F5F3EF]">
            {t.services.headline}
          </h2>
          <p className="mt-5 text-base sm:text-lg leading-[1.7] text-[#9297A1]">
            {t.services.intro}
          </p>
        </Reveal>

        {/* Four Distinct Editorial Service Showcases */}
        <div className="mt-16 sm:mt-20 space-y-16 sm:space-y-24">
          {t.services.items.map((item, idx) => renderServiceLayout(item, idx))}
        </div>
      </div>
    </section>
  );
};
