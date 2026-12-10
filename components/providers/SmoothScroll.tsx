"use client";

import { type LenisRef, ReactLenis, useLenis } from "lenis/react";
import { type ReactNode, useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

/** Keeps GSAP ScrollTrigger in step with Lenis' smoothed scroll position. */
function ScrollTriggerBridge() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

/**
 * Lenis smooth scrolling for the whole document, driven by the GSAP ticker so
 * Lenis and every ScrollTrigger animation share one animation frame.
 * `anchors` makes in-page links (e.g. /#residences) glide to their section.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        autoRaf: false,
        lerp: 0.07,
        wheelMultiplier: 0.85,
        touchMultiplier: 1.1,
        smoothWheel: true,
        anchors: { offset: -88, duration: 1.6 },
      }}
    >
      <ScrollTriggerBridge />
      {children}
    </ReactLenis>
  );
}
