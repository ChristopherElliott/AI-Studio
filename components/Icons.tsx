
import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement>;

export const BrainCircuit: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 5a3 3 0 1 0-5.993.134"/>
    <path d="M12 5a3 3 0 1 0 5.993.134"/>
    <path d="M12 5a3 3 0 1 1-5.993-.134"/>
    <path d="M12 5a3 3 0 1 1 5.993-.134"/>
    <path d="M12 19a3 3 0 1 0-5.993-.134"/>
    <path d="M12 19a3 3 0 1 0 5.993-.134"/>
    <path d="M12 19a3 3 0 1 1-5.993.134"/>
    <path d="M12 19a3 3 0 1 1 5.993.134"/>
    <path d="M5 12a3 3 0 1 0-.134 5.993"/>
    <path d="M5 12a3 3 0 1 0 .134 5.993"/>
    <path d="M5 12a3 3 0 1 1-.134-5.993"/>
    <path d="M5 12a3 3 0 1 1 .134-5.993"/>
    <path d="M19 12a3 3 0 1 0 .134 5.993"/>
    <path d="M19 12a3 3 0 1 0-.134 5.993"/>
    <path d="M19 12a3 3 0 1 1 .134-5.993"/>
    <path d="M19 12a3 3 0 1 1-.134-5.993"/>
    <path d="M12 5v14"/>
    <path d="M5 12h14"/>
  </svg>
);

export const UserIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export const LightbulbIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15.09 16.05A6.49 6.49 0 0 1 9 12.01a6.5 6.5 0 0 1 6.51-6.49 6.5 6.5 0 0 1 6.49 6.5 6.49 6.49 0 0 1-6.05 6.03Z" />
    <path d="M12 2v4" />
    <path d="M12 18v4" />
    <path d="m4.93 4.93 2.83 2.83" />
    <path d="m16.24 16.24 2.83 2.83" />
    <path d="M2 12h4" />
    <path d="M18 12h4" />
    <path d="m4.93 19.07 2.83-2.83" />
    <path d="m16.24 7.76-2.83 2.83" />
  </svg>
);

export const RefuteIcon: React.FC<IconProps> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </svg>
);
