import React, { useEffect } from 'react';

interface OpeningSequenceProps {
  onComplete: () => void;
}

export const OpeningSequence: React.FC<OpeningSequenceProps> = ({ onComplete }) => {
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && event.data.type === 'HACKIT_TRAILER_DONE') {
        onComplete();
      }
    };

    const fallbackTimer = window.setTimeout(() => {
      onComplete();
    }, 31500);

    window.addEventListener('message', handleMessage);
    return () => {
      window.removeEventListener('message', handleMessage);
      window.clearTimeout(fallbackTimer);
    };
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#030303] flex flex-col select-none"
      role="dialog"
      aria-modal="true"
      aria-label="HACKIT 5.0 Official Trailer Intro"
    >
      <iframe
        src="/assets/teaser/official_trailer_intro.html?v=intro30clean"
        title="HACKIT 5.0 Official Trailer Intro"
        className="w-full h-full border-0"
        allow="autoplay"
      />
    </div>
  );
};
