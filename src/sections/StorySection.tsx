import React from 'react';
import { CinemaReveal } from '../components/CinemaReveal';

const HIGHLIGHTS = [
  {
    title: 'Script',
    prefix: 'Every great breakthrough starts with a sharp ',
    highlight: 'idea',
    suffix: ' built for real-world constraints.',
    icon: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="8" y="22" width="48" height="32" rx="2" />
        <path d="M8 22l4-10 44 0-4 10" fill="currentColor" fillOpacity="0.15" />
        <path d="M18 12l6 10M30 12l6 10M42 12l6 10" />
        <path d="M18 34h28M18 42h18" />
      </svg>
    ),
  },
  {
    title: 'Shoot',
    prefix: '24 hours of non-stop ',
    highlight: 'coding',
    suffix: ', teamwork, and hands-on building.',
    icon: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect
          x="8"
          y="20"
          width="34"
          height="28"
          rx="3"
          fill="currentColor"
          fillOpacity="0.12"
        />
        <polygon points="42,28 56,21 56,47 42,40" />
        <circle cx="19" cy="14" r="6" />
        <circle cx="33" cy="14" r="6" />
        <circle cx="25" cy="34" r="6" />
      </svg>
    ),
  },
  {
    title: 'Premiere',
    prefix: 'Live demos ',
    highlight: 'evaluated',
    suffix: ' by industry pros for innovation, feasibility, and impact.',
    icon: (
      <svg
        viewBox="0 0 64 64"
        className="w-12 h-12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon
          points="32,8 39,24 56,26 43,38 47,55 32,46 17,55 21,38 8,26 25,24"
          fill="currentColor"
          fillOpacity="0.15"
        />
      </svg>
    ),
  },
];

export const StorySection: React.FC = () => {
  return (
    <section
      id="the-story"
      className="bg-[#070605] text-[#F2ECE1] py-20 sm:py-28 border-b-4 border-[#1A1814]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10 lg:px-12">
        {/* Top Area: Kicker + Summarized Paragraph (Left) & Illustration Slot (Right) */}
        <CinemaReveal variant="fade">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-16">
            <div className="lg:col-span-7">
              <p className="font-typewriter text-xs font-bold tracking-[0.26em] uppercase text-[#E5A93C] mb-4">
                What&apos;s HackIT 5.0?
              </p>
              <p className="text-xl sm:text-2xl leading-relaxed text-[#F2ECE1]/90 text-justify">
                <strong className="text-[#F2ECE1]">HACKIT 5.0</strong> is a
                24-hour national-level hackathon hosted by the{' '}
                <span className="text-[#E5A93C] font-semibold">
                  Department of Information Technology at SVCE
                </span>{' '}
                and powered by{' '}
                <span className="text-[#C1121F] font-semibold">
                  AIT, CSI – SVCE Branch, and Cyber Nova
                </span>
                . We bring together student developers, designers, and
                problem-solvers from across India to turn raw ideas into working
                prototypes under real-world constraints.
              </p>
            </div>

            {/* Right Illustration Slot */}
            {/* HACKIT CINEMA EMBLEM */}
<div className="lg:col-span-5 flex justify-center lg:justify-end">
  <img
    src="/assets/images/hackit-cinema-emblem.png"
    alt="HackIT 5.0 vintage cinema clapperboard"
    className="w-full max-w-[380px] h-auto object-contain"
    draggable={false}
  />
</div>
            </div>
        </CinemaReveal>

        {/* Bottom 3-Column Row: Script · Shoot · Premiere */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-10 border-t-2 border-[#F2ECE1]/20">
          {HIGHLIGHTS.map((item, idx) => (
            <CinemaReveal key={item.title} variant="fade" delayMs={idx * 90}>
              <div className="flex flex-col items-start gap-4">
                <div className="text-[#8B1E2D]">{item.icon}</div>
                <div>
                  <h3 className="mahaan-heading text-2xl sm:text-3xl uppercase tracking-wide text-[#E5A93C] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#F2ECE1]/80">
                    {item.prefix}
                    <strong className="text-[#8B1E2D]">{item.highlight}</strong>
                    {item.suffix}
                  </p>
                </div>
              </div>
            </CinemaReveal>
          ))}
        </div>
      </div>
    </section>
  );
};