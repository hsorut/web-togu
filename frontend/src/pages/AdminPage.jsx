import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import BannerSlider from '../components/BannerSlider';
import CommitteeWheel from '../components/CommitteeWheel';
import EventsSection from '../components/EventsSection';
import ProjectsSection from '../components/ProjectsSection';
import TeamSection from '../components/TeamSection';
import BenefitsAdmin from '../components/BenefitsAdmin';
import { 
  AddEventModal, 
  EditEventModal,
  AddProjectModal, 
  EditProjectModal,
  AddSlideModal,
  EditSlideModal,
  AddTeamModal, 
  EditTeamModal,
  ApplicationsListModal
} from '../components/AdminModals';
import { useMemberSession } from '../MemberSession';
import { 
  createEventApi, 
  updateEventApi,
  deleteEventApi, 
  createProjectApi, 
  updateProjectApi,
  deleteProjectApi, 
  fetchSlidesApi,
  createSlideApi,
  updateSlideApi,
  deleteSlideApi,
  createTeamMemberApi, 
  updateTeamMemberApi,
  deleteTeamMemberApi,
  fetchApplicationsApi,
  deleteApplicationApi
} from '../services/api';
import { Shield, ArrowLeft, Inbox, Plus, Layers, Sparkles, CheckCircle2 } from 'lucide-react';

