
import React from 'react';
import { eventConfig } from '../config/event.config';
import { MahaanTitle } from '../components/MahaanTitle';
import { CinemaReveal } from '../components/CinemaReveal';

interface HeroSectionProps {
  onRegisterClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRegisterClick }) => {
  return (
    <section
      id="home"
      className="kollywood-poster-hero relative isolate w-full overflow-hidden"
    >
      {/* Background */}
      <div className="kollywood-poster-bg" aria-hidden="true">
        <img
          src="/assets/backgrounds/kollywood-poster-collage1.webp"
          alt=""
        />
      </div>

      <div className="kollywood-poster-vignette" aria-hidden="true" />
      <div className="kollywood-poster-grain" aria-hidden="true" />

      <div className="kollywood-poster-content hero-reference-layout">

        {/* COLLEGE NAME */}
        <CinemaReveal variant="fade" className="hero-college">
          <p className="text-lg sm:text-2xl md:text-[28px] tracking-[0.12em] uppercase text-[#F8F1E7] leading-none text-center">
            {eventConfig.venue.institution}
          </p>
        </CinemaReveal>

        {/* MAIN TITLE AREA */}
        <div className="hero-main-content">

          <CinemaReveal
            variant="pop"
            withFlare
            className="kollywood-title-wrap hero-title"
          >
            <div className="w-full flex flex-col items-center">

              {/* DEPARTMENT */}
              <div className="flex flex-col items-center text-center">
                <div className="inline-flex items-center justify-center gap-2 text-[10px] sm:text-xs md:text-sm tracking-[0.08em] uppercase text-[#F2ECE1] leading-tight">
                  <span className="text-[#E5A93C]">✦</span>
                  <span className="whitespace-normal text-center">
  {eventConfig.venue.department}
</span>
                  <span className="text-[#E5A93C]">✦</span>
                </div>

                <p className="mt-1 text-[11px] sm:text-xs md:text-sm tracking-[0.28em] uppercase text-[#F2ECE1] leading-none">
                  PRESENTS
                </p>
              </div>

              {/* HACKIT TITLE */}
              <MahaanTitle
                text={eventConfig.eventName}
                archHeight={0}
                fontSize={150}
                viewBoxWidth={1100}
                viewBoxHeight={190}
                className="w-full"
              />
            </div>

            <p className="kollywood-title-caption">
              A 24-HOUR NATIONAL-LEVEL HACKATHON
            </p>
          </CinemaReveal>

          {/* REGISTER */}
          <CinemaReveal variant="fade" delayMs={120}>
            <button
              type="button"
              onClick={onRegisterClick}
              className="hero-register-btn"
            >
              REGISTER NOW
            </button>
          </CinemaReveal>

        </div>

        {/* BOTTOM FILMSTRIP */}
        <CinemaReveal
          variant="fade"
          delayMs={180}
          className="hero-bottom-block"
        >
          <div className="hero-event-strip">

            <div className="hero-event-cell">
              <div>
                <span className="hero-event-label">
                  MARK YOUR CALENDAR
                </span>
                <strong className="hero-event-value">
                  TO BE ANNOUNCED
                </strong>
              </div>
            </div>

            <div className="hero-event-cell">
              <div>
                <span className="hero-event-label">VENUE</span>
                <strong className="hero-event-value">
                  {eventConfig.venue.institution}
                </strong>
                <span className="hero-event-sub">
                  {eventConfig.venue.campusLocation}
                </span>
              </div>
            </div>

            <div className="hero-event-cell">
              <div>
                <span className="hero-event-label">PRIZE POOL</span>
                <strong className="hero-event-value">
                  TO BE ANNOUNCED
                </strong>
              </div>
            </div>

          </div>
        </CinemaReveal>

      </div>
    </section>
  );
};
