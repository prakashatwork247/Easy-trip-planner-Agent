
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
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    <path d="M18 9h.01" />
    <path d="M15 6h.01" />
    <path d="M19.5 13.5h.01" />
    <path d="M19.5 18h.01" />
    <path d="M13.5 19.5h.01" />
    <path d="M6 15h.01" />
    <path d="M4.5 10.5h.01" />
    <path d="M9 18h.01" />
  </svg>
);

export default SparklesIcon;
