import React, { useId } from 'react';

interface MahaanTitleProps {
  text: string;
  className?: string;
  archHeight?: number;
  fontSize?: number;
  viewBoxWidth?: number;
  viewBoxHeight?: number;
}

/**
 * Renders an arched, 3D-extruded blood-crimson Kollywood title card
 * modeled directly after the MAHAAN title lockup.
 * Pure vector extrusion (no CPU-heavy SVG feTurbulence filters) for 60fps scroll performance.
 */
export const MahaanTitle: React.FC<MahaanTitleProps> = ({
  text,
  className = 'w-full max-w-4xl mx-auto',
  archHeight = 46,
  fontSize = 112,
  viewBoxWidth = 1000,
  viewBoxHeight = 250,
}) => {
  const uid = useId().replace(/:/g, '');
  const pathId = `mahaan-arch-${uid}`;
  const gradId = `mahaan-grad-${uid}`;

  const estimatedTextWidth = text.length * fontSize * 0.64;
  const safeWidth = Math.max(viewBoxWidth, Math.ceil(estimatedTextWidth + 160));
  const safeHeight = Math.max(viewBoxHeight, Math.ceil(fontSize + archHeight + 95));

  const startX = 30;
  const endX = safeWidth - 30;
  const midX = safeWidth / 2;
  const baseY = safeHeight - 48;
  const controlY = baseY - archHeight * 1.85;

  const d = `M ${startX} ${baseY} Q ${midX} ${controlY} ${endX} ${baseY}`;

  // 6 crisp 3D perspective extrusion blocks converging downward toward center
  const extrusionLayers = Array.from({ length: 6 }, (_, i) => {
    const depth = 6 - i;
    const dy = depth * 4.4;
    const scale = 1 - depth * 0.0065;
    const shade = Math.max(6, 44 - depth * 6);
    return { depth, dy, scale, color: `rgb(${Math.round(shade)}, 2, 1)` };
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
          <stop offset="0%" stopColor="#9E0803" />
          <stop offset="35%" stopColor="#E31B0E" />
          <stop offset="68%" stopColor="#FF3B1A" />
          <stop offset="92%" stopColor="#B80B04" />
          <stop offset="100%" stopColor="#690300" />
        </linearGradient>
      </defs>

      {/* 3D Extruded Block Shadow Stack */}
      {extrusionLayers.map((layer) => (
        <g
          key={layer.depth}
          transform={`translate(${midX}, ${baseY + layer.dy}) scale(${layer.scale}) translate(${-midX}, ${-baseY})`}
        >
          <text
            fill={layer.color}
            stroke="#060100"
            strokeWidth="3.2"
            strokeLinejoin="round"
            fontFamily="'Germania One', 'Pirata One', serif"
            fontSize={fontSize}
            textAnchor="middle"
          >
            <textPath href={`#${pathId}`} startOffset="50%">
              {text}
            </textPath>
          </text>
        </g>
      ))}

      {/* Dark Oxblood Rim Backing */}
      <text
        fill="#5C0300"
        stroke="#FF2E08"
        strokeWidth="2.6"
        strokeLinejoin="round"
        fontFamily="'Germania One', 'Pirata One', serif"
        fontSize={fontSize}
        textAnchor="middle"
      >
        <textPath href={`#${pathId}`} startOffset="50%">
          {text}
        </textPath>
      </text>

      {/* Main Crimson Face */}
      <text
        fill={`url(#${gradId})`}
        stroke="#FF6342"
        strokeWidth="0.9"
        fontFamily="'Germania One', 'Pirata One', serif"
        fontSize={fontSize}
        textAnchor="middle"
      >
        <textPath href={`#${pathId}`} startOffset="50%">
          {text}
        </textPath>
      </text>
    </svg>
  );
};
