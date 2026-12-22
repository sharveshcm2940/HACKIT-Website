import React from 'react';
import { eventConfig } from '../config/event.config';
import { CinemaReveal } from '../components/CinemaReveal';

const GROUP_PHOTO_MAP: Record<string, string> = {
  ait: '/assets/ait-group.jpeg',
  csi: '/assets/csi-group.jpeg',
  cybernova: '/assets/cybernova-group.jpeg',
};

const getGroupPhoto = (clubId: string, shortName?: string): string => {
  const key = `${clubId} ${shortName ?? ''}`.toLowerCase();
  if (key.includes('ait')) return GROUP_PHOTO_MAP.ait;
  if (key.includes('csi')) return GROUP_PHOTO_MAP.csi;
  if (key.includes('cyber')) return GROUP_PHOTO_MAP.cybernova;
  return '';
};

export const OrganisersSection: React.FC = () => {
  return (
    <section
      id="organisers"
      aria-label="The Organisers and Production Units"
      className="relative isolate w-full overflow-hidden text-[#F2ECE1] py-12 sm:py-16 border-b-4 border-[#1A1814]"
    >
      {/* Faded Following Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center md:bg-fixed"
        style={{
          backgroundImage:
            "url('/assets/backgrounds/kollywood-poster-collage1.webp')",
        }}
        aria-hidden="true"
      />
      {/* Dark Faded Overlay */}
      <div
        className="absolute inset-0 -z-10 bg-black/75 backdrop-blur-[1px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Compact Header */}
        <CinemaReveal variant="pop">
          <div className="border-b-4 border-double border-[#F2ECE1]/30 pb-6 mb-8 flex flex-col items-center gap-2">
            <p className="font-typewriter text-xl sm:text-2xl lg:text-3xl font-bold tracking-[0.2em] uppercase text-[#E5A93C] leading-tight">
              OFFICIAL PRODUCTION HOUSES · STUDIO CREDITS
            </p>
            <h2 className="mahaan-heading text-sm sm:text-base text-[#F2ECE1]">
              {eventConfig.venue.department}
            </h2>
            <p className="font-cinema-serif font-bold text-base sm:text-lg tracking-[0.08em] uppercase text-[#F2ECE1]/85">
              {eventConfig.venue.institution.replace(/\s*\(SVCE\)\s*/gi, '')}
            </p>
          </div>
        </CinemaReveal>

        {/* Compact Production Unit Cards */}
        <div className="divide-y-2 divide-[#F2ECE1]/20 border-b-4 border-[#F2ECE1]/30">
          {eventConfig.organisingClubs.map((club, idx) => {
            const groupPhoto = getGroupPhoto(club.id, club.shortName);
            const isEven = idx % 2 === 1;

            return (
              <CinemaReveal key={club.id} variant="fade" delayMs={idx * 90}>
                <article className="py-6 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center">
                  {/* Club Logo & Credits Info */}
                  <div
                    className={`md:col-span-5 flex flex-col items-center gap-2.5 ${
                      isEven ? 'md:order-2' : 'md:order-1'
                    }`}
                  >
                    <span className="font-typewriter text-[10px] tracking-[0.24em] text-[#E5A93C] uppercase font-bold">
                      UNIT 0{idx + 1}
                    </span>

                    <div className="p-1.5 rounded-full border-2 border-[#E5A93C] bg-[#FAF6EC] shadow-[3px_3px_0px_#C1121F]">
                      <img
                        src={club.logoPath}
                        alt={`${club.fullName} logo`}
                        className="h-16 w-16 sm:h-20 sm:w-20 object-contain rounded-full"
                      />
                    </div>

                    <div className="space-y-1 max-w-xs">
                      <h3 className="font-cinema-serif font-black text-lg sm:text-xl tracking-[0.05em] uppercase text-[#F2ECE1] leading-snug">
                        {club.fullName}
                      </h3>
                      {club.roleTitle && (
                        <p className="font-typewriter text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-[#E5A93C] font-bold">
                          {club.roleTitle}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Smaller Framed Group Photo */}
                  <div
                    className={`md:col-span-7 ${
                      isEven ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    {groupPhoto && (
                      <figure className="relative mx-auto max-w-md bg-[#FAF6EC] border-2 border-[#1A1814] p-2 shadow-[6px_6px_0px_#C1121F]">
                        <div className="overflow-hidden border border-[#1A1814]/40 bg-[#1A1814]">
                          <img
                            src={groupPhoto}
                            alt={`${club.fullName} organising team`}
                            className="w-full h-44 sm:h-52 object-cover object-center hover:scale-[1.02] transition-transform duration-500"
                          />
                        </div>
                        <figcaption className="mt-1.5 flex items-center justify-between gap-2 font-typewriter text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-[#1A1814]/80">
                          <span>{club.shortName || `UNIT 0${idx + 1}`} CREW</span>
                          <span className="text-[#C1121F] font-bold">
                            UNIT 0{idx + 1} · {eventConfig.eventName}
                          </span>
                        </figcaption>
                      </figure>
                    )}
                  </div>
                </article>
              </CinemaReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};