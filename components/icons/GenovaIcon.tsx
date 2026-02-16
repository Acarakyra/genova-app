import React from 'react';

const GenovaIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    viewBox="0 0 100 100"
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    stroke="currentColor"
    strokeWidth="8"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    {/* Outer Hexagon */}
    <path d="M50 8 L93.3 31 V75 L50 98 L6.7 75 V31 Z" />
    {/* Inner G shape */}
    <path d="M75 39.5 V66.5 L50 80.5 L25 66.5 V48.5 L43 39.5 H57" />
  </svg>
);

export default GenovaIcon;
