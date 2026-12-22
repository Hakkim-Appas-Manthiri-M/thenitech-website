import React from 'react';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  iconOnly?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  iconOnly = false,
  className,
}) => {
  const wordmarkPrimary = variant === 'dark' ? 'text-[#F8FAFC]' : 'text-[#14243B]';
  const wordmarkAccent = variant === 'dark' ? 'text-[#22D3EE]' : 'text-[#2563EB]';
  const taglineColor = variant === 'dark' ? 'text-[#A9B9CE]' : 'text-[#475569]';

  return (
    <span className={cn('inline-flex items-center gap-3 select-none', className)}>
      <svg
        width="40"
        height="40"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="thenitech-grad" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        <path
          d="M22 2.5L39 12.25V31.75L22 41.5L5 31.75V12.25L22 2.5Z"
          fill={variant === 'dark' ? '#0B1D35' : '#14243B'}
          stroke="url(#thenitech-grad)"
          strokeWidth="2"
        />
        {/* Connected T-inspired geometric crossbar & vertical stem */}
        <path
          d="M12.5 15.5H31.5M22 15.5V31.5"
          stroke="url(#thenitech-grad)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M14.5 22L22 26.2L29.5 22"
          stroke="#22D3EE"
          strokeOpacity="0.65"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Digital circuit nodes */}
        <circle cx="12.5" cy="15.5" r="2.3" fill="#22D3EE" />
        <circle cx="31.5" cy="15.5" r="2.3" fill="#3B82F6" />
        <circle cx="22" cy="15.5" r="2.4" fill="#F8FAFC" />
        <circle cx="22" cy="31.5" r="2.4" fill="#22D3EE" />
      </svg>

      {!iconOnly && (
        <span className="flex flex-col leading-none">
          <span className={cn('font-display text-xl font-bold tracking-tight', wordmarkPrimary)}>
            Theni<span className={wordmarkAccent}>Tech</span>
          </span>
          {showTagline && (
            <span className={cn('mt-1 text-[10px] font-medium uppercase tracking-[0.18em]', taglineColor)}>
              IT Services &amp; Consultancy
            </span>
          )}
        </span>
      )}
    </span>
  );
};
