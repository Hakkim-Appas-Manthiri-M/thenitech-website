'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useMediaMotionPreferences } from '@/hooks/useMediaMotionPreferences';
import { cn } from '@/lib/utils';

interface StaggeredHeadingProps {
  text: string;
  highlightWords?: string[];
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export const StaggeredHeading: React.FC<StaggeredHeadingProps> = ({
  text,
  highlightWords = [],
  className,
  as = 'h1',
}) => {
  const { prefersReducedMotion } = useMediaMotionPreferences();
  const safeText = typeof text === 'string' ? text : '';
  const words = safeText.split(' ').filter(Boolean);
  const Tag = as;

  if (prefersReducedMotion) {
    return (
      <Tag className={className}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,!?]/g, '');
          const highlighted = highlightWords.includes(clean);
          return (
            <React.Fragment key={`${word}-${idx}`}>
              <span className={highlighted ? 'gradient-text-animated' : undefined}>
                {word}
              </span>
              {idx < words.length - 1 ? ' ' : ''}
            </React.Fragment>
          );
        })}
      </Tag>
    );
  }

  return (
    <Tag className={cn('overflow-hidden', className)}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, '');
        const highlighted = highlightWords.includes(clean);
        return (
          <React.Fragment key={`${word}-${idx}`}>
            <motion.span
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                'inline-block will-change-transform',
                highlighted && 'gradient-text-animated'
              )}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </Tag>
  );
};
