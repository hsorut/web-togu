import React from 'react';
import { ShieldCheck, Star } from 'lucide-react';
import LogoIeeeTogu from './LogoIeeeTogu';

/**
 * Dijital IEEE TOGÜ Üye Kartı
 * props.member: { full_name, image_url, membership_no, valid_until, term,
 *                 ieee_official_no, is_board, committees:[{committee_code,title,committee_name}], card_qr }
 */
export default function MembershipCard({ member, compact = false }) {
  if (!member) return null;

  const {
    full_name, image_url, membership_no, valid_until, term,
    ieee_official_no, is_board, committees = [], card_qr
  } = member;

  const primary = committees.find(committee => committee.title && committee.title !== 'Üye') || committees[0];
  const validText = valid_until
    ? new Date(valid_until).toLocaleDateString('tr-TR', { year: 'numeric', month: '2-digit', day: '2-digit' })
    : '—';

  return (
    <div className={`ieee-card ${compact ? 'ieee-card--compact' : ''}`}>
      {/* Üst şerit: Marka */}
      <div className="ieee-card__top">
        <div className="ieee-card__brand">
          <LogoIeeeTogu height={34} theme="dark" />
          <div className="ieee-card__brand-text">
            <span className="ieee-card__title">IEEE TOGÜ</span>
            <span className="ieee-card__sub">Student Branch · Üye Kartı</span>
          </div>
        </div>
        {is_board ? (
          <span className="ieee-card__badge ieee-card__badge--board"><Star size={12} /> Yönetim Kurulu</span>
        ) : (
          <span className="ieee-card__badge"><ShieldCheck size={12} /> Aktif Üye</span>
        )}
      </div>

      {/* Orta: Fotoğraf + kimlik + QR */}
      <div className="ieee-card__body">
        <div className="ieee-card__photo">
          {image_url
            ? <img src={image_url} alt={full_name} />
            : <div className="ieee-card__photo-ph">{(full_name || '?').charAt(0)}</div>}
        </div>

        <div className="ieee-card__info">
          <div className="ieee-card__name">{full_name}</div>
          <div className="ieee-card__role">
            {primary ? `${primary.title} · ${primary.committee_name || primary.committee_code}` : 'IEEE TOGÜ Üyesi'}
          </div>

          {committees.length > 1 && (
            <div className="ieee-card__chips">
              {[primary, ...committees.filter(committee => committee !== primary)].map((c) => (
                <span className="ieee-card__chip" key={c.committee_code}>
                  {c.committee_code}{c.title && c.title !== 'Üye' ? ` · ${c.title}` : ''}
                </span>
              ))}
            </div>
          )}

          <div className="ieee-card__meta">
            <div><span>Üyelik No</span><strong>{membership_no || 'Beklemede'}</strong></div>
            <div><span>Dönem</span><strong>{term || '2025-2026'}</strong></div>
            <div><span>Geçerlilik</span><strong>{validText}</strong></div>
            {ieee_official_no && <div><span>IEEE No</span><strong>{ieee_official_no}</strong></div>}
          </div>
        </div>

        {card_qr && (
          <div className="ieee-card__qr">
            <img src={card_qr} alt="Doğrulama QR" />
            <span>Doğrula</span>
          </div>
        )}
      </div>

      {/* Alt şerit */}
      <div className="ieee-card__footer">
        <span>ieee.org · Advancing Technology for Humanity</span>
        <span className="ieee-card__footer-tag">{is_board ? 'YK' : 'MEMBER'}</span>
      </div>

      <div className="ieee-card__glow" aria-hidden />
    </div>
  );
}
