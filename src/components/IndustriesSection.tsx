import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { InquiryCategoryId } from '../i18n/translations';
import { Reveal } from './Reveal';

interface IndustriesSectionProps {
  onSelectCategory: (category: InquiryCategoryId) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = ({ onSelectCategory }) => {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#12151B] py-24 sm:py-32 border-t border-b border-[#F5F3EF]/10">
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <span className="eyebrow text-[#C8A66A]">{t.industries.eyebrow}</span>
            <h2 className="mt-4 font-display text-[1.9rem] sm:text-[2.65rem] lg:text-[3.1rem] font-semibold leading-[1.12] tracking-[-0.02em] uppercase text-[#F5F3EF]">
              {t.industries.headline}
            </h2>
          </Reveal>
          <Reveal delayMs={80} className="lg:col-span-4">
            <p className="text-sm sm:text-base leading-[1.7] text-[#9297A1]">
              {t.industries.intro}
            </p>
          </Reveal>
        </div>

        {/* Editorial 8-Sector Grid (1 col mobile, 2 cols tablet, 4 cols desktop) */}
        <div className="mt-14 sm:mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.industries.items.map((ind, idx) => (
            <Reveal
              key={ind.number}
              delayMs={(idx % 4) * 65}
              as="article"
              className="group relative flex flex-col justify-between overflow-hidden border border-[#F5F3EF]/10 bg-[#090B0F] transition-colors duration-300 hover:border-[#C8A66A]/55"
            >
              {/* Atmospheric Editorial Photography */}
              <div className="relative aspect-[4/3] sm:aspect-[4/3.2] overflow-hidden bg-[#090B0F]">
                <img
                  src={ind.image}
                  alt={ind.title}
                  width={640}
                  height={512}
                  loading="lazy"
                  className="h-full w-full object-cover saturate-[0.75] transition-all duration-700 ease-out group-hover:scale-105 group-hover:saturate-100"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090B0F] via-[#090B0F]/35 to-transparent"
                />
                <span className="absolute top-3.5 left-3.5 border border-[#C8A66A]/40 bg-[#090B0F]/85 px-2.5 py-1 font-mono text-[0.66rem] font-medium tracking-[0.2em] text-[#C8A66A]">
                  {ind.number}
                </span>
              </div>

              {/* Sector Need & Action */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-[#F5F3EF] group-hover:text-[#C8A66A] transition-colors">
                    {ind.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#9297A1]">
                    {ind.need}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCategory(ind.linkedCategory)}
                  className="mt-5 inline-flex items-center gap-1.5 self-start pt-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-[#C8A66A] hover:text-[#DFC28E] cursor-pointer"
                >
                  <span>{t.nav.startProject}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