export default function AdminPage({
  committees = [],
  events = [],
  projects = [],
  team = [],
  onRefreshData,
  onOpenApply,
  onOpenEventRegister
}) {
  const { loading, member } = useMemberSession();
  const isAuthenticated = member?.permissions.includes('manage_content');

  // Modal States
  const [addEventOpen, setAddEventOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [addProjectOpen, setAddProjectOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [addSlideOpen, setAddSlideOpen] = useState(false);
  const [editingSlide, setEditingSlide] = useState(null);
  const [addTeamOpen, setAddTeamOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [applicationsOpen, setApplicationsOpen] = useState(false);

  // Slides & Applications list
  const [slides, setSlides] = useState([]);
  const [applications, setApplications] = useState([]);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  useEffect(() => {
    fetchSlidesApi().then(data => {
      if (data && data.length > 0) setSlides(data);
    });
    if (isAuthenticated) {
      fetchApplicationsApi().then(data => setApplications(data || []));
    }
  }, [isAuthenticated]);

  // Event Handlers
  const handleSaveEvent = async (eventData) => {
    const res = await createEventApi(eventData);
    if (res.success) {
      showToast('Yeni etkinlik başarıyla eklendi.');
      if (onRefreshData) onRefreshData();
    } else {
      alert(res.message || 'Etkinlik eklenirken hata oluştu.');
    }
  };

  const handleUpdateEvent = async (eventData) => {
    if (!eventData.id) return;
    const res = await updateEventApi(eventData.id, eventData);
    if (res.success) {
      showToast('Etkinlik başarıyla güncellendi.');
      if (onRefreshData) onRefreshData();
    } else {
      alert(res.message || 'Etkinlik güncellenirken hata oluştu.');
    }
  };

  const handleDeleteEvent = async (id) => {
    if (!window.confirm('Bu etkinliği silmek istediğinize emin misiniz?')) return;
    const res = await deleteEventApi(id);
    if (res.success) {
      showToast('Etkinlik silindi.');
      if (onRefreshData) onRefreshData();
    }
  };

  // Project Handlers
  const handleSaveProject = async (projData) => {
    const res = await createProjectApi(projData);
    if (res.success) {
      showToast('Yeni proje başarıyla eklendi.');
      if (onRefreshData) onRefreshData();
    } else {
      alert(res.message || 'Proje eklenirken hata oluştu.');
    }
  };

  const handleUpdateProject = async (projData) => {
    if (!projData.id) return;
    const res = await updateProjectApi(projData.id, projData);
    if (res.success) {
      showToast('Proje başarıyla güncellendi.');
      if (onRefreshData) onRefreshData();
    } else {
      alert(res.message || 'Proje güncellenirken hata oluştu.');
    }
  };

  const handleDeleteProject = async (id) => {
    if (!window.confirm('Bu projeyi silmek istediğinize emin misiniz?')) return;
    const res = await deleteProjectApi(id);
    if (res.success) {
      showToast('Proje silindi.');
      if (onRefreshData) onRefreshData();
    }
  };

  // Slide Handlers
  const handleSaveSlide = async (slideData) => {
    const res = await createSlideApi(slideData);
    if (res.success) {
      showToast('Yeni manşet başarıyla eklendi.');
      const updated = await fetchSlidesApi();
      if (updated && updated.length > 0) setSlides(updated);
    } else {
      alert(res.message || 'Manşet eklenirken hata oluştu.');
    }
  };

  const handleUpdateSlide = async (slideData) => {
    if (!slideData.id) return;
    const res = await updateSlideApi(slideData.id, slideData);
    if (res.success) {
      showToast('Manşet başarıyla güncellendi.');
      const updated = await fetchSlidesApi();
      if (updated && updated.length > 0) setSlides(updated);
    } else {
      alert(res.message || 'Manşet güncellenirken hata oluştu.');
    }
  };

  const handleDeleteSlide = async (id) => {
    if (!window.confirm('Bu manşet görselini silmek istediğinize emin misiniz?')) return;
    const res = await deleteSlideApi(id);
    if (res.success) {
      showToast('Manşet silindi.');
      setSlides(prev => prev.filter(s => s.id !== id));
    } else {
      alert(res.message || 'Manşet silinirken hata oluştu.');
    }
  };

  // Team Handlers
  const handleSaveTeam = async (memberData) => {
    const res = await createTeamMemberApi(memberData);
    if (res.success) {
      showToast('Yeni ekip üyesi başarıyla eklendi.');
      if (onRefreshData) onRefreshData();
    } else {
      alert(res.message || 'Ekip üyesi eklenirken hata oluştu.');
    }
  };

  const handleUpdateTeam = async (memberData) => {
    if (!memberData.id) return;
    const res = await updateTeamMemberApi(memberData.id, memberData);
    if (res.success) {
      showToast('Ekip üyesi ve rolü güncellendi.');
      if (onRefreshData) onRefreshData();
    } else {
      alert(res.message || 'Güncelleme sırasında hata oluştu.');
    }
  };

  const handleDeleteTeam = async (id) => {
    if (!window.confirm('Bu ekip üyesini silmek istediğinize emin misiniz?')) return;
    const res = await deleteTeamMemberApi(id);
    if (res.success) {
      showToast('Ekip üyesi silindi.');
      if (onRefreshData) onRefreshData();
    }
  };

  // Application Handlers
  const handleDeleteApp = async (id) => {
    if (!window.confirm('Bu başvuru kaydını silmek istiyor musunuz?')) return;
    await deleteApplicationApi(id);
    setApplications(prev => prev.filter(a => a.id !== id));
    showToast('Başvuru kaydı silindi.');
  };

  if (loading) return <div className="member-dash">Oturum kontrol ediliyor…</div>;
  if (!member) return <Navigate to="/uye-giris" replace />;
  if (!isAuthenticated) return <Navigate to="/uye-panelim" replace />;

  return (
    <div className="admin-page-container">
      {/* Floating Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          background: 'rgba(15, 23, 42, 0.95)',
          color: '#10B981',
          border: '1px solid #10B981',
          padding: '0.85rem 1.25rem',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          fontWeight: 700,
          fontSize: '0.9rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
          zIndex: 3000
        }}>
          <CheckCircle2 size={18} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 2. Top Admin Control Bar */}
      {isAuthenticated && (
        <div className="admin-top-bar" style={{
          background: 'linear-gradient(90deg, #020617 0%, #0F172A 100%)',
          borderBottom: '2px solid #00A3E0',
          padding: '0.85rem 1.5rem',
          position: 'relative',
          zIndex: 900,
          boxShadow: '0 4px 20px rgba(0,0,0,0.6)'
        }}>
          <div className="container admin-top-bar-inner" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div className="admin-top-bar-info" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <div style={{
                background: 'rgba(0, 163, 224, 0.2)',
                color: '#00A3E0',
                padding: '0.4rem 0.65rem',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.85rem',
                fontWeight: 800,
                letterSpacing: '0.04em'
              }}>
                <Shield size={16} />
                <span>YÖNETİCİ PANELİ</span>
              </div>
              <span className="admin-status-text" style={{ fontSize: '0.84rem', color: '#CBD5E1' }}>
                Canlı İçerik Düzenleme Modu Aktif (Bölümlerdeki "+" butonlarıyla ekleme yapabilirsiniz)
              </span>
            </div>

            <div className="admin-top-bar-actions" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <a className="member-dash-print" href="#anlasmali-yerler">Anlaşmalı Yerler</a>
              <button 
                onClick={() => document.getElementById('etkinlikler')?.scrollIntoView({ behavior: 'smooth' })}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  borderRadius: '6px',
                  padding: '0.4rem 0.75rem',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                📅 Etkinlikler
              </button>

              <button 
                onClick={() => document.getElementById('projeler')?.scrollIntoView({ behavior: 'smooth' })}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  borderRadius: '6px',
                  padding: '0.4rem 0.75rem',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                🚀 Projeler
              </button>

              <button 
                onClick={() => document.getElementById('ekibimiz')?.scrollIntoView({ behavior: 'smooth' })}
                style={{
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  borderRadius: '6px',
                  padding: '0.4rem 0.75rem',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                👥 Ekibimiz
              </button>

              <button 
                onClick={() => setApplicationsOpen(true)}
                style={{
                  background: 'rgba(0, 163, 224, 0.18)',
                  color: '#38BDF8',
                  border: '1px solid rgba(0, 163, 224, 0.4)',
                  borderRadius: '6px',
                  padding: '0.4rem 0.85rem',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <Inbox size={15} />
                <span>Gelen Başvurular ({applications.length})</span>
              </button>

              <Link 
                to="/" 
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  color: '#FFFFFF',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '6px',
                  padding: '0.4rem 0.85rem',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  textDecoration: 'none'
                }}
              >
                <ArrowLeft size={15} />
                <span>Normal Siteye Dön</span>
              </Link>

              <Link className="member-dash-print" to="/uye-panelim">Üye panelime dön</Link>
            </div>
          </div>
        </div>
      )}

      <BenefitsAdmin />

      {/* 3. Main Site Layout (Identical Design) */}
      <BannerSlider 
        slides={slides.length > 0 ? slides : undefined}
        onOpenApply={() => onOpenApply && onOpenApply('CS')}
        isAdmin={isAuthenticated}
        onAddSlide={() => setAddSlideOpen(true)}
        onEditSlide={(s) => setEditingSlide(s)}
        onDeleteSlide={handleDeleteSlide}
      />

      <CommitteeWheel 
        committees={committees}
        onApplyForCommittee={(code) => onOpenApply && onOpenApply(code)}
      />

      {/* Events Section with Admin Controls */}
      <EventsSection 
        events={events}
        committees={committees}
        onRegister={(event) => onOpenEventRegister ? onOpenEventRegister(event) : (onOpenApply && onOpenApply(event.committee_code))}
        isAdmin={isAuthenticated}
        onAddEvent={() => setAddEventOpen(true)}
        onEditEvent={(evt) => setEditingEvent(evt)}
        onDeleteEvent={handleDeleteEvent}
      />

      {/* Projects Section with Admin Controls */}
      <ProjectsSection 
        projects={projects}
        onOpenApply={() => onOpenApply && onOpenApply('RAS')}
        isAdmin={isAuthenticated}
        onAddProject={() => setAddProjectOpen(true)}
        onEditProject={(proj) => setEditingProject(proj)}
        onDeleteProject={handleDeleteProject}
      />

      {/* Team Section with Admin Controls */}
      <TeamSection 
        team={team}
        isAdmin={isAuthenticated}
        onAddMember={() => setAddTeamOpen(true)}
        onEditMember={(member) => setEditingMember(member)}
        onDeleteMember={handleDeleteTeam}
      />

      {/* 4. Action Modals */}
      <AddEventModal 
        isOpen={addEventOpen} 
        onClose={() => setAddEventOpen(false)} 
        committees={committees} 
        onSave={handleSaveEvent} 
      />

      <EditEventModal 
        isOpen={!!editingEvent}
        event={editingEvent}
        committees={committees}
        onClose={() => setEditingEvent(null)}
        onSave={handleUpdateEvent}
      />

      <AddProjectModal 
        isOpen={addProjectOpen} 
        onClose={() => setAddProjectOpen(false)} 
        committees={committees} 
        onSave={handleSaveProject} 
      />

      <EditProjectModal 
        isOpen={!!editingProject}
        project={editingProject}
        committees={committees}
        onClose={() => setEditingProject(null)}
        onSave={handleUpdateProject}
      />

      <AddSlideModal 
        isOpen={addSlideOpen}
        onClose={() => setAddSlideOpen(false)}
        onSave={handleSaveSlide}
      />

      <EditSlideModal 
        isOpen={!!editingSlide}
        slide={editingSlide}
        onClose={() => setEditingSlide(null)}
        onSave={handleUpdateSlide}
      />

      <AddTeamModal 
        isOpen={addTeamOpen} 
        onClose={() => setAddTeamOpen(false)} 
        onSave={handleSaveTeam} 
      />

      <EditTeamModal 
        isOpen={!!editingMember}
        member={editingMember}
        onClose={() => setEditingMember(null)}
        onSave={handleUpdateTeam}
      />

      <ApplicationsListModal
        isOpen={applicationsOpen}
        onClose={() => setApplicationsOpen(false)}
        applications={applications}
        onDeleteApp={handleDeleteApp}
      />
    </div>
  );
}
