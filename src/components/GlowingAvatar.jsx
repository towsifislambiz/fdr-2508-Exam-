import React from 'react';

export const GlowingAvatar = () => {
  return (
    <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center select-none">
      {/* Outer ambient glow */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-pink-500/30 via-purple-500/30 to-blue-500/20 blur-xl animate-pulse"></div>

      {/* SVG 3D Glass Orb Avatar - 100% Transparent Background */}
      <svg className="w-full h-full relative z-10 overflow-visible" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Neon Pink/Purple Glow Filters */}
          <filter id="neon-glow-outer" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur1" />
            <feGaussianBlur stdDeviation="12" result="blur2" />
            <feMerge>
              <feMergeNode in="blur2" />
              <feMergeNode in="blur1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="badge-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Gradients */}
          <linearGradient id="ring-gradient-1" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#EC4899" />
            <stop offset="0.5" stopColor="#C084FC" />
            <stop offset="1" stopColor="#3B82F6" />
          </linearGradient>

          <linearGradient id="ring-gradient-2" x1="200" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F472B6" />
            <stop offset="0.7" stopColor="#A855F7" />
            <stop offset="1" stopColor="#60A5FA" />
          </linearGradient>

          <radialGradient id="orb-glass-grad" cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#E9D5FF" stopOpacity="0.9" />
            <stop offset="30%" stopColor="#C084FC" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#7E22CE" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#3B0764" stopOpacity="0.95" />
          </radialGradient>

          <radialGradient id="inner-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F472B6" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#A855F7" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#581C87" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="badge-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F472B6" />
            <stop offset="1" stopColor="#EC4899" />
          </linearGradient>
        </defs>

        {/* Orbiting Ring 1 (Outer Purple Light Ring) */}
        <circle 
          cx="100" 
          cy="100" 
          r="82" 
          stroke="url(#ring-gradient-1)" 
          strokeWidth="3.5" 
          strokeOpacity="0.8"
          filter="url(#neon-glow-outer)"
        />

        {/* Orbiting Ring 2 (Inner Pink Light Ring) */}
        <circle 
          cx="100" 
          cy="100" 
          r="72" 
          stroke="url(#ring-gradient-2)" 
          strokeWidth="4" 
          filter="url(#neon-glow-outer)"
        />

        {/* Sparkles / Light Specks */}
        <circle cx="35" cy="80" r="2.5" fill="#F472B6" filter="url(#badge-glow)" />
        <circle cx="160" cy="140" r="3" fill="#C084FC" filter="url(#badge-glow)" />
        <circle cx="140" cy="50" r="2" fill="#60A5FA" filter="url(#badge-glow)" />
        <circle cx="50" cy="150" r="2" fill="#F472B6" filter="url(#badge-glow)" />

        {/* Central 3D Glass Sphere Head */}
        <g transform="translate(0,0)">
          {/* Core Glow */}
          <circle cx="100" cy="100" r="48" fill="url(#inner-core-glow)" />
          
          {/* Main 3D Sphere */}
          <circle 
            cx="100" 
            cy="100" 
            r="48" 
            fill="url(#orb-glass-grad)" 
            stroke="rgba(233, 213, 255, 0.4)" 
            strokeWidth="1.5"
            style={{ filter: 'drop-shadow(0px 8px 20px rgba(126, 34, 206, 0.6))' }}
          />

          {/* Top Glass Highlight Reflection */}
          <ellipse cx="88" cy="72" rx="20" ry="10" fill="white" fillOpacity="0.45" transform="rotate(-25 88 72)" />
          <ellipse cx="118" cy="120" rx="8" ry="4" fill="white" fillOpacity="0.25" transform="rotate(30 118 120)" />

          {/* Cute Glowing Face Features matching reference */}
          {/* Left Glowing Eye */}
          <path 
            d="M 82 96 C 82 90, 92 90, 92 96" 
            stroke="#FFFFFF" 
            strokeWidth="4" 
            strokeLinecap="round" 
            filter="url(#badge-glow)" 
          />
          {/* Right Glowing Eye */}
          <path 
            d="M 108 96 C 108 90, 118 90, 118 96" 
            stroke="#FFFFFF" 
            strokeWidth="4" 
            strokeLinecap="round" 
            filter="url(#badge-glow)" 
          />
          {/* Cute Glowing Smile */}
          <path 
            d="M 95 106 Q 100 111 105 106" 
            stroke="#FFFFFF" 
            strokeWidth="3.5" 
            strokeLinecap="round" 
            fill="none"
            filter="url(#badge-glow)" 
          />
        </g>

        {/* Floating Pink Badge with White Plus Sign on Top Right */}
        <g transform="translate(132, 38)" filter="url(#badge-glow)">
          {/* Badge Outer Shadow & Background */}
          <rect 
            x="0" 
            y="0" 
            width="34" 
            height="34" 
            rx="10" 
            fill="url(#badge-grad)" 
            stroke="#FBCFE8" 
            strokeWidth="1.5"
          />
          {/* Top Shiny Highlight */}
          <rect x="3" y="3" width="28" height="12" rx="6" fill="white" fillOpacity="0.3" />
          
          {/* Plus Icon */}
          <path 
            d="M 17 9 V 25 M 9 17 H 25" 
            stroke="white" 
            strokeWidth="4" 
            strokeLinecap="round" 
          />
        </g>
      </svg>
    </div>
  );
};

export default GlowingAvatar;
