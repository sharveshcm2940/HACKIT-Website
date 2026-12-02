import React from 'react';

interface FilmReelDividerProps {
  reelLabel?: string;
}

const reelItems = [
  'EASTMANCOLOR 5247',
  'HACKIT 5.0 · 24-HOUR NATIONAL HACKATHON',
  'SVCE · DEPT. OF INFORMATION TECHNOLOGY',
  'AIT · CSI SVCE · CYBER NOVA',
  'KOLLYWOOD × HACKATHON',
  'C/A CODERS APPROVED',
];

export const FilmReelDivider: React.FC<FilmReelDividerProps> = ({
  reelLabel = 'REEL CONTINUITY',
}) => {
  const track = [...reelItems, reelLabel, ...reelItems, reelLabel];

  return (
    <div
      className="w-full bg-[#090807] border-t-2 border-b-2 border-[#1A1814] overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Top 35mm Sprocket Perforations */}
      <div className="h-2.5 w-full perf-edge-x opacity-65" />

      {/* GPU-Accelerated Rolling Celluloid Edge-Code Strip */}
      <div className="py-1.5 flex whitespace-nowrap animate-reel-marquee">
        {track.map((text, idx) => (
          <span
            key={`${text}-${idx}`}
            className="inline-flex items-center font-typewriter text-[11px] tracking-[0.28em] text-[#E5A93C]/75 uppercase mx-6"
          >
            <span className="text-[#C1121F] mr-4">▸</span>
            {text}
          </span>
        ))}
      </div>

      {/* Bottom 35mm Sprocket Perforations */}
      <div className="h-2.5 w-full perf-edge-x opacity-65" />
    </div>
  );
};
