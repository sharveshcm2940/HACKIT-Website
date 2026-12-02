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
  const hasConfiguredUrl = Boolean(eventConfig.registration.registrationUrl.trim());

  return (
    <section
      id="register"
      aria-label="Box Office and Team Registration"
      className="bg-[#8F0B06] py-20 sm:py-28 border-b-4 border-[#1A1814]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <CinemaReveal variant="pop" withFlare>
          {/* Physical Vintage Paper First-Day-First-Show Admission Ticket */}
          <div className="relative pressbook-paper border-4 border-[#1A1814] shadow-[14px_14px_0px_#1A1814]">
            <div className="h-3.5 w-full perf-edge-x opacity-85" />

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 8 Columns: Main Ticket Body */}
              <div className="lg:col-span-8 p-8 sm:p-12 lg:p-14 border-b-4 lg:border-b-0 lg:border-r-4 border-dashed border-[#1A1814] space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1A1814] pb-3 font-typewriter text-xs tracking-[0.22em] text-[#1A1814] uppercase">
                  <span>SVCE BOX OFFICE · FIRST DAY FIRST SHOW</span>
                  <span className="text-[#C1121F] font-bold">ADMIT ONE TEAM · 24 HRS</span>
                </div>

                <blockquote className="mahaan-heading-paper text-4xl sm:text-5xl lg:text-6xl">
                  “IDEA IRUKKA? TEAM IRUKKA? APPO KALAMBU… STAGE READY!”
                </blockquote>

                <p className="font-editorial-serif text-base sm:text-lg text-[#1A1814]/90 leading-relaxed max-w-2xl">
                  Take your seat at Sri Venkateswara College of Engineering (SVCE) for{' '}
                  <strong>{eventConfig.eventName}</strong> — a 24-hour national-level coding
                  marathon conducted by the Department of Information Technology.
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-6">
                  <button
                    type="button"
                    onClick={onRegisterClick}
                    className="bg-[#1A1814] text-[#F2ECE1] border-2 border-[#1A1814] px-9 py-4 font-cinema-serif font-black text-lg sm:text-xl tracking-[0.12em] uppercase hover:bg-[#C1121F] hover:border-[#C1121F] transition cursor-pointer"
                  >
                    Register for {eventConfig.eventName} →
                  </button>

                  <span className="font-typewriter text-xs tracking-[0.18em] text-[#1D2A6B] uppercase">
                    {hasConfiguredUrl
                      ? 'OFFICIAL EXTERNAL PORTAL'
                      : 'EXTERNAL REGISTRATION LINK'}
                  </span>
                </div>

                {showPortalNotice && !hasConfiguredUrl && (
                  <div
                    role="status"
                    className="mt-6 border-2 border-[#1A1814] bg-[#E5DCC8] p-5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-typewriter text-xs tracking-[0.2em] text-[#C1121F] uppercase font-bold">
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
                      Connect your live registration portal (Unstop / Devfolio / Google Form) by
                      setting{' '}
                      <code className="bg-[#FAF6EC] border border-[#1A1814]/30 px-1.5 py-0.5 font-typewriter text-xs text-[#C1121F]">
                        registrationUrl
                      </code>{' '}
                      in{' '}
                      <code className="bg-[#FAF6EC] border border-[#1A1814]/30 px-1.5 py-0.5 font-typewriter text-xs text-[#1D2A6B]">
                        src/config/event.config.ts
                      </code>
                      .
                    </p>
                  </div>
                )}
              </div>

              {/* Right 4 Columns: Perforated Counterfoil Stub */}
              <div className="lg:col-span-4 bg-[#E6DEC8] p-8 sm:p-10 flex flex-col justify-between font-typewriter text-[#1A1814]">
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-[#1A1814]/40 pb-2 text-xs tracking-[0.2em]">
                    <span>COUNTERFOIL</span>
                    <span className="font-bold text-[#C1121F]">NO. 0050</span>
                  </div>

                  <div>
                    <span className="block text-[10px] tracking-[0.22em] text-[#1A1814]/65 uppercase">
                      FEATURE
                    </span>
                    <p className="mahaan-heading-paper text-3xl">
                      {eventConfig.eventName}
                    </p>
                  </div>

                  <div>
                    <span className="block text-[10px] tracking-[0.22em] text-[#1A1814]/65 uppercase">
                      FORMAT &amp; DURATION
                    </span>
                    <p className="mahaan-heading-paper text-2xl">
                      {eventConfig.durationDisplay}
                    </p>
                  </div>

                  <div>
                    <span className="block text-[10px] tracking-[0.22em] text-[#1A1814]/65 uppercase">
                      VENUE
                    </span>
                    <p className="font-cinema-serif font-bold text-base tracking-[0.06em] uppercase text-[#1A1814]">
                      {eventConfig.venue.institution}
                    </p>
                    <p className="text-xs text-[#1D2A6B] mt-1">
                      {eventConfig.venue.department}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#1A1814]/40 text-center text-xs tracking-[0.2em] font-bold">
                  AIT · CSI SVCE · CYBER NOVA
                </div>
              </div>
            </div>

            <div className="h-3.5 w-full perf-edge-x opacity-85" />
          </div>
        </CinemaReveal>
      </div>
    </section>
  );
};
