import React, { useState } from 'react';
import { Calendar, MapPin, Tag, ArrowUpRight, Sparkles, Plus, Trash2, Edit2 } from 'lucide-react';

export default function EventsSection({ 
  events = [], 
  committees = [], 
  activeFilter = 'all', 
  onFilterChange, 
  onRegister,
  isAdmin = false,
  onAddEvent,
  onEditEvent,
  onDeleteEvent
}) {
  const [filter, setFilter] = useState(activeFilter);

  const handleFilterClick = (code) => {
    setFilter(code);
    if (onFilterChange) onFilterChange(code);
  };

  const filteredEvents = filter === 'all' 
    ? events 
    : events.filter(e => e.committee_code?.toUpperCase() === filter.toUpperCase());

  // Date formatter
  const formatDate = (dateString) => {
    try {
      const d = new Date(dateString);
      return d.toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateString;
    }
  };

  const getCommitteeColor = (code) => {
    const found = committees.find(c => c.code?.toUpperCase() === code?.toUpperCase());
    return found ? found.color_hex : '#00629B';
  };

  return (
    <section id="etkinlikler" className="events-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Gelecek & Güncel Etkinlikler</span>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <h2 className="section-title" style={{ margin: 0 }}>Teknik Atölyeler, Hackathonlar ve Zirveler</h2>
            {isAdmin && (
              <button 
                onClick={onAddEvent} 
                className="btn-primary" 
                style={{ 
                  background: '#10B981', 
                  borderColor: '#10B981', 
                  padding: '0.5rem 1rem', 
                  fontSize: '0.85rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
                }}
              >
                <Plus size={16} />
                <span>+ Yeni Etkinlik Ekle</span>
              </button>
            )}
          </div>
          <p className="section-desc">
            Komitelerimizin düzenlediği Datathon, robotik atölyeleri, sektör buluşmaları ve teknik gezilerle 
            kendini geliştir, takımını kur ve geleceğe adım at.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="filter-tabs">
          <button 
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => handleFilterClick('all')}
          >
            Tüm Etkinlikler ({events.length})
          </button>
          {committees.map((comm) => {
            const count = events.filter(e => e.committee_code?.toUpperCase() === comm.code?.toUpperCase()).length;
            return (
              <button
                key={comm.code}
                className={`filter-tab ${filter === comm.code ? 'active' : ''}`}
                onClick={() => handleFilterClick(comm.code)}
              >
                {comm.code} ({count})
              </button>
            );
          })}
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#94A3B8' }}>
            <p>Seçilen komite için şu an planlanmış aktif bir etkinlik bulunmamaktadır.</p>
          </div>
        ) : (
          <div className="events-grid">
            {filteredEvents.map((evt) => {
              const commColor = getCommitteeColor(evt.committee_code);

              return (
                <div key={evt.id} className="event-card" style={{ position: 'relative' }}>
                  {isAdmin && (
                    <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', display: 'flex', gap: '0.35rem', zIndex: 10 }}>
                      <button 
                        onClick={() => onEditEvent && onEditEvent(evt)}
                        title="Etkinliği Düzenle"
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
                        onClick={() => onDeleteEvent && onDeleteEvent(evt.id)}
                        title="Etkinliği Sil"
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
                  <div className="event-image-wrap">
                    <img 
                      src={evt.image_url} 
                      alt={evt.title} 
                      className="event-image"
                    />
                    <span 
                      className="event-badge-tag" 
                      style={{ borderLeft: `3px solid ${commColor}` }}
                    >
                      {evt.committee_code} · {evt.category}
                    </span>
                  </div>

                  <div className="event-body">
                    <div className="event-meta-info">
                      <div className="meta-icon-item">
                        <Calendar size={14} style={{ color: '#00A3E0' }} />
                        <span>{formatDate(evt.date_time)}</span>
                      </div>
                    </div>

                    <h3 className="event-title">{evt.title}</h3>
                    <p className="event-desc">{evt.description}</p>

                    <div className="meta-icon-item" style={{ fontSize: '0.8rem', color: '#94A3B8', marginBottom: '1rem' }}>
                      <MapPin size={14} style={{ color: '#F43F5E' }} />
                      <span>{evt.location}</span>
                    </div>

                    <div className="event-footer">
                      <span style={{ fontSize: '0.78rem', color: '#10B981', fontWeight: 700 }}>
                        ● Katılım Ücretsizdir
                      </span>

                      <button
                        className="btn-primary"
                        style={{ fontSize: '0.8rem', padding: '0.45rem 1rem' }}
                        onClick={() => onRegister && onRegister(evt)}
                      >
                        <span>Etkinliğe Kaydol</span>
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
