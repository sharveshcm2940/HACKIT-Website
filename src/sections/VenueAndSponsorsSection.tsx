import React from 'react';
import { eventConfig } from '../config/event.config';
import { CinemaReveal } from '../components/CinemaReveal';

export const VenueAndSponsorsSection: React.FC = () => {
  return (
    <section
      id="venue"
      className="bg-[#0B0908] text-[#F2ECE1] py-20 sm:py-28 border-b-4 border-[#1A1814]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Part 1: The Venue — Location Call Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <CinemaReveal variant="pop" withFlare>
              <p className="font-typewriter text-xs tracking-[0.28em] uppercase text-[#E5A93C]">
                THE SOUNDSTAGE &amp; FILMING LOCATION
              </p>
              <h2 className="mahaan-heading text-5xl sm:text-7xl mt-2">
                THE VENUE
              </h2>
              <p className="font-typewriter text-xs tracking-[0.2em] text-[#E82114] uppercase pt-2">
                24-HOUR ON-CAMPUS NATIONAL MARATHON
              </p>
            </CinemaReveal>
          </div>

          <div className="lg:col-span-7 border-l-4 border-[#E5A93C] pl-6 sm:pl-10 space-y-6">
            <CinemaReveal variant="pop" delayMs={100}>
              <h3 className="mahaan-heading text-3xl sm:text-5xl">
                {eventConfig.venue.institution}
              </h3>

              <p className="font-cinema-serif font-bold text-xl sm:text-2xl tracking-[0.1em] uppercase text-[#E5A93C] mt-3">
                {eventConfig.venue.department}
              </p>
            </CinemaReveal>

            <CinemaReveal variant="fade" delayMs={160}>
              <p className="font-editorial-serif text-base sm:text-lg text-[#F2ECE1]/85 leading-relaxed max-w-2xl">
                Hosted on campus at Sri Venkateswara College of Engineering (SVCE), the Department
                of Information Technology—together with AIT, CSI SVCE and Cyber Nova—welcomes teams
                from across the country for 24 hours of uninterrupted prototype building.
              </p>

              <div className="pt-5">
                <a
                  href={eventConfig.venue.googleMapsQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border-2 border-[#E5A93C] bg-[#16120F] px-7 py-3.5 font-cinema-serif font-bold text-base sm:text-lg tracking-[0.12em] uppercase text-[#E5A93C] hover:bg-[#E5A93C] hover:text-[#100D0B] transition"
                >
                  Open SVCE Campus in Google Maps ↗
                </a>
              </div>
            </CinemaReveal>
          </div>
        </div>

        {/* Part 2: Executive Producers / Sponsors Billing */}
        <div id="sponsors" className="border-t-2 border-[#F2ECE1]/20 pt-16">
          <CinemaReveal variant="pop">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <p className="font-typewriter text-xs tracking-[0.26em] uppercase text-[#E5A93C] mb-2">
                  CO-PRODUCERS &amp; PARTNERSHIPS
                </p>
                <h3 className="mahaan-heading text-3xl sm:text-5xl">
                  EXECUTIVE PRODUCERS &amp; SPONSORS
                </h3>
              </div>
              <span className="font-typewriter text-xs tracking-[0.2em] text-[#F2ECE1]/60 uppercase">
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
            <div className="border-t border-b border-[#F2ECE1]/25 py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <p className="font-editorial-serif text-base sm:text-lg text-[#F2ECE1]/80 leading-relaxed max-w-3xl">
                Official title sponsors, venue partners and industry co-producers for{' '}
                <strong className="text-[#E5A93C]">{eventConfig.eventName}</strong> will be billed
                here upon formal announcement by the Department of Information Technology, SVCE.
              </p>
              <span className="font-typewriter text-xs tracking-[0.22em] text-[#E5A93C] uppercase shrink-0">
                [ BILLING SLATE RESERVED ]
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
