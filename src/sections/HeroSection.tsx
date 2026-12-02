import React, { useEffect, useRef } from 'react';
import { eventConfig } from '../config/event.config';
import { teaserTaglines } from '../content/content';
import { MahaanTitle } from '../components/MahaanTitle';
import { CinemaReveal } from '../components/CinemaReveal';

interface HeroSectionProps {
  onRegisterClick: () => void;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  l: number;
  r: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onRegisterClick }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    const sec = sectionRef.current;
    if (!cv || !sec) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cx = cv.getContext('2d');
    if (!cx) return;

    const FW = 112;
    const FH = 64;
    const fb = new Float32Array(FW * FH);
    const fcv = document.createElement('canvas');
    fcv.width = FW;
    fcv.height = FH;
    const fx = fcv.getContext('2d');
    if (!fx) return;
    const fi = fx.createImageData(FW, FH);

    const sparks: Spark[] = [];
    let isVisible = true;
    let animId = 0;

    const stepFire = () => {
      const tn = Date.now() / 280;
      for (let x = 0; x < FW; x++) {
        const m = 0.55 + 0.45 * Math.sin(x * 0.21 + tn) * Math.sin(x * 0.07 - tn * 0.7);
        fb[(FH - 1) * FW + x] = Math.min(1, (0.55 + Math.random() * 0.4) * m * 0.85);
      }

      const dec = 1 / (FH * 0.34);
      for (let y = 0; y < FH - 1; y++) {
        for (let x = 0; x < FW; x++) {
          const v = fb[(y + 1) * FW + x];
          const sx = x + ((Math.random() * 3) | 0) - 1;
          const xx = sx < 0 ? 0 : sx >= FW ? FW - 1 : sx;
          fb[y * FW + xx] = Math.max(0, v - dec * (0.45 + Math.random() * 1.2));
        }
      }

      const d = fi.data;
      for (let i = 0; i < FW * FH; i++) {
        const v = fb[i];
        const o = i * 4;
        let r = 0;
        let g = 0;
        let bl = 0;
        let a = 0;
        if (v >= 0.09) {
          if (v < 0.32) {
            r = 110 + v * 410;
            g = 8;
            a = v * 2.8;
          } else if (v < 0.58) {
            r = 245;
            g = 30 + (v - 0.32) * 460;
            a = 0.85;
          } else {
            r = 255;
            g = 155 + (v - 0.58) * 230;
            bl = 20 + (v - 0.58) * 180;
            a = 0.92;
          }
        }
        d[o] = r;
        d[o + 1] = g;
        d[o + 2] = bl;
        d[o + 3] = Math.min(1, a) * 255;
      }
      fx.putImageData(fi, 0, 0);
    };

    const loop = () => {
      if (!isVisible) {
        animId = 0;
        return;
      }

      const w = cv.clientWidth;
      const h = cv.clientHeight;
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      cx.clearRect(0, 0, w, h);

      stepFire();
      cx.globalCompositeOperation = 'lighter';
      cx.globalAlpha = 0.78;
      cx.drawImage(fcv, 0, 0, w, h);
      cx.globalAlpha = 1;

      if (sparks.length < 32 && Math.random() < 0.55) {
        sparks.push({
          x: Math.random() * w,
          y: h * 0.96,
          vx: (Math.random() - 0.5) * 1.6,
          vy: -(1.4 + Math.random() * 3.2),
          l: 1,
          r: 0.8 + Math.random() * 1.2,
        });
      }

      cx.lineCap = 'round';
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        const ox = p.x;
        const oy = p.y;
        p.x += p.vx + Math.sin(p.y * 0.03 + p.r * 7) * 0.6;
        p.y += p.vy;
        p.l -= 0.015;
        if (p.l <= 0 || p.y < 0) {
          sparks.splice(i, 1);
          continue;
        }
        const a = p.l * 0.85;
        cx.strokeStyle = `rgba(255,${(135 + a * 90) | 0},45,${a})`;
        cx.lineWidth = p.r * (w / 960);
        cx.beginPath();
        cx.moveTo(ox, oy);
        cx.lineTo(p.x, p.y);
        cx.stroke();
      }

      animId = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible && !animId) {
          animId = requestAnimationFrame(loop);
        }
      },
      { threshold: 0.05 }
    );

    io.observe(sec);
    animId = requestAnimationFrame(loop);

    return () => {
      io.disconnect();
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-[88vh] w-full bg-[#050404] text-[#F2ECE1] overflow-hidden flex flex-col justify-center border-b-4 border-[#1A1814]"
    >
      {/* Vintage Kollywood Poster Mural Plate with GPU-Composited 3D Camera Drift */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/assets/teaser/bg2.jpg"
          alt="Kollywood Cinema Poster Mural"
          className="h-full w-full object-cover opacity-32 animate-cinema-drift"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 38%, rgba(5,4,4,0.35) 0%, rgba(5,4,4,0.88) 78%, #050404 100%)',
          }}
        />
      </div>

      {/* Viewport-Aware Lightweight Fire Shader Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full z-10 mix-blend-screen"
        aria-hidden="true"
      />

      {/* Hand-Framed Vintage 70mm Movie Poster Stage */}
      <div className="relative z-20 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="border-2 border-[#E5A93C]/45 bg-[#070504]/65 p-6 sm:p-12 lg:p-14">
          <div className="border border-[#E5A93C]/25 p-5 sm:p-10 text-center flex flex-col items-center">
            {/* Top Studio Presentation Line */}
            <CinemaReveal variant="fade">
              <p className="font-typewriter text-xs sm:text-sm tracking-[0.26em] uppercase text-[#E5A93C]">
                {eventConfig.venue.institution}
              </p>
              <p className="font-cinema-serif font-bold text-base sm:text-xl tracking-[0.2em] uppercase text-[#F2ECE1] mt-1.5">
                {eventConfig.venue.department} &nbsp;·&nbsp; PROUDLY PRESENTS
              </p>
            </CinemaReveal>

            {/* Arched 3D Crimson MAHAAN-style HACKIT 5.0 Title Lockup */}
            <CinemaReveal variant="pop" withFlare className="w-full max-w-4xl my-2 animate-projector-flicker">
              <MahaanTitle
                text="HACKIT 5.0"
                archHeight={50}
                fontSize={124}
              />
            </CinemaReveal>

            {/* Subtitle & Tamil Cinema Tagline */}
            <CinemaReveal variant="pop" delayMs={100}>
              <p className="font-cinema-serif font-black text-2xl sm:text-4xl lg:text-5xl tracking-[0.14em] uppercase text-[#E5A93C]">
                KOLLYWOOD <span className="text-[#E82114]">×</span> HACKATHON
              </p>
              <p className="font-tamil font-extrabold text-xl sm:text-3xl text-[#F2ECE1] mt-4 tracking-wide">
                {teaserTaglines.tamilHero}
              </p>
            </CinemaReveal>

            {/* Hand-Ruled Format Banner (No Dates Mentioned) */}
            <CinemaReveal variant="fade" delayMs={180}>
              <div className="mt-8 border-t-2 border-b-2 border-[#E5A93C]/40 py-3.5 px-6 sm:px-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8">
                <span className="mahaan-heading text-2xl sm:text-4xl">
                  24-HOUR NATIONAL-LEVEL HACKATHON
                </span>
                <span className="hidden sm:inline text-[#E5A93C] text-xl leading-none">✦</span>
                <span className="font-typewriter text-xs sm:text-sm tracking-[0.25em] uppercase text-[#E5A93C]">
                  NON-STOP ON-CAMPUS MARATHON
                </span>
              </div>
            </CinemaReveal>

            {/* Classic Tamil Movie Poster Bottom Billing Block */}
            <div className="mt-7 max-w-4xl text-center space-y-2">
              <p className="font-typewriter text-[11px] tracking-[0.32em] uppercase text-[#E5A93C]/85">
                ORGANISED BY THE OFFICIAL TECHNICAL CLUBS OF SVCE
              </p>
              <p className="font-cinema-serif font-bold text-sm sm:text-lg tracking-[0.1em] uppercase text-[#F2ECE1]/90 leading-relaxed">
                Association of Information Technologists (AIT) &nbsp;·&nbsp; Computer Society of India – SVCE Branch (CSI) &nbsp;·&nbsp; Cyber Nova
              </p>
            </div>

            {/* Physical Box-Office Stamp CTA */}
            <div className="mt-8 flex items-center justify-center">
              <button
                type="button"
                onClick={onRegisterClick}
                className="bg-[#C1121F] text-[#F2ECE1] border-2 border-[#E5A93C] font-cinema-serif font-black text-lg sm:text-2xl tracking-[0.14em] uppercase px-10 py-4 shadow-[6px_6px_0px_#E5A93C] hover:bg-[#E5A93C] hover:text-[#12100E] hover:shadow-[6px_6px_0px_#C1121F] transition cursor-pointer"
              >
                Register for HACKIT 5.0
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
