import React from 'react';
import { Icon } from '@iconify/react';

interface IconProps {
  className?: string;
  onClick?: () => void;
}

// Brand Icons - Custom SVG (Keep Original)
export const CrossIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} fill="currentColor">
    <path d="M45 10h10v25h25v10H55v45H45V45H20V35h25V10z" />
    <circle cx="50" cy="40" r="2" fill="white" />
  </svg>
);

// UI Icons - Iconify Integration (Tabler Icons)
export const SearchIcon: React.FC<{ className?: string }> = ({ className }) => (
  <Icon icon="tabler:search" className={className} />
);

export const UserIcon: React.FC<IconProps> = ({ className, onClick }) => (
  <Icon icon="tabler:user" className={className} onClick={onClick} />
);

export const HeartIcon: React.FC<IconProps> = ({ className, onClick }) => (
  <Icon icon="tabler:heart" className={className} onClick={onClick} />
);

export const BagIcon: React.FC<IconProps> = ({ className, onClick }) => (
  <Icon icon="tabler:shopping-bag" className={className} onClick={onClick} />
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
  <Icon icon="tabler:x" className={className} />
);

export const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
  <Icon icon="tabler:chevron-down" className={className} />
);

export const ChevronUpIcon: React.FC<{ className?: string }> = ({ className }) => (
  <Icon icon="tabler:chevron-up" className={className} />
);

export const BannerLogo: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex flex-col items-center ${className}`}>
    <div className="relative group cursor-pointer">
      <div className="absolute -top-1 left-1/2 -translate-x-1/2">
        <CrossIcon className="w-4 h-4" />
      </div>
      <div className="border-t-2 border-b-2 border-black py-1 px-10">
        <h1 className="gothic-font text-5xl tracking-[0.2em] leading-none">
          HAAR
        </h1>
      </div>
    </div>
  </div>
);

export const AmbushStyleLogo: React.FC<{ className?: string }> = ({ className }) => (
  <h1 className={`text-2xl font-black tracking-widest uppercase ${className}`}>
    HAAR®
  </h1>
);

export const SmallLogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`flex items-center justify-center border border-black p-1 ${className}`}>
     <CrossIcon className="w-4 h-4" />
  </div>
);
