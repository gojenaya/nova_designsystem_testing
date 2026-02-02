import React from 'react';

export const AppLogo = ({ size = 40, className = '' }) => {
  return (
    <div 
      className={`overflow-hidden relative rounded-[22%] ${className}`} 
      style={{ 
        width: `${size}px`, 
        height: `${size}px`,
        backgroundImage: "linear-gradient(120.8deg, #000000 9.76%, #011FE5 90.24%)" 
      }}
    >
      <div className="absolute inset-0 bg-[#011FE5]" />
      {/* SVG Icon implementation based on Figma paths */}
      <svg 
        viewBox="0 0 240 240" 
        className="absolute inset-0 w-full h-full p-[24%]" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          d="M117.8 181.4C152.9 181.4 181.4 152.9 181.4 117.8C181.4 82.7 152.9 54.2 117.8 54.2C82.7 54.2 54.2 82.7 54.2 117.8C54.2 152.9 82.7 181.4 117.8 181.4Z" 
          fill="white" 
        />
        <path 
          d="M117.8 117.8L117.8 54.2C100.8 54.2 84.5 60.9 72.5 72.9C60.5 84.9 53.8 101.2 53.8 118.2L117.8 117.8Z" 
          fill="white" 
        />
        <circle cx="117.8" cy="117.8" r="15" fill="#011FE5" />
      </svg>
    </div>
  );
};

export default AppLogo;
