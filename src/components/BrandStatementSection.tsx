import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

export const BrandStatementSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section
      id="statement"
      className="relative bg-[#F5F3EF] text-[#090B0F] py-20 sm:py-28 lg:py-36 border-b border-[#090B0F]/10"
    >
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Eyebrow + Core Brand Message Anchor */}
          <Reveal className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <span className="eyebrow text-[#A6854B]">{t.intro.eyebrow}</span>
              <div className="mt-4 h-px w-14 bg-[#C8A66A]" />
            </div>

            <p className="mt-8 lg:mt-0 border-l border-[#090B0F]/20 pl-4 text-sm leading-relaxed text-[#090B0F]/75">
              {t.hero.coreMessage}
            </p>
          </Reveal>

          {/* Right Column: Editorial Headline + Body + Supporting Statement */}
          <Reveal delayMs={90} className="lg:col-span-8">
            <h2 className="font-display text-[1.85rem] sm:text-[2.5rem] lg:text-[3.15rem] font-semibold leading-[1.12] tracking-[-0.02em] uppercase text-[#090B0F]">
              {t.intro.headline}
            </h2>

            <p className="mt-7 text-xl sm:text-2xl font-normal leading-[1.5] text-[#090B0F]/90">
              {t.intro.lead}
            </p>

            <p className="mt-5 max-w-2xl text-base sm:text-[1.05rem] leading-[1.75] text-[#090B0F]/68">
              {t.intro.supporting}
            </p>
          </Reveal>
        </div>

        {/* Three Restrained Architectural Pillars */}
        <div className="mt-16 sm:mt-20 grid gap-8 border-t border-[#090B0F]/12 pt-10 sm:grid-cols-3 sm:gap-10">
          {t.intro.pillars.map((pillar, idx) => (
            <Reveal key={pillar.number} delayMs={idx * 80} className="group">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#A6854B]">
                  {pillar.number}
                </span>
                <span className="h-px flex-1 bg-[#090B0F]/12 transition-colors group-hover:bg-[#C8A66A]" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.01em] text-[#090B0F]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#090B0F]/68">
                {pillar.text}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
