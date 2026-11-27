import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, Shield, Award, Users, ChevronRight } from 'lucide-react';
import { IconLinkedin, IconInstagram } from '../components/SocialIcons';
import { COMMITTEE_LOGOS } from '../components/CommitteeLogos';

export default function TeamPage({ onOpenApply }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const advisor = {
    name: 'Dr. Öğr. Üyesi Danışman Hoca',
    role: 'Akademik Danışman',
    dept: 'Mühendislik ve Mimarlık Fakültesi',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    email: 'danisman@gop.edu.tr',
    linkedin: 'https://linkedin.com'
  };

  const executiveBoard = [
    {
      name: 'Yönetim Kurulu Başkanı',
      role: 'Başkan (Chair)',
      dept: 'Bilgisayar Mühendisliği · 4. Sınıf',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      email: 'baskan@ieeetogu.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com'
    },
    {
      name: 'Başkan Yardımcısı',
      role: 'Başkan Yardımcısı (Vice Chair)',
      dept: 'Elektrik-Elektronik Mühendisliği · 3. Sınıf',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
      email: 'baskan.yrd@ieeetogu.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com'
    },
    {
      name: 'Genel Sekreter',
      role: 'Genel Sekreter',
      dept: 'Endüstri Mühendisliği · 3. Sınıf',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
      email: 'sekreter@ieeetogu.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com'
    },
    {
      name: 'Sayman & Finans Sorumlusu',
      role: 'Sayman (Treasurer)',
      dept: 'İktisadi ve İdari Bilimler · 3. Sınıf',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
      email: 'sayman@ieeetogu.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com'
    }
  ];

  const auditBoard = [
    {
      name: 'Denetim Kurulu Başkanı',
      role: 'Denetim Kurulu Başkanı',
      dept: 'Mühendislik Fakültesi · 4. Sınıf',
      avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80',
      email: 'denetim@ieeetogu.com',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Denetim Kurulu Üyesi',
      role: 'Denetim Kurulu Üyesi',
      dept: 'Mühendislik Fakültesi · 3. Sınıf',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
      email: 'denetim2@ieeetogu.com',
      linkedin: 'https://linkedin.com'
    }
  ];

  const coordinators = [
    {
      name: 'Sponsorluk & Dış İlişkiler Sorumlusu',
      role: 'Sponsorluk Koordinatörü',
      dept: 'Endüstri Mühendisliği · 3. Sınıf',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      email: 'sponsorluk@ieeetogu.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com'
    },
    {
      name: 'Etkinlik & Organizasyon Sorumlusu',
      role: 'Etkinlik Koordinatörü',
      dept: 'Bilgisayar Mühendisliği · 2. Sınıf',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      email: 'etkinlik@ieeetogu.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com'
    },
    {
      name: 'İnsan Kaynakları & Üye İlişkileri',
      role: 'İK Koordinatörü',
      dept: 'Yönetim Bilişim Sistemleri · 2. Sınıf',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
      email: 'ik@ieeetogu.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com'
    }
  ];

  const committeeChairs = [
    { code: 'CS', name: 'Computer Society Başkanı', commName: 'Computer Society', color: '#00843D', dept: 'Bilgisayar Mühendisliği · 3. Sınıf', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80', email: 'cs@ieeetogu.com' },
    { code: 'PES', name: 'Power & Energy Başkanı', commName: 'Power & Energy Society', color: '#00629B', dept: 'Elektrik-Elektronik · 3. Sınıf', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80', email: 'pes@ieeetogu.com' },
    { code: 'RAS', name: 'Robotics & Automation Başkanı', commName: 'Robotics & Automation', color: '#7A00DF', dept: 'Mekatronik · 3. Sınıf', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80', email: 'ras@ieeetogu.com' },
    { code: 'ComSoc', name: 'Communications Society Başkanı', commName: 'Communications Society', color: '#00A3E0', dept: 'Elektrik-Elektronik · 3. Sınıf', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80', email: 'comsoc@ieeetogu.com' },
    { code: 'EMBS', name: 'EMBS Komite Başkanı', commName: 'Engineering in Medicine & Bio', color: '#E03C31', dept: 'Biyomedikal / Elektrik · 3. Sınıf', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80', email: 'embs@ieeetogu.com' },
    { code: 'WIE', name: 'Women in Engineering Başkanı', commName: 'Women in Engineering', color: '#8A1B61', dept: 'Endüstri Mühendisliği · 3. Sınıf', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80', email: 'wie@ieeetogu.com' },
    { code: 'ENTR', name: 'Girişimcilik Topluluğu Başkanı', commName: 'Girişimcilik Topluluğu', color: '#FF6900', dept: 'İİBF / Mühendislik · 3. Sınıf', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80', email: 'entr@ieeetogu.com' },
    { code: 'TT', name: 'Tanıtım & Tasarım Direktörü', commName: 'Kreatif & PR Ekibi', color: '#00B5B8', dept: 'Görsel İletişim · 3. Sınıf', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80', email: 'tasarim@ieeetogu.com' }
  ];

  return (
    <div className="team-page">
      {/* Page Header */}
      <div className="page-hero-banner">
        <div className="container">
          <span className="section-tag">Kulüp Yönetimi & Hiyerarşi</span>
          <h1 className="page-hero-title">2025 - 2026 Dönemi Ekibimiz</h1>
          <p className="page-hero-desc">
            Tokat Gaziosmanpaşa Üniversitesi IEEE Öğrenci Kolu'nun vizyonunu hayata geçiren, 
            etkinlikleri koordine eden ve komitelerimize liderlik eden ekibimiz.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '3.5rem 1.5rem' }}>
        {/* 1. Akademik Danışman */}
        <div className="team-level-section">
          <div className="team-level-header">
            <Award size={20} style={{ color: '#00A3E0' }} />
            <h3>Akademik Danışmanımız</h3>
          </div>

          <div style={{ maxWidth: 420, margin: '0 auto' }}>
            <div className="team-card featured-advisor-card">
              <div className="team-avatar-wrap" style={{ width: 120, height: 120 }}>
                <img src={advisor.avatar} alt={advisor.name} className="team-avatar" />
              </div>
              <h3 className="team-name">{advisor.name}</h3>
              <p className="team-role" style={{ color: '#38BDF8', fontSize: '0.9rem' }}>{advisor.role}</p>
              <p className="team-dept">{advisor.dept}</p>
              <div className="team-socials">
                <a href={`mailto:${advisor.email}`} className="social-icon-btn"><Mail size={15} /></a>
                <a href={advisor.linkedin} target="_blank" rel="noreferrer" className="social-icon-btn"><IconLinkedin size={15} /></a>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Yönetim Kurulu (YK) */}
        <div className="team-level-section" style={{ marginTop: '4rem' }}>
          <div className="team-level-header">
            <Shield size={20} style={{ color: '#00629B' }} />
            <h3>Yönetim Kurulu (YK)</h3>
          </div>

          <div className="team-grid">
            {executiveBoard.map((m, idx) => (
              <div key={idx} className="team-card">
                <div className="team-avatar-wrap">
                  <img src={m.avatar} alt={m.name} className="team-avatar" />
                </div>
                <h4 className="team-name">{m.name}</h4>
                <p className="team-role">{m.role}</p>
                <p className="team-dept">{m.dept}</p>
                <div className="team-socials">
                  <a href={`mailto:${m.email}`} className="social-icon-btn"><Mail size={14} /></a>
                  <a href={m.linkedin} target="_blank" rel="noreferrer" className="social-icon-btn"><IconLinkedin size={14} /></a>
                  {m.instagram && <a href={m.instagram} target="_blank" rel="noreferrer" className="social-icon-btn"><IconInstagram size={14} /></a>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Denetim Kurulu */}
        <div className="team-level-section" style={{ marginTop: '4rem' }}>
          <div className="team-level-header">
            <Shield size={20} style={{ color: '#F59E0B' }} />
            <h3>Denetim Kurulu</h3>
          </div>

          <div className="team-grid" style={{ maxWidth: 700, margin: '0 auto' }}>
            {auditBoard.map((m, idx) => (
              <div key={idx} className="team-card">
                <div className="team-avatar-wrap">
                  <img src={m.avatar} alt={m.name} className="team-avatar" />
                </div>
                <h4 className="team-name">{m.name}</h4>
                <p className="team-role" style={{ color: '#F59E0B' }}>{m.role}</p>
                <p className="team-dept">{m.dept}</p>
                <div className="team-socials">
                  <a href={`mailto:${m.email}`} className="social-icon-btn"><Mail size={14} /></a>
                  <a href={m.linkedin} target="_blank" rel="noreferrer" className="social-icon-btn"><IconLinkedin size={14} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Koordinatörlükler (Sponsorluk, Etkinlik, İK) */}
        <div className="team-level-section" style={{ marginTop: '4rem' }}>
          <div className="team-level-header">
            <Users size={20} style={{ color: '#10B981' }} />
            <h3>Genel Koordinatörlükler</h3>
          </div>

          <div className="team-grid">
            {coordinators.map((m, idx) => (
              <div key={idx} className="team-card">
                <div className="team-avatar-wrap">
                  <img src={m.avatar} alt={m.name} className="team-avatar" />
                </div>
                <h4 className="team-name">{m.name}</h4>
                <p className="team-role" style={{ color: '#10B981' }}>{m.role}</p>
                <p className="team-dept">{m.dept}</p>
                <div className="team-socials">
                  <a href={`mailto:${m.email}`} className="social-icon-btn"><Mail size={14} /></a>
                  <a href={m.linkedin} target="_blank" rel="noreferrer" className="social-icon-btn"><IconLinkedin size={14} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. İdari Kurul (8 Komite Başkanı) */}
        <div className="team-level-section" style={{ marginTop: '4rem' }}>
          <div className="team-level-header">
            <Users size={20} style={{ color: '#8A2BE2' }} />
            <h3>İdari Kurul (Komite Başkanları)</h3>
          </div>
          <p style={{ color: '#94A3B8', textAlign: 'center', marginBottom: '2rem' }}>
            Komite başkanlarımızın kartına tıklayarak o komitenin detaylı sayfasına ve iç ekibine ulaşabilirsiniz.
          </p>

          <div className="team-grid">
            {committeeChairs.map((chair) => {
              const LogoComp = COMMITTEE_LOGOS[chair.code];
              return (
                <Link 
                  key={chair.code} 
                  to={`/komiteler/${chair.code.toLowerCase()}`}
                  className="team-card committee-chair-card"
                  style={{ '--card-accent': chair.color }}
                >
                  <div style={{ position: 'absolute', top: 12, right: 12 }}>
                    <LogoComp size={32} />
                  </div>

                  <div className="team-avatar-wrap">
                    <img src={chair.avatar} alt={chair.name} className="team-avatar" />
                  </div>

                  <span className="chair-comm-badge" style={{ backgroundColor: chair.color }}>
                    {chair.code}
                  </span>

                  <h4 className="team-name" style={{ marginTop: 8 }}>{chair.name}</h4>
                  <p className="team-role" style={{ color: chair.color }}>{chair.commName}</p>
                  <p className="team-dept">{chair.dept}</p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, color: '#38BDF8', fontSize: '0.78rem', marginTop: 12, fontWeight: 700 }}>
                    <span>Komite Sayfasına Git</span>
                    <ChevronRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
