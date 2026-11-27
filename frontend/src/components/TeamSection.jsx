import React, { useState } from 'react';
import { Mail, ShieldCheck, Plus, Trash2, Edit2, Filter } from 'lucide-react';
import { IconLinkedin, IconGithub } from './SocialIcons';

function getTeamRoleRank(role = '') {
  const normalized = (role || '').toLowerCase();
  if (normalized.includes('koordinatör') || normalized.includes('coordinator')) {
    return 1;
  }
  if (
    normalized.includes('başkan yardımcısı') ||
    normalized.includes('baskan yardimcisi') ||
    normalized.includes('vice chair') ||
    normalized.includes('yardımcı') ||
    normalized.includes('yardimci') ||
    normalized.includes('vice')
  ) {
    return 3;
  }
  if (
    normalized.includes('başkan') ||
    normalized.includes('baskan') ||
    normalized.includes('chair') ||
    normalized.includes('direktör') ||
    normalized.includes('direktor')
  ) {
    return 2;
  }
  return 4;
}

export default function TeamSection({ 
  team = [],
  isAdmin = false,
  onAddMember,
  onEditMember,
  onDeleteMember
}) {
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filteredTeam = team
    .filter((m) => {
      if (activeFilter === 'ALL') return true;
      if (activeFilter === 'YK') return !m.committee_code;
      return m.committee_code?.toUpperCase() === activeFilter;
    })
    .sort((a, b) => {
      if (activeFilter !== 'ALL' && activeFilter !== 'YK') {
        const rankA = getTeamRoleRank(a.role);
        const rankB = getTeamRoleRank(b.role);
        if (rankA !== rankB) return rankA - rankB;
      }
      return (a.display_order ?? 50) - (b.display_order ?? 50);
    });

  const filterTabs = [
    { id: 'ALL', label: 'Tüm Ekip' },
    { id: 'YK', label: 'Yönetim & İdari Kurul' },
    { id: 'CS', label: 'CS' },
    { id: 'PES', label: 'PES' },
    { id: 'RAS', label: 'RAS' },
    { id: 'ComSoc', label: 'ComSoc' },
    { id: 'EMBS', label: 'EMBS' },
    { id: 'WIE', label: 'WIE' },
    { id: 'ENTR', label: 'ENTR' },
    { id: 'TT', label: 'TT' },
  ];

  return (
    <section id="ekibimiz" className="team-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag" style={{ color: '#F59E0B', background: 'rgba(245, 158, 11, 0.1)' }}>
            Yönetim & İdari Kurul & Komite Liderleri
          </span>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <h2 className="section-title" style={{ margin: 0 }}>2025 - 2026 Dönemi Ekibimiz</h2>
            {isAdmin && (
              <button 
                onClick={onAddMember} 
                className="btn-primary" 
                style={{ 
                  background: '#F59E0B', 
                  borderColor: '#F59E0B', 
                  padding: '0.5rem 1rem', 
                  fontSize: '0.85rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)'
                }}
              >
                <Plus size={16} />
                <span>+ Yeni Ekip / Rol Ekle</span>
              </button>
            )}
          </div>
          <p className="section-desc">
            Kulübümüzün vizyonunu yönlendiren, etkinliklerimizi organize eden ve komiteler arası koordinasyonu 
            sağlayan Yönetim Kurulu ve Komite Liderlerimiz.
          </p>

          {/* Committee Filter Pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.5rem', marginTop: '1.25rem' }}>
            {filterTabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                style={{
                  background: activeFilter === tab.id ? '#00629B' : 'rgba(255, 255, 255, 0.05)',
                  color: activeFilter === tab.id ? '#FFFFFF' : '#94A3B8',
                  border: activeFilter === tab.id ? '1px solid #00A3E0' : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '20px',
                  padding: '0.35rem 0.85rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="team-grid">
          {filteredTeam.map((member) => (
            <div key={member.id} className="team-card" style={{ position: 'relative' }}>
              {isAdmin && (
                <div style={{ position: 'absolute', top: '0.65rem', right: '0.65rem', display: 'flex', gap: '0.3rem', zIndex: 10 }}>
                  {onEditMember && (
                    <button 
                      onClick={() => onEditMember(member)}
                      title="Üyeyi Düzenle"
                      style={{
                        background: 'rgba(14, 165, 233, 0.95)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '0.3rem 0.5rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.2rem',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.4)'
                      }}
                    >
                      <Edit2 size={12} />
                      <span>Düzenle</span>
                    </button>
                  )}
                  {onDeleteMember && (
                    <button 
                      onClick={() => onDeleteMember(member.id)}
                      title="Üyeyi Sil"
                      style={{
                        background: 'rgba(239, 68, 68, 0.95)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '0.3rem 0.5rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.2rem',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        boxShadow: '0 2px 8px rgba(0,0,0,0.4)'
                      }}
                    >
                      <Trash2 size={12} />
                      <span>Sil</span>
                    </button>
                  )}
                </div>
              )}
              <div className="team-avatar-wrap">
                <img 
                  src={member.image_url} 
                  alt={member.full_name} 
                  className="team-avatar"
                />
              </div>

              <h3 className="team-name">{member.full_name}</h3>
              <p className="team-role">{member.role}</p>
              <p className="team-dept">{member.department}</p>

              <div className="team-socials">
                {member.linkedin_url && (
                  <a href={member.linkedin_url} target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                    <IconLinkedin size={15} />
                  </a>
                )}
                {member.github_url && (
                  <a href={member.github_url} target="_blank" rel="noreferrer" className="social-icon-btn" aria-label="GitHub">
                    <IconGithub size={15} />
                  </a>
                )}
                {member.email && (
                  <a href={`mailto:${member.email}`} className="social-icon-btn" aria-label="E-posta">
                    <Mail size={15} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
