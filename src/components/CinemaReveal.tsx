import React, { useEffect, useRef, useState } from 'react';

interface CinemaRevealProps {
  children: React.ReactNode;
  variant?: 'pop' | 'fade';
  delayMs?: number;
  withFlare?: boolean;
  className?: string;
}

/**
 * Triggers the official teaser's slam-pop (.animate-teaser-pop), tracking fade (.animate-teaser-fade),
 * and anamorphic warm-gold lens flare sweep when scrolled into view.
 */
export const CinemaReveal: React.FC<CinemaRevealProps> = ({
  children,
  variant = 'pop',
  delayMs = 0,
  withFlare = false,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (delayMs > 0) {
              window.setTimeout(() => setVisible(true), delayMs);
            } else {
              setVisible(true);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delayMs]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {withFlare && visible && (
        <div
          className="pointer-events-none absolute -left-6 -right-6 top-1/2 h-1 z-30 animate-teaser-flare"
          style={{
            background:
              'linear-gradient(90deg, transparent, #E5A93C 28%, #FFF7D6 50%, #E5A93C 72%, transparent)',
          }}
          aria-hidden="true"
        />
      )}
      <div
        className={
          visible
            ? variant === 'pop'
              ? 'animate-teaser-pop'
              : 'animate-teaser-fade'
            : 'opacity-0'
        }
      >
        {children}
      </div>
    </div>
  );
};
