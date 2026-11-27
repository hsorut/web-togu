import React from 'react';

/**
 * IEEE Resmi Komite & Society SVG Logoları
 * CS, PES, RAS, ComSoc, EMBS, WIE, ENTR ve TT
 */

export function LogoCS({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      <rect width="100" height="100" rx="20" fill="#00843D" />
      {/* Computer Society Circuit & Binary Icon */}
      <circle cx="50" cy="50" r="32" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="6 4" />
      <rect x="36" y="36" width="28" height="28" rx="6" fill="#FFFFFF" />
      <rect x="42" y="42" width="16" height="16" rx="3" fill="#00843D" />
      <path d="M50 20 V36 M50 64 V80 M20 50 H36 M64 50 H80" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <circle cx="50" cy="20" r="3" fill="#FFFFFF" />
      <circle cx="50" cy="80" r="3" fill="#FFFFFF" />
      <circle cx="20" cy="50" r="3" fill="#FFFFFF" />
      <circle cx="80" cy="50" r="3" fill="#FFFFFF" />
    </svg>
  );
}

export function LogoPES({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      <rect width="100" height="100" rx="20" fill="#00629B" />
      {/* PES Power & Energy Spark + Leaf */}
      <circle cx="50" cy="50" r="34" stroke="#78BE20" strokeWidth="4" />
      <path d="M54 22 L34 52 H48 L44 78 L66 48 H52 L56 22 Z" fill="#FFA300" stroke="#FFFFFF" strokeWidth="2" />
      <path d="M68 62 C74 54 74 42 66 38 C60 46 62 58 68 62 Z" fill="#78BE20" />
    </svg>
  );
}

export function LogoRAS({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      <rect width="100" height="100" rx="20" fill="#7A00DF" />
      {/* RAS Gear & Robot Joint */}
      <circle cx="50" cy="50" r="28" stroke="#FFFFFF" strokeWidth="5" />
      <circle cx="50" cy="50" r="14" fill="#FFFFFF" />
      <circle cx="50" cy="50" r="8" fill="#7A00DF" />
      {/* Gear teeth */}
      <path d="M47 16 H53 V24 H47 Z M47 76 H53 V84 H47 Z M16 47 H24 V53 H16 Z M76 47 H84 V53 H76 Z" fill="#FFFFFF" />
      <path d="M26 26 L32 32 M68 68 L74 74 M26 74 L32 68 M68 32 L74 26" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

export function LogoComSoc({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      <rect width="100" height="100" rx="20" fill="#00A3E0" />
      {/* ComSoc Waves & Globe */}
      <circle cx="50" cy="50" r="32" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M50 18 C38 32 38 68 50 82 M50 18 C62 32 62 68 50 82" stroke="#FFFFFF" strokeWidth="3" fill="none" />
      <line x1="18" y1="50" x2="82" y2="50" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M26 32 C40 38 60 38 74 32 M26 68 C40 62 60 62 74 68" stroke="#FFFFFF" strokeWidth="2.5" fill="none" />
      <circle cx="78" cy="22" r="6" fill="#FFA300" />
      <path d="M72 16 A14 14 0 0 1 84 28" stroke="#FFA300" strokeWidth="2.5" fill="none" />
    </svg>
  );
}

export function LogoEMBS({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      <rect width="100" height="100" rx="20" fill="#E03C31" />
      {/* EMBS Pulse & DNA */}
      <circle cx="50" cy="50" r="32" stroke="#FFFFFF" strokeWidth="3" opacity="0.3" />
      <path d="M20 54 H35 L42 32 L50 68 L58 42 L65 54 H80" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="42" cy="32" r="4" fill="#FFFFFF" />
      <circle cx="58" cy="42" r="4" fill="#FFFFFF" />
      <circle cx="50" cy="68" r="4" fill="#FFFFFF" />
    </svg>
  );
}

export function LogoWIE({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      <rect width="100" height="100" rx="20" fill="#8A1B61" />
      {/* WIE Spark & Ribbon */}
      <circle cx="50" cy="50" r="30" stroke="#F472B6" strokeWidth="3" />
      <path d="M30 35 L40 65 L50 45 L60 65 L70 35" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="50" cy="26" r="5" fill="#F472B6" />
    </svg>
  );
}

export function LogoENTR({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      <rect width="100" height="100" rx="20" fill="#FF6900" />
      {/* ENTR Rocket & Growth */}
      <path d="M50 20 C62 30 68 45 68 62 L50 56 L32 62 C32 45 38 30 50 20 Z" fill="#FFFFFF" />
      <circle cx="50" cy="38" r="6" fill="#FF6900" />
      <path d="M50 56 L42 74 L50 68 L58 74 Z" fill="#FDE047" />
      <path d="M28 58 L22 70 L34 65 Z" fill="#FFFFFF" />
      <path d="M72 58 L78 70 L66 65 Z" fill="#FFFFFF" />
    </svg>
  );
}

export function LogoTT({ size = 48, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
      <rect width="100" height="100" rx="20" fill="#00B5B8" />
      {/* Tanıtım & Tasarım Palette & Camera Lens */}
      <circle cx="50" cy="50" r="30" stroke="#FFFFFF" strokeWidth="4" />
      <circle cx="50" cy="50" r="14" fill="#FFFFFF" />
      <circle cx="50" cy="50" r="8" fill="#00B5B8" />
      <circle cx="36" cy="36" r="4" fill="#FFFFFF" />
      <circle cx="64" cy="36" r="4" fill="#FFFFFF" />
      <circle cx="36" cy="64" r="4" fill="#FFFFFF" />
      <circle cx="64" cy="64" r="4" fill="#FFFFFF" />
    </svg>
  );
}

export const COMMITTEE_LOGOS = {
  CS: LogoCS,
  PES: LogoPES,
  RAS: LogoRAS,
  ComSoc: LogoComSoc,
  EMBS: LogoEMBS,
  WIE: LogoWIE,
  ENTR: LogoENTR,
  TT: LogoTT
};
