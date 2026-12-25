
import React from 'react';
import { CinemaReveal } from '../components/CinemaReveal';

const contacts = [
  {
    name: 'M Hannah Felin',
    role: 'GENERAL SECRETARY, AIT',
    phone: '+91 73050 66339',
  },
  {
    
    name: 'Sharvesh CM',
    role: 'JOINT SECRETARY, CSI',
    phone: '+91 63835 53774',
  },
];

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative isolate w-full overflow-hidden bg-[#050404] py-16 sm:py-24 border-t border-[#5B0F18]/60"
    >
      {/* BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">

        {/* Faded Kollywood collage */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.12]"
          style={{
            backgroundImage:
              "url('/assets/backgrounds/kollywood-poster-collage1.webp')",
          }}
        />

        {/* Vintage telephone */}
        <img
          src="/assets/images/contact-telephone.png"
          alt=""
          aria-hidden="true"
          className="absolute right-0 top-0 h-full w-[65%] max-w-[650px] object-contain object-right opacity-25 mix-blend-screen"
        />

        {/* Cinematic dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050404] via-[#050404]/90 to-[#050404]/65" />

        {/* Burgundy atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#5B0F18]/10 via-transparent to-[#050404]/80" />
      </div>

      {/* FOREGROUND */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">

        {/* HEADER */}
        <CinemaReveal variant="fade">
          <div className="mb-12 sm:mb-16">

            <div className="flex items-center justify-between gap-4 border-b border-[#E5A93C]/30 pb-4">
              <span className="font-typewriter text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#E5A93C]">
                HACKIT 5.0 · BOX OFFICE
              </span>

              <span className="font-typewriter text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#F2ECE1]/50">
                REEL 06
              </span>
            </div>

            <div className="text-center mt-10 sm:mt-12">
              <p className="font-typewriter text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#E5A93C] mb-4">
                STILL HAVE QUESTIONS?
              </p>

              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-wide text-[#F2ECE1]">
                Contact the Crew
              </h2>

              <p className="font-body text-sm sm:text-base text-[#F2ECE1]/65 mt-4 max-w-xl mx-auto leading-relaxed">
                Reach out to the student leadership team for
                event information, queries and assistance.
              </p>
            </div>
          </div>
        </CinemaReveal>

        {/* CONTACT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-8 max-w-5xl mx-auto">

          {contacts.map((contact, index) => (
            <CinemaReveal
              variant="fade"
              delayMs={index * 120}
            >
              <article className="group relative h-full bg-[#0B0808]/90 border border-[#5B0F18]/80 p-6 sm:p-8 transition-all duration-300 hover:border-[#E5A93C]/70 hover:bg-[#100B0B]/95">

                {/* Gold top accent */}
                <div className="absolute top-0 left-0 w-20 h-[2px] bg-[#E5A93C]" />

                {/* Club and serial number */}
                <div className="flex items-center justify-between mb-9">
                 

                  <span className="font-typewriter text-xs text-[#8B1E2D]">
                    0{index + 1}
                  </span>
                </div>

                {/* Name */}
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-[#F2ECE1] transition-colors group-hover:text-[#E5A93C]">
                  {contact.name}
                </h3>

                {/* Position */}
                <p className="font-typewriter text-[10px] sm:text-xs tracking-[0.16em] text-[#E5A93C] mt-3">
                  {contact.role}
                </p>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-[#5B0F18] via-[#E5A93C]/40 to-transparent my-8" />

                {/* Phone */}
                <div>
                  <p className="font-typewriter text-[10px] tracking-[0.2em] uppercase text-[#E5A93C] mb-3">
                    PHONE
                  </p>

                  <a
                    href={`tel:${contact.phone.replace(/\s/g, '')}`}
                    className="inline-flex items-center gap-3 font-body text-base sm:text-lg text-[#F2ECE1]/90 transition-colors hover:text-[#E5A93C]"
                  >
                    <span className="text-[#E5A93C]">↗</span>
                    {contact.phone}
                  </a>
                </div>

                {/* Bottom label */}
                <div className="flex items-center gap-2 mt-9 pt-5 border-t border-[#F2ECE1]/10">
                  <span className="text-[#C1121F]">✦</span>

                  <span className="font-typewriter text-[9px] tracking-[0.18em] uppercase text-[#F2ECE1]/45">
                    HACKIT 5.0 ORGANISING TEAM
                  </span>
                </div>

              </article>
            </CinemaReveal>
          ))}

        </div>

        {/* CLOSING */}
        <CinemaReveal variant="fade">
          <div className="mt-14 sm:mt-20 text-center border-t border-[#5B0F18]/60 pt-8">

            <p className="font-typewriter text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#F2ECE1]/55">
              STILL HAVE QUESTIONS? CONTACT THE EVENT ORGANISERS.
            </p>

            <h3 className="font-display text-lg sm:text-2xl font-semibold uppercase tracking-[0.12em] text-[#E5A93C] mt-4">
              See You At The Big Screen.
            </h3>

            <div className="flex items-center justify-center gap-3 mt-6">
              <span className="w-12 h-px bg-[#5B0F18]" />
              <span className="text-[#E5A93C] text-sm">★</span>
              <span className="w-12 h-px bg-[#5B0F18]" />
            </div>

          </div>
        </CinemaReveal>

      </div>
    </section>
  );
};
