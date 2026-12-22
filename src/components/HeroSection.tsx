import React, { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { SectionId } from './Navbar';

interface HeroSectionProps {
  onNavigateSection: (section: SectionId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigateSection }) => {
  const { t } = useLanguage();
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setPointerOffset({ x: nx, y: ny });
  };

  return (
    <section
      id="home"
      onPointerMove={handlePointerMove}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#090B0F] pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Subtle Architectural Grid + Gold Ambient Radial Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-8%] h-[36rem] w-[36rem] rounded-full bg-[#C8A66A]/[0.07] blur-[120px]"
      />

      {/* Main Asymmetric Hero Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[84rem] flex-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 py-8 lg:py-10">
        {/* Left Editorial Column (7 cols on desktop) */}
        <div className="lg:col-span-7">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-3 border-l-2 border-[#C8A66A] pl-3.5">
            <span className="eyebrow text-[#C8A66A]">{t.hero.eyebrow}</span>
          </div>

          {/* Main Display Headline */}
          <h1 className="mt-6 sm:mt-8 font-display text-[2.15rem] leading-[1.08] font-semibold tracking-[-0.025em] uppercase text-[#F5F3EF] sm:text-[3.1rem] md:text-[3.65rem] xl:text-[4.25rem]">
            {t.hero.headlinePre}
            <span className="text-[#C8A66A]">{t.hero.headlineGold}</span>
            {t.hero.headlineMid}
            <span className="relative inline-block">
              {t.hero.headlineEnd}
              <span
                aria-hidden="true"
                className="absolute left-0 -bottom-1.5 h-[2px] w-full bg-gradient-to-r from-[#C8A66A] to-transparent opacity-70"
              />
            </span>
          </h1>

          {/* Supporting Paragraph */}
          <p className="mt-6 sm:mt-8 max-w-2xl text-[1.02rem] sm:text-[1.125rem] leading-[1.72] font-light text-[#9297A1]">
            {t.hero.subheadline}
          </p>

          {/* Primary & Secondary CTAs (Full-width stacked on small mobile for effortless thumb reach, side-by-side on sm+) */}
          <div className="mt-9 sm:mt-11 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('contact');
              }}
              className="group inline-flex min-h-[52px] items-center justify-center gap-3 bg-[#C8A66A] px-7 py-4 text-[0.76rem] font-semibold uppercase tracking-[0.22em] text-[#090B0F] transition-all duration-300 hover:bg-[#DFC28E]"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('work');
              }}
              className="group inline-flex min-h-[52px] items-center justify-center gap-3 border border-[#F5F3EF]/20 bg-[#12151B]/60 px-7 py-4 text-[0.76rem] font-medium uppercase tracking-[0.22em] text-[#F5F3EF] transition-all duration-300 hover:border-[#C8A66A]/65 hover:bg-[#12151B]"
            >
              <span>{t.hero.secondaryCta}</span>
              <ArrowDown
                className="h-4 w-4 text-[#C8A66A] transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Right Architectural 3D Composition Column (5 cols on desktop, refined architectural frame on mobile) */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            {/* Outer Precision Architectural Corner Hairlines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-3 -left-3 h-8 w-8 border-t border-l border-[#C8A66A]/65"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-3 -right-3 h-8 w-8 border-b border-r border-[#C8A66A]/65"
            />

            {/* Main 3D Architectural Monolith Stage */}
            <div className="relative aspect-[16/11] sm:aspect-[16/10] lg:aspect-[4/4.6] overflow-hidden border border-[#F5F3EF]/12 bg-[#12151B]">
              <img
                src="/images/hero-monolith.jpg"
                alt="Abstract dark architectural monolith sculpture accented with brushed champagne gold"
                width={960}
                height={1100}
                fetchPriority="high"
                style={{
                  transform: `translate3d(${pointerOffset.x * -0.5}px, ${pointerOffset.y * -0.5}px, 0) scale(1.04)`,
                }}
                className="h-full w-full object-cover transition-transform duration-700 ease-out"
              />

              {/* Chiaroscuro Vignette + Architectural SVG Overlay Lines for Depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090B0F] via-[#090B0F]/20 to-transparent"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 400 460"
                fill="none"
                style={{
                  transform: `translate3d(${pointerOffset.x * 0.45}px, ${pointerOffset.y * 0.45}px, 0)`,
                }}
                className="pointer-events-none absolute inset-0 h-full w-full transition-transform duration-700 ease-out"
              >
                <rect
                  x="26"
                  y="26"
                  width="348"
                  height="408"
                  stroke="#C8A66A"
                  strokeOpacity="0.22"
                  strokeWidth="0.75"
                />
                <path
                  d="M115 434V168C115 121.056 153.056 83 200 83C246.944 83 285 121.056 285 168V434"
                  stroke="#C8A66A"
                  strokeOpacity="0.32"
                  strokeWidth="1"
                />
                <line
                  x1="200"
                  y1="26"
                  x2="200"
                  y2="83"
                  stroke="#C8A66A"
                  strokeOpacity="0.45"
                  strokeWidth="0.85"
                />
                <circle
                  cx="200"
                  cy="83"
                  r="3"
                  fill="#C8A66A"
                  className="animate-gold-pulse"
                />
              </svg>

              {/* Discreet Studio Plinth Caption */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#F5F3EF]/10 bg-[#090B0F]/80 backdrop-blur-sm px-5 py-3.5">
                <span className="font-mono text-[0.66rem] uppercase tracking-[0.22em] text-[#C8A66A]">
                  VEYORA · STUDIO EDITION
                </span>
                <span className="text-[0.68rem] tracking-[0.14em] uppercase text-[#9297A1]">
                  STRATEGY · DESIGN · CODE
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Hairline Bar: Scroll to Discover & Discreet Location Indicator */}
      <div className="relative z-10 border-t border-[#F5F3EF]/10 bg-[#090B0F]/85">
        <div className="mx-auto flex max-w-[84rem] flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 px-5 py-4 sm:px-8 lg:px-12">
          <a
            href="#statement"
            className="group inline-flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-[#9297A1] hover:text-[#F5F3EF] transition-colors"
          >
            <span className="inline-block h-px w-7 bg-[#C8A66A] transition-all duration-300 group-hover:w-11" />
            <span>{t.hero.scrollIndicator}</span>
          </a>

          <div className="flex items-center gap-2.5 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#9297A1]">
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-[#C8A66A]"
            />
            <span>{t.hero.locationIndicator}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
