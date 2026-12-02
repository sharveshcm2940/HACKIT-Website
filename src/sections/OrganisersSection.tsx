import React from 'react';
import { eventConfig } from '../config/event.config';
import { CinemaReveal } from '../components/CinemaReveal';

export const OrganisersSection: React.FC = () => {
  return (
    <section
      id="organisers"
      aria-label="The Organisers and Production Units"
      className="pressbook-paper py-20 sm:py-28 border-b-4 border-[#1A1814]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Production House Billing Banner */}
        <CinemaReveal variant="pop">
          <div className="border-b-4 border-double border-[#1A1814] pb-10 mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="font-typewriter text-xs tracking-[0.28em] uppercase text-[#C1121F] mb-2">
                OFFICIAL PRODUCTION HOUSES · STUDIO CREDITS
              </p>
              <h2 className="mahaan-heading-paper text-4xl sm:text-6xl">
                {eventConfig.venue.department}
              </h2>
              <p className="font-cinema-serif font-bold text-xl sm:text-2xl tracking-[0.08em] uppercase text-[#1D2A6B] mt-2">
                {eventConfig.venue.institution}
              </p>
            </div>

            <p className="font-typewriter text-xs tracking-[0.2em] text-[#1A1814]/75 uppercase max-w-xs">
              ORGANISED COLLABORATIVELY BY THE THREE OFFICIAL TECHNICAL STUDENT BODIES OF SVCE
            </p>
          </div>
        </CinemaReveal>

        {/* Horizontal Architectural Production Unit Ledger (Replaces generic 3-card grid) */}
        <div className="divide-y-4 divide-[#1A1814] border-t-2 border-b-4 border-[#1A1814]">
          {eventConfig.organisingClubs.map((club, idx) => (
            <CinemaReveal key={club.id} variant="fade" delayMs={idx * 90}>
              <article className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left 2 Columns: Production Unit Number & Short Code */}
                <div className="lg:col-span-2 flex lg:flex-col items-baseline justify-between gap-2">
                  <span className="font-typewriter text-xs tracking-[0.24em] text-[#C1121F] uppercase font-bold">
                    UNIT 0{idx + 1}
                  </span>
                  <span className="mahaan-heading-paper text-3xl sm:text-4xl">
                    {club.shortName}
                  </span>
                </div>

                {/* Center 3 Columns: Unaltered Official Club Crest in Archival Plate */}
                <div className="lg:col-span-3 flex items-center justify-center bg-[#12100E] border-2 border-[#1A1814] p-6 shadow-[6px_6px_0px_#1A1814]">
                  <img
                    src={club.logoPath}
                    alt={club.fullName}
                    className="h-36 w-36 sm:h-40 sm:w-40 object-contain"
                  />
                </div>

                {/* Right 7 Columns: Editorial Studio Biography */}
                <div className="lg:col-span-7 space-y-3 lg:pl-4">
                  <p className="font-typewriter text-xs tracking-[0.2em] uppercase text-[#1D2A6B]">
                    {club.roleTitle}
                  </p>
                  <h3 className="font-cinema-serif font-black text-2xl sm:text-3xl tracking-[0.04em] uppercase text-[#1A1814]">
                    {club.fullName}
                  </h3>
                  <p className="font-editorial-serif text-base sm:text-lg text-[#1A1814]/90 leading-relaxed max-w-2xl">
                    {club.description}
                  </p>
                </div>
              </article>
            </CinemaReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
