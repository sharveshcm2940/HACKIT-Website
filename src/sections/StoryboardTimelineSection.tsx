import React from 'react';
import { storyboardActs } from '../content/content';
import { eventConfig } from '../config/event.config';
import { MahaanTitle } from '../components/MahaanTitle';
import { CinemaReveal } from '../components/CinemaReveal';

export const StoryboardTimelineSection: React.FC = () => {
  return (
    <section
      id="timeline"
      className="bg-[#070605] text-[#F2ECE1] py-20 sm:py-28 border-b-4 border-[#1A1814]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Screenplay Title Header with Arched Mahaan Title */}
        <div className="border-b-2 border-[#F2ECE1]/25 pb-10 mb-14 flex flex-col items-center text-center">
          <p className="font-typewriter text-xs tracking-[0.28em] uppercase text-[#FFB000] mb-2">
            THE SHOOTING SCRIPT · 24-HOUR CONTINUITY
          </p>

          <CinemaReveal variant="pop" withFlare className="w-full max-w-4xl my-2">
            <MahaanTitle
              text="THE SIX-ACT STORYBOARD"
              archHeight={42}
              fontSize={82}
              viewBoxWidth={960}
              viewBoxHeight={210}
            />
          </CinemaReveal>

          <p className="font-typewriter text-xs tracking-[0.22em] text-[#F2ECE1]/70 uppercase mt-2">
            {eventConfig.datesDisplay} · {eventConfig.venue.institution}
          </p>
        </div>

        {/* Continuous Screenplay Ledger */}
        <div className="divide-y-2 divide-[#F2ECE1]/20 border-t-2 border-b-2 border-[#F2ECE1]/30">
          {storyboardActs.map((act, index) => (
            <CinemaReveal key={act.actNumber} variant="pop" withFlare={index % 2 === 0}>
              <article className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Left 3 Columns: Oversized Mahaan 3D Act Numeral & Reel Code */}
                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-start justify-between gap-3">
                  <span className="mahaan-heading text-6xl sm:text-7xl tabular-nums">
                    0{index + 1}
                  </span>
                  <div className="space-y-1 text-right lg:text-left">
                    <span className="block font-typewriter text-xs tracking-[0.24em] text-[#FFB000] uppercase">
                      {act.actNumber}
                    </span>
                    <span className="block font-typewriter text-[11px] tracking-[0.18em] text-[#F2ECE1]/55 uppercase">
                      {act.reelLabel}
                    </span>
                  </div>
                </div>

                {/* Center 4 Columns: Act Title & Stage Subtitle */}
                <div className="lg:col-span-4 space-y-2">
                  <h3 className="mahaan-heading text-4xl sm:text-5xl">
                    {act.actTitle}
                  </h3>
                  <p className="font-display text-2xl sm:text-3xl tracking-[0.06em] uppercase text-[#FFB000] leading-tight">
                    {act.stageSubtitle}
                  </p>
                  <p className="font-typewriter text-xs text-[#F2ECE1]/70 italic pt-1">
                    “{act.cinematicCue}”
                  </p>
                </div>

                {/* Right 5 Columns: Screenplay Action & Deliverable */}
                <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-[#F2ECE1]/20 lg:pl-8">
                  <p className="font-body text-base sm:text-lg text-[#F2ECE1]/90 leading-relaxed">
                    {act.scriptNotes}
                  </p>
                  <div className="inline-block border border-[#FFB000]/45 bg-[#171310] px-3.5 py-1.5 font-typewriter text-xs tracking-[0.18em] text-[#FFB000] uppercase">
                    FOCUS: {act.deliverableFocus}
                  </div>
                </div>
              </article>
            </CinemaReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
