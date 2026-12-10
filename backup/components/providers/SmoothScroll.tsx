"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/**
 * Enables Lenis smooth scrolling for the whole document.
 * `anchors` makes in-page links (e.g. /#residences) glide to their section.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: true,
        anchors: { offset: -88 },
      }}
    >
      {children}
    </ReactLenis>
  );
}
