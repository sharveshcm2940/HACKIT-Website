
import React, { useState } from 'react';
import { CinemaReveal } from '../components/CinemaReveal';

interface Sponsor {
  number: string;
  name: string;
  category: string;
  detailLabel: string;
  detailValue: string;
}

const sponsors: Sponsor[] = [
  {
    number: '01',
    name: "Shanju's Dad",
    category: 'SPONSOR',
    detailLabel: 'ADDITIONAL DETAILS',
    detailValue: 'Information to be added',
  },
  {
    number: '02',
    name: 'Shantababu',
    category: 'SPONSOR',
    detailLabel: 'ADDITIONAL DETAILS',
    detailValue: 'Information to be added',
  },
  {
    number: '03',
    name: 'Aravind (AL)',
    category: 'SPONSOR',
    detailLabel: 'ADDITIONAL DETAILS',
    detailValue: 'Information to be added',
  },
  {
    number: '04',
    name: 'Sanjeev Sriram',
    category: 'SPONSOR',
    detailLabel: 'ADDITIONAL DETAILS',
    detailValue: 'Information to be added',
  },
  {
    number: '05',
    name: 'Sasi Chander',
    category: 'ALUMNUS',
    detailLabel: 'BATCH',
    detailValue: 'To be updated',
  },
  {
    number: '06',
    name: 'Vishall',
    category: 'ALUMNUS',
    detailLabel: 'BATCH',
    detailValue: 'To be updated',
  },
  {
    number: '07',
    name: 'Karthik Sekar',
    category: 'ALUMNUS',
    detailLabel: 'BATCH',
    detailValue: 'To be updated',
  },
  {
    number: '08',
    name: 'Vishal Athreya',
    category: 'ALUMNUS',
    detailLabel: 'BATCH',
    detailValue: 'To be updated',
  },
];

interface SponsorCardProps {
  sponsor: Sponsor;
}

const SponsorCard: React.FC<SponsorCardProps> = ({ sponsor }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <button
      type="button"
      aria-expanded={expanded}
      onClick={() => setExpanded((current) => !current)}
      className={`
        group relative w-full min-w-0 min-h-[220px] text-left
        bg-[#090807]/95 border px-5 py-6 sm:px-6 sm:py-7
        transition-all duration-300 ease-out
        hover:-translate-y-1
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-[#E5A93C]
        ${
          expanded
            ? 'border-[#E5A93C]'
            : 'border-[#5B0F18]/70 hover:border-[#E5A93C]/80'
        }
      `}
    >
      <span
        className={`
          absolute top-0 left-0 h-[3px] bg-[#E5A93C]
          transition-all duration-300
          ${expanded ? 'w-full' : 'w-12 group-hover:w-full'}
        `}
      />

      <div className="flex items-center justify-between gap-2 mb-6">
        <span className="font-typewriter text-xs tracking-widest text-[#A83A45]">
          {sponsor.number}
        </span>

        <span className="font-typewriter text-[9px] sm:text-[10px] tracking-wider text-[#C9A15A] uppercase">
          {sponsor.category}
        </span>
      </div>

      <h4 className="font-cinema-serif font-bold text-lg sm:text-xl lg:text-2xl leading-tight uppercase text-[#F2ECE1] group-hover:text-[#E5A93C] transition-colors duration-300 break-words">
        {sponsor.name}
      </h4>

      <p className="font-typewriter text-[9px] tracking-wider text-[#C9A15A]/80 mt-4 uppercase">
        HACKIT 5.0 · SUPPORTER
      </p>

      <div
        className={`
          grid transition-all duration-300 ease-in-out
          ${
            expanded
              ? 'grid-rows-[1fr] opacity-100 mt-5'
              : 'grid-rows-[0fr] opacity-0 mt-0 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-5 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 group-focus-visible:mt-5'
          }
        `}
      >
        <div className="overflow-hidden">
          <div className="border-t border-[#5B0F18]/70 pt-4">
            <p className="font-typewriter text-[9px] tracking-widest text-[#C9A15A] uppercase mb-2">
              {sponsor.detailLabel}
            </p>

            <p className="font-editorial-serif text-base text-[#F2ECE1]/85">
              {sponsor.detailValue}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-5 pt-4 border-t border-[#F2ECE1]/10">
        <span className="font-typewriter text-[9px] tracking-wider text-[#F2ECE1]/35 uppercase">
          HACKIT 5.0
        </span>

        <span
          className={`text-[#E5A93C] text-base transition-transform duration-300 ${
            expanded ? 'rotate-180' : 'group-hover:translate-y-1'
          }`}
        >
          ↓
        </span>
      </div>
    </button>
  );
};

