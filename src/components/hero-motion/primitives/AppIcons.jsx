import React from "react";

/**
 * Domain-authentic mini vector icons drawn directly inside app mockup SVGs.
 */

export const GarmentRejectIcon = ({ x = 0, y = 0, color = "#64748B", size = 18 }) => (
  <g transform={`translate(${x}, ${y}) scale(${size / 24})`} stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3 L12 6 L16 3 L21 6 L19 10 L17 9 L17 21 L7 21 L7 9 L5 10 L3 6 Z" />
    <path d="M10 12 L14 16 M14 12 L10 16" stroke="#EF4444" strokeWidth="1.8" />
  </g>
);

export const GarmentReworkIcon = ({ x = 0, y = 0, color = "#64748B", size = 18 }) => (
  <g transform={`translate(${x}, ${y}) scale(${size / 24})`} stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12a9 9 0 1 1-3-6.7" />
    <path d="M21 3v5h-5" />
    <path d="M9 12h6M12 9v6" stroke="#0B63E5" />
  </g>
);

export const GarmentCheckIcon = ({ x = 0, y = 0, color = "#64748B", size = 18 }) => (
  <g transform={`translate(${x}, ${y}) scale(${size / 24})`} stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 3 L12 6 L16 3 L21 6 L19 10 L17 9 L17 21 L7 21 L7 9 L5 10 L3 6 Z" />
    <path d="M9.5 14 L11.5 16 L15 12" stroke="#10B981" strokeWidth="2" />
  </g>
);

export const SewingMachineIcon = ({ x = 0, y = 0, color = "#64748B", size = 20 }) => (
  <g transform={`translate(${x}, ${y}) scale(${size / 24})`} stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 19h18" />
    <path d="M5 19v-2h14v2" />
    <path d="M17 17V7a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v3h3V8h4v9" />
    <path d="M7.5 10v4.5" stroke="#0B63E5" strokeWidth="1.8" />
    <circle cx="19" cy="9" r="1.5" />
  </g>
);

export const RfidWaveIcon = ({ x = 0, y = 0, color = "#0B63E5", size = 14 }) => (
  <g transform={`translate(${x}, ${y}) scale(${size / 24})`} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round">
    <circle cx="12" cy="12" r="2.2" fill={color} />
    <path d="M7.8 7.8a6 6 0 0 0 0 8.4" />
    <path d="M16.2 7.8a6 6 0 0 1 0 8.4" />
    <path d="M4.8 4.8a10 10 0 0 0 0 14.4" />
    <path d="M19.2 4.8a10 10 0 0 1 0 14.4" />
  </g>
);

export const CoffeeCupIcon = ({ x = 0, y = 0, color = "#FFFFFF", size = 14 }) => (
  <g transform={`translate(${x}, ${y}) scale(${size / 24})`} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
    <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
    <line x1="6" y1="2" x2="6" y2="5" />
    <line x1="10" y1="2" x2="10" y2="5" />
    <line x1="14" y1="2" x2="14" y2="5" />
  </g>
);

export const StarburstLogoIcon = ({ x = 0, y = 0, size = 20 }) => (
  <g transform={`translate(${x}, ${y}) scale(${size / 24})`}>
    <path
      d="M12 2 L14.6 8.2 L21.2 6.8 L16.8 12 L21.2 17.2 L14.6 15.8 L12 22 L9.4 15.8 L2.8 17.2 L7.2 12 L2.8 6.8 L9.4 8.2 Z"
      fill="#F59E0B"
    />
    <circle cx="12" cy="12" r="3.4" fill="#090A0F" />
    <circle cx="12" cy="12" r="1.5" fill="#10B981" />
  </g>
);

export const ShieldLockIcon = ({ x = 0, y = 0, color = "#EF4444", size = 12 }) => (
  <g transform={`translate(${x}, ${y}) scale(${size / 24})`} stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
    <path d="M9 12l2 2 4-4" />
  </g>
);

export const WifiSyncIcon = ({ x = 0, y = 0, color = "#10B981", size = 12 }) => (
  <g transform={`translate(${x}, ${y}) scale(${size / 24})`} stroke={color} strokeWidth="2.1" fill="none" strokeLinecap="round">
    <path d="M5 12.5a10 10 0 0 1 14 0" />
    <path d="M8.5 16a5 5 0 0 1 7 0" />
    <circle cx="12" cy="19.5" r="1.2" fill={color} />
  </g>
);

export const CompassRoseIcon = ({ x = 0, y = 0, color = "#F59E0B", size = 18 }) => (
  <g transform={`translate(${x}, ${y}) scale(${size / 24})`} fill="none" stroke={color} strokeWidth="1.8">
    <circle cx="12" cy="12" r="9" strokeOpacity="0.6" />
    <polygon points="12,5 14.5,12 12,19 9.5,12" fill={color} fillOpacity="0.35" />
    <polygon points="12,5 14.5,12 9.5,12" fill={color} />
  </g>
);

export const PixelCatSprite = ({ x = 0, y = 0, scale = 1.6 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {/* Ears */}
    <rect x="2" y="0" width="2" height="2" fill="#F59E0B" />
    <rect x="7" y="0" width="2" height="2" fill="#F59E0B" />
    {/* Head & Body */}
    <rect x="2" y="2" width="7" height="5" fill="#F59E0B" />
    <rect x="4" y="6" width="8" height="4" fill="#F59E0B" />
    {/* Belly & Paws */}
    <rect x="5" y="8" width="5" height="2" fill="#FEF3C7" />
    <rect x="4" y="10" width="2" height="2" fill="#FFFFFF" />
    <rect x="10" y="10" width="2" height="2" fill="#FFFFFF" />
    {/* Tail */}
    <rect x="12" y="4" width="2" height="4" fill="#D97706" />
    <rect x="13" y="3" width="2" height="2" fill="#F59E0B" />
    {/* Eyes */}
    <rect x="3" y="4" width="1.2" height="1.2" fill="#090A0F" />
    <rect x="6.8" y="4" width="1.2" height="1.2" fill="#090A0F" />
  </g>
);
