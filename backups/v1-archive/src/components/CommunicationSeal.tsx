import React from 'react';

export const CommunicationSeal: React.FC = () => {
  return (
    <div className="relative flex h-36 w-36 sm:h-40 sm:w-40 items-center justify-center">
      <svg
        viewBox="0 0 160 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <circle cx="80" cy="80" r="74" stroke="#A47B4B" strokeOpacity="0.55" strokeWidth="1" />
        <circle cx="80" cy="80" r="64" stroke="#B99A72" strokeOpacity="0.4" strokeDasharray="2 5" strokeWidth="0.9" />
        <rect
          x="36"
          y="36"
          width="88"
          height="88"
          stroke="#A47B4B"
          strokeOpacity="0.42"
          strokeWidth="0.9"
          transform="rotate(45 80 80)"
        />
        <rect x="34" y="34" width="92" height="92" stroke="#7E5E38" strokeOpacity="0.45" strokeWidth="0.9" />
      </svg>
      <span
        className="relative font-serif text-[46px] sm:text-[52px] tracking-[0.06em] text-parchment font-medium"
        aria-label="Tanushree Shirke monogram seal"
      >
        TS
      </span>
    </div>
  );
};
