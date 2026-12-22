
import React, { useEffect, useRef, useState } from 'react';
import { CinemaReveal } from '../components/CinemaReveal';

export interface ProblemStatement {
  code: string;
  domain: string;
  title: string;
  description: string;
}

export interface ProblemStatementsArenaProps {
  onSelectProblem?: (ps: ProblemStatement) => void;
  selectedCode?: string;
  onContinue?: () => void;
}

const PROBLEM_STATEMENTS: ProblemStatement[] = [
  {
    code: 'PS-01',
    domain: 'AI & ML',
    title: 'AI & Intelligent Systems',
    description:
      'AI/ML, GenAI, agentic workflows, computer vision, NLP, forecasting, recommendation and decision support systems.',
  },
  {
    code: 'PS-02',
    domain: 'Hardware & Edge',
    title: 'IoT & Embedded Intelligence',
    description:
      'Embedded C/C++, firmware, sensor integration, MQTT/HTTP, edge AI, device management, telemetry, gateways and digital twins.',
  },
  {
    code: 'PS-03',
    domain: 'Security',
    title: 'Cybersecurity & Digital Trust',
    description:
      'Application/cloud security, threat detection, privacy, identity, fraud detection, secure IoT, and blockchain where justified.',
  },
  {
    code: 'PS-04',
    domain: 'Mobility',
    title: 'Smart Mobility & Urban Systems',
    description:
      'Traffic, parking, public transport, logistics, fleet intelligence, geospatial platforms, civic technology and infrastructure analytics.',
  },
  {
    code: 'PS-05',
    domain: 'Health',
    title: 'HealthTech & Assistive Technology',
    description:
      'Digital health workflows, remote monitoring software, accessibility, assistive AI, hospital operations and health data systems.',
  },
  {
    code: 'PS-06',
    domain: 'Sustainability',
    title: 'AgriTech, Climate & Sustainability',
    description:
      'Precision agriculture, water monitoring, rural commerce, weather intelligence, energy analytics, smart-grid software, carbon accounting and waste intelligence.',
  },
  {
    code: 'PS-07',
    domain: 'FinTech',
    title: 'FinTech & Digital Economy',
    description:
      'Digital payments, fraud prevention, personal finance, credit scoring, compliance automation, and secure financial workflows.',
  },
  {
    code: 'PS-08',
    domain: 'Open',
    title: 'Open Innovation',
    description:
      'Any domain, provided teams identify a real user, a clear problem, a feasible software prototype and measurable impact.',
  },
];

interface PSCardProps extends ProblemStatement {
  isSelected: boolean;
  onSelect: (ps: ProblemStatement) => void;
  onContinue?: () => void;
}

const PSCard: React.FC<PSCardProps> = ({
  code,
  domain,
  title,
  description,
  isSelected,
  onSelect,
  onContinue,
}) => {
  const ps: ProblemStatement = { code, domain, title, description };

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`${code}: ${title}. ${isSelected ? 'Selected' : 'Select problem statement'}`}
      aria-pressed={isSelected}
      onClick={() => onSelect(ps)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(ps);
        }
      }}
      className={`w-[300px] sm:w-[340px] shrink-0 mx-3 p-6 sm:p-7 backdrop-blur-md border transition-colors flex flex-col justify-between gap-4 shadow-xl cursor-pointer text-left ${
        isSelected
          ? 'bg-[#5B0F18]/25 border-[#F2ECE1] ring-2 ring-[#F2ECE1]/30'
          : 'bg-black/50 border-[#F2ECE1]/45 hover:border-[#8B1E2D]'
      }`}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3 border-b border-[#F2ECE1]/15 pb-3">
          <span className="font-mono text-xs tracking-[0.22em] uppercase text-[#E5A93C] font-bold">
            {code}
          </span>

          <span className="text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 border border-[#C1121F]/60 bg-[#C1121F]/20 text-[#F2ECE1]">
            {domain}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl uppercase tracking-wide text-[#F2ECE1] leading-snug">
          {title}
        </h3>

        <p className="text-sm leading-relaxed text-[#F2ECE1]/80">
          {description}
        </p>
      </div>

      <div className="pt-3 border-t border-[#F2ECE1]/10 flex items-center justify-between text-[11px] tracking-[0.2em] uppercase">
        <span
          className={
            isSelected
              ? 'text-[#E5A93C] font-bold'
              : 'text-[#F2ECE1]/60'
          }
        >
          {isSelected ? 'Selected' : 'HACKIT 5.0'}
        </span>

        {isSelected ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onContinue?.();
            }}
            className="px-2.5 py-1 border border-[#E5A93C]/70 text-[#E5A93C] hover:bg-[#E5A93C] hover:text-[#1A1814] transition-colors cursor-pointer"
          >
            REGISTER →
          </button>
        ) : (
          <span className="px-2.5 py-1 border border-[#E5A93C]/70 text-[#E5A93C]">
            SELECT PS
          </span>
        )}
      </div>
    </article>
  );
};

