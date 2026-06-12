import React from 'react';

interface PersonalLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showContainer?: boolean;
}

export default function PersonalLogo({ 
  size = 'sm', 
  className = '', 
  showContainer = true 
}: PersonalLogoProps) {
  // Dimensions based on size for responsive layouts
  const dimensions = {
    sm: { box: 'w-8 h-8 rounded-[9px]', svg: 'w-5 h-5' },
    md: { box: 'w-12 h-12 rounded-[14px]', svg: 'w-7.5 h-7.5' },
    lg: { box: 'w-24 h-24 rounded-[26px]', svg: 'w-16 h-16' }
  };

  const activeDim = dimensions[size];

  // The custom-designed minimalist "D | C" monogram matching the requested style reference precisely.
  const svgContent = (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={activeDim.svg}
    >
      {/* 1. Left vertical stem of the "D" monogram */}
      <path 
        d="M32.8,24 h10.2 v50 h-10.2 Z" 
        fill="#FBC02D"
      />

      {/* 2. Upper loop segment (curving right, and ending at the diagonal slice) */}
      <path 
        d="M43,24 h10 C65.5,24 75.5,31 75.5,41.5 L64.8,44.7 C61.5,38.5 54,34.2 43,34.2 Z" 
        fill="#FBC02D"
      />

      {/* 3. Lower loop segment (curving right, and starting after the diagonal slice) */}
      <path 
        d="M45.8,74 h10 C66.8,74 76,64.5 76,51.5 L65.3,48.3 C62,55.5 54.5,61.8 45.8,61.8 Z" 
        fill="#FBC02D"
      />
    </svg>
  );

  if (!showContainer) {
    return (
      <div className={`inline-flex items-center justify-center text-[#FBC02D] ${className}`}>
        {svgContent}
      </div>
    );
  }

  return (
    <div 
      className={`
        bg-[#172b49] text-[#FBC02D] flex items-center justify-center 
        shadow-sm transition-all duration-300 hover:brightness-110
        ${activeDim.box} ${className}
      `}
    >
      {svgContent}
    </div>
  );
}
