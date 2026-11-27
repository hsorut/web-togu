import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUp, MapPin, Mail } from 'lucide-react';
import { 
  IconInstagram, IconLinkedin 
} from './SocialIcons';

export default function Footer({ onOpenApply }) {
  const navigate = useNavigate();
  const [showFloatingTop, setShowFloatingTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${sectionId}`);
    }
  };

  return (
    <footer id="iletisim" className="main-footer">
      <div className="container">
        {/* Top CTA Banner */}
        <div className="cta-banner-section" style={{ paddingBottom: '3.5rem' }}>
          <div className="cta-banner-card">
            <h2>Geleceğin Teknolojisini Birlikte Üretelim</h2>
            <p>
              Mühendislik teoride kalmasın. IEEE TOGÜ ailesine katıl, yarışma takımlarında yer al, 
              global bağlantılar kur ve kariyerine güçlü bir başlangıç yap!
            </p>
            <button 
              id="footer-apply-cta"
              className="btn-primary" 
              style={{ fontSize: '1rem', padding: '0.85rem 2rem' }}
              onClick={onOpenApply}
            >
              <span>Şimdi Başvur ve Ailemize Katıl</span>
            </button>
          </div>
        </div>

        {/* 4 Columns Grid */}
        <div className="footer-top-grid">
          {/* Col 1: Brand & Bio */}
          <div className="footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
              <div className="ieee-diamond-icon" style={{ width: 38, height: 38 }}>
                <svg width="22" height="22" viewBox="0 0 100 100" fill="none">
                  <polygon points="50,5 95,50 50,95 5,50" fill="white" />
                  <polygon points="50,22 78,50 50,78 22,50" fill="#00629B" />
                </svg>
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', color: '#FFF' }}>IEEE TOGÜ</h3>
                <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Student Branch</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              Tokat Gaziosmanpaşa Üniversitesi bünyesinde faaliyet gösteren en aktif öğrenci kolu. 
              8 komite ile bilim, mühendislik ve inovasyon üretiyoruz.
            </p>
            <div className="footer-social-row">
              <a 
                href="https://www.instagram.com/ieee.togu/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-social-link" 
                aria-label="Instagram" 
                title="Instagram: @ieee.togu"
              >
                <IconInstagram size={17} />
              </a>
              <a 
                href="https://www.linkedin.com/company/ieee-togu-student-branch/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-social-link" 
                aria-label="LinkedIn" 
                title="LinkedIn: IEEE TOGU Student Branch"
              >
                <IconLinkedin size={17} />
              </a>
              <a 
                href="mailto:ieeetogu@gmail.com" 
                className="footer-social-link" 
                aria-label="E-posta" 
                title="E-posta: ieeetogu@gmail.com"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          {/* Col 2: Komiteler */}
          <div className="footer-col">
            <h4>Komitelerimiz</h4>
            <ul className="footer-links">
              <li><Link to="/komiteler/cs" onClick={scrollToTop}>CS (Computer Society)</Link></li>
              <li><Link to="/komiteler/pes" onClick={scrollToTop}>PES (Power & Energy Society)</Link></li>
              <li><Link to="/komiteler/ras" onClick={scrollToTop}>RAS (Robotics & Automation)</Link></li>
              <li><Link to="/komiteler/comsoc" onClick={scrollToTop}>ComSoc (Communications Society)</Link></li>
              <li><Link to="/komiteler/embs" onClick={scrollToTop}>EMBS (Engineering in Medicine & Biology)</Link></li>
              <li><Link to="/komiteler/wie" onClick={scrollToTop}>WIE (Women in Engineering)</Link></li>
              <li><Link to="/komiteler/entr" onClick={scrollToTop}>ENTR (Girişimcilik Topluluğu)</Link></li>
              <li><Link to="/komiteler/tt" onClick={scrollToTop}>Tanıtım & Tasarım (Kreatif & PR)</Link></li>
            </ul>
          </div>

          {/* Col 3: Hızlı Bağlantılar */}
          <div className="footer-col">
            <h4>Hızlı Erişim</h4>
            <ul className="footer-links">
              <li>
                <Link to="/" onClick={scrollToTop}>
                  Anasayfa
                </Link>
              </li>
              <li>
                <a 
                  href="/#etkinlikler" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollToSection('etkinlikler');
                  }}
                >
                  Etkinlik Takvimi
                </a>
              </li>
              <li>
                <a 
                  href="/#projeler" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleScrollToSection('projeler');
                  }}
                >
                  TEKNOFEST Projelerimiz
                </a>
              </li>
              <li>
                <Link to="/ekibimiz" onClick={scrollToTop}>
                  Yönetim Kurulumuz
                </Link>
              </li>
              <li>
                <a href="https://www.gop.edu.tr/" target="_blank" rel="noopener noreferrer">
                  TOGÜ Resmi Sitesi
                </a>
              </li>
              <li>
                <a href="https://www.ieee.org/" target="_blank" rel="noopener noreferrer">
                  IEEE Global Portal
                </a>
              </li>
              <li>
                <button 
                  type="button" 
                  onClick={onOpenApply} 
                  className="footer-action-link"
                >
                  Üyelik Başvurusu
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: İletişim & Konum */}
          <div className="footer-col">
            <h4>İletişim & Konum</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.85rem' }}>
              <a 
                href="https://maps.google.com/?q=Tokat+Gaziosmanpa%C5%9Fa+%C3%9Cniversitesi+M%C3%BChendislik+ve+Mimarl%C4%B1k+Fak%C3%BCltesi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-contact-link"
                title="Haritada Aç"
              >
                <MapPin size={18} style={{ color: '#00A3E0', flexShrink: 0, marginTop: '2px' }} />
                <span>
                  Tokat Gaziosmanpaşa Üniversitesi, Taşlıçiftlik Kampüsü, Mühendislik ve Mimarlık Fakültesi, 60150 Tokat
                </span>
              </a>

              <a 
                href="mailto:ieeetogu@gmail.com" 
                className="footer-contact-link"
                title="E-posta Gönder: ieeetogu@gmail.com"
              >
                <Mail size={16} style={{ color: '#00A3E0', flexShrink: 0 }} />
                <span>ieeetogu@gmail.com</span>
              </a>

              <a 
                href="https://www.instagram.com/ieee.togu/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-contact-link"
                title="Instagram: @ieee.togu"
              >
                <IconInstagram size={16} style={{ color: '#00A3E0', flexShrink: 0 }} />
                <span>ieee.togu</span>
              </a>

              <a 
                href="https://www.linkedin.com/company/ieee-togu-student-branch/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-contact-link"
                title="LinkedIn: IEEE TOGU Student Branch"
              >
                <IconLinkedin size={16} style={{ color: '#00A3E0', flexShrink: 0 }} />
                <span>IEEE TOGU Student Branch</span>
              </a>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer & Bottom Bar (DEU Reference Compliance) */}
        <div className="footer-legal-bar">
          <div>
            <ul className="legal-policy-links" style={{ marginBottom: '0.5rem' }}>
              <li><a href="https://www.ieee.org/" target="_blank" rel="noopener noreferrer">HOME</a></li>
              <li><a href="https://www.ieee.org/sitemap.html" target="_blank" rel="noopener noreferrer">SITEMAP</a></li>
              <li><a href="https://www.ieee.org/accessibility.html" target="_blank" rel="noopener noreferrer">ACCESSIBILITY</a></li>
              <li><a href="https://www.ieee.org/about/help/terms-conditions.html" target="_blank" rel="noopener noreferrer">IEEE PRIVACY POLICY</a></li>
              <li><a href="https://www.ieee.org/about/help/terms-conditions.html" target="_blank" rel="noopener noreferrer">TERMS</a></li>
            </ul>
            <p style={{ maxWidth: '820px', lineHeight: 1.5 }}>
              © Copyright 2026 IEEE – Tüm hakları saklıdır. Bu web sitesini kullanmanız, IEEE Hüküm ve Koşullarını kabul ettiğiniz anlamına gelir. 
              Kamu yararına çalışan bir hayır kurumu olan IEEE, insanlığın yararına teknolojiyi geliştirmeye adanmış dünyanın en büyük teknik profesyonel kuruluşudur.
            </p>
          </div>
        </div>
      </div>

      {/* Floating Başa Dön Butonu (Aşağı kaydırıldığında sabitlenir) */}
      <button 
        type="button"
        className={`floating-back-to-top-btn ${showFloatingTop ? 'visible' : ''}`}
        onClick={scrollToTop} 
        aria-label="Yukarı Çık"
        title="Sayfa Başına Dön"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  );
}
