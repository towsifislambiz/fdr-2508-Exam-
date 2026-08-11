import React from 'react';

export const NovaLogo = () => {
  return (
    <div className="flex items-center gap-3 select-none">
      {/* Sleek 3D Glowing N Logo Icon matching screenshot */}
      <div className="relative flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 via-purple-600 to-indigo-500 p-[2px] shadow-[0_0_22px_rgba(236,72,153,0.45)]">
        <div className="w-full h-full bg-[#0a0618] rounded-[14px] flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/25 via-purple-500/20 to-blue-500/25 blur-xs"></div>
          {/* Glowing gradient N logo */}
          <svg className="w-5 h-5 relative z-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path 
              d="M7 17V7L17 17V7" 
              stroke="url(#nova-logo-gradient)" 
              strokeWidth="3.2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
            <defs>
              <linearGradient id="nova-logo-gradient" x1="7" y1="7" x2="17" y2="17" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F472B6" />
                <stop offset="0.5" stopColor="#C084FC" />
                <stop offset="1" stopColor="#60A5FA" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      
      {/* Brand Text */}
      <span className="text-2xl font-bold font-outfit tracking-tight text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.15)]">
        Nova
      </span>
    </div>
  );
};

export default NovaLogo;
