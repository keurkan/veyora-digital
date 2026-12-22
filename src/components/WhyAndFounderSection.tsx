import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

export const WhyAndFounderSection: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div id="about" className="bg-[#090B0F] text-[#F5F3EF]">
      {/* 11. WHY VEYORA — Refined Editorial Layout (Not generic feature cards) */}
      <section className="py-24 sm:py-32 border-b border-[#F5F3EF]/10">
        <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Sticky/Editorial Headline */}
            <Reveal className="lg:col-span-5">
              <span className="eyebrow text-[#C8A66A]">{t.whyVeyora.eyebrow}</span>
              <h2 className="mt-4 font-display text-[1.95rem] sm:text-[2.65rem] font-semibold leading-[1.12] tracking-[-0.02em] uppercase text-[#F5F3EF]">
                {t.whyVeyora.headline}
              </h2>
              <p className="mt-6 text-base leading-[1.75] text-[#9297A1]">
                {t.whyVeyora.statement}
              </p>
            </Reveal>

            {/* Right Hairline Editorial Differentiator List */}
            <div className="lg:col-span-7 divide-y divide-[#F5F3EF]/12 border-t border-b border-[#F5F3EF]/12">
              {t.whyVeyora.items.map((item, idx) => (
                <Reveal
                  key={item.number}
                  delayMs={idx * 75}
                  className="group py-7 sm:py-9 grid gap-3 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="sm:col-span-2 font-mono text-xs tracking-[0.22em] text-[#C8A66A]">
                    {item.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[0.02em] uppercase text-[#F5F3EF] group-hover:text-[#C8A66A] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base leading-[1.7] text-[#9297A1]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 12. ABOUT THE FOUNDER — Mohamed Saad */}
      <section className="py-24 sm:py-32 bg-[#12151B] border-b border-[#F5F3EF]/10">
        <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Architectural Studio Monolith Placeholder (No fake portrait, sophisticated studio frame) */}
            <Reveal className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-3 -left-3 h-9 w-9 border-t border-l border-[#C8A66A]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -right-3 h-9 w-9 border-b border-r border-[#C8A66A]/50"
                />

                <div className="relative aspect-[4/4.8] overflow-hidden border border-[#F5F3EF]/12 bg-[#090B0F]">
                  <img
                    src="/images/founder-studio.jpg"
                    alt="Architectural dark stone monolith illuminated by warm champagne gold light"
                    width={768}
                    height={920}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090B0F] via-transparent to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#F5F3EF]/10 bg-[#090B0F]/85 px-5 py-3.5">
                    <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-[#C8A66A]">
                      {t.founder.placeholderCaption}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Founder Narrative */}
            <Reveal delayMs={100} className="lg:col-span-7">
              <span className="eyebrow text-[#C8A66A]">{t.founder.eyebrow}</span>
              <h2 className="mt-4 font-display text-[1.95rem] sm:text-[2.65rem] lg:text-[3rem] font-semibold leading-[1.12] tracking-[-0.02em] uppercase text-[#F5F3EF]">
                {t.founder.headline}
              </h2>

              <div className="mt-8 space-y-5 text-base sm:text-[1.06rem] leading-[1.8] text-[#F5F3EF]/82">
                {t.founder.paragraphs.map((paragraph, i) => (
                  <p key={i} className={i === 2 ? 'text-[#F5F3EF] font-medium' : 'text-[#9297A1]'}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Founder Signature Plinth */}
              <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#F5F3EF]/12 pt-7">
                <div className="flex items-center gap-4">
                  <svg
                    width="28"
                    height="25"
                    viewBox="0 0 36 32"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path
                      d="M1.5 1.5H9.4L18 23.4L26.6 1.5H34.5L21.3 30.5H14.7L1.5 1.5Z"
                      fill="#F5F3EF"
                    />
                    <path d="M13.2 1.5H22.8L18 13.4L13.2 1.5Z" fill="#C8A66A" />
                  </svg>
                  <div>
                    <p className="font-display text-base font-semibold uppercase tracking-[0.18em] text-[#F5F3EF]">
                      {t.founder.name}
                    </p>
                    <p className="mt-0.5 text-xs uppercase tracking-[0.2em] text-[#C8A66A]">
                      {t.founder.role}
                    </p>
                  </div>
                </div>

                <span className="text-xs uppercase tracking-[0.2em] text-[#9297A1]">
                  {t.founder.locationValue}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 13. CLIENT EXPERIENCE / WHAT YOU CAN EXPECT (Zero fabricated testimonials; ready for verified ones) */}
      <section className="py-24 sm:py-32 bg-[#090B0F]">
        <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <span className="eyebrow text-[#C8A66A]">{t.expectations.eyebrow}</span>
              <h2 className="mt-4 font-display text-[1.95rem] sm:text-[2.65rem] lg:text-[3.1rem] font-semibold leading-[1.12] tracking-[-0.02em] uppercase text-[#F5F3EF]">
                {t.expectations.headline}
              </h2>
            </Reveal>
            <Reveal delayMs={80} className="lg:col-span-5">
              <p className="eyebrow text-[#F5F3EF]">{t.expectations.subheadline}</p>
              <p className="mt-2.5 text-sm leading-[1.7] text-[#9297A1]">
                {t.expectations.note}
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {t.expectations.items.map((exp, idx) => (
              <Reveal
                key={exp.number}
                delayMs={idx * 65}
                className="flex flex-col justify-between border border-[#F5F3EF]/12 bg-[#12151B]/75 p-6 transition-colors duration-300 hover:border-[#C8A66A]/45"
              >
                <div>
                  <span className="font-mono text-xs tracking-[0.22em] text-[#C8A66A]">
                    {exp.number}
                  </span>
                  <h3 className="mt-4 font-display text-base font-semibold leading-snug text-[#F5F3EF]">
                    {exp.title}
                  </h3>
                </div>
                <p className="mt-4 border-t border-[#F5F3EF]/10 pt-4 text-xs leading-[1.65] text-[#9297A1]">
                  {exp.detail}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
