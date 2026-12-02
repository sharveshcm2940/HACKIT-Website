import React from 'react';

/**
 * Lightweight, zero-lag 35mm cinema frame vignette & subtle static print texture.
 * Uses GPU-friendly static layers with zero per-frame repaints or SVG turbulence filters.
 */
export const CinematicFxLayer: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
      aria-hidden="true"
      style={{
        boxShadow: 'inset 0 0 110px rgba(0, 0, 0, 0.72)',
      }}
    />
  );
};
