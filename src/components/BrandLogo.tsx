import React from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  className?: string;
}

const iconSizes = {
  sm: "w-9 h-9",
  md: "w-10 h-10",
  lg: "w-12 h-12",
};

export default function BrandLogo({
  size = "md",
  showWordmark = true,
  className = "",
}: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 group select-none ${className}`}>
      <div
        className={`${iconSizes[size]} shrink-0 transition-transform duration-300 group-hover:scale-105 drop-shadow-[0_0_12px_rgba(220,38,38,0.28)]`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          fill="none"
          className="w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="ea-badge-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#181818" />
              <stop offset="100%" stopColor="#050505" />
            </linearGradient>
            <linearGradient id="ea-badge-red" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
          </defs>
          <path
            d="M12 4H52L60 12V52L52 60H12L4 52V12L12 4Z"
            fill="url(#ea-badge-bg)"
            stroke="url(#ea-badge-red)"
            strokeWidth="3"
          />
          <path d="M22 4H42L39 9H25L22 4Z" fill="#DC2626" />
          <path d="M15 20H30V25.5H21V29.5H28.5V34.5H21V38.5H30V44H15V20Z" fill="#FFFFFF" />
          <path
            d="M39.5 20H45L51.5 44H45.8L44.5 38.8H37.8L36.5 44H31L37.5 20H39.5ZM39.1 33.8H43.2L41.2 25.8L39.1 33.8Z"
            fill="#DC2626"
          />
        </svg>
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="text-sm font-black uppercase tracking-[0.18em] text-white group-hover:text-red-500 transition-colors">
            EVAN <span className="text-red-600 group-hover:text-white transition-colors">AUSTIN</span>
          </span>
          <span className="text-[8px] font-mono uppercase tracking-[0.28em] text-white/50 mt-1">
            ELITE COACHING
          </span>
        </div>
      )}
    </div>
  );
}
