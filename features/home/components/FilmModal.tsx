"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";

type FilmModalProps = {
  open: boolean;
  onClose: () => void;
  /** Where the click happened (viewport px): the popup opens out from this point. */
  origin: { x: number; y: number };
  title: string;
  /** Start position in seconds (the chosen chapter). */
  startAt: number;
  videoSrc: string;
  poster: { src: string; alt: string };
};

const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Full-screen film player. Opens as a circle growing from the play button,
 * closes back into it. Esc, the close button or a click on the backdrop close it;
 * page scrolling is paused while it is open and focus moves to the close button.
 */
export function FilmModal({ open, onClose, origin, title, startAt, videoSrc, poster }: FilmModalProps) {
  const lenis = useLenis();
  const closeRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const previousFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      previousFocus?.focus({ preventScroll: true });
    };
  }, [open, lenis, onClose]);

  // Portals need the DOM: render nothing on the server and during hydration.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  if (!mounted) return null;

  const at = `${origin.x}px ${origin.y}px`;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`SKYA corporate film: ${title}`}
          initial={{ clipPath: `circle(0px at ${at})` }}
          animate={{ clipPath: `circle(150% at ${at})` }}
          exit={{ clipPath: `circle(0px at ${at})` }}
          transition={{ duration: 1, ease: EASE }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 px-4 py-20 backdrop-blur-sm sm:px-10"
          onClick={onClose}
        >
          {/* Header: title + close */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.55, duration: 0.6 } }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="absolute inset-x-4 top-5 flex items-center justify-between gap-6 sm:inset-x-10 sm:top-8"
          >
            <p className="flex items-center gap-3">
              <Image src="/images/home/icons/rec-dot.svg" alt="" aria-hidden width={8} height={8} className="size-2" />
              <span className="text-[10px] leading-none font-medium tracking-[0.2em] text-cream/80 uppercase sm:text-[11px]">
                SKYA · Corporate film
              </span>
              <span className="hidden font-serif text-lg leading-none font-medium text-champagne italic sm:inline">
                {title}
              </span>
            </p>
            <button
              ref={closeRef}
              type="button"
              aria-label="Close the film"
              onClick={onClose}
              className="group relative flex size-12 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors duration-500 hover:border-gold hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:size-14"
            >
              <span aria-hidden className="relative block size-4 transition-transform duration-500 group-hover:rotate-90">
                <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            </button>
          </motion.div>

          {/* Player */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1, transition: { delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ scale: 0.96, opacity: 0, transition: { duration: 0.3 } }}
            onClick={(event) => event.stopPropagation()}
            className="relative aspect-video w-full max-w-[1280px] overflow-hidden bg-black shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
          >
            {videoSrc ? (
              <video
                ref={videoRef}
                src={videoSrc}
                poster={poster.src}
                controls
                autoPlay
                playsInline
                onLoadedMetadata={() => {
                  if (videoRef.current && startAt > 0) videoRef.current.currentTime = startAt;
                }}
                className="size-full object-contain"
              />
            ) : (
              <>
                <Image src={poster.src} alt={poster.alt} fill sizes="(min-width: 1440px) 1280px, 100vw" className="object-cover" />
                <div className="absolute inset-0 flex items-end bg-[linear-gradient(180deg,rgba(10,17,28,0)_40%,rgba(10,17,28,0.85)_100%)] p-6 sm:p-10">
                  <p className="text-xs leading-[1.6] font-medium tracking-[0.16em] text-cream/80 uppercase sm:text-sm">
                    The film plays here once the approved video is supplied.
                  </p>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
