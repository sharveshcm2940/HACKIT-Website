import React, { useEffect, useMemo, useState } from 'react';
import { storyboardActs } from '../content/content';
import { MahaanTitle } from '../components/MahaanTitle';

type StoryboardAct = (typeof storyboardActs)[number];

export const StoryboardTimelineSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeAct, setActiveAct] = useState<StoryboardAct | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const acts = useMemo(() => storyboardActs ?? [], []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches) setIsPlaying(false);

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsPlaying(false);
    };

    media.addEventListener?.('change', handleChange);
    return () => media.removeEventListener?.('change', handleChange);
  }, []);

  const shouldMove = isPlaying && !isHovered && !activeAct && acts.length > 1;

  return (
    <section
      id="timeline"
      className="overflow-hidden border-b-4 border-[#1A1814] bg-[#070605] py-10 text-[#F2ECE1] sm:py-14"
      aria-labelledby="storyboard-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-6 flex flex-col items-center border-b border-[#F2ECE1]/20 pb-5 text-center">
          <p className="mb-2 font-typewriter text-[10px] uppercase tracking-[0.24em] text-[#FFB000] sm:text-xs">
            THE SHOOTING SCRIPT · 24-HOUR CONTINUITY
          </p>

          <div className="w-full max-w-3xl">
            <MahaanTitle
              text="THE SIX-ACT STORYBOARD"
              archHeight={30}
              fontSize={60}
              viewBoxWidth={960}
              viewBoxHeight={160}
            />
          </div>

          <p className="mt-2 max-w-xl font-body text-xs leading-5 text-[#F2ECE1]/65 sm:text-sm">
            Six acts. One continuous story. Follow the screenplay from beginning to end.
          </p>
        </header>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#E5A93C]" />
            <span className="font-typewriter text-[10px] tracking-[0.16em] text-[#F2ECE1]/65">
              {acts.length.toString().padStart(2, '0')} ACTS · CONTINUOUS REEL
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((playing) => !playing)}
              className="inline-flex items-center gap-2 border border-[#E5A93C]/70 bg-black px-4 py-2 font-typewriter text-[10px] font-bold tracking-[0.14em] text-[#E5A93C] transition-colors hover:bg-[#E5A93C] hover:text-[#070605] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C]"
              aria-pressed={isPlaying}
              aria-label={isPlaying ? 'Pause storyboard scrolling' : 'Play storyboard scrolling'}
            >
              {isPlaying ? (
                <>
                  <span aria-hidden="true">Ⅱ</span> PAUSE
                </>
              ) : (
                <>
                  <span aria-hidden="true">▶</span> PLAY
                </>
              )}
            </button>

            <span className="hidden font-typewriter text-[10px] tracking-wider text-[#F2ECE1]/45 sm:inline">
              HOVER TO PAUSE
            </span>
          </div>
        </div>

        <div
          className="relative overflow-hidden border-y border-[#E5A93C]/35 py-3"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsHovered(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsHovered(false);
            }
          }}
        >
          <div
            className="storyboard-marquee flex w-max gap-4 pr-4"
            style={{
              '--storyboard-duration': `${Math.max(acts.length * 7, 35)}s`,
              animationPlayState: shouldMove ? 'running' : 'paused',
            } as React.CSSProperties}
          >
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 gap-4"
                aria-hidden={copy === 1}
              >
                {acts.map((act, index) => (
                  <button
                    key={`${copy}-${act.actNumber}`}
                    type="button"
                    tabIndex={copy === 1 ? -1 : 0}
                    onClick={() => setActiveAct(act)}
                    className="group flex h-[190px] w-[270px] shrink-0 flex-col justify-between border border-[#E5A93C]/35 bg-black/85 p-4 text-left transition-colors hover:border-[#E5A93C] hover:bg-[#100E0B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A93C] sm:h-[205px] sm:w-[320px] sm:p-5"
                    aria-label={`Open Act ${index + 1}: ${act.actTitle}`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="mahaan-heading text-4xl leading-none text-[#E5A93C] sm:text-5xl">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="pt-1 text-right font-typewriter text-[9px] uppercase tracking-[0.16em] text-[#F2ECE1]/50">
                        {act.reelLabel}
                      </span>
                    </div>

                    <div>
                      <h3
                        className="mahaan-heading line-clamp-2 text-2xl leading-tight text-[#E5A93C] sm:text-3xl"
                        style={{ WebkitTextFillColor: '#E5A93C' }}
                      >
                        {act.actTitle}
                      </h3>
                      <p className="mt-2 line-clamp-2 font-body text-xs leading-5 text-[#F2ECE1]/75 sm:text-sm">
                        {act.scriptNotes}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#F2ECE1]/15 pt-2">
                      <span className="font-typewriter text-[9px] tracking-[0.15em] text-[#F2ECE1]/45">
                        ACT {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-typewriter text-[9px] font-bold tracking-[0.14em] text-[#E5A93C] group-hover:text-[#F2ECE1]">
                        VIEW SCRIPT ↗
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          <p className="font-typewriter text-[9px] tracking-[0.12em] text-[#F2ECE1]/40">
            SELECT AN ACT TO READ THE FULL SCREENPLAY
          </p>
        </div>
      </div>

      {activeAct && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveAct(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="storyboard-act-title"
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[#E5A93C]/60 bg-[#070605] p-5 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F2ECE1]/20 pb-4">
              <div>
                <p className="font-typewriter text-[10px] tracking-[0.18em] text-[#E5A93C]">
                  {activeAct.reelLabel}
                </p>
                <h3
                  id="storyboard-act-title"
                  className="mahaan-heading mt-2 text-3xl text-[#E5A93C] sm:text-4xl"
                  style={{ WebkitTextFillColor: '#E5A93C' }}
                >
                  {activeAct.actTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveAct(null)}
                className="text-2xl leading-none text-[#F2ECE1] hover:text-[#E5A93C]"
                aria-label="Close act details"
              >
                ×
              </button>
            </div>

            <p className="mt-5 whitespace-pre-line font-body text-sm leading-7 text-[#F2ECE1]/90 sm:text-base">
              {activeAct.scriptNotes}
            </p>

            <div className="mt-6 flex justify-end border-t border-[#F2ECE1]/20 pt-4">
              <button
                type="button"
                onClick={() => setActiveAct(null)}
                className="border border-[#E5A93C] px-5 py-2 font-typewriter text-[10px] font-bold tracking-[0.14em] text-[#E5A93C] transition-colors hover:bg-[#E5A93C] hover:text-[#070605]"
              >
                CLOSE
              </button>
            </div>
          </section>
        </div>
      )}

      <style>{`
        @keyframes storyboard-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .storyboard-marquee {
          animation: storyboard-scroll var(--storyboard-duration, 42s) linear infinite;
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .storyboard-marquee {
            animation: none !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
};
