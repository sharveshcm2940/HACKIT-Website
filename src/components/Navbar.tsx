import React, { useState } from 'react';

interface NavbarProps {}

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'The Story', href: '#the-story' },
  { label: 'Problem Statements', href: '#problem-statements' },
  { label: 'Timeline', href: '#timeline' },
  { label: 'Organisers', href: '#organisers' },
  { label: "FAQ", href: "#faq" },
  { label: "CONTACT", href: "#contact" },
];

export const Navbar: React.FC<NavbarProps> = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070605]/95 backdrop-blur-sm border-b border-[#E5A93C]/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-end">
        {/* Top-Right Menu Button (All Screen Sizes) */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="font-cinema-serif font-bold text-xs sm:text-sm tracking-[0.2em] uppercase border-2 border-[#F8F1E7] bg-[#16120F] px-5 py-2 text-[#F8F1E7] hover:bg-[#F8F1E7] hover:text-[#070605] transition leading-none cursor-pointer"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? 'Close ✕' : 'Menu ☰'}
        </button>
      </div>

      {/* Dropdown Navigation Panel */}
      {menuOpen && (
        <div className="absolute right-0 top-full w-full sm:w-80 pressbook-paper border-b-4 sm:border-l-4 border-[#1A1814] px-6 py-5 shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#1A1814]/30 pb-2 mb-2 font-typewriter text-[11px] tracking-[0.2em] text-[#1A1814]/70">
            <span>SECTIONS</span>
            <span>MENU</span>
          </div>

          <nav className="flex flex-col divide-y divide-[#1A1814]/15" aria-label="Primary Navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 font-cinema-serif font-bold text-lg tracking-[0.1em] uppercase text-[#1A1814] hover:text-[#C1121F] transition"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};