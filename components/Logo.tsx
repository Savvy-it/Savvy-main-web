import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "" }) => {
  return (
    <div className={`relative w-24 h-24 sm:w-32 sm:h-32 bg-unio-dark/30 backdrop-blur-md border-b border-r border-white/10 flex flex-col items-center justify-center overflow-hidden transition-all duration-700 hover:bg-unio-dark/50 group ${className}`}>
      {/* Animated gradient accent border */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-unio-gradient opacity-80 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute top-0 left-0 w-[2px] h-full bg-unio-gradient opacity-80 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="flex flex-col items-center leading-none relative z-10 select-none">
        <span className="font-oswald font-bold text-white text-xl sm:text-2xl tracking-[0.2em] uppercase group-hover:text-unio-cyan transition-colors duration-500">
          Savvy
        </span>
        <span className="font-oswald font-light text-zinc-300 text-lg sm:text-xl tracking-[0.4em] uppercase ml-1 group-hover:text-unio-pink transition-colors duration-500">
          IT
        </span>
      </div>
      
      {/* Subtle scanning line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-[1px] bg-white/20 absolute top-0 animate-[scan_6s_linear_infinite]"></div>
      </div>

      <style>{`
        @keyframes scan {
          from { transform: translateY(-100%); }
          to { transform: translateY(500%); }
        }
      `}</style>
    </div>
  );
};

export default Logo;