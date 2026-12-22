'use client';

import { useEffect, useState } from 'react';

export function useMediaMotionPreferences() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isDesktopPointer, setIsDesktopPointer] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');

    const update = () => {
      setPrefersReducedMotion(motionQuery.matches);
      setIsDesktopPointer(pointerQuery.matches);
    };

    update();
    motionQuery.addEventListener('change', update);
    pointerQuery.addEventListener('change', update);
    return () => {
      motionQuery.removeEventListener('change', update);
      pointerQuery.removeEventListener('change', update);
    };
  }, []);

  return { prefersReducedMotion, isDesktopPointer };
}
