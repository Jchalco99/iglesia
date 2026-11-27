import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  fetchPriority,
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0A2540] p-6 text-center text-white ${className}`}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="mb-3 h-10 w-10 text-[#F4D35E]"
          aria-hidden="true"
        >
          <path
            d="M10 38V21C10 13.268 16.268 7 24 7C31.732 7 38 13.268 38 21V38"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M24 14V32M18 20H30" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <span className="font-display text-base font-semibold tracking-tight">
          {fallbackTitle || 'Iglesia Evangélica Pentecostal de Jesucristo'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
