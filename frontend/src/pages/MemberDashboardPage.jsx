import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, LogOut, Printer, ShieldCheck, Clock, MailCheck, Users } from 'lucide-react';
import MembershipCard from '../components/MembershipCard';
import MemberAdminPanel from '../components/MemberAdminPanel';
import MemberPhotoSettings from '../components/MemberPhotoSettings';
import MemberBenefits from '../components/MemberBenefits';
import { fetchMyProfileApi, memberLogout, resendMemberVerificationApi } from '../services/api';
import { useMemberSession } from '../MemberSession';

export default function MemberDashboardPage({ committees = [] }) {
  const navigate = useNavigate();
  const { member: session, refresh } = useMemberSession();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [membersOpen, setMembersOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let canceled = false;
    fetchMyProfileApi().then(async (res) => {
      if (canceled) return;
      if (res.success) setMember(res.data);
      else if (res.unauthorized) {
        await refresh();
        if (!canceled) navigate('/uye-giris', { replace: true });
      } else setError(res.message || 'Üye paneli yüklenemedi.');
      setLoading(false);
    });
    return () => { canceled = true; };
  }, [navigate, refresh]);

  async function handleLogout() {
    const result = await memberLogout();
    if (!result.success) { setNotice(result.message); return; }
    await refresh();
    navigate('/uye-giris', { replace: true });
  }

  async function resend() {
    setSending(true);
    const result = await resendMemberVerificationApi();
    setNotice(result.message);
    setSending(false);
  }

  if (loading) {
    return <div className="member-dash"><div className="member-dash-loading">Üye paneli yükleniyor…</div></div>;
  }
  if (error) return <div className="member-dash"><p role="alert">{error}</p></div>;
  if (!member) return null;
  const cardActive = member.card_active;
  const awaitingEmail = member.status === 'beklemede' && !member.email_verified_at;
  const statusLabel = cardActive ? 'Aktif Üye' : ({
    aktif: 'Kart süresi doldu', beklemede: 'E-posta doğrulaması bekleniyor',
    reddedildi: 'Başvuru reddedildi', pasif: 'Pasif üye',
  })[member.status] || 'Kart kullanılamıyor';
  const permissions = session?.permissions || [];
  const canManageMembers = permissions.includes('review_members') || permissions.includes('assign_positions');

  return (
    <main className="member-dash">
      <nav className="member-dash-head" aria-label="Üye paneli işlemleri">
        <Link className="member-dash-print" to="/"><ArrowLeft size={16} /> Ana siteye dön</Link>
        <button className="member-dash-logout" onClick={handleLogout}><LogOut size={16} /> Çıkış yap</button>
      </nav>
      <h1 className="member-dash-title">Üye panelim</h1>

      {notice && <p className="member-dash-notice" role="status">{notice}</p>}
      <div className="member-dash-grid">
        <div className="member-dash-primary">
          <section className="member-dash-card-col" id={cardActive ? 'print-card' : undefined}>
            {cardActive ? <>
              <MembershipCard member={member} />
              <button className="member-dash-print" onClick={() => window.print()}>
                <Printer size={16} /> Kartı Yazdır / PDF Kaydet
              </button>
            </> : (
              <div className="member-dash-box member-card-unavailable">
                <h3><MailCheck size={21} /> {statusLabel}</h3>
                <p>{awaitingEmail ? 'Gelen kutundaki bağlantıyı aç. E-postanı doğruladığında kartın ve QR kodun hemen oluşturulur.' : 'Dijital kartın şu anda geçerli değil. Bilgi için öğrenci kolu yönetimine ulaşabilirsin.'}</p>
                {awaitingEmail && (
                  <button type="button" className="member-dash-print" onClick={resend} disabled={sending}>
                    {sending ? 'Gönderiliyor…' : 'Doğrulama bağlantısını tekrar gönder'}
                  </button>
                )}
              </div>
            )}
          </section>
          {cardActive && member.email_verified_at && <MemberBenefits />}
        </div>

        {/* Bilgiler */}
        <section className="member-dash-side">
          <div className="member-dash-box">
            <h3><ShieldCheck size={18} /> Üyelik Durumu</h3>
            <div className={`member-dash-status ${cardActive ? 'member-dash-status--active' : ''}`}>{statusLabel}</div>
            <ul className="member-dash-list">
              <li><span>Üyelik No</span><strong>{member.membership_no || '—'}</strong></li>
              <li><span>Dönem</span><strong>{member.term || '2025-2026'}</strong></li>
              <li><span>Bölüm</span><strong>{member.department || '—'}</strong></li>
              {member.ieee_official_no && <li><span>IEEE No</span><strong>{member.ieee_official_no}</strong></li>}
            </ul>
          </div>

          <div className="member-dash-box">
            <h3><Clock size={18} /> Komite & Görevlerim</h3>
            {member.committees?.length ? (
              <ul className="member-dash-committees">
                {member.committees.map((c) => (
                  <li key={c.committee_code}>
                    <strong>{c.committee_name || c.committee_code}</strong>
                    <span className={`title-badge ${c.title !== 'Üye' ? 'lead' : ''}`}>{c.title}</span>
                  </li>
                ))}
              </ul>
            ) : <p className="member-dash-empty">Henüz komite ataması yok.</p>}
          </div>

          {member.email_verified_at && (
            <MemberPhotoSettings imageUrl={member.image_url}
              onChange={image_url => setMember(previous => ({ ...previous, image_url }))} />
          )}
        </section>
      </div>
      {(canManageMembers || permissions.includes('manage_content')) && (
        <section className="member-dash-management" aria-labelledby="management-title">
          <h2 id="management-title">Yönetim</h2>
          <div>
            {canManageMembers && (
              <button type="button" className="member-dash-print" onClick={() => setMembersOpen(true)}>
                <Users size={16} /> Üye ve görev yönetimi
              </button>
            )}
            {permissions.includes('manage_content') && <Link className="member-dash-print" to="/admin">Site içeriklerini düzenle</Link>}
          </div>
        </section>
      )}
      {canManageMembers && membersOpen && (
        <MemberAdminPanel committees={committees} onClose={() => setMembersOpen(false)} access={session} />
      )}
    </main>
  );
}
