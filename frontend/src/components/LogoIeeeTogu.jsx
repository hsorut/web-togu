import React from 'react';
import logoImg from '../assets/logo.jpg';

/**
 * IEEE TOGÜ Resmi Ortak Kimlik Logosu
 * Kullanıcının sağladığı resmi logo görseli (IEEE + Tokat Gaziosmanpaşa Üniversitesi)
 */
export default function LogoIeeeTogu({ height = 48, className = '', theme = 'dark' }) {
  const width = Math.round(height * 2.15);

  return (
    <div 
      className={`brand-logo-container ${className}`}
      style={{
        height: `${height}px`,
        width: `${width}px`,
        backgroundColor: '#FFFFFF',
        borderRadius: '6px',
        overflow: 'hidden',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)'
      }}
    >
      <img 
        src={logoImg} 
        alt="IEEE TOGÜ Logo" 
        style={{ 
          width: '100%', 
          height: '100%', 
          objectFit: 'cover', 
          objectPosition: 'center',
          display: 'block'
        }} 
      />
    </div>
  );
}
