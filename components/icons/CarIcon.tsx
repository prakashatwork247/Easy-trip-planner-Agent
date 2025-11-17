
import React from 'react';

const CarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M14 16H9m10 0h1c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 8.6 18 7.9 18 7V6c0-1.1-.9-2-2-2h-4c-1.1 0-2 .9-2 2v1c0 .9-.7 1.6-1.5 1.8C7.7 9.3 7 10.1 7 11v2c0 .6.4 1 1 1h1m5-1a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6 16a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"/>
  </svg>
);

export default CarIcon;
