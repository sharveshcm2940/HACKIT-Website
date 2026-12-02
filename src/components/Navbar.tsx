import React, { useState } from 'react';
import { eventConfig } from '../config/event.config';

interface NavbarProps {
  onRegisterClick: () => void;
}

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'The Story', href: '#the-story' },
  { label: 'The Experience', href: '#the-experience' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Organisers', href: '#organisers' },
  { label: 'Venue', href: '#venue' },
];

export const Navbar: React.FC<NavbarProps> = ({ onRegisterClick }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070605] border-b-2 border-[#E5A93C]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Mahaan-Styled Brand Wordmark */}
        <div className="flex items-center gap-4">
          <a
            href="#home"
            className="mahaan-heading text-2xl sm:text-3xl leading-none hover:brightness-110 transition"
          >
            {eventConfig.eventName}
          </a>
          <span className="hidden xl:inline-block font-typewriter text-[11px] tracking-[0.22em] text-[#F2ECE1]/65 uppercase border-l border-[#F2ECE1]/25 pl-4 leading-none">
            SVCE · DEPT. OF IT
          </span>
        </div>

        {/* Center: Editorial Cinema Navigation */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-8" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-cinema-serif font-bold text-sm lg:text-base tracking-[0.12em] uppercase text-[#F2ECE1]/85 hover:text-[#E5A93C] transition leading-none"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Box Office Stamp Button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onRegisterClick}
            className="bg-[#C1121F] text-[#F2ECE1] border border-[#E5A93C]/50 px-5 py-2.5 font-cinema-serif font-bold text-sm sm:text-base tracking-[0.12em] uppercase leading-none hover:bg-[#E5A93C] hover:text-[#12100E] hover:border-[#12100E] transition cursor-pointer"
          >
            Register
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden font-typewriter text-xs tracking-[0.2em] uppercase border border-[#F2ECE1]/30 px-3 py-2 text-[#F2ECE1] leading-none cursor-pointer"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile Call-Sheet Menu on Warm Vintage Paper */}
      {mobileOpen && (
        <div className="md:hidden pressbook-paper border-b-4 border-[#1A1814] px-5 py-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#1A1814]/30 pb-2 font-typewriter text-xs tracking-[0.2em] text-[#1A1814]/70">
            <span>REEL NAVIGATION</span>
            <span>24-HOUR MARATHON</span>
          </div>

          <nav className="flex flex-col divide-y divide-[#1A1814]/15" aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 font-cinema-serif font-bold text-xl tracking-[0.08em] uppercase text-[#1A1814] hover:text-[#C1121F]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRegisterClick();
              }}
              className="w-full bg-[#C1121F] text-[#F2ECE1] py-3.5 font-cinema-serif font-bold text-lg tracking-[0.12em] uppercase cursor-pointer"
            >
              Register for HACKIT 5.0
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
