import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type {
  InquiryCategoryId,
  InquiryNeedId,
  ProjectCaseStudyCopy,
} from '../i18n/translations';
import { Reveal } from './Reveal';

interface PortfolioSectionProps {
  onInquireFromProject: (preset: {
    category?: InquiryCategoryId;
    need?: InquiryNeedId;
  }) => void;
}

type WorkFilter = 'all' | 'client' | 'concepts';

/**
 * Bespoke Desktop + Mobile Device Mockup Stage for each project
 * Project 01: Bombay Marrakech (Warm spiced burgundy & ivory palette, real restaurant details & culinary imagery)
 * Project 02: Kasir Barber (Deep forest slate & brass palette, modern barbershop service & WhatsApp booking concept)
 * Project 03: Veyora Experimental Concepts (Obsidian architectural lab with 3 interactive interface modules)
 */
const ProjectVisualStage: React.FC<{ projectId: ProjectCaseStudyCopy['id'] }> = ({
  projectId,
}) => {
  if (projectId === 'bombay') {
    return (
      <div className="relative overflow-hidden border border-[#C8A66A]/25 bg-gradient-to-br from-[#3D121A] via-[#22090E] to-[#0E0507] p-4 sm:p-8 lg:p-10">
        {/* Subtle Warm Saffron Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#C8A66A]/15 blur-3xl"
        />

        <div className="relative grid items-end gap-6 lg:grid-cols-12">
          {/* Large Desktop Website Preview */}
          <div className="lg:col-span-9 overflow-hidden border border-[#FAF6F0]/18 bg-[#FAF6F0] text-[#1D1412] shadow-2xl">
            {/* Browser Chrome */}
            <div className="flex items-center justify-between border-b border-[#1D1412]/10 bg-[#F2ECE2] px-3.5 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#5C1824]/60" />
                <span className="h-2 w-2 rounded-full bg-[#C8A66A]/70" />
                <span className="h-2 w-2 rounded-full bg-[#1D1412]/20" />
              </div>
              <span className="truncate px-2 font-mono text-[0.6rem] text-[#1D1412]/60">
                bombay-marrakech-table-stories.lovable.app
              </span>
              <span className="font-mono text-[0.58rem] uppercase tracking-wider text-[#5C1824] font-semibold">
                LIVE
              </span>
            </div>

            {/* Simulated Live Site Header */}
            <div className="flex items-center justify-between border-b border-[#1D1412]/10 px-4 py-2.5 text-[0.65rem]">
              <span className="font-display font-bold tracking-[0.18em] text-[#5C1824]">
                BOMBAY MARRAKECH
              </span>
              <div className="hidden sm:flex items-center gap-4 text-[#1D1412]/70">
                <span>Our Story</span>
                <span>Menu</span>
                <span>Gallery</span>
                <span>Reservations</span>
              </div>
              <span className="bg-[#5C1824] px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-wider text-[#FAF6F0]">
                Reserve
              </span>
            </div>

            {/* Hero Split with Real Culinary Photography */}
            <div className="relative aspect-[16/9.4] overflow-hidden bg-[#160B09]">
              <img
                src="/images/bombay-culinary.jpg"
                alt="Bombay Marrakech Indian fine dining table with butter chicken, malai kabab and garlic naan"
                width={960}
                height={560}
                loading="lazy"
                className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#14080A]/92 via-[#14080A]/55 to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-7 text-[#FAF6F0]">
                <span className="font-sans text-[0.58rem] uppercase tracking-[0.25em] text-[#DFC28E]">
                  INDIAN RESTAURANT · GUÉLIZ, MARRAKECH
                </span>
                <p className="mt-1.5 max-w-md font-display text-lg sm:text-2xl font-semibold leading-tight">
                  A Journey Through Indian Flavours
                </p>
                <p className="mt-1.5 hidden sm:block max-w-sm text-xs text-[#FAF6F0]/75">
                  Discover the soul of authentic Indian cuisine in the heart of Marrakech.
                </p>
                <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                  <span className="bg-[#C8A66A] px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-[#14080A]">
                    Explore Our Menu →
                  </span>
                  <span className="border border-[#FAF6F0]/35 bg-[#14080A]/50 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.16em] text-[#FAF6F0]">
                    Reserve a Table
                  </span>
                </div>
              </div>
            </div>

            {/* Signature Dishes Strip */}
            <div className="grid grid-cols-3 divide-x divide-[#1D1412]/10 bg-[#FAF6F0] px-3 py-2.5 text-[0.64rem]">
              <div className="px-2">
                <p className="font-semibold text-[#1D1412]">Butter Chicken</p>
                <p className="text-[#5C1824] font-medium">110 MAD</p>
              </div>
              <div className="px-2">
                <p className="font-semibold text-[#1D1412]">Badshah Malai Kabab</p>
                <p className="text-[#5C1824] font-medium">120 MAD</p>
              </div>
              <div className="px-2">
                <p className="font-semibold text-[#1D1412]">Garlic Cheese Naan</p>
                <p className="text-[#5C1824] font-medium">25 MAD</p>
              </div>
            </div>
          </div>

          {/* Accompanying Mobile Presentation */}
          <div className="lg:col-span-3 mx-auto w-full max-w-[15.5rem] lg:max-w-none overflow-hidden rounded-[1.35rem] border-2 border-[#FAF6F0]/22 bg-[#160A0C] p-3 text-[#FAF6F0] shadow-2xl">
            <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-[#FAF6F0]/25" />
            <div className="rounded-[0.95rem] bg-[#FAF6F0] p-3.5 text-[#1D1412]">
              <div className="flex items-center justify-between border-b border-[#1D1412]/10 pb-2">
                <span className="font-display text-[0.62rem] font-bold tracking-[0.15em] text-[#5C1824]">
                  BOMBAY
                </span>
                <span className="text-[0.58rem] font-medium text-[#5C1824]">Guéliz</span>
              </div>

              <p className="mt-2.5 font-mono text-[0.56rem] uppercase tracking-[0.18em] text-[#5C1824]">
                INTERACTIVE MENU
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1">
                {['Starters', 'Tandoor', 'Biryani'].map((pill, idx) => (
                  <span
                    key={pill}
                    className={`px-2 py-0.5 text-[0.56rem] ${
                      idx === 1
                        ? 'bg-[#5C1824] text-[#FAF6F0]'
                        : 'bg-[#EBE3D6] text-[#1D1412]/75'
                    }`}
                  >
                    {pill}
                  </span>
                ))}
              </div>

              <div className="mt-3 space-y-1.5 border-t border-[#1D1412]/10 pt-2.5 text-[0.62rem]">
                <div className="flex justify-between">
                  <span className="font-medium">Samosa Chicken</span>
                  <span className="text-[#5C1824] font-semibold">55 MAD</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">Rogan Josh</span>
                  <span className="text-[#5C1824] font-semibold">125 MAD</span>
                </div>
              </div>

              <div className="mt-3.5 bg-[#5C1824] py-2 text-center text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-[#FAF6F0]">
                Book Table · WhatsApp
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'kasir') {
    return (
      <div className="relative overflow-hidden border border-[#C8A66A]/22 bg-gradient-to-br from-[#0F221C] via-[#0B1613] to-[#080B0A] p-4 sm:p-8 lg:p-10">
        <div className="relative grid items-end gap-6 lg:grid-cols-12">
          {/* Desktop Barbershop Concept Browser */}
          <div className="lg:col-span-8 overflow-hidden border border-[#F5F3EF]/14 bg-[#0B100E] text-[#F5F3EF] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 bg-[#101815] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#C8A66A]/70" />
                <span className="h-2 w-2 rounded-full bg-[#F5F3EF]/20" />
                <span className="h-2 w-2 rounded-full bg-[#F5F3EF]/20" />
              </div>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-[#C8A66A]">
                STUDIO CONCEPT · UI PROTOTYPE
              </span>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-4">
                <span className="font-display text-xs font-semibold tracking-[0.28em] uppercase text-[#F5F3EF]">
                  KASIR <span className="text-[#C8A66A]">BARBER</span>
                </span>
                <span className="text-[0.62rem] uppercase tracking-[0.2em] text-[#9297A1]">
                  GROOMING ATELIER
                </span>
              </div>

              <div className="mt-7">
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-[#C8A66A]">
                  MODERN GROOMING · APPOINTMENT FLOW
                </span>
                <p className="mt-2 font-display text-2xl sm:text-3xl font-semibold uppercase tracking-tight text-[#F5F3EF]">
                  SHARP CUTS.
                  <br />
                  <span className="text-[#C8A66A]">SIMPLE BOOKING.</span>
                </p>
                <p className="mt-3 max-w-md text-xs sm:text-sm leading-relaxed text-[#9297A1]">
                  Select your grooming ritual, pick a preferred window and confirm directly via structured WhatsApp request.
                </p>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-3 border-t border-[#F5F3EF]/10 pt-5 text-xs">
                <div className="border border-[#F5F3EF]/10 bg-[#111A17] p-3">
                  <p className="text-[#C8A66A] font-mono text-[0.6rem]">45 MIN</p>
                  <p className="mt-1 font-medium">Precision Cut</p>
                </div>
                <div className="border border-[#C8A66A]/45 bg-[#16241F] p-3">
                  <p className="text-[#C8A66A] font-mono text-[0.6rem]">60 MIN</p>
                  <p className="mt-1 font-medium">Cut & Beard</p>
                </div>
                <div className="border border-[#F5F3EF]/10 bg-[#111A17] p-3">
                  <p className="text-[#C8A66A] font-mono text-[0.6rem]">30 MIN</p>
                  <p className="mt-1 font-medium">Hot Towel Trim</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Appointment Composer Mockup */}
          <div className="lg:col-span-4 mx-auto w-full max-w-[16.5rem] lg:max-w-none overflow-hidden rounded-[1.35rem] border-2 border-[#C8A66A]/30 bg-[#0A110F] p-3.5 shadow-2xl">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#F5F3EF]/20" />
            <div className="rounded-[0.95rem] border border-[#F5F3EF]/10 bg-[#101916] p-4 text-[#F5F3EF]">
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-[#C8A66A]">
                SELECT SERVICE
              </span>
              <div className="mt-3 space-y-2 text-xs">
                {[
                  { name: 'Signature Haircut', dur: '45m', active: false },
                  { name: 'Cut & Beard Ritual', dur: '60m', active: true },
                  { name: 'Beard Sculpt & Steam', dur: '30m', active: false },
                ].map((svc) => (
                  <div
                    key={svc.name}
                    className={`flex items-center justify-between border px-3 py-2 ${
                      svc.active
                        ? 'border-[#C8A66A] bg-[#C8A66A]/15 text-[#F5F3EF]'
                        : 'border-[#F5F3EF]/10 text-[#9297A1]'
                    }`}
                  >
                    <span>{svc.name}</span>
                    <span className="font-mono text-[0.62rem] text-[#C8A66A]">{svc.dur}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 bg-[#C8A66A] py-2.5 text-center text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-[#090B0F]">
                Request on WhatsApp →
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // PROJECT 03 — VEYORA DIGITAL EXPERIMENTAL CONCEPTS (3 Modular Interface Studies)
  return (
    <div className="relative overflow-hidden border border-[#F5F3EF]/14 bg-[#12151B] bg-architectural-grid p-4 sm:p-8 lg:p-10">
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Study A: Boutique Riad Stay Request */}
        <div className="border border-[#F5F3EF]/12 bg-[#090B0F]/95 p-5">
          <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-3">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[#C8A66A]">
              STUDY 01 · HOSPITALITY
            </span>
            <span className="text-[0.6rem] text-[#9297A1]">DESKTOP / MOBILE</span>
          </div>
          <p className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.08em] text-[#F5F3EF]">
            Boutique Riad Stay Request
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 text-[0.68rem]">
            <div className="border border-[#F5F3EF]/10 bg-[#12151B] p-2.5">
              <span className="block text-[0.58rem] text-[#9297A1]">ARRIVAL</span>
              <span className="mt-0.5 block text-[#F5F3EF]">18 Oct</span>
            </div>
            <div className="border border-[#F5F3EF]/10 bg-[#12151B] p-2.5">
              <span className="block text-[0.58rem] text-[#9297A1]">DEPARTURE</span>
              <span className="mt-0.5 block text-[#F5F3EF]">22 Oct</span>
            </div>
          </div>
          <div className="mt-2.5 border border-[#C8A66A]/35 bg-[#C8A66A]/10 px-3 py-2 text-[0.64rem] uppercase tracking-[0.16em] text-[#C8A66A]">
            Patio Suite · Check Availability →
          </div>
        </div>

        {/* Study B: Tactile QR Digital Menu */}
        <div className="border border-[#C8A66A]/30 bg-[#090B0F]/95 p-5">
          <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-3">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[#C8A66A]">
              STUDY 02 · QR CATALOG
            </span>
            <span className="text-[0.6rem] text-[#9297A1]">EN · FR · ES</span>
          </div>
          <p className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.08em] text-[#F5F3EF]">
            Interactive Tasting Menu
          </p>
          <div className="mt-4 space-y-2 text-xs">
            <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-2">
              <span className="text-[#F5F3EF]/90">Atlas Saffron Sea Bass</span>
              <span className="font-mono text-[#C8A66A]">190 MAD</span>
            </div>
            <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-2">
              <span className="text-[#F5F3EF]/90">Roasted Fig & Almond Tart</span>
              <span className="font-mono text-[#C8A66A]">85 MAD</span>
            </div>
          </div>
          <p className="mt-3 text-[0.62rem] uppercase tracking-[0.16em] text-[#9297A1]">
            Instant dietary filter · Zero app install
          </p>
        </div>

        {/* Study C: Real Estate Villa Discovery */}
        <div className="border border-[#F5F3EF]/12 bg-[#090B0F]/95 p-5">
          <div className="flex items-center justify-between border-b border-[#F5F3EF]/10 pb-3">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[#C8A66A]">
              STUDY 03 · REAL ESTATE
            </span>
            <span className="text-[0.6rem] text-[#9297A1]">CURATED UI</span>
          </div>
          <p className="mt-4 font-display text-sm font-semibold uppercase tracking-[0.08em] text-[#F5F3EF]">
            Architectural Property Card
          </p>
          <div className="mt-4 border border-[#F5F3EF]/10 bg-[#12151B] p-3">
            <span className="font-mono text-[0.58rem] text-[#C8A66A]">PALMERAIE · MARRAKECH</span>
            <p className="mt-1 text-xs font-medium text-[#F5F3EF]">
              Villa Horizon — 5 Suites · Heated Pool · Private Garden
            </p>
            <div className="mt-2.5 flex items-center justify-between text-[0.62rem] text-[#9297A1]">
              <span>1,200 m²</span>
              <span className="text-[#C8A66A]">Private Dossier ↗</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onInquireFromProject,
}) => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<WorkFilter>('all');
  const [activeProjectId, setActiveProjectId] = useState<ProjectCaseStudyCopy['id'] | null>(
    null
  );
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const activeProject =
    t.work.projects.find((p) => p.id === activeProjectId) || null;

  const filteredProjects = t.work.projects.filter((project) => {
    if (filter === 'client') return project.isClientWork;
    if (filter === 'concepts') return !project.isClientWork;
    return true;
  });

  // Safari / older browser light-dismiss coordinate fallback per Modern Web Guidance
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const handleBackdropClick = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) {
          dialog.close();
        }
      };
      dialog.addEventListener('click', handleBackdropClick);
      return () => dialog.removeEventListener('click', handleBackdropClick);
    }
  }, []);

  const openCaseStudy = (id: ProjectCaseStudyCopy['id']) => {
    setActiveProjectId(id);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeCaseStudy = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setActiveProjectId(null);
  };

  const handleProjectInquiry = (project: ProjectCaseStudyCopy) => {
    closeCaseStudy();
    if (project.id === 'bombay') {
      onInquireFromProject({ category: 'restaurant', need: 'website' });
    } else if (project.id === 'kasir') {
      onInquireFromProject({ category: 'beauty', need: 'booking' });
    } else {
      onInquireFromProject({ need: 'custom' });
    }
  };

  return (
    <section id="work" className="relative bg-[#090B0F] py-24 sm:py-32 lg:py-36 text-[#F5F3EF]">
      <div className="mx-auto max-w-[84rem] px-5 sm:px-8 lg:px-12">
        {/* Section Header + Honest Filter Controls */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-3xl">
            <span className="eyebrow text-[#C8A66A]">{t.work.eyebrow}</span>
            <h2 className="mt-4 font-display text-[2rem] sm:text-[2.75rem] lg:text-[3.3rem] font-semibold leading-[1.1] tracking-[-0.02em] uppercase text-[#F5F3EF]">
              {t.work.headline}
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-[1.7] text-[#9297A1]">
              {t.work.intro}
            </p>
          </Reveal>

          {/* Filter Tabs distinguishing Live Client Work from Concepts */}
          <Reveal delayMs={80} className="flex flex-wrap gap-2">
            {(
              [
                { id: 'all', label: t.work.filterAll },
                { id: 'client', label: t.work.filterClient },
                { id: 'concepts', label: t.work.filterConcepts },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  aria-pressed={active}
                  className={`min-h-[42px] px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                    active
                      ? 'border border-[#C8A66A] bg-[#C8A66A] text-[#090B0F]'
                      : 'border border-[#F5F3EF]/14 bg-[#12151B] text-[#9297A1] hover:border-[#C8A66A]/45 hover:text-[#F5F3EF]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </Reveal>
        </div>

        {/* Transparency Note */}
        <p className="mt-6 border-l-2 border-[#C8A66A]/60 pl-3.5 text-xs tracking-wide text-[#9297A1]">
          {t.work.transparencyNote}
        </p>

        {/* Project Showcases */}
        <div className="mt-14 sm:mt-18 space-y-20 sm:space-y-28">
          {filteredProjects.map((project) => (
            <Reveal key={project.id} as="article" className="group">
              {/* Top Project Metadata Bar */}
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#F5F3EF]/12 pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-sm font-semibold tracking-[0.2em] text-[#C8A66A]">
                    PROJECT {project.number}
                  </span>
                  <span className="text-[#F5F3EF]/25">/</span>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#9297A1]">
                    {project.category}
                  </span>
                </div>

                {/* Explicit Distinction Badge: Client Project vs Concept */}
                <span
                  className={`inline-flex items-center gap-2 self-start sm:self-auto px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.2em] ${
                    project.isClientWork
                      ? 'border border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                      : 'border border-[#C8A66A]/40 bg-[#C8A66A]/10 text-[#C8A66A]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      project.isClientWork ? 'bg-emerald-400' : 'bg-[#C8A66A]'
                    }`}
                  />
                  {project.typeBadge}
                </span>
              </div>

              {/* Desktop + Mobile Visual Stage */}
              <ProjectVisualStage projectId={project.id} />

              {/* Project Title, Description & Action Links */}
              <div className="mt-7 grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.015em] uppercase text-[#F5F3EF]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 max-w-2xl text-base leading-[1.7] text-[#9297A1]">
                    {project.description}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-3.5">
                  <button
                    type="button"
                    onClick={() => openCaseStudy(project.id)}
                    className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#C8A66A] px-6 py-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#090B0F] transition-colors hover:bg-[#DFC28E] cursor-pointer"
                  >
                    <span>{project.viewCaseStudyLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {project.liveUrl && project.visitLiveLabel && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center gap-2 border border-[#F5F3EF]/22 bg-[#12151B] px-5 py-3 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-[#F5F3EF] transition-colors hover:border-[#C8A66A] hover:text-[#C8A66A]"
                    >
                      <span>{project.visitLiveLabel}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Native Top-Layer Case Study Modal (<dialog> per Modern Web Guidance — no role/aria-modal duplication) */}
      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="case-study-modal-title"
        onClose={() => setActiveProjectId(null)}
        className="veyora-dialog"
      >
        {activeProject && (
          <div className="flex max-h-[88svh] flex-col overflow-hidden">
            {/* Modal Sticky Top Bar */}
            <div className="flex items-center justify-between border-b border-[#F5F3EF]/12 bg-[#12151B] px-6 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#C8A66A]">
                  PROJECT {activeProject.number}
                </span>
                <span className="text-xs text-[#9297A1]">·</span>
                <span className="text-xs uppercase tracking-[0.18em] text-[#F5F3EF]/80">
                  {activeProject.typeBadge}
                </span>
              </div>

              <button
                type="button"
                onClick={closeCaseStudy}
                aria-label={t.work.closeModalLabel}
                autoFocus
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F5F3EF]/15 bg-[#090B0F] text-[#F5F3EF] hover:border-[#C8A66A] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-8 lg:p-10 space-y-8">
              <div>
                <p className="eyebrow text-[#C8A66A]">{activeProject.category}</p>
                <h1
                  id="case-study-modal-title"
                  className="mt-2 font-display text-2xl sm:text-4xl font-semibold uppercase tracking-[-0.02em] text-[#F5F3EF]"
                >
                  {activeProject.title}
                </h1>
                <p className="mt-3 text-base sm:text-lg leading-[1.7] text-[#9297A1]">
                  {activeProject.description}
                </p>

                <div className="mt-5 inline-flex flex-wrap items-center gap-3 border border-[#F5F3EF]/12 bg-[#12151B] px-4 py-2.5 text-xs">
                  <span className="uppercase tracking-[0.18em] text-[#9297A1]">
                    {activeProject.statusLabel}:
                  </span>
                  <span className="font-medium text-[#C8A66A]">
                    {activeProject.statusValue}
                  </span>
                </div>
              </div>

              {/* Embedded Project Mockup */}
              <ProjectVisualStage projectId={activeProject.id} />

              {/* Context + Digital Direction Grid */}
              <div className="grid gap-8 md:grid-cols-2 border-t border-[#F5F3EF]/12 pt-8">
                <div>
                  <h2 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-[#C8A66A]">
                    {activeProject.contextTitle}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-[1.75] text-[#F5F3EF]/85">
                    {activeProject.contextBody}
                  </p>
                </div>

                <div>
                  <h2 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-[#C8A66A]">
                    {activeProject.directionTitle}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base leading-[1.75] text-[#F5F3EF]/85">
                    {activeProject.directionBody}
                  </p>
                </div>
              </div>

              {/* Deliverables List */}
              <div className="border-t border-[#F5F3EF]/12 pt-8">
                <h2 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-[#C8A66A]">
                  {activeProject.deliverablesTitle}
                </h2>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {activeProject.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#F5F3EF]/88"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A66A]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Honest Attribution Notice */}
              <p className="border-l-2 border-[#C8A66A] bg-[#12151B] px-4 py-3 text-xs leading-relaxed text-[#9297A1]">
                {activeProject.honestyNote}
              </p>

              {/* Modal Action Footer */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EF]/12 pt-6">
                <button
                  type="button"
                  onClick={() => handleProjectInquiry(activeProject)}
                  className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#C8A66A] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#090B0F] hover:bg-[#DFC28E] transition-colors cursor-pointer"
                >
                  <span>{activeProject.inquireSimilarLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {activeProject.liveUrl && activeProject.visitLiveLabel && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 border border-[#F5F3EF]/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F3EF] hover:border-[#C8A66A] hover:text-[#C8A66A] transition-colors"
                  >
                    <span>{activeProject.visitLiveLabel}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
