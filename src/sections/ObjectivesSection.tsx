
import React, { useEffect, useRef } from 'react';
import { CinemaReveal } from '../components/CinemaReveal';

const OBJECTIVES = [
  {
    number: '01',
    title: 'Objective One',
    description: 'Focus on the key goals participants should meet during the 24-hour sprint.',
  },
  {
    number: '02',
    title: 'Objective Two',
    description: 'Highlight collaboration, problem-solving, or technical exploration.',
  },
  {
    number: '03',
    title: 'Objective Three',
    description: 'Emphasize building functional prototypes over slide decks.',
  },
  {
    number: '04',
    title: 'Objective Four',
    description: 'Cover mentorship, industry evaluation, or real-world feasibility.',
  },
  {
    number: '05',
    title: 'Objective Five',
    description: 'Mention cross-disciplinary teamwork between developers and designers.',
  },
  {
    number: '06',
    title: 'Objective Six',
    description: 'Tie back to innovation, impact, and shipping something memorable.',
  },
];

const FilmFrameCard: React.FC<{
  objective: typeof OBJECTIVES[number];
}> = ({ objective }) => (
  <div className="objective-film-card">
    <img
      src="/assets/images/objective-film-frame.png"
      alt=""
      className="objective-film-frame-bg"
      draggable={false}
    />

    <div className="objective-film-content">
      <p className="objective-film-number">
        OBJECTIVE {objective.number}
      </p>

      <h3>{objective.title}</h3>

      <p className="objective-film-description">
        {objective.description}
      </p>
    </div>
  </div>
);

const ObjectiveOrbit: React.FC = () => {
  const orbitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orbit = orbitRef.current;
    if (!orbit) return;

    const cards = Array.from(
      orbit.querySelectorAll<HTMLElement>(
        '.objective-orbit-position'
      )
    );

    let animationFrame = 0;
    let angle = 0;
    let lastTime = 0;

    const speed = 0.00014;

    const animate = (time: number) => {
      if (!lastTime) lastTime = time;

      const delta = Math.min(time - lastTime, 40);
      lastTime = time;

      angle += delta * speed;

      const width = orbit.clientWidth;
      const height = orbit.clientHeight;

      const radiusX = Math.min(width * 0.42, 500);
      const radiusY = Math.min(height * 0.35, 290);

      cards.forEach((card, index) => {
        const theta =
          angle + (index * Math.PI * 2) / cards.length;

        const x = Math.cos(theta) * radiusX;
        const y = Math.sin(theta) * radiusY;

        const depth = (Math.sin(theta) + 1) / 2;
        const scale = 0.82 + depth * 0.18;

        card.style.transform =
          `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${scale})`;

        // Rear cards stay behind the centrepiece.
        // Front cards appear in front.
        card.style.zIndex =
          Math.sin(theta) > 0 ? '6' : '1';

        card.style.opacity = String(
          0.85 + depth * 0.15
        );
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div className="objective-orbit" ref={orbitRef}>
      {OBJECTIVES.map((objective) => (
        <div
          key={objective.number}
          className="objective-orbit-position"
        >
          <FilmFrameCard objective={objective} />
        </div>
      ))}
    </div>
  );
};

export const ObjectivesSection: React.FC = () => {
  return (
    <section
      id="objectives"
      className="relative isolate overflow-visible pt-24 pb-32 border-b border-[#5B0F18]"
    >
      <div
        className="objective-atmosphere"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <CinemaReveal variant="fade">
          <div className="text-center mb-8">
            <p className="text-xs tracking-[0.3em] text-[#C9A15A] mb-3">
              HACKIT 5.0 · THE MISSION
            </p>

            <h2 className="text-4xl sm:text-6xl uppercase text-[#F2ECE1]">
              Six Objectives
            </h2>

            <p className="text-sm tracking-widest text-[#C9A15A] mt-3">
              ONE EVENT. SIX AMBITIONS.
            </p>
          </div>
        </CinemaReveal>

        <CinemaReveal variant="fade">
          <div className="objective-orbit-stage">

            {/* CENTRAL STATIONARY CLAPPERBOARD */}
            <div className="objective-centrepiece">
              <img
                src="/assets/images/hackit-cinema-centrepiece.png"
                alt="HackIT 5.0 vintage cinema clapperboard and film reel"
                draggable={false}
              />
            </div>

            {/* CONTINUOUS OBJECTIVE ORBIT */}
            <ObjectiveOrbit />

          </div>
        </CinemaReveal>
      </div>
    </section>
  );
};
