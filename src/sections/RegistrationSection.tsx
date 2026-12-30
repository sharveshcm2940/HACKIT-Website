import React from 'react';
import { eventConfig } from '../config/event.config';
import { CinemaReveal } from '../components/CinemaReveal';

interface RegistrationSectionProps {
  onRegisterClick: () => void;
  showPortalNotice: boolean;
  onDismissNotice: () => void;
}

export const RegistrationSection: React.FC<RegistrationSectionProps> = ({
  onRegisterClick,
  showPortalNotice,
  onDismissNotice,
}) => {
  const hasConfiguredUrl = Boolean(
    eventConfig.registration.registrationUrl.trim()
  );

  return (
    <section
      id="register"
      aria-label="Box Office and Team Registration"
      className="relative w-full overflow-hidden bg-[#070605] py-16 sm:py-24 border-b-4 border-[#5B0F18]"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 pointer-events-none"
        style={{
          backgroundImage:
            "url('/assets/backgrounds/kollywood-poster-collage1.webp')",
        }}
        aria-hidden="true"
      />

      <div className="absolute inset-0 bg-black/70 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <CinemaReveal variant="pop" withFlare>
          {/* Horizontal Ticket */}
          <div className="registration-ticket relative w-full aspect-[1836/820]">
          
            {/* Ticket Artwork */}
            <img
              src="/assets/backgrounds/hackit-ticket-horizontal.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-fill pointer-events-none"
            />

            {/* Editable Ticket Content */}
            <div className="absolute inset-0 text-[#F2E2C4]">

              {/* Top Information - shifted away from the reel */}
              <div className="absolute left-[32%] right-[20%] top-[17%] flex justify-between items-center gap-2">
                <p className="font-typewriter font-bold text-[clamp(6px,0.85vw,12px)] tracking-[0.1em] uppercase">
                  SVCE BOX OFFICE · FIRST DAY FIRST SHOW
                </p>

                <p className="font-typewriter font-bold text-[#C1121F] text-[clamp(6px,0.85vw,12px)] tracking-wider whitespace-nowrap">
                  NO. 0050 · 24 HRS
                </p>
              </div>

              {/* Main Title */}
              <div className="absolute left-[9%] right-[20%] top-[34%] text-center px-2">
                <h2 className="font-cinema-serif font-black text-[clamp(18px,3.5vw,52px)] leading-none tracking-wide uppercase text-[#F2E2C4]">
                  {eventConfig.eventName}
                </h2>
              </div>

              {/* Subtitle */}
              <p className="absolute left-[12%] right-[20%] top-[43%] text-center font-typewriter font-bold text-[#E5A93C] text-[clamp(7px,1.05vw,15px)] tracking-[0.1em] uppercase">
                A 24-HOUR NATIONAL-LEVEL CODING MARATHON
              </p>

              {/* Description - contained above the divider */}
              <p className="absolute left-[12%] right-[21%] top-[47%] text-center font-editorial-serif text-[clamp(7px,0.9vw,13px)] leading-relaxed text-[#F2E2C4]/90">
                Take your seat at Sri Venkateswara College of Engineering
                (SVCE) for {eventConfig.eventName} — a 24-hour national-level
                coding marathon conducted by the Department of Information
                Technology.
              </p>

              {/* Event Details Grid */}
              <div className="registration-ticket-grid absolute left-[16%] right-[21%] top-[62%] bottom-[18%] grid grid-cols-2 grid-rows-2">

                {/* Duration */}
                  <div className="flex flex-col justify-center px-2 sm:px-5 min-w-0 -translate-y-8">
                  <span className="font-typewriter text-[#E5A93C] text-[clamp(6px,0.85vw,11px)] tracking-widest uppercase">
                    Duration
                  </span>

                  <span className="font-cinema-serif font-bold text-[clamp(8px,1vw,15px)] uppercase mt-1 leading-tight">
                    {eventConfig.durationDisplay}
                  </span>
                </div>

                {/* Venue */}
                <div className="flex flex-col justify-center px-2 sm:px-5 min-w-0 -translate-y-8">
                  <span className="font-typewriter text-[#E5A93C] text-[clamp(6px,0.85vw,11px)] tracking-widest uppercase">
                    Venue
                  </span>

                  <span className="font-cinema-serif font-bold text-[clamp(7px,0.9vw,13px)] uppercase mt-1 leading-tight">
                    {eventConfig.venue.institution}
                  </span>
                </div>

                {/* Department */}
                <div className="flex flex-col justify-center px-2 sm:px-5 min-w-0 -translate-y-8">
                  <span className="font-typewriter text-[#E5A93C] text-[clamp(6px,0.85vw,11px)] tracking-widest uppercase">
                    Department
                  </span>

                  <span className="font-cinema-serif font-bold text-[clamp(7px,0.9vw,13px)] uppercase mt-1 leading-tight">
                    {eventConfig.venue.department}
                  </span>
                </div>

                {/* Organisers */}
                <div className="flex flex-col justify-center px-2 sm:px-5 min-w-0 -translate-y-8">
                  <span className="font-typewriter text-[#E5A93C] text-[clamp(6px,0.85vw,11px)] tracking-widest uppercase">
                    Organised By
                  </span>

                  <span className="font-typewriter font-bold text-[clamp(6px,0.8vw,11px)] uppercase mt-1 leading-tight">
                    AIT · CSI SVCE · CYBER NOVA
                  </span>
                </div>

              </div>

              {/* Motto */}
              <p className="absolute left-[12%] right-[21%] bottom-[16%] text-center font-typewriter font-bold text-[clamp(7px,0.9vw,13px)] tracking-[0.2em] uppercase text-[#F2E2C4]">
                CODE <span className="text-[#E5A93C]">★</span> BUILD{' '}
                <span className="text-[#E5A93C]">★</span> COLLABORATE
              </p>

            </div>
          </div>
        </CinemaReveal>

        {/* Registration Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 sm:pt-10">

          <button
            type="button"
            onClick={onRegisterClick}
            className="bg-[#090808] text-[#F2E2C4] border-2 border-[#E5A93C] shadow-[5px_5px_0px_#8B1E2D] hover:shadow-none hover:translate-x-1 hover:translate-y-1 px-8 sm:px-10 py-4 font-cinema-serif font-black text-lg sm:text-xl tracking-[0.14em] uppercase transition-all cursor-pointer"
          >
            Register for {eventConfig.eventName} →
          </button>

          <span className="font-typewriter text-xs tracking-[0.2em] text-[#F2E2C4] uppercase">
            {hasConfiguredUrl
              ? 'OFFICIAL EXTERNAL PORTAL'
              : 'EXTERNAL REGISTRATION LINK'}
          </span>
        </div>

        {/* Registration Notice */}
        {showPortalNotice && !hasConfiguredUrl && (
          <div
            role="status"
            className="mx-auto mt-8 max-w-2xl border-2 border-[#E5A93C] bg-[#F2E2C4] text-[#1A1814] p-5 space-y-2 shadow-[6px_6px_0px_#1A1814]"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-typewriter text-xs tracking-[0.2em] text-[#A31426] uppercase font-bold">
                EXTERNAL REGISTRATION LINK CONFIGURATION
              </span>

              <button
                type="button"
                onClick={onDismissNotice}
                className="font-typewriter text-xs text-[#1A1814] underline cursor-pointer"
              >
                DISMISS
              </button>
            </div>

            <p className="font-body text-sm text-[#1A1814] leading-relaxed">
              Connect your live registration portal (Unstop / Devfolio /
              Google Form) by setting{' '}
              <code className="bg-[#FAF6EC] border border-[#1A1814]/30 px-1.5 py-0.5 font-typewriter text-xs text-[#A31426]">
                registrationUrl
              </code>{' '}
              in{' '}
              <code className="bg-[#FAF6EC] border border-[#1A1814]/30 px-1.5 py-0.5 font-typewriter text-xs text-[#1D2A6B]">
                src/config/event.config.ts
              </code>.
            </p>
          </div>
        )}

      </div>
    </section>
  );
};