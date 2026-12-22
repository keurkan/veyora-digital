import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

export const ApproachSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#F5F3EF] text-[#090B0F] py-24 sm:py-32 border-t border-b border-[#090B0F]/10">
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <span className="eyebrow text-[#A6854B]">{t.approach.eyebrow}</span>
            <h2 className="mt-4 font-display text-[1.95rem] sm:text-[2.7rem] lg:text-[3.2rem] font-semibold leading-[1.1] tracking-[-0.02em] uppercase text-[#090B0F]">
              {t.approach.headline}
            </h2>
          </Reveal>
          <Reveal delayMs={80} className="lg:col-span-4">
            <p className="text-sm sm:text-base leading-[1.7] text-[#090B0F]/68">
              {t.approach.intro}
            </p>
          </Reveal>
        </div>

        {/* Horizontal Architectural Timeline on Desktop / Vertical Timeline on Mobile */}
        <div className="relative mt-16 sm:mt-20">
          {/* Desktop Continuous Horizontal Spine */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[1.35rem] left-0 right-0 h-px bg-[#090B0F]/18"
          />

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8 border-l border-[#090B0F]/18 pl-7 lg:border-l-0 lg:pl-0">
            {t.approach.steps.map((step, idx) => (
              <Reveal key={step.number} as="li" delayMs={idx * 90} className="relative group">
                {/* Mobile Vertical Timeline Node */}
                <span
                  aria-hidden="true"
                  className="lg:hidden absolute -left-[2.15rem] top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#A6854B] bg-[#F5F3EF]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8A66A]" />
                </span>

                {/* Desktop Horizontal Timeline Node Pill */}
                <div className="inline-flex items-center gap-3 bg-[#F5F3EF] pr-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center border border-[#090B0F]/20 bg-[#090B0F] font-mono text-xs font-semibold tracking-[0.18em] text-[#C8A66A] transition-colors duration-300 group-hover:border-[#C8A66A]">
                    {step.number}
                  </span>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#A6854B]">
                    STAGE {step.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold tracking-[-0.01em] uppercase text-[#090B0F]">
                  {step.number} — {step.title}
                </h3>

                <p className="mt-3 text-sm sm:text-[0.96rem] leading-[1.7] text-[#090B0F]/72">
                  {step.description}
                </p>

                <p className="mt-5 pt-4 border-t border-[#090B0F]/10 font-mono text-[0.63rem] uppercase tracking-[0.2em] text-[#090B0F]/50">
                  {step.focusTag}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
