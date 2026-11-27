import React from 'react';
import { X, ExternalLink, AlertTriangle, Sparkles, Calendar, MapPin } from 'lucide-react';

export default function EventRegistrationModal({ 
  isOpen, 
  onClose,
  event = null 
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div 
        className="modal-dialog" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '520px', padding: '2.25rem 2rem' }}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Kapat">
          <X size={20} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: 'rgba(0, 163, 224, 0.12)',
            color: 'var(--color-secondary, #00A3E0)',
            padding: '0.35rem 0.85rem',
            borderRadius: '999px',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.04em',
            marginBottom: '0.85rem',
            border: '1px solid rgba(0, 163, 224, 0.25)'
          }}>
            <Sparkles size={14} />
            <span>TOGÜ ETKİNLİK KAYIT PORTALI</span>
          </div>

          <h2 style={{ fontSize: '1.65rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
            Etkinliğe Kaydol
          </h2>

          {event?.title && (
            <div style={{
              background: 'rgba(0, 163, 224, 0.08)',
              border: '1px solid rgba(0, 163, 224, 0.2)',
              borderRadius: '8px',
              padding: '0.65rem 0.85rem',
              marginBottom: '0.75rem',
              textAlign: 'left'
            }}>
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                {event.title}
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {event.category && <span>Kategori: <strong>{event.category}</strong></span>}
                {event.location && <span>Konum: <strong>{event.location}</strong></span>}
              </div>
            </div>
          )}

          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.5, margin: 0 }}>
            IEEE TOGÜ etkinlik kayıt ve katılım işlemleri üniversitemizin resmi kulüp portalı üzerinden yürütülmektedir.
          </p>
        </div>

        {/* Critical Notice Warning Box */}
        <div style={{
          background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.16) 0%, rgba(245, 158, 11, 0.08) 100%)',
          border: '1.5px solid rgba(234, 179, 8, 0.45)',
          borderRadius: '12px',
          padding: '1.25rem',
          marginBottom: '1.75rem',
          boxShadow: '0 6px 24px rgba(234, 179, 8, 0.12)'
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
            <div style={{
              background: 'rgba(234, 179, 8, 0.2)',
              color: '#F59E0B',
              padding: '0.5rem',
              borderRadius: '8px',
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <AlertTriangle size={24} />
            </div>
            <div>
              <div style={{ 
                fontSize: '0.8rem', 
                fontWeight: 800, 
                color: '#F59E0B', 
                textTransform: 'uppercase', 
                letterSpacing: '0.06em',
                marginBottom: '0.35rem' 
              }}>
                Önemli Giriş Uyarısı
              </div>
              <div style={{ 
                fontSize: '1.08rem', 
                fontWeight: 700, 
                color: 'var(--text-main)', 
                lineHeight: 1.45 
              }}>
                Kulüp sayfasına e-Devlet ile giriş yap kısmını kullanmadan giriş yapınız.
              </div>
              <div style={{ 
                fontSize: '0.83rem', 
                color: 'var(--text-muted)', 
                marginTop: '0.5rem', 
                lineHeight: 1.45 
              }}>
                Mail adresiniz ve şifresi ile giriş yapınız.
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <a
            href="https://kulup.gop.edu.tr/etkinlikler"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="btn-primary"
            style={{
              width: '100%',
              justifyContent: 'center',
              padding: '0.9rem 1.5rem',
              fontSize: '1rem',
              fontWeight: 700,
              gap: '0.6rem',
              textDecoration: 'none',
              boxSizing: 'border-box'
            }}
          >
            <span>Kulüp Etkinlik Sayfasına Git</span>
            <ExternalLink size={18} />
          </a>

          <button
            onClick={onClose}
            type="button"
            style={{
              width: '100%',
              background: 'transparent',
              border: '1px solid var(--card-border)',
              color: 'var(--text-muted)',
              padding: '0.75rem 1.25rem',
              borderRadius: 'var(--radius-md, 8px)',
              fontSize: '0.9rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            Vazgeç
          </button>
        </div>
      </div>
    </div>
  );
}

