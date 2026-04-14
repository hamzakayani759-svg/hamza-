import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "h-8" }) => (
  <svg viewBox="0 0 200 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M100 15 L40 60 L40 85 L60 85 L60 45 L100 15 L140 45 L140 85 L160 85 L160 60 Z" fill="url(#logoGradient)"/>
    <rect x="55" y="30" width="10" height="20" fill="#005b9f"/>
    <rect x="85" y="50" width="12" height="12" fill="#0077b6"/>
    <rect x="103" y="50" width="12" height="12" fill="#0077b6"/>
    <rect x="85" y="68" width="12" height="12" fill="#0077b6"/>
    <rect x="103" y="68" width="12" height="12" fill="#0077b6"/>
    <path d="M30 90 Q 100 75 170 95" stroke="#005b9f" strokeWidth="3" fill="none"/>
    <path d="M60 95 Q 100 85 140 95" stroke="#0077b6" strokeWidth="2" fill="none"/>
    <defs>
      <linearGradient id="logoGradient" x1="40" y1="15" x2="160" y2="85" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0077b6" />
        <stop offset="1" stopColor="#003f7a" />
      </linearGradient>
    </defs>
  </svg>
);
