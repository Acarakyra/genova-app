import React from 'react';

const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="m12 3-1.5 3L7 7.5l3 1.5L12 12l1.5-3L17 7.5l-3-1.5z" />
    <path d="M5 11.5 3 12l1.5 3L6 16.5l-3-1.5L1.5 12l3-1.5z" />
    <path d="m21 11.5-2-1.5-1.5 3L19 16.5l3-1.5-1.5-3-1.5-1.5z" />
    <path d="m12 18-1.5 3L7 22.5l3-1.5L12 18l1.5 3 3.5 1.5-3-1.5z" />
  </svg>
);

export default SparklesIcon;
