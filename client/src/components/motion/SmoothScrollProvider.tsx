'use client';

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { useMediaMotionPreferences } from '@/hooks/useMediaMotionPreferences';

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { prefersReducedMotion, isDesktopPointer } = useMediaMotionPreferences();

  useEffect(() => {
    if (prefersReducedMotion || !isDesktopPointer) return;

    let lenis: Lenis | null = null;
    let frameId = 0;

    try {
      lenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        frameId = requestAnimationFrame(raf);
      };
      frameId = requestAnimationFrame(raf);
    } catch {
      // Fall back to native scrolling gracefully if Lenis fails on any browser
    }

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      try {
        lenis?.destroy();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, [prefersReducedMotion, isDesktopPointer]);

  return <>{children}</>;
};
