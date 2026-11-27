import React, { useState } from 'react';
import { CHURCH_DATA } from '../data/churchData';

interface ChurchLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export const ChurchLogo: React.FC<ChurchLogoProps> = ({
  variant = 'dark',
  className = 'h-11 w-11',
}) => {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-full border-2 border-[#E6C619] bg-[#0A2540] font-display text-xs font-bold tracking-tight text-white ${className}`}
      >
        IEPJ
      </span>
    );
  }

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full overflow-hidden ${
        variant === 'light'
          ? 'bg-white p-0.5 shadow-sm ring-1 ring-white/25'
          : 'bg-white'
      } ${className}`}
    >
      <img
        src={CHURCH_DATA.media.logoImage}
        alt=""
        width={96}
        height={96}
        loading="eager"
        onError={() => setImgError(true)}
        className="h-full w-full object-contain"
      />
    </span>
  );
};
