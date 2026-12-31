import React from 'react';

interface LotusDividerProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export const LotusDivider: React.FC<LotusDividerProps> = ({
  tone = 'light',
  className = '',
}) => {
  const stroke = tone === 'dark' ? '#DCA948' : '#9D6F22';
  const accent = tone === 'dark' ? '#E4BD6F' : '#8F2D22';

  return (
    <div
      className={`flex items-center justify-center gap-4 ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px flex-1 max-w-[320px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${stroke})`,
          opacity: tone === 'dark' ? 0.55 : 0.65,
        }}
      />
      <svg
        width="54"
        height="24"
        viewBox="0 0 54 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Central symmetrical lotus bud (Padma motif) */}
        <path
          d="M27 3C24 9 23.5 14 27 19C30.5 14 30 9 27 3Z"
          stroke={accent}
          strokeWidth="1.2"
          fill={accent}
          fillOpacity="0.16"
        />
        <path
          d="M27 19C21 17 17 12 18 7C21.5 9.5 24 13.5 27 19Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M27 19C33 17 37 12 36 7C32.5 9.5 30 13.5 27 19Z"
          stroke={stroke}
          strokeWidth="1.1"
        />
        <path
          d="M27 19C18 19.5 12 16 10 12.5C15 12.5 20.5 15 27 19Z"
          stroke={stroke}
          strokeOpacity="0.7"
          strokeWidth="0.95"
        />
        <path
          d="M27 19C36 19.5 42 16 44 12.5C39 12.5 33.5 15 27 19Z"
          stroke={stroke}
          strokeOpacity="0.7"
          strokeWidth="0.95"
        />
        <circle cx="27" cy="21" r="1.4" fill={accent} />
        <circle cx="4" cy="12" r="1.4" fill={stroke} fillOpacity="0.7" />
        <circle cx="50" cy="12" r="1.4" fill={stroke} fillOpacity="0.7" />
      </svg>
      <span
        className="h-px flex-1 max-w-[320px]"
        style={{
          background: `linear-gradient(90deg, ${stroke}, transparent)`,
          opacity: tone === 'dark' ? 0.55 : 0.65,
        }}
      />
    </div>
  );
};

/* Scalloped Rajput/Mughal-Indian cusped arch clip path helper */
export const CUSPED_ARCH_PATH =
  'M 0 100 L 0 38 Q 2 28 11 26 Q 13 15 25 14 Q 30 5 42 6 Q 46 0 50 0 Q 54 0 58 6 Q 70 5 75 14 Q 87 15 89 26 Q 98 28 100 38 L 100 100 Z';