export const ProblemStatementsArena: React.FC<ProblemStatementsArenaProps> = ({
  onSelectProblem,
  selectedCode: controlledCode,
  onContinue,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [internalSelected, setInternalSelected] = useState<string | null>(null);

  const isHoveredRef = useRef(false);
  const manualScrollUntilRef = useRef(0);
  const posRef = useRef(0);

  const activeCode = controlledCode ?? internalSelected;

  // Duplicate once so the horizontal loop is seamless.
  const loopItems = [...PROBLEM_STATEMENTS, ...PROBLEM_STATEMENTS];

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    if (el.scrollLeft === 0) {
      el.scrollLeft = el.scrollWidth / 2;
    }

    posRef.current = el.scrollLeft;

    let rafId: number;
    const speed = 0.6;

    const tick = () => {
      if (
        !isPaused &&
        !isHoveredRef.current &&
        Date.now() > manualScrollUntilRef.current &&
        el
      ) {
        posRef.current -= speed;

        if (posRef.current <= 0) {
          posRef.current = el.scrollWidth / 2;
        }

        el.scrollLeft = posRef.current;
      } else if (el) {
        posRef.current = el.scrollLeft;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [isPaused]);

  const scrollByCard = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;

    manualScrollUntilRef.current = Date.now() + 600;

    const halfWidth = el.scrollWidth / 2;

    if (direction === 'left' && el.scrollLeft < 360) {
      el.scrollLeft += halfWidth;
    } else if (
      direction === 'right' &&
      el.scrollLeft > halfWidth + 360
    ) {
      el.scrollLeft -= halfWidth;
    }

    el.scrollBy({
      left: direction === 'left' ? -364 : 364,
      behavior: 'smooth',
    });
  };

  const handleSelect = (ps: ProblemStatement) => {
    setInternalSelected(ps.code);

    if (onSelectProblem) {
      onSelectProblem(ps);
    } else {
      document
        .getElementById('register')
        ?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="problem-statements"
      className="relative isolate w-full overflow-hidden py-20 sm:py-28 border-b-4 border-[#1A1814]"
    >
      {/* Hero Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-[position:20%_85%] md:bg-fixed"
        style={{
          backgroundImage:
            "url('/assets/backgrounds/kollywood-poster-collage1.webp')",
        }}
        aria-hidden="true"
      />

      {/* Dark Overlay */}
      <div
        className="absolute inset-0 -z-10 bg-black/70 backdrop-blur-[1px]"
        aria-hidden="true"
      />

      {/* Header + Controls */}
      <div className="mx-auto max-w-6xl px-6 sm:px-10 mb-14">
        <CinemaReveal variant="fade">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-5 border-b border-[#F2ECE1]/50">
            <div>
              <p className="text-xs tracking-[0.26em] uppercase text-[#8B1E2D] mb-2">
                HACKIT 5.0 · CHALLENGES
              </p>

              <h2 className="text-4xl sm:text-5xl md:text-6xl uppercase tracking-wide text-[#E5A93C] leading-none">
                Problem Statements Arena
              </h2>
            </div>

            {/* Scroll Controls */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollByCard('left')}
                aria-label="Scroll left"
                className="w-10 h-10 flex items-center justify-center border border-[#F2ECE1]/60 bg-black/50 text-[#F2ECE1] hover:bg-[#F2ECE1] hover:text-[#1A1814] transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={
                  isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'
                }
                className="h-10 px-3.5 flex items-center justify-center gap-1.5 border border-[#F2ECE1]/60 bg-black/50 text-[#F2ECE1] hover:border-[#F2ECE1] hover:text-[#F2ECE1] transition-colors text-[11px] font-mono tracking-[0.18em] uppercase cursor-pointer"
              >
                {isPaused ? 'Play' : 'Pause'}
              </button>

              <button
                type="button"
                onClick={() => scrollByCard('right')}
                aria-label="Scroll right"
                className="w-10 h-10 flex items-center justify-center border border-[#F2ECE1]/60 bg-black/50 text-[#F2ECE1] hover:bg-[#F2ECE1] hover:text-[#1A1814] transition-colors cursor-pointer"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </CinemaReveal>
      </div>

      {/* Edge-to-Edge Scrollable Horizontal Track */}
      <div
        className="relative w-full"
        style={{
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
          maskImage:
            'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
        }}
      >
        <div
          ref={scrollRef}
          onMouseEnter={() => {
            isHoveredRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveredRef.current = false;
          }}
          className="flex flex-row flex-nowrap overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {loopItems.map((ps, idx) => (
            <PSCard
              key={`${ps.code}-${idx}`}
              code={ps.code}
              domain={ps.domain}
              title={ps.title}
              description={ps.description}
              isSelected={activeCode === ps.code}
              onSelect={handleSelect}
              onContinue={onContinue}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
