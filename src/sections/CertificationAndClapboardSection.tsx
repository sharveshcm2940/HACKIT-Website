import React, { useState } from 'react';
import { cbccCertificateData, clapboardData } from '../content/content';
import { cinemaSound } from '../utils/sound';
import { CinemaReveal } from '../components/CinemaReveal';

export const CertificationAndClapboardSection: React.FC = () => {
  const [clapped, setClapped] = useState(false);
  const [takeNumber, setTakeNumber] = useState(1);
  const [stampSlammed, setStampSlammed] = useState(true);
  const [shaking, setShaking] = useState(false);

  const handleSnapClapboard = () => {
    setClapped(true);
    setShaking(true);
    cinemaSound.playClapboardSnap(true);
    window.setTimeout(() => {
      setClapped(false);
      setShaking(false);
      setTakeNumber((n) => n + 1);
    }, 450);
  };

  const handleReStamp = () => {
    setStampSlammed(false);
    setShaking(true);
    cinemaSound.playKick(0.95, true);
    window.setTimeout(() => {
      setStampSlammed(true);
    }, 60);
    window.setTimeout(() => {
      setShaking(false);
    }, 450);
  };

  return (
    <section
      aria-label="Central Board of Code Certification and Production Slate"
      className={`bg-[#0E0B0A] text-[#F2ECE1] py-20 sm:py-28 border-b-4 border-[#1A1814] relative overflow-hidden ${
        shaking ? 'animate-teaser-shake' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Heading */}
        <CinemaReveal variant="pop" withFlare>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#F2ECE1]/20 pb-8 mb-14">
            <div>
              <p className="font-typewriter text-xs tracking-[0.26em] uppercase text-[#FFB000] mb-2">
                EXHIBITION CLEARANCE &amp; SHOOTING SLATE
              </p>
              <h2 className="mahaan-heading text-4xl sm:text-6xl">
                PASSED BY ALL JUDGES · FIT FOR CODERS ONLY
              </h2>
            </div>
            <p className="font-typewriter text-xs tracking-[0.2em] text-[#F2ECE1]/65 uppercase">
              INTERACTIVE ARTIFACTS — CLICK THE SLATE OR CERTIFICATE
            </p>
          </div>
        </CinemaReveal>

        {/* Two Physical Artifacts Side-by-Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Artifact 1 (7 Cols): The Exact CBCC Censor Certificate */}
          <div className="lg:col-span-7">
            <CinemaReveal variant="pop">
              <div
                onClick={handleReStamp}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleReStamp();
                  }
                }}
                className="relative censor-certificate-surface p-7 sm:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.85)] cursor-pointer select-none"
                title="Click to slam the PASSED censor stamp"
              >
                {/* 4-Edge Perforation Dots */}
                <div className="pointer-events-none absolute left-0 right-0 top-1.5 h-4 perf-edge-x" />
                <div className="pointer-events-none absolute left-0 right-0 bottom-1.5 h-4 perf-edge-x" />
                <div className="pointer-events-none absolute top-0 bottom-0 left-1.5 w-4 perf-edge-y" />
                <div className="pointer-events-none absolute top-0 bottom-0 right-1.5 w-4 perf-edge-y" />

                <div className="relative z-10 font-typewriter text-xs sm:text-sm space-y-4">
                  <div className="flex items-center justify-between text-xs border-b border-[#1A1814]/20 pb-2">
                    <span>{cbccCertificateData.formNumber}</span>
                    <span>See. {cbccCertificateData.ruleNumber}</span>
                  </div>

                  {/* Emblem + Tamil & English Board Header */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-2 border-b border-[#1A1814]/30">
                    <svg
                      viewBox="0 0 40 40"
                      fill="none"
                      stroke="#1a1814"
                      strokeWidth="1.6"
                      className="h-14 w-14 shrink-0"
                    >
                      <circle cx="20" cy="20" r="17" />
                      <rect x="12" y="12" width="16" height="16" rx="2" />
                      <path d="M16 8v4M24 8v4M16 28v4M24 28v4M8 16h4M8 24h4M28 16h4M28 24h4" />
                      <path d="M17 17l-3 3 3 3M23 17l3 3-3 3" />
                    </svg>

                    <div className="text-center">
                      <div className="font-tamil font-extrabold text-base sm:text-xl text-[#1A1814]">
                        {cbccCertificateData.govtTamil}
                      </div>
                      <h3 className="font-typewriter text-lg sm:text-2xl tracking-[0.04em] text-[#1A1814] mt-0.5">
                        CENTRAL BOARD OF <u className="decoration-2">CODE</u> CERTIFICATION
                      </h3>
                      <div className="text-[11px] tracking-[0.18em] text-[#1A1814]/80 mt-0.5">
                        THIS CERTIFICATE IS VALID FOR HACKATHONS ONLY
                      </div>
                    </div>
                  </div>

                  {/* Middle Grid: Certificate Details + Outlined C/A Stamp */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center py-2 border-b border-[#1A1814]/25">
                    <div className="sm:col-span-8 space-y-2 text-xs sm:text-sm">
                      <p>
                        Certificate No.{' '}
                        <span className="border-b border-[#1A1814] font-bold">
                          HACK/5.0/SVCE/IT
                        </span>
                      </p>
                      <p>
                        Edition{' '}
                        <span className="border-b border-[#1A1814] font-bold">
                          24-HOUR MARATHON
                        </span>{' '}
                        &nbsp; Category{' '}
                        <span className="border-b border-[#1A1814] font-bold">C / A</span>
                      </p>
                      <p>
                        Film{' '}
                        <span className="border-b border-[#1A1814] font-bold">
                          HACKIT 5.0 (EASTMANCOLOR)
                        </span>
                      </p>
                      <p>
                        Format{' '}
                        <span className="border-b border-[#1A1814] font-bold">
                          24-HOUR NATIONAL-LEVEL HACKATHON
                        </span>
                      </p>
                      <p>
                        Length <span className="border-b border-[#1A1814] font-bold">24 HRS</span>{' '}
                        &nbsp; Reels <span className="border-b border-[#1A1814] font-bold">01</span>{' '}
                        &nbsp; <strong>*PASSED BY ALL JUDGES*</strong>
                      </p>
                    </div>

                    <div className="sm:col-span-4 border-2 border-[#1A1814] py-3 px-2 text-center bg-[#E8E2D0]">
                      <div className="censor-outline-text text-5xl sm:text-6xl select-none">
                        C/A
                      </div>
                      <span className="block font-typewriter text-xs tracking-[0.2em] text-[#1A1814] mt-1 font-bold">
                        CODERS APPROVED
                      </span>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed text-[#1A1814]/90">
                    After examination of the film by the members of the Examining Committee, and on
                    its recommendations, the Board hereby certifies that the hackathon is fit for
                    unrestricted public exhibition — for coders only:
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pl-2 text-xs font-bold text-[#1A1814]">
                    {cbccCertificateData.committeeMembers.map((member) => (
                      <span key={member}>{member}</span>
                    ))}
                  </div>

                  <div className="pt-1 text-xs">
                    Applicant <strong>DEPT. OF INFORMATION TECHNOLOGY, SVCE</strong> &nbsp;·&nbsp;
                    Producer <strong>AIT · CSI SVCE · CYBER NOVA</strong>
                  </div>

                  {/* Bottom Signature Row */}
                  <div className="flex flex-wrap items-end justify-between gap-4 pt-3 border-t border-[#1A1814]/25 text-xs">
                    <span className="text-[#1A1814]/80">
                      Further certified that all bugs have actually been carried out.
                    </span>

                    <div className="text-center">
                      <svg viewBox="0 0 100 40" className="w-28 h-10 mx-auto">
                        <path
                          d="M3 30C14 4 20 38 32 12S48 36 58 14 74 32 96 8"
                          fill="none"
                          stroke="#1d2a6b"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-[11px] tracking-[0.12em]">
                        (CHAIRMAN, HACKIT BOARD)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Crimson PASSED Rubber Stamp (Positioned cleanly so it never overlaps C/A box) */}
                <div
                  className={`pointer-events-none absolute right-6 sm:right-10 bottom-16 border-4 border-[#C1121F] text-[#C1121F] font-display text-3xl sm:text-4xl tracking-[0.1em] px-4 py-1 -rotate-12 mix-blend-multiply transition-all duration-200 ${
                    stampSlammed ? 'scale-100 opacity-90' : 'scale-150 opacity-0'
                  }`}
                >
                  PASSED
                </div>
              </div>
            </CinemaReveal>
          </div>

          {/* Artifact 2 (5 Cols): The Authentic Wooden Clapboard Slate (Precision Grid Alignment) */}
          <div className="lg:col-span-5 w-full">
            <CinemaReveal variant="pop" delayMs={150}>
              <div
                onClick={handleSnapClapboard}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSnapClapboard();
                  }
                }}
                aria-label="Interactive Wooden Clapboard — Click to snap shut"
                className="cursor-pointer select-none mx-auto max-w-md"
              >
                {/* Top Hinged Clapper Arm */}
                <div
                  className={`origin-bottom-left transition-transform duration-100 ${
                    clapped ? 'rotate-0' : '-rotate-12'
                  }`}
                >
                  <div className="h-11 w-full slate-chevron-a border-2 border-[#111111]" />
                </div>

                {/* Bottom Fixed Clapper Bar */}
                <div className="h-7 w-full slate-chevron-b border-2 border-[#111111]" />

                {/* Hand-Chalked Acrylic Slate Body */}
                <div className="bg-[#151515] border-[3px] border-[#F4EFE6] p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.9)] space-y-4">
                  {/* PROD Row */}
                  <div className="grid grid-cols-[100px_1fr] items-center border-b border-[#FFFFFF]/25 pb-3">
                    <span className="font-typewriter text-xs tracking-[0.2em] text-[#AAAAAA] uppercase">
                      PROD.
                    </span>
                    <strong className="mahaan-heading text-3xl sm:text-4xl font-normal">
                      {clapboardData.production}
                    </strong>
                  </div>

                  {/* ROLL / SCENE / TAKE 3-Column Symmetric Grid */}
                  <div className="grid grid-cols-3 divide-x divide-[#FFFFFF]/25 border-b border-[#FFFFFF]/25 pb-4 text-center">
                    <div className="px-2">
                      <span className="block font-typewriter text-[11px] tracking-[0.2em] text-[#AAAAAA] uppercase mb-1">
                        ROLL
                      </span>
                      <strong className="font-display text-3xl font-normal text-[#FFB000] tabular-nums">
                        {clapboardData.roll}
                      </strong>
                    </div>

                    <div className="px-2">
                      <span className="block font-typewriter text-[11px] tracking-[0.2em] text-[#AAAAAA] uppercase mb-1">
                        SCENE
                      </span>
                      <strong className="font-display text-3xl font-normal text-[#FFB000] tabular-nums">
                        {clapboardData.scene}
                      </strong>
                    </div>

                    <div className="px-2">
                      <span className="block font-typewriter text-[11px] tracking-[0.2em] text-[#AAAAAA] uppercase mb-1">
                        TAKE
                      </span>
                      <strong className="mahaan-heading text-3xl font-normal tabular-nums">
                        {String(takeNumber).padStart(2, '0')}
                      </strong>
                    </div>
                  </div>

                  {/* DIRECTOR Row */}
                  <div className="grid grid-cols-[100px_1fr] items-center border-b border-[#FFFFFF]/25 pb-3">
                    <span className="font-typewriter text-xs tracking-[0.2em] text-[#AAAAAA] uppercase">
                      DIRECTOR
                    </span>
                    <strong className="font-display text-xl sm:text-2xl tracking-[0.06em] font-normal text-[#FFB000]">
                      {clapboardData.director}
                    </strong>
                  </div>

                  {/* CAMERA Row */}
                  <div className="grid grid-cols-[100px_1fr] items-center border-b border-[#FFFFFF]/25 pb-3">
                    <span className="font-typewriter text-xs tracking-[0.2em] text-[#AAAAAA] uppercase">
                      CAMERA
                    </span>
                    <strong className="font-display text-xl sm:text-2xl tracking-[0.06em] font-normal text-[#FFB000]">
                      {clapboardData.camera}
                    </strong>
                  </div>

                  {/* UNIT Row */}
                  <div className="grid grid-cols-[100px_1fr] items-center pt-1">
                    <span className="font-typewriter text-xs tracking-[0.2em] text-[#AAAAAA] uppercase">
                      UNIT
                    </span>
                    <strong className="font-display text-xl sm:text-2xl tracking-[0.06em] font-normal text-[#F4EFE6]">
                      {clapboardData.clubs}
                    </strong>
                  </div>
                </div>

                <p className="mt-4 text-center font-typewriter text-xs tracking-[0.22em] text-[#FFB000] uppercase">
                  [ TAP SLATE TO CLAP &amp; ROLL — TAKE {String(takeNumber).padStart(2, '0')} ]
                </p>
              </div>
            </CinemaReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
