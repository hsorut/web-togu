import React from 'react';
import { Trophy, Code2, ExternalLink, GitBranch, Layers, Plus, Trash2, Edit2 } from 'lucide-react';

export default function ProjectsSection({ 
  projects = [], 
  onOpenApply,
  isAdmin = false,
  onAddProject,
  onEditProject,
  onDeleteProject
}) {
  return (
    <section id="projeler" className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag" style={{ color: '#C084FC', background: 'rgba(192, 132, 252, 0.1)' }}>
            Mühendislik & Ar-Ge
          </span>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <h2 className="section-title" style={{ margin: 0 }}>TEKNOFEST & Açık Kaynak Projelerimiz</h2>
            {isAdmin && (
              <button 
                onClick={onAddProject} 
                className="btn-primary" 
                style={{ 
                  background: '#8B5CF6', 
                  borderColor: '#8B5CF6', 
                  padding: '0.5rem 1rem', 
                  fontSize: '0.85rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 4px 15px rgba(139, 92, 246, 0.3)'
                }}
              >
                <Plus size={16} />
                <span>+ Yeni Proje Ekle</span>
              </button>
            )}
          </div>
          <p className="section-desc">
            Öğrencilerimiz teorik derslerini gerçek dünya projelerine döküyor; insansız hava araçlarından 
            akıllı kampüs yazılımlarına kadar TOGÜ adını ulusal arenada gururla temsil ediyor.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((proj) => (
            <div key={proj.id} className="project-card" style={{ position: 'relative' }}>
              {isAdmin && (
                <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', display: 'flex', gap: '0.35rem', zIndex: 10 }}>
                  <button 
                    onClick={() => onEditProject && onEditProject(proj)}
                    title="Projeyi Düzenle"
                    style={{
                      background: 'rgba(14, 165, 233, 0.95)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '0.35rem 0.6rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.4)'
                    }}
                  >
                    <Edit2 size={13} />
                    <span>Düzenle</span>
                  </button>
                  <button 
                    onClick={() => onDeleteProject && onDeleteProject(proj.id)}
                    title="Projeyi Sil"
                    style={{
                      background: 'rgba(239, 68, 68, 0.95)',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '6px',
                      padding: '0.35rem 0.6rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      boxShadow: '0 2px 8px rgba(0,0,0,0.4)'
                    }}
                  >
                    <Trash2 size={13} />
                    <span>Sil</span>
                  </button>
                </div>
              )}
              <div style={{ position: 'relative', aspectRatio: '16/9', overflow: 'hidden' }}>
                <img 
                  src={proj.image_url} 
                  alt={proj.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  left: '1rem',
                  background: 'rgba(15, 23, 42, 0.85)',
                  backdropFilter: 'blur(8px)',
                  padding: '0.2rem 0.6rem',
                  borderRadius: '9999px',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  color: '#FFF'
                }}>
                  {proj.committee_code} Projesi
                </div>
              </div>

              <div className="project-body">
                {proj.achievement && (
                  <div className="project-achievement">
                    <Trophy size={14} />
                    <span>{proj.achievement}</span>
                  </div>
                )}

                <h3 className="project-title">{proj.title}</h3>
                <p className="project-summary">{proj.summary}</p>

                {/* Tech Stack Badges */}
                <div className="project-stack">
                  {proj.tech_stack.split(',').map((tech, idx) => (
                    <span key={idx} className="stack-badge">
                      {tech.trim()}
                    </span>
                  ))}
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                  paddingTop: '1rem',
                  marginTop: 'auto'
                }}>
                  <span style={{ fontSize: '0.78rem', color: '#94A3B8' }}>
                    Durum: <strong style={{ color: '#38BDF8' }}>{proj.status}</strong>
                  </span>

                  <button 
                    type="button"
                    className="btn-secondary"
                    style={{ fontSize: '0.78rem', padding: '0.4rem 0.85rem' }}
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    <span>Takıma Katıl</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