export const VenueAndSponsorsSection: React.FC = () => {
  const leftSponsors = sponsors.slice(0, 4);
  const rightSponsors = sponsors.slice(4, 8);

  return (
    <section className="relative overflow-hidden bg-[#070605] text-[#F2ECE1] py-16 sm:py-20 lg:py-24 border-b-4 border-[#5B0F18]">
      {/* Background Atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(91,15,24,0.12), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <CinemaReveal variant="pop">
          <div className="text-center mb-10 sm:mb-12 lg:mb-14">
            <p className="font-typewriter text-xs tracking-[0.26em] uppercase text-[#E5A93C] mb-4">
              HACKIT 5.0 · WITH GRATITUDE
            </p>

            <h3 className="mahaan-heading text-3xl sm:text-4xl lg:text-5xl uppercase">
              THE PEOPLE BEHIND THE SHOW
            </h3>

            <p className="font-editorial-serif text-sm sm:text-base text-[#F2ECE1]/60 mt-4">
              A special acknowledgement to our supporters.
            </p>

            <div className="flex items-center justify-center gap-3 mt-6">
              <span className="h-px w-12 bg-[#5B0F18]" />
              <span className="text-[#E5A93C] text-xs">✦</span>
              <span className="h-px w-12 bg-[#5B0F18]" />
            </div>
          </div>
        </CinemaReveal>

        {/* Main Sponsor Composition */}
        <CinemaReveal variant="fade">
          <div className="
            grid grid-cols-1
            xl:grid-cols-[1.25fr_0.65fr_1.25fr]
            gap-5 xl:gap-4
            items-center
          ">
            {/* LEFT SIDE */}
            <div className="grid grid-cols-2 gap-4 sm:gap-5 order-2 xl:order-1">
              {leftSponsors.map((sponsor) => (
                <SponsorCard
                  key={sponsor.number}
                  sponsor={sponsor}
                />
              ))}
            </div>

            {/* CENTRE: Director's Chair */}
            <div className="
              relative order-1 xl:order-2
              min-h-[260px] sm:min-h-[320px] xl:min-h-[390px]
              overflow-hidden
            ">
              <div
                className="absolute inset-0 bg-contain bg-center bg-no-repeat"
                style={{
                  backgroundImage:
                    "url('/assets/backgrounds/sponsor-director-chair.png')",
                }}
                aria-hidden="true"
              />

              <div className="absolute inset-0 bg-black/30 pointer-events-none" />

              <div className="absolute inset-0 bg-gradient-to-r from-[#070605]/35 via-transparent to-[#070605]/35 pointer-events-none" />

              <div className="absolute inset-0 bg-gradient-to-t from-[#070605]/80 via-transparent to-[#070605]/20 pointer-events-none" />

              <div className="absolute inset-x-0 bottom-4 sm:bottom-6 text-center">
                <span className="font-typewriter text-[9px] sm:text-xs tracking-[0.3em] text-[#E5A93C] uppercase">
                  HACKIT 5.0
                </span>

                <div className="flex items-center justify-center gap-3 mt-2">
                  <span className="h-px w-8 bg-[#8B1E2D]" />
                  <span className="text-[#E5A93C] text-xs">✦</span>
                  <span className="h-px w-8 bg-[#8B1E2D]" />
                </div>

                <p className="font-cinema-serif text-xs sm:text-sm tracking-[0.18em] uppercase text-[#F2ECE1] mt-2">
                  Behind Every Great Show
                </p>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="grid grid-cols-2 gap-4 sm:gap-5 order-3">
              {rightSponsors.map((sponsor) => (
                <SponsorCard
                  key={sponsor.number}
                  sponsor={sponsor}
                />
              ))}
            </div>
          </div>
        </CinemaReveal>

        {/* Closing Note */}
        <CinemaReveal variant="fade">
          <div className="text-center mt-12 sm:mt-14">
            <p className="font-typewriter text-[9px] sm:text-xs tracking-[0.22em] uppercase text-[#E5A93C]/80">
              A SPECIAL THANK YOU
            </p>

            <p className="font-editorial-serif text-sm text-[#F2ECE1]/50 mt-3">
              To everyone who believes in the next generation of innovators.
            </p>
          </div>
        </CinemaReveal>
      </div>
    </section>
  );
};
