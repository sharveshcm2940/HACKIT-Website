import React from 'react';
import { CinemaReveal } from '../components/CinemaReveal';

const contacts = [
  {
    role: 'GENERAL ENQUIRIES',
    name: 'Contact Person 01',
    designation: 'Student Coordinator',
    email: 'contact@example.com',
    phone: '+91 XXXXX XXXXX',
  },
  {
    role: 'EVENT COORDINATION',
    name: 'Contact Person 02',
    designation: 'Student Coordinator',
    email: 'coordinator@example.com',
    phone: '+91 XXXXX XXXXX',
  },
  {
    role: 'FACULTY COORDINATION',
    name: 'Contact Person 03',
    designation: 'Faculty Coordinator',
    email: 'faculty@example.com',
    phone: '+91 XXXXX XXXXX',
  },
];

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="relative isolate w-full overflow-hidden bg-[#050404] py-20 sm:py-28 border-t border-[#5B0F18]/60"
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

        {/* Vintage telephone — background only */}
        <img
          src="/assets/images/contact-telephone.png"
          alt=""
          aria-hidden="true"
          className="absolute right-0 top-0 h-full w-[65%] max-w-[650px] object-contain object-right opacity-30 mix-blend-screen"
        />

        {/* Dark cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050404] via-[#050404]/90 to-[#050404]/55" />

        {/* Burgundy atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#5B0F18]/10 via-transparent to-[#050404]/70" />
      </div>

      {/* FOREGROUND CONTENT */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">

        {/* SECTION HEADING */}
        <CinemaReveal variant="fade">
          <div className="mb-14 sm:mb-20">

            <div className="flex items-center justify-between gap-4 border-b border-[#E5A93C]/30 pb-4">
              <span className="font-typewriter text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#E5A93C]">
                HACKIT 5.0 · BOX OFFICE
              </span>

              <span className="font-typewriter text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#F2ECE1]/50">
                REEL 06
              </span>
            </div>

            <div className="text-center mt-12">
              <p className="font-typewriter text-xs tracking-[0.3em] uppercase text-[#E5A93C] mb-5">
                STILL HAVE QUESTIONS?
              </p>

              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold uppercase tracking-wide text-[#F2ECE1]">
                Contact the Crew
              </h2>

              <p className="font-body text-sm sm:text-base text-[#F2ECE1]/70 mt-5 max-w-xl mx-auto leading-relaxed">
                Get in touch with the organising team for queries,
                event information and assistance.
              </p>
            </div>

          </div>
        </CinemaReveal>

        {/* CONTACT DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">

          {contacts.map((contact, index) => (
            <CinemaReveal
              key={contact.role}
              variant="fade"
              delayMs={index * 100}
            >
              <article className="relative h-full bg-[#0B0808]/90 border border-[#5B0F18] p-6 sm:p-7 transition-all duration-300 hover:border-[#E5A93C]/70 hover:bg-[#14110F]/95">

                {/* Top gold line */}
                <div className="absolute top-0 left-0 w-16 h-[2px] bg-[#E5A93C]" />

                {/* Contact category */}
                <div className="flex items-center justify-between gap-3 mb-8">
                  <span className="font-typewriter text-[10px] tracking-[0.2em] uppercase text-[#E5A93C]">
                    {contact.role}
                  </span>

                  <span className="font-typewriter text-xs text-[#8B1E2D]">
                    0{index + 1}
                  </span>
                </div>

                {/* Contact name */}
                <h3 className="font-display text-xl sm:text-2xl font-semibold uppercase tracking-wide text-[#F2ECE1]">
                  {contact.name}
                </h3>

                <p className="font-body text-sm text-[#F2ECE1]/55 mt-2">
                  {contact.designation}
                </p>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-[#5B0F18] via-[#E5A93C]/40 to-transparent my-7" />

                {/* Email */}
                <div className="mb-5">
                  <p className="font-typewriter text-[10px] tracking-[0.2em] uppercase text-[#E5A93C] mb-2">
                    EMAIL
                  </p>

                  <p className="font-body text-sm text-[#F2ECE1]/85 break-all">
                    {contact.email}
                  </p>
                </div>

                {/* Phone */}
                <div>
                  <p className="font-typewriter text-[10px] tracking-[0.2em] uppercase text-[#E5A93C] mb-2">
                    PHONE
                  </p>

                  <p className="font-body text-sm text-[#F2ECE1]/85">
                    {contact.phone}
                  </p>
                </div>

                {/* Bottom detail */}
                <div className="flex items-center gap-2 mt-8 pt-4 border-t border-[#F2ECE1]/10">
                  <span className="text-[#C1121F]">✦</span>
                  <span className="font-typewriter text-[9px] tracking-[0.18em] uppercase text-[#F2ECE1]/45">
                    HACKIT 5.0 ORGANISING TEAM
                  </span>
                </div>

              </article>
            </CinemaReveal>
          ))}

        </div>

        {/* CLOSING LINE */}
        <CinemaReveal variant="fade">
          <div className="mt-16 sm:mt-20 text-center border-t border-[#5B0F18]/60 pt-8">

            <p className="font-typewriter text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#F2ECE1]/60">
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