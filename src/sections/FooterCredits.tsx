import React from 'react';
import { eventConfig } from '../config/event.config';
import { teaserTaglines } from '../content/content';
import { MahaanTitle } from '../components/MahaanTitle';
import { CinemaReveal } from '../components/CinemaReveal';

interface FooterCreditsProps {
  onRegisterClick: () => void;
}

export const FooterCredits: React.FC<FooterCreditsProps> = ({ onRegisterClick }) => {
  return (
    <footer className="bg-[#040303] text-[#F2ECE1] pt-20 pb-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-12">
        {/* Theatrical Credit Roll Header with Arched Mahaan Title */}
        <div className="flex flex-col items-center space-y-2">
          <p className="font-typewriter text-xs tracking-[0.35em] text-[#E5A93C] uppercase">
            END CREDITS · A 24-HOUR NATIONAL-LEVEL PRODUCTION
          </p>

          <CinemaReveal variant="pop" withFlare className="w-full max-w-2xl my-2">
            <MahaanTitle
              text={eventConfig.eventName}
              archHeight={48}
              fontSize={114}
              viewBoxWidth={860}
              viewBoxHeight={235}
            />
          </CinemaReveal>

          <p className="font-tamil font-extrabold text-lg sm:text-2xl text-[#E5A93C]">
            {teaserTaglines.tamilHero}
          </p>
        </div>

        {/* Classic Centered Movie Credits Roll */}
        <div className="max-w-2xl mx-auto space-y-8 border-t border-b border-[#F2ECE1]/20 py-10">
          <div className="space-y-1.5">
            <span className="block font-typewriter text-[11px] tracking-[0.28em] text-[#F2ECE1]/55 uppercase">
              CONDUCTED BY
            </span>
            <p className="mahaan-heading text-2xl sm:text-3xl">
              {eventConfig.venue.department}
            </p>
            <p className="font-cinema-serif font-bold text-lg sm:text-xl tracking-[0.12em] uppercase text-[#E5A93C]">
              {eventConfig.venue.institution}
            </p>
          </div>

          <div className="space-y-2">
            <span className="block font-typewriter text-[11px] tracking-[0.28em] text-[#F2ECE1]/55 uppercase">
              ORGANISING CLUBS
            </span>
            <p className="font-cinema-serif font-bold text-base sm:text-lg tracking-[0.1em] uppercase text-[#F2ECE1]">
              Association of Information Technologists (AIT)
            </p>
            <p className="font-cinema-serif font-bold text-base sm:text-lg tracking-[0.1em] uppercase text-[#F2ECE1]">
              Computer Society of India – SVCE Branch (CSI SVCE)
            </p>
            <p className="font-cinema-serif font-bold text-base sm:text-lg tracking-[0.1em] uppercase text-[#F2ECE1]">
              Cyber Nova
            </p>
          </div>

          <div className="space-y-1">
            <span className="block font-typewriter text-[11px] tracking-[0.28em] text-[#F2ECE1]/55 uppercase">
              PRODUCTION FORMAT
            </span>
            <p className="mahaan-heading text-2xl sm:text-3xl">
              {eventConfig.eventType}
            </p>
          </div>
        </div>

        {/* Unaltered Official Club Crests */}
        <div className="flex flex-wrap items-center justify-center gap-10">
          {eventConfig.organisingClubs.map((club) => (
            <div key={club.id} className="flex flex-col items-center gap-2.5">
              <img
                src={club.logoPath}
                alt={club.fullName}
                className="h-16 w-16 object-contain rounded-full border border-[#F2ECE1]/25"
              />
              <span className="font-typewriter text-xs tracking-[0.2em] text-[#F2ECE1]/75">
                {club.shortName}
              </span>
            </div>
          ))}
        </div>

        {/* Final Action Link */}
        <div className="flex flex-wrap items-center justify-center gap-5">
          <button
            type="button"
            onClick={onRegisterClick}
            className="bg-[#C1121F] text-[#F2ECE1] border-2 border-[#E5A93C] px-9 py-3.5 font-cinema-serif font-black text-lg sm:text-xl tracking-[0.12em] uppercase hover:bg-[#E5A93C] hover:text-[#080706] transition cursor-pointer"
          >
            Register for HACKIT 5.0
          </button>
        </div>

        {/* Bottom Colophon */}
        <div className="pt-6 border-t border-[#F2ECE1]/15 flex flex-col sm:flex-row items-center justify-between gap-4 font-typewriter text-[11px] tracking-[0.2em] text-[#F2ECE1]/50 uppercase">
          <span>
            {eventConfig.eventName} · DEPARTMENT OF INFORMATION TECHNOLOGY, SVCE
          </span>
          <span>AIT · CSI SVCE · CYBER NOVA</span>
        </div>
      </div>
    </footer>
  );
};
