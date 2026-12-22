'use client';

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useMediaMotionPreferences } from '@/hooks/useMediaMotionPreferences';
import { cn } from '@/lib/utils';

interface TiltGlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export const TiltGlowCard: React.FC<TiltGlowCardProps> = ({
  children,
  className,
  glowColor = 'rgba(34, 211, 238, 0.16)',
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isDesktopPointer } = useMediaMotionPreferences();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !isDesktopPointer || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateX: (0.5 - yPct) * 6,
      rotateY: (xPct - 0.5) * 6,
    });
    setSpot({
      x: xPct * 100,
      y: yPct * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
    setSpot((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      style={{ transformStyle: 'preserve-3d' }}
      className={cn('relative overflow-hidden', className)}
    >
      {isDesktopPointer && !prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spot.x}% ${spot.y}%, ${glowColor}, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
};
