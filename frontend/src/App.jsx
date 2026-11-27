import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ApplicationModal from './components/ApplicationModal';
import EventRegistrationModal from './components/EventRegistrationModal';
import HomePage from './pages/HomePage';
import CommitteeDetailPage from './pages/CommitteeDetailPage';
import TeamPage from './pages/TeamPage';
import AdminPage from './pages/AdminPage';
import MemberAuthPage from './pages/MemberAuthPage';
import MemberDashboardPage from './pages/MemberDashboardPage';
import VerifyPage from './pages/VerifyPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import PasswordRecoveryPage from './pages/PasswordRecoveryPage';
import { MemberSessionProvider } from './MemberSession';
import KvkkPage from './pages/KvkkPage';
import { 
  fetchCommittees, 
  fetchEvents, 
  fetchProjects, 
  fetchTeam 
} from './services/api';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [committees, setCommittees] = useState([]);
  const [events, setEvents] = useState([]);
  const [projects, setProjects] = useState([]);
  const [team, setTeam] = useState([]);

  // Theme Management (Default: system theme, can be toggled by user)
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('ieee_togu_theme');
    if (saved) return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches 
      ? 'light' 
      : 'dark';
  });

  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyDefaultCommittee, setApplyDefaultCommittee] = useState('CS');
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Apply Theme to DOM
  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-theme');
    } else {
      document.body.classList.remove('light-theme');
    }
    localStorage.setItem('ieee_togu_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const loadAllData = useCallback(async () => {
    const [commData, evtsData, projData, teamData] = await Promise.all([
      fetchCommittees(),
      fetchEvents(),
      fetchProjects(),
      fetchTeam()
    ]);

    setCommittees(commData || []);
    setEvents(evtsData || []);
    setProjects(projData || []);
    setTeam(teamData || []);
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  const handleOpenApply = (preselectedCommittee = 'CS') => {
    setApplyDefaultCommittee(preselectedCommittee || 'CS');
    setApplyModalOpen(true);
  };

  const handleOpenEventRegister = (event) => {
    setSelectedEvent(event || null);
    setEventModalOpen(true);
  };

  return (
    <MemberSessionProvider>
    <BrowserRouter>
      <ScrollToTop />
      <div className="app-layout">
        {/* Persistent Top Navigation Bar */}
        <Header 
          committees={committees}
          onOpenApply={() => handleOpenApply('CS')}
          currentTheme={theme}
          onToggleTheme={toggleTheme}
        />

        {/* Application Page Routes */}
        <Routes>
          {/* 1. Anasayfa */}
          <Route 
            path="/" 
            element={
              <HomePage 
                committees={committees}
                events={events}
                projects={projects}
                onOpenApply={handleOpenApply}
                onOpenEventRegister={handleOpenEventRegister}
              />
            } 
          />

          {/* 2. Yetkili üye hesabı için içerik yönetimi */}
          <Route 
            path="/admin" 
            element={
              <AdminPage 
                committees={committees}
                events={events}
                projects={projects}
                team={team}
                onRefreshData={loadAllData}
                onOpenApply={handleOpenApply}
                onOpenEventRegister={handleOpenEventRegister}
              />
            } 
          />

          {/* 3. Komite Özel Sayfaları (/komiteler/:code) */}
          <Route 
            path="/komiteler/:code" 
            element={
              <CommitteeDetailPage 
                onOpenApply={handleOpenApply}
                events={events}
                projects={projects}
                team={team}
                onRefreshData={loadAllData}
                onOpenEventRegister={handleOpenEventRegister}
              />
            } 
          />

          {/* 4. Ekibimiz (Yönetim, Denetim, Koordinatörler, İdari Kurul) */}
          <Route
            path="/ekibimiz"
            element={
              <TeamPage
                onOpenApply={() => handleOpenApply('CS')}
              />
            }
          />

          {/* 5. Üye Portalı: Giriş / Kayıt */}
          <Route path="/uye-giris" element={<MemberAuthPage />} />

          {/* 6. Üye Paneli (Dijital Kart) */}
          <Route path="/uye-panelim" element={<MemberDashboardPage committees={committees} />} />

          {/* 7. Üyelik Kartı Doğrulama (QR - herkese açık) */}
          <Route path="/dogrula/:token" element={<VerifyPage />} />
          <Route path="/e-posta-dogrula" element={<VerifyEmailPage />} />
          <Route path="/sifremi-unuttum" element={<PasswordRecoveryPage key="request" />} />
          <Route path="/sifre-yenile" element={<PasswordRecoveryPage key="reset" renew />} />

          {/* 8. KVKK Aydınlatma Metni */}
          <Route path="/kvkk" element={<KvkkPage />} />

          {/* Fallback route */}
          <Route 
            path="*" 
            element={
              <HomePage 
                committees={committees}
                events={events}
                projects={projects}
                onOpenApply={handleOpenApply}
                onOpenEventRegister={handleOpenEventRegister}
              />
            } 
          />
        </Routes>

        {/* Persistent Footer with IEEE / TOGÜ Standards */}
        <Footer 
          onOpenApply={() => handleOpenApply('CS')}
        />

        {/* Application Modal (Aramıza Katıl) */}
        <ApplicationModal 
          isOpen={applyModalOpen}
          onClose={() => setApplyModalOpen(false)}
          committees={committees}
          defaultCommittee={applyDefaultCommittee}
        />

        {/* Event Registration Modal (Etkinliğe Kaydol) */}
        <EventRegistrationModal
          isOpen={eventModalOpen}
          onClose={() => setEventModalOpen(false)}
          event={selectedEvent}
        />
      </div>
    </BrowserRouter>
    </MemberSessionProvider>
  );
}
