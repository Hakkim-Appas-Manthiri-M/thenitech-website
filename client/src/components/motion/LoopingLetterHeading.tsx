'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useMediaMotionPreferences } from '@/hooks/useMediaMotionPreferences';
import { cn } from '@/lib/utils';

interface LoopingLetterHeadingProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  typingIntervalMs?: number;
  holdDurationMs?: number;
}

export const LoopingLetterHeading: React.FC<LoopingLetterHeadingProps> = ({
  text,
  highlightWords = [],
  className,
  typingIntervalMs = 45,
  holdDurationMs = 2600,
}) => {
  const { prefersReducedMotion } = useMediaMotionPreferences();
  const safeText = typeof text === 'string' && text.trim() ? text.trim() : '';

  const words = useMemo(() => {
    const rawWords = safeText.split(' ').filter(Boolean);
    let cursor = 0;
    return rawWords.map((word) => {
      const clean = word.replace(/[.,!?]/g, '');
      const highlighted = highlightWords.includes(clean);
      const startIndex = cursor;
      const chars = Array.from(word);
      cursor += chars.length + 1;
      return { word, chars, highlighted, startIndex };
    });
  }, [safeText, highlightWords]);

  const totalChars = useMemo(
    () => words.reduce((sum, w, idx) => sum + w.chars.length + (idx < words.length - 1 ? 1 : 0), 0),
    [words]
  );

  const [visibleCount, setVisibleCount] = useState<number>(totalChars);

  useEffect(() => {
    if (prefersReducedMotion || totalChars === 0) {
      setVisibleCount(totalChars);
      return;
    }

    let cancelled = false;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    let current = 1;

    setVisibleCount(1);

    const tick = () => {
      if (cancelled) return;
      if (current < totalChars) {
        current += 1;
        setVisibleCount(current);
        timerId = setTimeout(tick, typingIntervalMs);
      } else {
        // Hold the full heading clearly on screen before restarting the loop
        timerId = setTimeout(() => {
          if (cancelled) return;
          current = 0;
          setVisibleCount(0);
          timerId = setTimeout(tick, 320);
        }, holdDurationMs);
      }
    };

    timerId = setTimeout(tick, typingIntervalMs);

    return () => {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
    };
  }, [prefersReducedMotion, totalChars, typingIntervalMs, holdDurationMs]);

  return (
    <div className="relative">
      {/* Invisible static copy locks exact heading dimensions to prevent layout shift */}
      <span aria-hidden="true" className={cn('invisible block select-none', className)}>
        {words.map((w, wIdx) => (
          <React.Fragment key={`reserve-${wIdx}`}>
            <span className="inline-block whitespace-nowrap">{w.word}</span>
            {wIdx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </span>

      <h1 aria-label={safeText} className={cn('absolute inset-0', className)}>
        {words.map((w, wIdx) => (
          <React.Fragment key={`word-${wIdx}`}>
            <span className="inline-block whitespace-nowrap">
              {w.chars.map((char, cIdx) => {
                const charGlobalIndex = w.startIndex + cIdx;
                const isVisible = prefersReducedMotion || charGlobalIndex < visibleCount;
                const isCursorHere =
                  !prefersReducedMotion &&
                  visibleCount < totalChars &&
                  charGlobalIndex === visibleCount - 1;

                return (
                  <span
                    key={`char-${wIdx}-${cIdx}`}
                    className={cn(
                      'relative inline-block transition-all duration-150',
                      w.highlighted && 'gradient-text-animated',
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1'
                    )}
                  >
                    {char}
                    {isCursorHere && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-1.5 top-[0.12em] h-[0.8em] w-[3px] rounded-full bg-[#2563EB] animate-pulse"
                      />
                    )}
                  </span>
                );
              })}
            </span>
            {wIdx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        ))}
      </h1>
    </div>
  );
};
