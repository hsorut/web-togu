import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu, X, ChevronDown, UserPlus,
  Sun, Moon, ExternalLink, Sparkles, LogIn
} from 'lucide-react';
import LogoIeeeTogu from './LogoIeeeTogu';
import { COMMITTEE_LOGOS } from './CommitteeLogos';
import { useMemberSession } from '../MemberSession';

export default function Header({ 
  committees = [], 
  onOpenApply,
  currentTheme = 'dark',
  onToggleTheme
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isAdmin = location.pathname.startsWith('/admin');
  const { member } = useMemberSession();
  const memberHref = member ? '/uye-panelim' : '/uye-giris';
  const memberLabel = member ? 'Üye Panelim' : 'Üye Girişi';

  const handleNavScroll = (id) => {
    if (isAdmin) {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      {/* 1. Official IEEE Meta Topbar (DEU Reference Compliance) */}
      <div className="meta-topbar">
        <div className="container meta-topbar-content">
          <ul className="meta-nav-links">
            <li><a href="https://www.ieee.org/" target="_blank" rel="noreferrer">IEEE.org</a></li>
            <li><a href="https://ieeexplore.ieee.org/" target="_blank" rel="noreferrer">IEEE <em>Xplore</em> Digital Library</a></li>
            <li><a href="https://standards.ieee.org/" target="_blank" rel="noreferrer">IEEE Standards</a></li>
            <li><a href="https://spectrum.ieee.org/" target="_blank" rel="noreferrer">IEEE Spectrum</a></li>
            <li><a href="https://www.gop.edu.tr/" target="_blank" rel="noreferrer">TOGÜ Resmi Portalı</a></li>
          </ul>
          <div className="meta-badge">
            <span className="dot" style={{ width: 6, height: 6, borderRadius: '50%', background: '#00A3E0' }}></span>
            Tokat Gaziosmanpaşa University Student Branch
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <header className={`main-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <nav className="navbar">
            {/* Logo: Resmi IEEE + TOGÜ Ortak Kimlik Logosu (SVG) + Başlık */}
            <Link to={isAdmin ? "/admin" : "/"} className="brand-identity" style={{ textDecoration: 'none' }}>
              <div className="brand-logo-wrap" style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                <LogoIeeeTogu height={48} theme={currentTheme} />
                <div className="brand-text">
                  <span className="brand-title">IEEE TOGÜ</span>
                  <span className="brand-subtitle">Student Branch · Tokat</span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <ul className="nav-menu">
              <li>
                <Link 
                  to={isAdmin ? "/admin" : "/"} 
                  onClick={(e) => {
                    if (isAdmin) {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`nav-link ${location.pathname === '/' || location.pathname === '/admin' ? 'active' : ''}`}
                >
                  Anasayfa
                </Link>
              </li>
              
              {/* Komiteler Dropdown */}
              <li className="nav-item-has-dropdown">
                <button className="nav-dropdown-trigger">
                  <span>Komitelerimiz</span>
                  <ChevronDown size={15} />
                </button>
                <div className="dropdown-menu">
                  {committees.map((comm) => {
                    const LogoComp = COMMITTEE_LOGOS[comm.code] || Sparkles;
                    return (
                      <Link 
                        key={comm.code} 
                        to={`/komiteler/${comm.code.toLowerCase()}`}
                        className="dropdown-item"
                      >
                        <div style={{ width: 26, height: 26, flexShrink: 0 }}>
                          <LogoComp size={26} />
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.88rem' }}>
                            {comm.code}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                            {comm.name}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </li>

              <li>
                <Link 
                  to={isAdmin ? "/admin#ekibimiz" : "/ekibimiz"} 
                  onClick={(e) => {
                    if (isAdmin) {
                      e.preventDefault();
                      handleNavScroll('ekibimiz');
                    }
                  }}
                  className={`nav-link ${location.pathname === '/ekibimiz' ? 'active' : ''}`}
                >
                  Ekibimiz
                </Link>
              </li>

              <li>
                <a 
                  href={isAdmin ? "#etkinlikler" : "/#etkinlikler"} 
                  onClick={(e) => {
                    if (isAdmin) {
                      e.preventDefault();
                      handleNavScroll('etkinlikler');
                    }
                  }}
                  className="nav-link"
                >
                  Etkinlikler
                </a>
              </li>

              <li>
                <a 
                  href={isAdmin ? "#projeler" : "/#projeler"} 
                  onClick={(e) => {
                    if (isAdmin) {
                      e.preventDefault();
                      handleNavScroll('projeler');
                    }
                  }}
                  className="nav-link"
                >
                  Projeler & TEKNOFEST
                </a>
              </li>

              <li>
                <a 
                  href={isAdmin ? "#iletisim" : "/#iletisim"} 
                  onClick={(e) => {
                    if (isAdmin) {
                      e.preventDefault();
                      handleNavScroll('iletisim');
                    }
                  }}
                  className="nav-link"
                >
                  İletişim
                </a>
              </li>
            </ul>

            {/* Nav Actions (Theme Toggle & CTA) */}
            <div className="nav-actions">
              {/* Karanlık / Aydınlık Mod Toggle Butonu */}
              <button 
                className="theme-toggle-btn" 
                onClick={onToggleTheme}
                aria-label={currentTheme === 'dark' ? 'Aydınlık Moda Geç' : 'Karanlık Moda Geç'}
                title={currentTheme === 'dark' ? 'Aydınlık Mod' : 'Karanlık Mod'}
              >
                {currentTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              <Link to={memberHref} className="btn-member-login" title={memberLabel} aria-label={memberLabel}>
                <LogIn size={16} />
                <span>{memberLabel}</span>
              </Link>

              <button
                id="apply-btn-header"
                className="btn-primary"
                onClick={onOpenApply}
              >
                <UserPlus size={16} />
                <span>Aramıza Katıl</span>
              </button>

              <button 
                className="mobile-menu-btn" 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Menü"
              >
                {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </nav>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-menu-drawer">
            <Link 
              to={isAdmin ? "/admin" : "/"} 
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (isAdmin) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
            >
              Anasayfa
            </Link>

            <Link 
              to={isAdmin ? "/admin#ekibimiz" : "/ekibimiz"} 
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (isAdmin) {
                  e.preventDefault();
                  handleNavScroll('ekibimiz');
                }
              }}
            >
              Ekibimiz (Yönetim & İdari Kurul)
            </Link>
            
            <div style={{ borderTop: '1px solid var(--card-border)', paddingTop: '0.75rem', marginTop: '0.25rem' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-dim)', textTransform: 'uppercase' }}>
                Komitelerimiz:
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', marginTop: '0.5rem' }}>
                {committees.map((c) => (
                  <Link 
                    key={c.code}
                    to={`/komiteler/${c.code.toLowerCase()}`}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}
                  >
                    ● {c.code}
                  </Link>
                ))}
              </div>
            </div>

            <a 
              href={isAdmin ? "#etkinlikler" : "/#etkinlikler"} 
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (isAdmin) {
                  e.preventDefault();
                  handleNavScroll('etkinlikler');
                }
              }}
            >
              Etkinlikler
            </a>

            <a 
              href={isAdmin ? "#projeler" : "/#projeler"} 
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (isAdmin) {
                  e.preventDefault();
                  handleNavScroll('projeler');
                }
              }}
            >
              Projeler & TEKNOFEST
            </a>

            <a 
              href={isAdmin ? "#iletisim" : "/#iletisim"} 
              onClick={(e) => {
                setMobileMenuOpen(false);
                if (isAdmin) {
                  e.preventDefault();
                  handleNavScroll('iletisim');
                }
              }}
            >
              İletişim
            </a>

            <Link
              to={memberHref}
              onClick={() => setMobileMenuOpen(false)}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--ieee-cyan)', marginTop: '0.5rem' }}
            >
              <LogIn size={16} /> {memberLabel}
            </Link>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.75rem' }}>
              <button
                className="btn-primary"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenApply();
                }}
              >
                <UserPlus size={16} />
                <span>Aramıza Katıl</span>
              </button>

              <button 
                className="theme-toggle-btn" 
                onClick={onToggleTheme}
                aria-label="Tema Değiştir"
              >
                {currentTheme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
