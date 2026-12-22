import React, { useId } from 'react';

interface MahaanTitleProps {
  text: string;
  className?: string;
  archHeight?: number;
  fontSize?: number;
  viewBoxWidth?: number;
  viewBoxHeight?: number;
}

const TITLE_FONT = "'Black Ops One', 'Anton', Impact, sans-serif";

/**
 * Renders a bold, angry retro Kollywood title card
 * with pure vector 3D extrusion for 60fps scroll performance.
 */
export const MahaanTitle: React.FC<MahaanTitleProps> = ({
  text,
  className = 'w-full max-w-4xl mx-auto',
  archHeight = 0, // Set to 0 for a straight, punchy lockup (raise to 12–18 for a subtle curve)
  fontSize = 116,
  viewBoxWidth = 1000,
  viewBoxHeight = 220,
}) => {
  const uid = useId().replace(/:/g, '');
  const pathId = `mahaan-arch-${uid}`;
  const gradId = `mahaan-grad-${uid}`;

  const upperText = text.toUpperCase();
  const estimatedTextWidth = upperText.length * fontSize * 0.72;
  const safeWidth = Math.max(viewBoxWidth, Math.ceil(estimatedTextWidth + 160));
  const topPad = 14;
  const bottomPad = 26;
  const capHeight = Math.ceil(fontSize * 0.72);
  const safeHeight = capHeight + archHeight + topPad + bottomPad;

  const startX = 30;
  const endX = safeWidth - 30;
  const midX = safeWidth / 2;
  const baseY = safeHeight - bottomPad;
  const controlY = baseY - archHeight * 1.85;

  const d = `M ${startX} ${baseY} Q ${midX} ${controlY} ${endX} ${baseY}`;

  // 5 crisp 3D extrusion layers
  const extrusionLayers = Array.from({ length: 5 }, (_, i) => {
    const depth = 5 - i;
    const dy = depth * 4;
    const dx = depth * 1.5;
    const shade = Math.max(8, 42 - depth * 6);
    return { depth, dx, dy, color: `rgb(${Math.round(shade)}, 2, 1)` };
  });

  return (
    <svg
      viewBox={`0 0 ${safeWidth} ${safeHeight}`}
      className={`block select-none overflow-visible ${className}`}
      role="img"
      aria-label={text}
    >
      <defs>
        <path id={pathId} d={d} />

        {/* Deep Blood Crimson to Vermilion Vertical Gradient */}
        <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B80B04" />
          <stop offset="35%" stopColor="#E31B0E" />
          <stop offset="68%" stopColor="#FF3B1A" />
          <stop offset="92%" stopColor="#9E0803" />
          <stop offset="100%" stopColor="#5C0300" />
        </linearGradient>
      </defs>

      {/* Slight aggressive slant group */}
      <g transform={`skewX(-4)`} style={{ transformOrigin: `${midX}px ${baseY}px` }}>
        {/* 3D Extruded Block Shadow Stack */}
        {extrusionLayers.map((layer) => (
          <g key={layer.depth} transform={`translate(${layer.dx}, ${layer.dy})`}>
            <text
              fill={layer.color}
              stroke="#060100"
              strokeWidth="4"
              strokeLinejoin="round"
              fontFamily={TITLE_FONT}
              fontSize={fontSize}
              letterSpacing="5"
              textAnchor="middle"
            >
              <textPath href={`#${pathId}`} startOffset="50%">
                {upperText}
              </textPath>
            </text>
          </g>
        ))}

        {/* Dark Oxblood Rim Backing */}
        <text
          fill="#5C0300"
          stroke="#FF2E08"
          strokeWidth="3"
          strokeLinejoin="round"
          fontFamily={TITLE_FONT}
          fontSize={fontSize}
          letterSpacing="5"
          textAnchor="middle"
        >
          <textPath href={`#${pathId}`} startOffset="50%">
            {upperText}
          </textPath>
        </text>

        {/* Main Crimson Face */}
        <text
          fill={`url(#${gradId})`}
          stroke="#FF6342"
          strokeWidth="1"
          fontFamily={TITLE_FONT}
          fontSize={fontSize}
          letterSpacing="5"
          textAnchor="middle"
        >
          <textPath href={`#${pathId}`} startOffset="50%">
            {upperText}
          </textPath>
        </text>
      </g>
    </svg>
  );
};