import React from 'react';

export default function BrandLogo({ size = 'default', showText = true }) {
  const isSmall = size === 'sm';
  const isLarge = size === 'lg';

  const iconDim = isLarge ? 'w-16 h-16' : isSmall ? 'w-8 h-8' : 'w-10 h-10';
  const textSize = isLarge ? 'text-2xl' : isSmall ? 'text-lg' : 'text-xl';

  return (
    <div className="flex items-center gap-3 select-none group cursor-pointer">
      <div className={`relative ${iconDim} rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-cyan-400 p-[1.5px] shadow-lg shadow-blue-500/25 transition-transform duration-300 group-hover:scale-105`}>
        <div className="w-full h-full bg-[#0B1528] rounded-[10px] flex items-center justify-center relative overflow-hidden">
          {/* Subtle gradient glow inside */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20" />
          <svg
            className="w-3/5 h-3/5 relative z-10 transition-transform duration-300 group-hover:rotate-3"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="logoS" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#818cf8" />
              </linearGradient>
            </defs>
            <path
              d="M72 32 C72 23 60 20 50 20 C36 20 28 27 28 36 C28 48 42 50 56 54 C68 58 72 64 72 72 C72 82 60 86 48 86 C34 86 26 78 26 68"
              stroke="url(#logoS)"
              strokeWidth="14"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
      {showText && (
        <span className={`${textSize} font-bold tracking-tight text-white group-hover:text-blue-200 transition-colors`}>
          Shayan
        </span>
      )}
    </div>
  );
}
