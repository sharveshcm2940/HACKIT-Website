import React, { useState } from 'react';
import { eventConfig } from '../config/event.config';
import { MahaanTitle } from '../components/MahaanTitle';

const CREDITS_LIST = [
  { role: 'A Production By', name: eventConfig.venue.department },
  { role: 'Presented By', name: eventConfig.venue.institution },
  { role: 'Format', name: '24-Hour National-Level Hackathon' },
  { role: 'Tracks', name: '8 Problem Statement Arenas' },
  {
    role: 'Organising Club',
    name: 'Association of Information Technologists (AIT)',
  },
  {
    role: 'Organising Club',
    name: 'Computer Society of India – SVCE Branch (CSI SVCE)',
  },
  { role: 'Organising Club', name: 'Cyber Nova' },
];

export const FooterCredits: React.FC = () => {
  const [isPaused, setIsPaused] = useState(false);

  const renderCreditsBlock = (keyPrefix: string) => (
    <div key={keyPrefix} className="space-y-14 pb-24">
      {/* Opening Title Card */}
      <div className="flex flex-col items-center space-y-3 pt-6">
        <p className="font-typewriter text-[11px] sm:text-xs tracking-[0.42em] text-[#E5A93C] uppercase">
          End Credits
        </p>
        <div className="w-full max-w-2xl">
          <MahaanTitle
            text={eventConfig.eventName}
            archHeight={48}
            fontSize={114}
            viewBoxWidth={860}
            viewBoxHeight={235}
          />
        </div>
        <p className="font-typewriter text-[11px] tracking-[0.34em] text-[#C1121F] uppercase">
          A 24-Hour National-Level Production
        </p>
      </div>

      {/* Role-to-Name Film Credits */}
      <div className="max-w-3xl mx-auto space-y-7 px-4">
        {CREDITS_LIST.map((item, idx) => (
          <div
            key={`${keyPrefix}-${item.role}-${idx}`}
            className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
          >
            <span className="sm:col-span-5 font-typewriter text-[11px] sm:text-xs tracking-[0.28em] text-[#E5A93C]/85 uppercase sm:text-right">
              {item.role}
            </span>
            <span className="sm:col-span-7 font-cinema-serif font-bold text-lg sm:text-2xl tracking-[0.08em] uppercase text-[#F2ECE1] sm:text-left leading-snug">
              {item.name}
            </span>
          </div>
        ))}
      </div>

      {/* Official Club Crests */}
      <div className="space-y-5">
        <p className="font-typewriter text-[11px] tracking-[0.34em] text-[#F2ECE1]/50 uppercase">
          In Association With
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10">
          {eventConfig.organisingClubs.map((club) => (
            <div
              key={`${keyPrefix}-${club.id}`}
              className="flex flex-col items-center gap-2.5"
            >
              <img
                src={club.logoPath}
                alt={club.fullName}
                className="h-16 w-16 object-contain rounded-full border border-[#F2ECE1]/25"
              />
              <span className="font-typewriter text-xs tracking-[0.22em] text-[#F2ECE1]/75 uppercase">
                {club.shortName}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Closing Fin Card */}
      <div className="space-y-3 pt-4">
        <p className="font-cinema-serif italic text-3xl sm:text-4xl tracking-[0.38em] uppercase text-[#E5A93C]">
          The End
        </p>
        <p className="font-typewriter text-[11px] tracking-[0.3em] uppercase text-[#C1121F]">
          Thank You For Watching
        </p>
      </div>

      {/* Bottom Colophon */}
      <div className="max-w-4xl mx-auto pt-8 border-t border-[#F2ECE1]/15 flex flex-col sm:flex-row items-center justify-between gap-3 font-typewriter text-[10px] sm:text-[11px] tracking-[0.22em] text-[#F2ECE1]/45 uppercase px-4">
        <span>
          {eventConfig.eventName} · {eventConfig.venue.department}, SVCE
        </span>
        <span>AIT · CSI SVCE · CYBER NOVA</span>
      </div>
    </div>
  );

  return (
    <footer className="relative bg-[#040303] text-[#F2ECE1] border-t-4 border-[#1A1814] overflow-hidden">
      <style>{`
        @keyframes hackit-full-credits {
          0% { transform: translateY(0%); }
          100% { transform: translateY(-50%); }
        }
        .hackit-full-credits-track {
          animation: hackit-full-credits 34s linear infinite;
          will-change: transform;
        }
        .hackit-full-credits-track:hover,
        .hackit-full-credits-paused {
          animation-play-state: paused;
        }
      `}</style>

      {/* Subtle Pause / Play Control in Corner */}
      <button
        type="button"
        onClick={() => setIsPaused((p) => !p)}
        aria-label={isPaused ? 'Resume end credits' : 'Pause end credits'}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 px-3 py-1.5 border border-[#E5A93C]/50 bg-black/75 backdrop-blur-sm text-[10px] font-typewriter tracking-[0.24em] uppercase text-[#E5A93C] hover:bg-[#E5A93C] hover:text-[#1A1814] transition-colors cursor-pointer"
      >
        {isPaused ? 'Play' : 'Pause'}
      </button>

      {/* Full-Height Cinema Screen Roll with Top/Bottom Fade */}
      <div
        className="relative h-[540px] sm:h-[620px] w-full overflow-hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)',
          maskImage:
            'linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)',
        }}
      >
        <div
          className={`hackit-full-credits-track text-center ${
            isPaused ? 'hackit-full-credits-paused' : ''
          }`}
        >
          {renderCreditsBlock('a')}
          {renderCreditsBlock('b')}
        </div>
      </div>
    </footer>
  );
};