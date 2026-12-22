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
      className={`relative isolate w-full overflow-hidden text-[#F2ECE1] py-20 sm:py-28 border-b-4 border-[#1A1814] ${
        shaking ? 'animate-teaser-shake' : ''
      }`}
    >
      {/* Faded Following Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center md:bg-fixed"
        style={{
          backgroundImage:
            "url('/assets/backgrounds/kollywood-poster-collage.webp')",
        }}
        aria-hidden="true"
      />
      {/* Dark Faded Overlay */}
      <div
        className="absolute inset-0 -z-10 bg-black/75 backdrop-blur-[1px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* CERTIFICATE */}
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
                className="relative censor-certificate-surface p-6 sm:p-9 shadow-[0_25px_80px_rgba(0,0,0,0.85)] cursor-pointer select-none"
                title="Click to slam the PASSED censor stamp"
              >
                {/* Perforated edges */}
                <div className="pointer-events-none absolute left-0 right-0 top-1.5 h-4 perf-edge-x" />
                <div className="pointer-events-none absolute left-0 right-0 bottom-1.5 h-4 perf-edge-x" />
                <div className="pointer-events-none absolute top-0 bottom-0 left-1.5 w-4 perf-edge-y" />
                <div className="pointer-events-none absolute top-0 bottom-0 right-1.5 w-4 perf-edge-y" />

                <div className="relative z-10 font-typewriter text-xs sm:text-sm text-[#1A1814] space-y-5">

                  {/* TOP IDENTIFICATION */}
                  <div className="flex items-center justify-between gap-4 text-xs border-b border-[#1A1814]/25 pb-3">
                    <span>{cbccCertificateData.formNumber}</span>
                    <span>{`See. ${cbccCertificateData.ruleNumber}`}</span>
                  </div>

                  {/* BOARD HEADER */}
                  <div className="grid grid-cols-1 sm:grid-cols-[72px_1fr] items-center gap-4 py-4 border-b border-[#1A1814]/30">
                    <svg
                      viewBox="0 0 40 40"
                      fill="none"
                      stroke="#1a1814"
                      strokeWidth="1.6"
                      className="h-14 w-14 mx-auto sm:mx-0"
                    >
                      <circle cx="20" cy="20" r="17" />
                      <rect x="12" y="12" width="16" height="16" rx="2" />
                      <path d="M16 8v4M24 8v4M16 28v4M24 28v4M8 16h4M8 24h4M28 16h4M28 24h4" />
                      <path d="M17 17l-3 3 3 3M23 17l3 3-3 3" />
                    </svg>

                    <div className="text-center">
                      <div className="font-tamil font-extrabold text-base sm:text-xl">
                        {cbccCertificateData.govtTamil}
                      </div>
                      <h3 className="font-typewriter text-lg sm:text-2xl tracking-[0.04em] mt-1 leading-snug">
                        CENTRAL BOARD OF <u className="decoration-2">CODE</u> CERTIFICATION
                      </h3>
                      <div className="text-[10px] sm:text-[11px] tracking-[0.15em] mt-2">
                        THIS CERTIFICATE IS VALID FOR HACKATHONS ONLY
                      </div>
                    </div>
                  </div>

                  {/* CERTIFICATE DETAILS */}
                  <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_190px] gap-5 items-center py-3 border-b border-[#1A1814]/25">

                    <div className="space-y-3 min-w-0 text-xs sm:text-sm">
                      <p>
                        Certificate No.{' '}
                        <span className="font-bold underline underline-offset-2">
                          HACK/5.0/SVCE/IT
                        </span>
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2">
                        <p>
                          Edition{' '}
                          <span className="font-bold underline underline-offset-2">
                            24-HOUR MARATHON
                          </span>
                        </p>
                        <p>
                          Category{' '}
                          <span className="font-bold underline underline-offset-2">
                            C / A
                          </span>
                        </p>
                      </div>

                      <p>
                        Film{' '}
                        <span className="font-bold underline underline-offset-2">
                          HACKIT 5.0 (EASTMANCOLOR)
                        </span>
                      </p>

                      <p className="leading-relaxed">
                        Format{' '}
                        <span className="font-bold underline underline-offset-2">
                          24-HOUR NATIONAL-LEVEL HACKATHON
                        </span>
                      </p>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span>
                          Length{' '}
                          <span className="font-bold underline underline-offset-2">
                            24 HRS
                          </span>
                        </span>
                        <span>
                          Reels{' '}
                          <span className="font-bold underline underline-offset-2">
                            01
                          </span>
                        </span>
                        <strong>*PASSED BY ALL JUDGES*</strong>
                      </div>
                    </div>

                    {/* RATING BOX */}
                    <div className="border-2 border-[#1A1814] min-h-[125px] flex flex-col items-center justify-center px-3 py-4 bg-[#E8E2D0]">
                      <div className="censor-outline-text text-5xl sm:text-6xl select-none">
                        C/A
                      </div>
                      <span className="font-typewriter text-[10px] sm:text-xs tracking-[0.18em] mt-2 font-bold text-center">
                        CODERS APPROVED
                      </span>
                    </div>
                  </div>

                  {/* EXAMINATION TEXT */}
                  <div className="py-1">
                    <p className="text-xs leading-[1.9] text-[#1A1814]/90 text-justify">
                      After examination of the film by the members of the Examining Committee, and on
                      its recommendations, the Board hereby certifies that the hackathon is fit for
                      unrestricted public exhibition — for coders only:
                    </p>
                  </div>

                  {/* COMMITTEE MEMBERS */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 px-2 sm:px-3 py-2 text-xs font-bold text-[#1A1814]">
                    {cbccCertificateData.committeeMembers.map((member) => (
                      <div key={member} className="leading-relaxed">
                        {member}
                      </div>
                    ))}
                  </div>

                  {/* APPLICANT AND PRODUCER */}
                  <div className="border-t border-[#1A1814]/25 pt-4 space-y-3 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-1 sm:gap-3">
                      <span>Applicant</span>
                      <strong>DEPT. OF INFORMATION TECHNOLOGY, SVCE</strong>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-[100px_1fr] gap-1 sm:gap-3">
                      <span>Producer</span>
                      <strong>AIT · CSI SVCE · CYBER NOVA</strong>
                    </div>
                  </div>

                  {/* SIGNATURE AND CERTIFICATION FOOTER */}
                  <div className="border-t border-[#1A1814]/25 pt-4 pb-20 relative min-h-[110px]">
                    <p className="text-xs leading-relaxed text-[#1A1814]/80 max-w-[65%]">
                      Further certified that all bugs have actually been carried out.
                    </p>

                    <div className="absolute right-1 top-3 text-center w-40">
                      <svg viewBox="0 0 100 40" className="w-28 h-10 mx-auto">
                        <path
                          d="M3 30C14 4 20 38 32 12S48 36 58 14 74 32 96 8"
                          fill="none"
                          stroke="#1d2a6b"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="text-[10px] tracking-[0.08em]">
                        (CHAIRMAN, HACKIT BOARD)
                      </span>
                    </div>

                    {/* PASSED STAMP */}
                    <div
                      className={`pointer-events-none absolute right-3 bottom-1 border-4 border-[#C1121F] text-[#C1121F] font-display text-3xl sm:text-4xl tracking-[0.1em] px-4 py-1 -rotate-12 mix-blend-multiply transition-all duration-200 ${
                        stampSlammed ? 'scale-100 opacity-90' : 'scale-150 opacity-0'
                      }`}
                    >
                      PASSED
                    </div>
                  </div>
                </div>
              </div>
            </CinemaReveal>
          </div>

          {/* CLAPBOARD — ORIGINAL FUNCTIONALITY PRESERVED */}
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
                <div
                  className={`origin-bottom-left transition-transform duration-100 ${
                    clapped ? 'rotate-0' : '-rotate-12'
                  }`}
                >
                  <div className="h-11 w-full slate-chevron-a border-2 border-[#111111]" />
                </div>

                <div className="h-7 w-full slate-chevron-b border-2 border-[#111111]" />

                <div className="bg-[#151515] border-[3px] border-[#F4EFE6] p-6 sm:p-8 shadow-[0_25px_70px_rgba(0,0,0,0.9)] space-y-4">
                  <div className="grid grid-cols-[100px_1fr] items-center border-b border-[#FFFFFF]/25 pb-3">
                    <span className="font-typewriter text-xs tracking-[0.2em] text-[#AAAAAA] uppercase">
                      PROD.
                    </span>
                    <strong className="mahaan-heading text-3xl sm:text-4xl font-normal">
                      {clapboardData.production}
                    </strong>
                  </div>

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

                  <div className="grid grid-cols-[100px_1fr] items-center border-b border-[#FFFFFF]/25 pb-3">
                    <span className="font-typewriter text-xs tracking-[0.2em] text-[#AAAAAA] uppercase">
                      DIRECTOR
                    </span>
                    <strong className="font-display text-xl sm:text-2xl tracking-[0.06em] font-normal text-[#FFB000]">
                      {clapboardData.director}
                    </strong>
                  </div>

                  <div className="grid grid-cols-[100px_1fr] items-center border-b border-[#FFFFFF]/25 pb-3">
                    <span className="font-typewriter text-xs tracking-[0.2em] text-[#AAAAAA] uppercase">
                      CAMERA
                    </span>
                    <strong className="font-display text-xl sm:text-2xl tracking-[0.06em] font-normal text-[#FFB000]">
                      {clapboardData.camera}
                    </strong>
                  </div>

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