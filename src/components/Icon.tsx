import React from 'react';

export type IconName =
  | 'arrow_forward'
  | 'close'
  | 'menu'
  | 'check'
  | 'open_in_new'
  | 'checkroom';

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

export const Icon: React.FC<IconProps> = ({ name, size = 18, className = '' }) => {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    className: `inline-block shrink-0 ${className}`,
  };

  switch (name) {
    case 'arrow_forward':
      return (
        <svg {...common}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case 'close':
      return (
        <svg {...common}>
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      );
    case 'menu':
      return (
        <svg {...common}>
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
      );
    case 'check':
      return (
        <svg {...common}>
          <path d="M5 12.5 9.5 17 19 7" />
        </svg>
      );
    case 'open_in_new':
      return (
        <svg {...common}>
          <path d="M14 5h5v5" />
          <path d="M10 14 19 5" />
          <path d="M19 14v5H5V5h5" />
        </svg>
      );
    case 'checkroom':
      return (
        <svg {...common}>
          <path d="M12 7a2 2 0 1 0-2-2c0 1.5 2 2 2 4l8 5.5a1.5 1.5 0 0 1-.8 2.7H4.8a1.5 1.5 0 0 1-.8-2.7L12 9Z" />
        </svg>
      );
  }
};
