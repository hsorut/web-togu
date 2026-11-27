import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BannerSlider from '../components/BannerSlider';
import CommitteeWheel from '../components/CommitteeWheel';
import EventsSection from '../components/EventsSection';
import ProjectsSection from '../components/ProjectsSection';
import { fetchSlidesApi } from '../services/api';
import { Layers, Users, Calendar, Award, ArrowRight } from 'lucide-react';

export default function HomePage({ 
  committees = [], 
  events = [], 
  projects = [], 
  onOpenApply,
  onOpenEventRegister
}) {
  const [slides, setSlides] = useState([]);

  useEffect(() => {
    fetchSlidesApi().then(data => {
      if (data && data.length > 0) setSlides(data);
    });
  }, []);

  return (
    <div className="home-page-container">
      {/* 1. Panoramic Banner Slider (TOGÜ & DEÜ Sentezi) */}
      <BannerSlider 
        slides={slides.length > 0 ? slides : undefined} 
        onOpenApply={() => onOpenApply('CS')} 
      />

      {/* 2. Stats Bar & Motto Section */}
      <div className="container" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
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

        {/* DEÜ Reference Motto Card */}
        <div className="hero-slogan-card" style={{ marginTop: '1.5rem' }}>
          <div className="slogan-icon">
            <span role="img" aria-label="grad">🎓</span>
          </div>
          <div className="slogan-text">
            <h4>"Notların her şey olmadığını biliyoruz."</h4>
            <p>
              Etkinlikler, yarışma takımları ve projeler ile daha üretken, vizyoner ve eğlenceli bir üniversite 
              hayatı sağlıyoruz. Gelişmeleri resmi <strong>@ieee.togu</strong> Instagram hesabımızdan duyuruyoruz.
            </p>
          </div>
        </div>
      </div>

      {/* 3. 8 Komite Çark Ekosistemi */}
      <CommitteeWheel 
        committees={committees}
        onApplyForCommittee={(code) => onOpenApply(code)}
      />

      {/* 4. Etkinlikler & Takvim */}
      <EventsSection 
        events={events}
        committees={committees}
        onRegister={(event) => onOpenEventRegister ? onOpenEventRegister(event) : onOpenApply(event.committee_code)}
      />

      {/* 5. TEKNOFEST & Ar-Ge Projeleri */}
      <ProjectsSection 
        projects={projects}
        onOpenApply={() => onOpenApply('RAS')}
      />

      {/* 6. Ekibimize Göz Atın Callout Banner */}
      <div className="container" style={{ padding: '2rem 1.5rem 4rem' }}>
        <div className="team-callout-banner">
          <div>
            <h3>2025 - 2026 Dönemi Yönetim ve İdari Kurulumuz</h3>
            <p style={{ color: '#94A3B8', fontSize: '0.92rem', marginTop: '0.25rem' }}>
              Danışman hocamız, yönetim kurulumuz, denetim ekibimiz ve 8 komite başkanımızı tanıyın.
            </p>
          </div>
          <Link to="/ekibimiz" className="btn-primary" style={{ padding: '0.75rem 1.5rem' }}>
            <span>Tüm Ekibi İncele</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
