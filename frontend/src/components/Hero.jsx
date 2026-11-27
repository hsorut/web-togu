import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2, Award, Users, Layers, Calendar } from 'lucide-react';

export default function Hero({ onOpenApply }) {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-glow-bg"></div>

      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Slogan, Title, Intro, CTA */}
          <div>
            <div className="hero-tag">
              <Sparkles size={14} />
              <span>Geleceği Şekillendiren Mühendislik Topluluğu</span>
            </div>

            <h1 className="hero-title">
              Tokat Gaziosmanpaşa Üniversitesi'nin{' '}
              <span className="gradient-text">En Aktif ve En Büyük</span> Kulübüne Üye Olmak İster Misin?
            </h1>

            <p className="hero-subtitle">
              Notların her şey olmadığını biliyoruz. IEEE TOGÜ çatısı altında 8 teknik ve sosyal 
              komitemiz, TEKNOFEST yarışma takımlarımız ve uluslararası IEEE ağı ile teoriye hayat 
              veriyor, eğlenceli ve vizyoner bir üniversite hayatı inşa ediyoruz.
            </p>

            {/* CTAs */}
            <div className="hero-cta-group">
              <button 
                id="hero-apply-btn"
                className="btn-primary" 
                onClick={onOpenApply}
                style={{ fontSize: '1rem', padding: '0.8rem 1.8rem' }}
              >
                <span>Aramıza Katıl</span>
                <ArrowRight size={18} />
              </button>

              <a 
                href="#komiteler" 
                className="btn-secondary"
                style={{ fontSize: '1rem', padding: '0.8rem 1.8rem' }}
              >
                <span>Komiteleri Keşfet</span>
              </a>
            </div>

            {/* Slogan Banner Card (DEU Reference Motto) */}
            <div className="hero-slogan-card">
              <div className="slogan-icon">
                <span role="img" aria-label="grad">🎓</span>
              </div>
              <div className="slogan-text">
                <h4>"Notların her şey olmadığını biliyoruz."</h4>
                <p>
                  Sürekli olarak yenilikleri araştırıyor, yarışmalara hazırlanıyor ve duyurularımızı 
                  resmi <strong>@ieeetogu</strong> kanallarımızdan paylaşıyoruz.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Card */}
          <div>
            <div className="hero-visual-card">
              <div className="hero-image-wrap">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80" 
                  alt="IEEE TOGU Ekip ve Etkinlik" 
                  className="hero-image"
                />
                <div className="hero-overlay-badge">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#00A3E0', marginBottom: '0.2rem' }}>
                    <CheckCircle2 size={16} />
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>2025 - 2026 Aktif Dönem</span>
                  </div>
                  <h3>IEEE TOGÜ Öğrenci Kolu</h3>
                  <p>Mühendislik, Teknoloji, İnovasyon ve Liderlik Ekosistemi</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Statistics Bar */}
        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-number">8</span>
            <span className="stat-label">
              <Layers size={14} style={{ display: 'inline', marginRight: 4, verticalAlign: -1 }} />
              Aktif Komite
            </span>
          </div>

          <div className="stat-item">
            <span className="stat-number">350+</span>
            <span className="stat-label">
              <Users size={14} style={{ display: 'inline', marginRight: 4, verticalAlign: -1 }} />
              Aktif Üye & Mezun Ağı
            </span>
          </div>

          <div className="stat-item">
            <span className="stat-number">40+</span>
            <span className="stat-label">
              <Calendar size={14} style={{ display: 'inline', marginRight: 4, verticalAlign: -1 }} />
              Yıllık Etkinlik & Atölye
            </span>
          </div>

          <div className="stat-item">
            <span className="stat-number">10+</span>
            <span className="stat-label">
              <Award size={14} style={{ display: 'inline', marginRight: 4, verticalAlign: -1 }} />
              TEKNOFEST & Ar-Ge Derecesi
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
