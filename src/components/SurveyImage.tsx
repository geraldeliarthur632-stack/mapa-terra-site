import { useState } from 'react';

interface SurveyImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackLabel?: string;
}

export function SurveyImage({
  src,
  alt,
  className = '',
  eager = false,
  fallbackLabel,
}: SurveyImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#143628] text-white/85 p-8 border border-[#215A41]/40 ${className}`}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#8FC1A8]"
        >
          <path
            d="M6 34C12 28 18 32 24 24C30 16 36 20 42 14"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M6 40C14 35 20 37 28 30C34 25 38 26 42 22"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          <circle cx="24" cy="24" r="3.5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="text-xs font-mono tracking-wide text-center text-[#CFE0D7]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
