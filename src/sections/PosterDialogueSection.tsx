import React, { useState } from 'react';
import { kollywoodDialogues, teaserTaglines } from '../content/content';
import { cinemaSound } from '../utils/sound';
import { MahaanTitle } from '../components/MahaanTitle';
import { CinemaReveal } from '../components/CinemaReveal';

export const PosterDialogueSection: React.FC = () => {
  const [shaking, setShaking] = useState(false);

  const handlePosterHit = () => {
    cinemaSound.playKick(0.95, true);
    cinemaSound.playTheatreWhistle(true);
    cinemaSound.playKollywoodBraam(55, 1.1, true);
    setShaking(true);
    window.setTimeout(() => setShaking(false), 420);
  };

  return (
    <section
      aria-label="Kollywood Wall Posters and Dialogues"
      className={`bg-[#050404] text-[#F2ECE1] py-20 sm:py-28 border-b-4 border-[#1A1814] overflow-hidden ${
        shaking ? 'animate-teaser-shake' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Editorial Heading with Arched Mahaan Title */}
        <div className="flex flex-col items-center text-center border-b border-[#E5A93C]/25 pb-10">
          <p className="font-typewriter text-xs tracking-[0.28em] uppercase text-[#E5A93C] mb-2">
            MOUNT ROAD LITHOGRAPH WALL · THE DIALOGUE REELS
          </p>

          <CinemaReveal variant="pop" withFlare className="w-full max-w-4xl my-2">
            <MahaanTitle
              text="CODING · CINEMA · CHAOS"
              archHeight={42}
              fontSize={82}
              viewBoxWidth={960}
              viewBoxHeight={210}
            />
          </CinemaReveal>

          <p className="font-tamil font-extrabold text-xl sm:text-2xl text-[#E5A93C] mt-2">
            {teaserTaglines.tamilOpening}
          </p>
        </div>

        {/* Spread 1: Widescreen 2.39:1 Frame + Authentic Centered Screenplay Script */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left 6 Columns: 35mm Widescreen Cinema Still with Burned-In Yellow Subtitles */}
          <div
            onClick={handlePosterHit}
            className="lg:col-span-6 relative min-h-[420px] border-2 border-[#E5A93C]/50 bg-[#0A0807] overflow-hidden cursor-pointer flex flex-col justify-between p-6 sm:p-8"
          >
            <img
              src="/assets/teaser/bg1.jpg"
              alt="Kollywood Classic Poster Collage"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 animate-cinema-drift"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050404] via-[#050404]/45 to-[#050404]/75" />

            <div className="relative z-10 flex items-center justify-between border-b border-[#E5A93C]/30 pb-3 font-typewriter text-xs tracking-[0.22em] text-[#E5A93C] uppercase">
              <span>REEL 01 · EXT. SVCE CAMPUS</span>
              <span>35MM ANAMORPHIC</span>
            </div>

            <div className="relative z-10 space-y-3 pt-16 text-center">
              <p className="cinema-subtitle text-2xl sm:text-3xl leading-snug">
                {kollywoodDialogues[0].line}
              </p>
              <p className="font-typewriter text-xs tracking-[0.14em] text-[#F2ECE1]/80 uppercase">
                {kollywoodDialogues[0].subtext}
              </p>
            </div>
          </div>

          {/* Right 6 Columns: Authentic Typewritten Screenplay Dialogue Page */}
          <div
            onClick={handlePosterHit}
            className="lg:col-span-6 pressbook-paper border-4 border-[#1A1814] p-7 sm:p-10 cursor-pointer flex flex-col justify-between"
          >
            <div className="flex items-center justify-between border-b-2 border-[#1A1814] pb-3 font-typewriter text-xs tracking-[0.22em] text-[#1A1814] uppercase">
              <span>SHOOTING SCRIPT · SCENE 04</span>
              <span className="text-[#C1121F] font-bold">INT. WAR ROOM — NIGHT</span>
            </div>

            <div className="my-6 space-y-6 text-center max-w-lg mx-auto">
              {/* Villain Cue */}
              <div className="space-y-1.5">
                <p className="font-typewriter text-xs tracking-[0.28em] uppercase text-[#C1121F] font-bold">
                  THE 24-HOUR CLOCK (V.O.)
                </p>
                <p className="font-editorial-serif italic text-xl sm:text-2xl text-[#1A1814] leading-snug">
                  {kollywoodDialogues[1].line}
                </p>
              </div>

              {/* Hero Cue */}
              <div className="space-y-1.5 pt-2 border-t border-[#1A1814]/20">
                <p className="font-typewriter text-xs tracking-[0.28em] uppercase text-[#1D2A6B] font-bold">
                  THE LEAD BUILDER
                </p>
                <p className="mahaan-heading-paper text-2xl sm:text-3xl">
                  {kollywoodDialogues[2].line}
                </p>
              </div>

              {/* Face-Off Cue */}
              <div className="space-y-1.5 pt-2 border-t border-[#1A1814]/20">
                <p className="font-typewriter text-xs tracking-[0.28em] uppercase text-[#1A1814]/70">
                  THE SHOWDOWN · 86,400 SECONDS
                </p>
                <p className="font-cinema-serif font-bold text-base sm:text-lg text-[#1A1814] leading-snug">
                  {kollywoodDialogues[3].line}
                </p>
              </div>
            </div>

            <div className="border-t-2 border-[#1A1814] pt-3 flex items-center justify-between font-typewriter text-[11px] tracking-[0.2em] text-[#1A1814]/70 uppercase">
              <span>[ CLICK SCRIPT FOR THEATRE WHISTLE &amp; BRAAM ]</span>
              <span>PAGE 24</span>
            </div>
          </div>
        </div>

        {/* Spread 2: Full-Bleed Mass Interval Block Poster ("AND THEN... HE WALKS IN") */}
        <CinemaReveal variant="pop" withFlare>
          <div
            onClick={handlePosterHit}
            className="relative border-2 border-[#E5A93C] bg-[#080605] p-8 sm:p-14 lg:p-16 overflow-hidden cursor-pointer"
          >
            <img
              src="/assets/teaser/bg2.jpg"
              alt="Kollywood Mass Interval Poster Backdrop"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28 animate-cinema-drift"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050404] via-[#050404]/85 to-[#050404]/65" />

            <div className="relative z-10 max-w-5xl space-y-6">
              <p className="font-typewriter text-xs sm:text-sm tracking-[0.35em] uppercase text-[#E5A93C]">
                INTERVAL BLOCK · MASS ENTRY
              </p>

              <blockquote className="mahaan-heading text-4xl sm:text-6xl lg:text-7xl">
                {kollywoodDialogues[4].line}
              </blockquote>

              <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center border-t border-[#E5A93C]/30">
                <div>
                  <p className="font-cinema-serif font-black text-xl sm:text-2xl tracking-[0.06em] uppercase text-[#E5A93C] leading-snug">
                    “NAAN LATE-A VANDHAALUM… LATEST-A THAAN VARUVEN!”
                  </p>
                </div>
                <div className="md:text-right">
                  <p className="mahaan-heading text-3xl sm:text-4xl">
                    “IDHU HACKATHON ILLA… POAR!”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CinemaReveal>
      </div>
    </section>
  );
};
