// Custom SVG Icons for Michael Iji site
// Tailoring-themed decorative elements

import React from 'react';

// Suit Button - used as bullet points
export const SuitButton = ({ size = 16, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" fill={color} />
    <circle cx="12" cy="12" r="8" fill="none" stroke="#000" strokeOpacity="0.2" strokeWidth="0.5" />
    <circle cx="9" cy="9" r="1.5" fill="#fff" fillOpacity="0.4" />
    {/* Four holes */}
    <circle cx="9" cy="9" r="1" fill="#000" fillOpacity="0.3" />
    <circle cx="15" cy="9" r="1" fill="#000" fillOpacity="0.3" />
    <circle cx="9" cy="15" r="1" fill="#000" fillOpacity="0.3" />
    <circle cx="15" cy="15" r="1" fill="#000" fillOpacity="0.3" />
    {/* Thread cross-stitch */}
    <path d="M9 9 L15 15 M15 9 L9 15" stroke="#000" strokeOpacity="0.15" strokeWidth="0.5" />
  </svg>
);

// Lapel Pin - decorative accent
export const LapelPin = ({ size = 24, color = '#c9a962' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <defs>
      <linearGradient id="lapelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#c9a962" />
        <stop offset="50%" stopColor="#d4a574" />
        <stop offset="100%" stopColor="#b87333" />
      </linearGradient>
    </defs>
    <path 
      d="M12 2 L14.5 8.5 L21.5 9.5 L16.5 14 L18 21 L12 17.5 L6 21 L7.5 14 L2.5 9.5 L9.5 8.5 Z" 
      fill="url(#lapelGrad)"
    />
    <path 
      d="M12 2 L14.5 8.5 L21.5 9.5 L16.5 14 L18 21 L12 17.5 L6 21 L7.5 14 L2.5 9.5 L9.5 8.5 Z" 
      fill="none"
      stroke="#b5a642"
      strokeWidth="0.5"
    />
  </svg>
);

// Measuring Tape icon
export const MeasuringTape = ({ size = 24, color = '#1b271f' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <rect x="2" y="6" width="20" height="12" rx="1" />
    {/* Measurement marks */}
    <line x1="6" y1="6" x2="6" y2="9" />
    <line x1="10" y1="6" x2="10" y2="11" />
    <line x1="14" y1="6" x2="14" y2="9" />
    <line x1="18" y1="6" x2="18" y2="11" />
    {/* Tape curl */}
    <path d="M2 12 Q0 12 0 14 Q0 16 2 16" fill="none" />
  </svg>
);

// Scissors icon
export const Scissors = ({ size = 24, color = '#1b271f' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <line x1="20" y1="4" x2="8.12" y2="15.88" />
    <line x1="14.47" y1="14.48" x2="20" y2="20" />
    <line x1="8.12" y1="8.12" x2="12" y2="12" />
  </svg>
);

// Thread & Needle icon
export const ThreadNeedle = ({ size = 24, color = '#1b271f' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    {/* Needle */}
    <path d="M4 20 L18 6" strokeLinecap="round" />
    <ellipse cx="19" cy="5" rx="2" ry="1" transform="rotate(45 19 5)" fill={color} />
    {/* Thread */}
    <path d="M4 20 Q8 18 6 14 Q4 10 8 8" fill="none" strokeDasharray="2 2" opacity="0.6" />
  </svg>
);

// Suit Silhouette (for decorative backgrounds)
export const SuitSilhouette = ({ className = '', color = '#1b271f' }) => (
  <svg className={className} viewBox="0 0 200 300" fill={color}>
    {/* Shoulders and collar */}
    <path d="M40 50 L60 30 L100 25 L140 30 L160 50 L155 55 L140 45 L120 40 L100 42 L80 40 L60 45 L45 55 Z" />
    {/* Left lapel */}
    <path d="M45 55 L55 60 L70 150 L60 160 L40 80 Z" />
    {/* Right lapel */}
    <path d="M155 55 L145 60 L130 150 L140 160 L160 80 Z" />
    {/* Jacket body */}
    <path d="M40 80 L35 280 L80 290 L100 285 L120 290 L165 280 L160 80 L140 160 L100 180 L60 160 Z" />
    {/* Center button line */}
    <line x1="100" y1="180" x2="100" y2="280" stroke="#fff" strokeWidth="1" opacity="0.1" />
    {/* Buttons */}
    <circle cx="100" cy="200" r="4" fill="#fff" opacity="0.1" />
    <circle cx="100" cy="230" r="4" fill="#fff" opacity="0.1" />
    {/* Pocket */}
    <path d="M55 200 L75 200 L75 220 L55 220 Z" fill="#fff" opacity="0.05" />
  </svg>
);

// Bow Tie icon
export const BowTie = ({ size = 24, color = '#1b271f' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    {/* Left wing */}
    <path d="M2 8 Q6 12 2 16 L10 12 Z" />
    {/* Right wing */}
    <path d="M22 8 Q18 12 22 16 L14 12 Z" />
    {/* Center knot */}
    <rect x="10" y="10" width="4" height="4" rx="1" />
  </svg>
);

// Fabric Swatch icon
export const FabricSwatch = ({ size = 24, color = '#1b271f' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="3" y="3" width="18" height="18" rx="2" stroke={color} strokeWidth="1.5" />
    {/* Fabric pattern - herringbone */}
    <path d="M6 8 L9 5 L12 8 L15 5 L18 8" stroke={color} strokeWidth="0.5" opacity="0.5" />
    <path d="M6 12 L9 9 L12 12 L15 9 L18 12" stroke={color} strokeWidth="0.5" opacity="0.5" />
    <path d="M6 16 L9 13 L12 16 L15 13 L18 16" stroke={color} strokeWidth="0.5" opacity="0.5" />
    <path d="M6 20 L9 17 L12 20 L15 17 L18 20" stroke={color} strokeWidth="0.5" opacity="0.5" />
  </svg>
);

// Hanger icon
export const Hanger = ({ size = 24, color = '#1b271f' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4 C12 4 12 2 14 2 C16 2 16 4 16 4" />
    <path d="M12 4 L12 6 L3 14 L3 16 L21 16 L21 14 L12 6" />
  </svg>
);

// Needle icon
export const Needle = ({ size = 24, color = '#1b271f' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <line x1="4" y1="20" x2="18" y2="6" strokeLinecap="round" />
    <ellipse cx="19.5" cy="4.5" rx="2.5" ry="1.5" transform="rotate(45 19.5 4.5)" fill={color} />
    <circle cx="19.5" cy="4.5" r="0.5" fill="#fff" />
  </svg>
);

// Mannequin icon
export const Mannequin = ({ size = 24, color = '#1b271f' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    {/* Head */}
    <circle cx="12" cy="4" r="2" />
    {/* Neck */}
    <line x1="12" y1="6" x2="12" y2="8" />
    {/* Shoulders */}
    <path d="M6 10 Q12 8 18 10" />
    {/* Torso */}
    <path d="M6 10 L7 20 L17 20 L18 10" />
    {/* Stand */}
    <line x1="12" y1="20" x2="12" y2="22" />
    <line x1="8" y1="22" x2="16" y2="22" />
  </svg>
);

// Nigeria Pattern (Adire-inspired geometric)
export const NigeriaPattern = ({ size = 100, color = '#c9a962', opacity = 0.1 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" opacity={opacity}>
    <pattern id="adire" width="20" height="20" patternUnits="userSpaceOnUse">
      <rect width="20" height="20" fill="none" />
      <circle cx="10" cy="10" r="8" stroke={color} strokeWidth="0.5" fill="none" />
      <circle cx="10" cy="10" r="4" stroke={color} strokeWidth="0.5" fill="none" />
      <line x1="10" y1="2" x2="10" y2="18" stroke={color} strokeWidth="0.5" />
      <line x1="2" y1="10" x2="18" y2="10" stroke={color} strokeWidth="0.5" />
    </pattern>
    <rect width="100" height="100" fill="url(#adire)" />
  </svg>
);

// Italy Pattern (Florentine-inspired)
export const ItalyPattern = ({ size = 100, color = '#c9a962', opacity = 0.1 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" opacity={opacity}>
    <pattern id="florentine" width="25" height="25" patternUnits="userSpaceOnUse">
      <path d="M12.5 0 L25 12.5 L12.5 25 L0 12.5 Z" stroke={color} strokeWidth="0.5" fill="none" />
      <circle cx="12.5" cy="12.5" r="3" stroke={color} strokeWidth="0.5" fill="none" />
    </pattern>
    <rect width="100" height="100" fill="url(#florentine)" />
  </svg>
);

// Rotate 360 indicator
export const Rotate360 = ({ size = 24, color = '#f5f3f0' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M21 12 A9 9 0 1 1 12 3" />
    <polyline points="21 3 21 9 15 9" />
    <path d="M3 12 A9 9 0 0 1 12 21" strokeDasharray="2 2" opacity="0.5" />
  </svg>
);

// Play button
export const PlayButton = ({ size = 48, color = '#c9a962' }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="24" r="23" stroke={color} strokeWidth="2" />
    <path d="M20 16 L32 24 L20 32 Z" fill={color} />
  </svg>
);

// Arrow Right
export const ArrowRight = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

// Arrow Down
export const ArrowDown = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </svg>
);

// Close/X
export const CloseIcon = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// Menu (hamburger)
export const MenuIcon = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
  </svg>
);

// Star (for ratings)
export const Star = ({ size = 24, filled = true, color = '#c9a962' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'} stroke={color} strokeWidth="1.5">
    <path d="M12 2 L15 8.5 L22 9.5 L17 14.5 L18 21.5 L12 18 L6 21.5 L7 14.5 L2 9.5 L9 8.5 Z" />
  </svg>
);

// Location pin
export const LocationPin = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M12 2 C8 2 5 5 5 9 C5 14 12 22 12 22 C12 22 19 14 19 9 C19 5 16 2 12 2 Z" />
    <circle cx="12" cy="9" r="3" />
  </svg>
);

// Clock
export const Clock = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

// Phone
export const Phone = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

// Email
export const Email = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 6 L12 13 L2 6" />
  </svg>
);

// Check
export const Check = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// Calendar
export const Calendar = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5">
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

// Social Icons
export const Instagram = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="18" cy="6" r="1" fill={color} />
  </svg>
);

export const Facebook = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export const YouTube = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#fff" />
  </svg>
);

export const LinkedIn = ({ size = 24, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default {
  SuitButton,
  LapelPin,
  MeasuringTape,
  Scissors,
  ThreadNeedle,
  SuitSilhouette,
  BowTie,
  FabricSwatch,
  Hanger,
  Needle,
  Mannequin,
  NigeriaPattern,
  ItalyPattern,
  Rotate360,
  PlayButton,
  ArrowRight,
  ArrowDown,
  CloseIcon,
  MenuIcon,
  Star,
  LocationPin,
  Clock,
  Phone,
  Email,
  Check,
  Calendar,
  Instagram,
  Facebook,
  YouTube,
  LinkedIn
};
