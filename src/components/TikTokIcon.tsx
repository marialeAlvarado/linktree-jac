import React from 'react';

const TikTokIcon = ({ size = 18, className = "" }) => (
  <div 
    style={{ width: size, height: size }} 
    className={`relative flex items-center justify-center ${className}`}
  >
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      className="absolute inset-0 w-full h-full"
    >
      {/* Sombra Cian */}
      <path 
        d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" 
        stroke="#00f2ea" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className="opacity-0 group-hover:opacity-100 group-hover:-translate-x-[1.5px] group-hover:-translate-y-[0.5px] transition-all duration-300"
      />
      {/* Sombra Magenta */}
      <path 
        d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" 
        stroke="#ff0050" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className="opacity-0 group-hover:opacity-100 group-hover:translate-x-[1.5px] group-hover:translate-y-[0.5px] transition-all duration-300"
      />
      {/* Icono Principal */}
      <path 
        d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
        className="relative group-hover:stroke-white transition-colors duration-300"
      />
    </svg>
  </div>
);

export default TikTokIcon;