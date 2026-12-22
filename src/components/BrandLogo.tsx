import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark' | 'gold';
  compact?: boolean;
  className?: string;
}

/**
 * Minimalist VEYORA DIGITAL Wordmark + Architectural V Monogram
 * Works across navigation, footer, light editorial surfaces, and dark obsidian surfaces.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  compact = false,
  className = '',
}) => {
  const primaryFill =
    variant === 'dark' ? '#090B0F' : variant === 'gold' ? '#C8A66A' : '#F5F3EF';
  const wordmarkColor =
    variant === 'dark' ? 'text-[#090B0F]' : 'text-[#F5F3EF]';

  return (
    <span className={`inline-flex items-center gap-3.5 select-none group ${className}`}>
      {/* Custom Geometric V Monogram with Champagne Gold Architectural Wedge */}
      <svg
        width={compact ? 30 : 34}
        height={compact ? 27 : 30}
        viewBox="0 0 36 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      >
        <path
          d="M1.5 1.5H9.4L18 23.4L26.6 1.5H34.5L21.3 30.5H14.7L1.5 1.5Z"
          fill={primaryFill}
        />
        <path
          d="M13.2 1.5H22.8L18 13.4L13.2 1.5Z"
          fill="#C8A66A"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[0.98rem] sm:text-[1.06rem] font-semibold tracking-[0.34em] uppercase ${wordmarkColor}`}
        >
          VEYORA
        </span>
        <span className="mt-1 font-sans text-[0.54rem] font-medium tracking-[0.5em] uppercase text-[#C8A66A]">
          DIGITAL
        </span>
      </span>
    </span>
  );
};
