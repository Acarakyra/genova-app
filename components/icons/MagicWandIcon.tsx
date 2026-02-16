import React from 'react';

const MagicWandIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        {...props}
    >
        <path d="M15 4V2" />
        <path d="M15 8V6" />
        <path d="M12.5 6.5L14 5" />
        <path d="M10 8L11.5 6.5" />
        <path d="M5 4V2" />
        <path d="M5 8V6" />
        <path d="M7.5 6.5L6 5" />
        <path d="M10 2L8.5 3.5" />
        <path d="M19 14v-2" />
        <path d="M19 10V8" />
        <path d="M21.5 12.5L20 11" />
        <path d="M17 10l1.5-1.5" />
        <path d="M3 14l18-12" />
        <path d="M3 22l18-12" />
    </svg>
);

export default MagicWandIcon;
