import React from 'react';
import { eventConfig } from '../config/event.config';
import { CinemaReveal } from '../components/CinemaReveal';

export const VenueAndSponsorsSection: React.FC = () => {
  return (
    <section className="bg-[#0B0908] text-[#F2ECE1] py-20 sm:py-28 border-b-4 border-[#1A1814]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-24 text-center">

        {/* Part 1: Executive Producers / Sponsors */}
        <div id="sponsors" className="space-y-10">
          <CinemaReveal variant="pop">
            <div className="flex flex-col items-center gap-2">
              <p className="font-typewriter text-xs tracking-[0.26em] uppercase text-[#E5A93C]">
                CO-PRODUCERS &amp; PARTNERSHIPS
              </p>
              <h3 className="mahaan-heading text-3xl sm:text-5xl">
                EXECUTIVE PRODUCERS &amp; SPONSORS
              </h3>
              <span className="font-typewriter text-xs tracking-[0.2em] text-[#F2ECE1]/60 uppercase pt-1">
                OFFICIAL HACKIT 5.0 BILLING
              </span>
            </div>
          </CinemaReveal>

          {eventConfig.sponsors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {eventConfig.sponsors.map((sponsor) => (
                <div
                  key={sponsor.name}
                  className="border-2 border-[#F2ECE1]/30 bg-[#171310] p-8 text-center space-y-3"
                >
                  <span className="block font-typewriter text-xs tracking-[0.22em] text-[#E5A93C] uppercase">
                    {sponsor.tier}
                  </span>
                  {sponsor.logoUrl ? (
                    <img
                      src={sponsor.logoUrl}
                      alt={sponsor.name}
                      className="h-16 mx-auto object-contain"
                    />
                  ) : (
                    <p className="mahaan-heading text-2xl">{sponsor.name}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="border-t border-b border-[#F2ECE1]/25 py-8 flex flex-col items-center gap-4">
              <p className="font-editorial-serif text-base sm:text-lg text-[#F2ECE1]/80 leading-relaxed max-w-2xl">
                Official title sponsors, venue partners and industry co-producers for{' '}
                <strong className="text-[#E5A93C]">{eventConfig.eventName}</strong> will be billed
                here upon formal announcement by the Department of Information Technology.
              </p>
              <span className="font-typewriter text-xs tracking-[0.22em] text-[#E5A93C] uppercase">
                [ BILLING SLATE RESERVED ]
              </span>
            </div>
          )}
        </div>

        

      </div>
    </section>
  );
};