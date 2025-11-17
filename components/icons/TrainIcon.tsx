
import React from 'react';

const TrainIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M10 3.12a3 3 0 0 1 4 0"/>
    <path d="M21 12c0-3.87-3.13-7-7-7h-4c-3.87 0-7 3.13-7 7v5h20v-5Z"/>
    <path d="M5 17h14"/>
    <path d="M7 17a2 2 0 0 1-2-2v-3h2"/>
    <path d="M17 17a2 2 0 0 0 2-2v-3h-2"/>
    <path d="M7 21a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2"/>
  </svg>
);

export default TrainIcon;
