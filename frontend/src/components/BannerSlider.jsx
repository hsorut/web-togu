import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, ArrowRight, UserPlus, Sparkles, Plus, Edit2, Trash2 } from 'lucide-react';

export const DEFAULT_SLIDES = [
  {
    id: 1,
    type: 'overlay_banner',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=85',
    title: "Tokat Gaziosmanpaşa Üniversitesi'nin En Aktif ve En Büyük Kulübüne Üye Olmak İster Misin?",
    subtitle: "Notların her şey olmadığını biliyoruz. 8 aktif komitemiz, TEKNOFEST takımlarımız ve uluslararası IEEE ailesiyle geleceğini şekillendir!",
    badge: "2025 - 2026 DÖNEMİ KAYITLARI AÇIK",
    buttonText: "Aramıza Katıl",
    buttonAction: 'apply'
  },
  {
    id: 2,
    type: 'poster',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&q=85',
    title: "TOGÜ Datathon & Yapay Zeka Kampı 2026",
    subtitle: "CS Komitesi Öncülüğünde 48 Saatlik Büyük Veri ve Makine Öğrenmesi Maratonu",
    badge: "CS KOMİTESİ ETKİNLİĞİ",
    link: "/komiteler/cs"
  },
  {
    id: 3,
    type: 'poster',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1920&q=85',
    title: "TEKNOFEST 2027 Alpagan Otonom İHA ve Robotik Çalıştayı",
    subtitle: "Mühendislik Fakültesi Ar-Ge Laboratuvarlarında Yarışma Takımları Hazırlığı",
    badge: "RAS & TEKNOFEST TAKIMI",
    link: "/komiteler/ras"
  },
  {
    id: 4,
    type: 'poster',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1920&q=85',
    title: "Yenilenebilir Enerji ve Akıllı Şebekeler Zirvesi",
    subtitle: "Tokat Gaziosmanpaşa Üniversitesi Kongre Merkezi · PES Komitesi",
    badge: "PES ENERJİ ZİRVESİ",
    link: "/komiteler/pes"
  }
];

export default function BannerSlider({ 
  slides = DEFAULT_SLIDES, 
  onOpenApply,
  isAdmin = false,
  onAddSlide,
  onEditSlide,
  onDeleteSlide
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);

  const total = slides.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    if (isPlaying && total > 1) {
      timerRef.current = setInterval(nextSlide, 4000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex, total]);

  return (
    <div 
      className="banner-slider-wrapper"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
      style={{ position: 'relative' }}
    >
      {/* Admin Quick Action Controls on Active Slide */}
      {isAdmin && (
        <div className="banner-admin-controls" style={{
          position: 'absolute',
          top: '1.25rem',
          right: '1.25rem',
          display: 'flex',
          gap: '0.5rem',
          zIndex: 40,
          background: 'rgba(15, 23, 42, 0.9)',
          backdropFilter: 'blur(10px)',
          padding: '0.4rem 0.65rem',
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0 4px 15px rgba(0,0,0,0.5)'
        }}>
          {onAddSlide && (
            <button
              onClick={onAddSlide}
              style={{
                background: '#F59E0B',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                padding: '0.35rem 0.75rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                fontSize: '0.78rem',
                fontWeight: 700
              }}
            >
              <Plus size={14} />
              <span>+ Yeni Manşet Ekle</span>
            </button>
          )}
          {slides[currentIndex] && onEditSlide && (
            <button
              onClick={() => onEditSlide(slides[currentIndex])}
              style={{
                background: 'rgba(14, 165, 233, 0.95)',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                padding: '0.35rem 0.65rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.78rem',
                fontWeight: 700
              }}
            >
              <Edit2 size={13} />
              <span>Bu Manşeti Düzenle</span>
            </button>
          )}
          {slides[currentIndex] && onDeleteSlide && (
            <button
              onClick={() => onDeleteSlide(slides[currentIndex].id)}
              style={{
                background: 'rgba(239, 68, 68, 0.95)',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                padding: '0.35rem 0.65rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.78rem',
                fontWeight: 700
              }}
            >
              <Trash2 size={13} />
              <span>Sil</span>
            </button>
          )}
        </div>
      )}
      {/* Slides Container */}
      <div 
        className="banner-slides-track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div key={slide.id || idx} className="banner-slide-item">
            {/* Background Image */}
            <div className="banner-image-container">
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="banner-slide-img" 
              />
              <div className="banner-gradient-overlay"></div>
            </div>

            {/* Slide Content Layer (Moves With Slide) */}
            <div className="banner-content-container">
              <div className="container">
                <div className={`banner-content-box ${slide.type === 'overlay_banner' ? 'highlight-box' : 'poster-box'}`}>
                  {slide.badge && (
                    <span className="banner-badge">
                      <Sparkles size={13} />
                      {slide.badge}
                    </span>
                  )}
                  
                  <h2 className="banner-title">{slide.title}</h2>
                  
                  {slide.subtitle && (
                    <p className="banner-subtitle">{slide.subtitle}</p>
                  )}

                  {slide.buttonAction === 'apply' ? (
                    <button 
                      className="btn-primary banner-cta-btn"
                      onClick={onOpenApply}
                    >
                      <UserPlus size={18} />
                      <span>{slide.buttonText || 'Aramıza Katıl'}</span>
                      <ArrowRight size={16} />
                    </button>
                  ) : slide.link ? (
                    <a 
                      href={slide.link} 
                      className="btn-primary banner-cta-btn"
                    >
                      <span>Detayları İncele</span>
                      <ArrowRight size={16} />
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button 
        className="slider-arrow slider-arrow-prev" 
        onClick={prevSlide}
        aria-label="Önceki Slayt"
      >
        <ChevronLeft size={28} />
      </button>

      <button 
        className="slider-arrow slider-arrow-next" 
        onClick={nextSlide}
        aria-label="Sonraki Slayt"
      >
        <ChevronRight size={28} />
      </button>

      {/* Bottom Controls Bar (Pagination dots & Play/Pause) */}
      <div className="slider-bottom-controls">
        <button 
          className="slider-play-toggle" 
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label={isPlaying ? 'Durdur' : 'Oynat'}
        >
          {isPlaying ? <Pause size={14} /> : <Play size={14} />}
        </button>

        <div className="slider-dots-list">
          {slides.map((_, dotIdx) => (
            <button
              key={dotIdx}
              className={`slider-dot ${dotIdx === currentIndex ? 'active' : ''}`}
              onClick={() => setCurrentIndex(dotIdx)}
              aria-label={`Slayt ${dotIdx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
