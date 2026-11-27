import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, ChevronRight, Sparkles 
} from 'lucide-react';
import { COMMITTEE_LOGOS } from './CommitteeLogos';

export default function CommitteeWheel({ 
  committees = [], 
  onApplyForCommittee 
}) {
  const [activeCode, setActiveCode] = useState('CS');
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  // Clockwork Auto-Rotate effect ("İşleyiş Bir Çark Gibi")
  useEffect(() => {
    if (!isAutoRotating || committees.length === 0) return;

    const interval = setInterval(() => {
      setActiveCode((currentCode) => {
        const currentIndex = committees.findIndex(c => c.code === currentCode);
        const nextIndex = (currentIndex + 1) % committees.length;
        return committees[nextIndex]?.code || 'CS';
      });
    }, 4500);

    return () => clearInterval(interval);
  }, [isAutoRotating, committees]);

  const activeCommittee = committees.find(c => c.code === activeCode) || committees[0];
  const ActiveLogo = activeCommittee ? (COMMITTEE_LOGOS[activeCommittee.code] || Sparkles) : Sparkles;

  const handleSelect = (code) => {
    setActiveCode(code);
    setIsAutoRotating(false);
  };

  return (
    <section id="komiteler" className="committees-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Komite Ekosistemi</span>
          <h2 className="section-title">8 Aktif Komite, Tek Bir Çark</h2>
          <p className="section-desc">
            IEEE TOGÜ bünyesindeki her bir komite, devasa bir çarkın dişlileri gibi birbirini besler. 
            İncelemek istediğiniz komiteyi seçebilir veya doğrudan detay sayfasına giderek ekibini ve projelerini keşfedebilirsiniz.
          </p>
        </div>

        {/* Wheel Ecosystem Interactive Container */}
        <div className="wheel-ecosystem-container">
          {/* Left: 8 Committee Selector Pills */}
          <div className="committee-selector-grid">
            {committees.map((comm) => {
              const LogoComp = COMMITTEE_LOGOS[comm.code] || Sparkles;
              const isActive = comm.code === activeCode;

              return (
                <button
                  key={comm.code}
                  className={`committee-selector-pill ${isActive ? 'active' : ''}`}
                  onClick={() => handleSelect(comm.code)}
                  style={{
                    borderLeftColor: isActive ? comm.color_hex : undefined,
                    borderLeftWidth: isActive ? '4px' : '1px'
                  }}
                >
                  <div style={{ width: 34, height: 34, flexShrink: 0 }}>
                    <LogoComp size={34} />
                  </div>
                  <div className="pill-content">
                    <span className="pill-name">{comm.code}</span>
                    <span className="pill-sub">{comm.name}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Committee Detailed Showcase */}
          {activeCommittee && (
            <div 
              className="active-committee-card"
              style={{ '--active-accent': activeCommittee.color_hex || '#00629B' }}
            >
              <div className="committee-card-header">
                <div className="committee-title-group">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginBottom: '0.4rem' }}>
                    <div style={{ width: 44, height: 44, flexShrink: 0 }}>
                      <ActiveLogo size={44} />
                    </div>
                    <div>
                      <h3>{activeCommittee.name}</h3>
                      <span className="committee-fullname">{activeCommittee.short_desc}</span>
                    </div>
                  </div>
                </div>

                <span 
                  className="committee-code-tag"
                  style={{ backgroundColor: activeCommittee.color_hex }}
                >
                  {activeCommittee.code}
                </span>
              </div>

              <p className="committee-card-desc">
                {activeCommittee.full_desc}
              </p>

              {/* Focus Areas & What it does */}
              <div>
                <h5 className="focus-tags-title">Odak Alanları & Çalışmalar</h5>
                <div className="focus-tags-list">
                  {activeCommittee.focus_areas.split(',').map((tag, idx) => (
                    <span key={idx} className="focus-tag">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              </div>

              {/* Committee Card Footer: Dedicated Page Button & Join */}
              <div className="committee-card-footer">
                <div className="leader-preview">
                  <img 
                    src={activeCommittee.leader_image} 
                    alt={activeCommittee.leader_name} 
                    className="leader-avatar"
                  />
                  <div className="leader-info">
                    <h5>{activeCommittee.leader_name}</h5>
                    <span>{activeCommittee.leader_title}</span>
                  </div>
                </div>

                <div className="committee-card-actions" style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <Link 
                    to={`/komiteler/${activeCommittee.code.toLowerCase()}`}
                    className="btn-primary"
                    style={{ 
                      backgroundColor: activeCommittee.color_hex, 
                      fontSize: '0.82rem', 
                      padding: '0.55rem 1.1rem' 
                    }}
                  >
                    <span>{activeCommittee.code} Sayfasına Git</span>
                    <ChevronRight size={15} />
                  </Link>

                  <button 
                    className="btn-secondary"
                    style={{ fontSize: '0.82rem', padding: '0.55rem 1rem' }}
                    onClick={() => onApplyForCommittee && onApplyForCommittee(activeCommittee.code)}
                  >
                    <span>Katıl</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
