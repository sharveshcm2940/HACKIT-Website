import React from 'react';
import { eventConfig } from '../config/event.config';
import { CinemaReveal } from '../components/CinemaReveal';

const sixBeats = ['IDEA.', 'TEAM.', 'CODE.', 'BUILD.', 'DEMO.', 'WIN.'];

const experienceScenes = [
  {
    num: 'I',
    title: '24 Hours of Continuous Innovation',
    note: 'Round-the-clock prototype engineering at SVCE where teams build without interruption.',
  },
  {
    num: 'II',
    title: 'Real-World Industry Problem Domains',
    note: 'Practical challenges introduced from industries requiring feasible, technology-driven solutions.',
  },
  {
    num: 'III',
    title: 'Interdisciplinary Team Collaboration',
    note: 'Students from diverse academic backgrounds combining system design, domain insight and rapid execution.',
  },
  {
    num: 'IV',
    title: 'Working Prototype over Theory',
    note: 'A prototype-oriented format focused on building, testing, refining and demonstrating live working solutions.',
  },
];

const juryBallot = [
  {
    code: 'PILLAR 01',
    title: 'INNOVATION',
    desc: 'Originality of the concept, creative application of emerging technologies and thinking beyond conventional approaches.',
  },
  {
    code: 'PILLAR 02',
    title: 'TECHNICAL IMPLEMENTATION',
    desc: 'Engineering quality, system architecture, functional completeness and working prototype stability.',
  },
  {
    code: 'PILLAR 03',
    title: 'FEASIBILITY',
    desc: 'Practical viability, realistic execution and readiness to solve the target problem statement.',
  },
  {
    code: 'PILLAR 04',
    title: 'REAL-WORLD IMPACT',
    desc: 'Tangible value, relevance to industry challenges and potential to create meaningful outcomes.',
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="the-experience"
      className="pressbook-paper py-20 sm:py-28 border-b-4 border-[#1A1814]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Teaser Montage Strip: IDEA. TEAM. CODE. BUILD. DEMO. WIN. */}
        <div className="border-t-4 border-b-4 border-[#1A1814] py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center items-center">
          {sixBeats.map((word, idx) => (
            <CinemaReveal key={word} variant="pop" delayMs={idx * 70}>
              <span className="mahaan-heading-paper text-3xl sm:text-4xl lg:text-5xl block">
                {word}
              </span>
            </CinemaReveal>
          ))}
        </div>

        {/* Main Split Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 6 Columns: What Happens on the SVCE Production Floor */}
          <div className="lg:col-span-6 space-y-8">
            <CinemaReveal variant="pop">
              <div className="space-y-2">
                <p className="font-typewriter text-xs tracking-[0.25em] uppercase text-[#C1121F]">
                  ON THE SOUNDSTAGE · {eventConfig.eventName}
                </p>
                <h2 className="mahaan-heading-paper text-5xl sm:text-6xl">
                  THE 24-HOUR PRODUCTION EXPERIENCE
                </h2>
              </div>
            </CinemaReveal>

            <p className="font-editorial-serif text-base sm:text-lg text-[#1A1814]/90 leading-relaxed">
              From the moment problem statements are released until the final live demonstration
              before the evaluation panel, participants experience an authentic 24-hour engineering
              crucible.
            </p>

            <div className="divide-y-2 divide-[#1A1814] border-t-2 border-b-2 border-[#1A1814]">
              {experienceScenes.map((scene, idx) => (
                <CinemaReveal key={scene.num} variant="fade" delayMs={idx * 80}>
                  <div className="py-6 grid grid-cols-[44px_1fr] items-start gap-4">
                    <span className="mahaan-heading-paper text-3xl leading-none pt-0.5">
                      {scene.num}.
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="font-cinema-serif font-black text-xl sm:text-2xl tracking-[0.04em] uppercase text-[#1A1814] leading-snug">
                        {scene.title}
                      </h3>
                      <p className="font-body text-base text-[#1A1814]/85 leading-relaxed">
                        {scene.note}
                      </p>
                    </div>
                  </div>
                </CinemaReveal>
              ))}
            </div>
          </div>

          {/* Right 6 Columns: Official Jury Evaluation Ballot Sheet */}
          <div className="lg:col-span-6">
            <CinemaReveal variant="pop" delayMs={120}>
              <div className="border-4 border-[#1A1814] bg-[#FAF6EC] p-7 sm:p-10 shadow-[10px_10px_0px_#1A1814]">
                <div className="border-b-2 border-[#1A1814] pb-4 mb-6 flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-typewriter text-xs tracking-[0.24em] uppercase text-[#C1121F]">
                      INDUSTRY-LED EVALUATION
                    </span>
                    <h3 className="mahaan-heading-paper text-3xl sm:text-4xl mt-1">
                      OFFICIAL JURY SCORING BALLOT
                    </h3>
                  </div>
                  <span className="font-typewriter text-xs tracking-[0.18em] text-[#1D2A6B] uppercase">
                    FORM JURY-5.0
                  </span>
                </div>

                <p className="font-typewriter text-xs leading-relaxed text-[#1A1814]/80 mb-6">
                  Experienced industry professionals assess every demonstrated prototype at{' '}
                  {eventConfig.eventName} across four verified evaluation pillars:
                </p>

                <div className="divide-y divide-[#1A1814]/30 border-t border-b border-[#1A1814]">
                  {juryBallot.map((item) => (
                    <div key={item.code} className="py-5 space-y-1.5">
                      <div className="flex items-baseline justify-between">
                        <span className="font-typewriter text-[11px] tracking-[0.22em] text-[#1D2A6B] font-bold">
                          {item.code}
                        </span>
                        <span className="font-typewriter text-[11px] tracking-[0.18em] text-[#C1121F]">
                          VERIFIED CRITERION
                        </span>
                      </div>
                      <h4 className="font-cinema-serif font-black text-xl tracking-[0.05em] uppercase text-[#1A1814]">
                        {item.title}
                      </h4>
                      <p className="font-body text-sm sm:text-base text-[#1A1814]/85 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between font-typewriter text-xs text-[#1A1814]/75">
                  <span>EXAMINING PANEL: INDUSTRY PROFESSIONALS</span>
                  <span className="font-bold text-[#C1121F]">SVCE · DEPT. OF IT</span>
                </div>
              </div>
            </CinemaReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
