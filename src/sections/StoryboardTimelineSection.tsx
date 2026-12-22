import React from 'react';
import { storyboardActs } from '../content/content';
import { MahaanTitle } from '../components/MahaanTitle';

export const StoryboardTimelineSection: React.FC = () => {
  return (
    <section
      id="timeline"
      className="relative isolate overflow-hidden text-[#F2ECE1] py-20 sm:py-28 border-b-4 border-[#5B0F18]"
    >
      {/* Background Image */}
      <img
        src="/assets/backgrounds/timeline-mixtape-bg.webp"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 z-0 h-full w-full object-cover pointer-events-none"
      />

      {/* Dark Background Overlay */}
      <div className="absolute inset-0 z-[1] bg-black/50 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Screenplay Title Header */}
        <div className="border-b-2 border-[#F2ECE1]/25 pb-10 mb-14 flex flex-col items-center text-center">
          <p className="font-typewriter text-xs tracking-[0.28em] uppercase text-[#FFB000] mb-2">
            THE SHOOTING SCRIPT · 24-HOUR CONTINUITY
          </p>

          <div className="w-full max-w-4xl my-2">
            <MahaanTitle
              text="THE SIX-ACT STORYBOARD"
              archHeight={42}
              fontSize={82}
              viewBoxWidth={960}
              viewBoxHeight={210}
            />
          </div>
        </div>

        {/* Continuous Screenplay Ledger */}
        <div className="divide-y-2 divide-[#F2ECE1]/20 border-t-2 border-b-2 border-[#F2ECE1]/30">
          {storyboardActs.map((act, index) => (
            <article
              key={act.actNumber}
              className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Act Numeral & Reel Code */}
              <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between gap-3">
                <span className="mahaan-heading text-6xl sm:text-7xl tabular-nums">
                  0{index + 1}
                </span>

                <div className="space-y-1 text-right lg:text-left">
                  <span className="block font-typewriter text-[11px] tracking-[0.18em] text-[#F2ECE1]/65 uppercase">
                    {act.reelLabel}
                  </span>
                </div>
              </div>

              {/* Act Title */}
              <div className="lg:col-span-4 space-y-2">
                <h3
                  className="mahaan-heading text-4xl sm:text-5xl"
                  style={{
                    color: '#E5A93C',
                    WebkitTextFillColor: '#E5A93C',
                  }}
                >
                  {act.actTitle}
                </h3>
              </div>

              {/* Screenplay Action */}
              <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-[#F2ECE1]/20 lg:pl-8">
                <p className="font-body text-base sm:text-lg text-[#F2ECE1]/90 leading-relaxed">
                  {act.scriptNotes}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};