import React from 'react';

interface RevaLogoProps {
  variant?: 'full' | 'compact' | 'monogram' | 'card';
  theme?: 'gold-on-dark' | 'emerald-on-light' | 'white';
  className?: string;
  showIcons?: boolean;
}

export const RevaLogo: React.FC<RevaLogoProps> = ({
  variant = 'full',
  theme = 'gold-on-dark',
  className = '',
  showIcons = false,
}) => {
  const goldColor = '#E9D49B';
  const sageColor = '#2E6F5E';
  const whiteColor = '#FFFFFF';

  let primaryColor = goldColor;
  let secondaryColor = '#F4E7C5';

  if (theme === 'emerald-on-light') {
    primaryColor = sageColor;
    secondaryColor = '#4D947E';
  } else if (theme === 'white') {
    primaryColor = whiteColor;
    secondaryColor = '#D5ECDF';
  }

  return (
    <div className={`inline-flex flex-col items-center select-none text-center ${className}`}>
      {/* SVG House Outline & Monogram */}
      <svg
        viewBox="0 0 200 170"
        className="w-auto h-14 md:h-16 max-w-full drop-shadow-sm transition-transform duration-300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* House / Roof Contour */}
        <path
          d="M 100 15 
             L 165 70 
             A 6 6 0 0 1 163 79 
             L 155 79 
             A 6 6 0 0 1 149 74 
             L 100 32 
             L 51 74 
             A 6 6 0 0 1 45 79 
             L 37 79 
             A 6 6 0 0 1 35 70 
             Z"
          fill={primaryColor}
        />
        {/* Outer house enclosing border with rounded bottom corners */}
        <path
          d="M 45 76 
             L 45 130 
             A 14 14 0 0 0 59 144 
             L 141 144 
             A 14 14 0 0 0 155 130 
             L 155 122 
             L 147 122 
             L 147 130 
             A 6 6 0 0 1 141 136 
             L 59 136 
             A 6 6 0 0 1 53 130 
             L 53 76 
             Z"
          fill={primaryColor}
        />

        {/* REVA Monogram Ligature */}
        <path
          d="M 58 55 H 86 C 98 55 106 63 106 73 C 106 82 99 89 89 91 L 108 126 H 96 L 79 93 H 68 V 126 H 58 V 55 Z M 68 64 V 84 H 85 C 92 84 96 80 96 73 C 96 67 92 64 85 64 H 68 Z"
          fill={primaryColor}
        />
        <path
          d="M 88 88 H 116 V 96 H 98 V 104 H 112 V 111 H 98 V 120 H 116 V 127 H 88 V 88 Z"
          fill={primaryColor}
        />
        <path
          d="M 112 72 L 126 126 H 136 L 152 72 H 142 L 131 113 L 122 72 H 112 Z"
          fill={primaryColor}
        />
        <path
          d="M 130 110 H 146 V 117 H 130 Z"
          fill={primaryColor}
        />
        <path
          d="M 138 72 L 160 126 H 149 L 144 113 H 128 L 134 97 L 138 72 Z"
          fill={primaryColor}
        />
      </svg>

      {variant !== 'monogram' && (
        <div className="mt-1 flex flex-col items-center">
          <span
            className="tracking-[0.22em] font-serif uppercase text-xs md:text-sm font-semibold whitespace-nowrap"
            style={{ color: primaryColor }}
          >
            Furniture & Interiors
          </span>
          <span
            className="font-script italic text-xs md:text-sm tracking-wide -mt-0.5"
            style={{ color: secondaryColor }}
          >
            From Concept to Comfort
          </span>
        </div>
      )}

      {showIcons && (
        <div
          className="flex items-center justify-center gap-4 mt-3 pt-2 border-t border-opacity-30"
          style={{ borderColor: primaryColor }}
        >
          <svg className="w-5 h-6" viewBox="0 0 24 30" fill="none" stroke={primaryColor} strokeWidth="1.5">
            <rect x="2" y="2" width="20" height="24" rx="1" />
            <line x1="12" y1="2" x2="12" y2="26" />
            <circle cx="10" cy="14" r="0.8" fill={primaryColor} />
            <circle cx="14" cy="14" r="0.8" fill={primaryColor} />
            <line x1="5" y1="26" x2="5" y2="29" />
            <line x1="19" y1="26" x2="19" y2="29" />
          </svg>
          <svg className="w-7 h-5" viewBox="0 0 32 20" fill="none" stroke={primaryColor} strokeWidth="1.5">
            <path d="M 2 15 L 2 6 C 2 4.5 3.5 3 5 3 L 27 3 C 28.5 3 30 4.5 30 6 L 30 15" />
            <rect x="5" y="7" width="9" height="5" rx="1" />
            <rect x="18" y="7" width="9" height="5" rx="1" />
            <line x1="2" y1="15" x2="30" y2="15" />
            <line x1="4" y1="15" x2="4" y2="19" />
            <line x1="28" y1="15" x2="28" y2="19" />
          </svg>
          <svg className="w-5 h-6" viewBox="0 0 20 28" fill="none" stroke={primaryColor} strokeWidth="1.5">
            <path d="M 4 10 L 16 10 L 14 3 L 6 3 Z" />
            <line x1="10" y1="10" x2="10" y2="22" />
            <line x1="6" y1="22" x2="14" y2="22" />
          </svg>
          <svg className="w-7 h-5" viewBox="0 0 34 20" fill="none" stroke={primaryColor} strokeWidth="1.5">
            <path d="M 4 9 C 4 6 6 5 9 5 L 25 5 C 28 5 30 6 30 9 L 30 15 L 4 15 Z" />
            <rect x="2" y="9" width="4" height="7" rx="2" />
            <rect x="28" y="9" width="4" height="7" rx="2" />
            <line x1="6" y1="16" x2="6" y2="19" />
            <line x1="28" y1="16" x2="28" y2="19" />
          </svg>
        </div>
      )}
    </div>
  );
};
