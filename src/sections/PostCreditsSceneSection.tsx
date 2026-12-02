import React, { useEffect, useRef, useState } from 'react';

/**
 * Full-screen 35mm Cinema Post-Credits Scene at the very end of the website.
 * Automatically triggers the live widescreen motion-picture post-credits sequence
 * when scrolled into view after the End Credits Roll.
 */
export const PostCreditsSceneSection: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          if (!mounted) {
            setMounted(true);
          } else if (iframeRef.current?.contentWindow) {
            iframeRef.current.contentWindow.postMessage({ type: 'PLAY_POST_CREDITS' }, '*');
          }
        }
      },
      { threshold: 0.25 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [mounted]);

  return (
    <section
      ref={containerRef}
      aria-label="Post-Credits Scene — HACKIT Will Return in 2027"
      className="relative w-full h-screen bg-[#000000] overflow-hidden select-none"
    >
      {mounted && (
        <iframe
          ref={iframeRef}
          src="/assets/teaser/post_credits_scene.html?v=real1"
          title="HACKIT 5.0 Official Post-Credits Scene — HACKIT Will Return in 2027"
          className="w-full h-full border-0 block"
          allow="autoplay"
        />
      )}
    </section>
  );
};
