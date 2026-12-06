import React, { useState, useEffect } from 'react';
import { X, Plus, Calendar, MapPin, Sparkles, Trophy, Users, Shield, Trash2, Mail, ExternalLink, Upload } from 'lucide-react';
import { uploadImageApi } from '../services/api';

// 2. Add Event Modal
export function AddEventModal({ isOpen, onClose, committees = [], onSave }) {
  const [formData, setFormData] = useState({
    title: '',
    committee_code: 'CS',
    category: 'Teknik Atölye',
    date_time: '',
    location: 'TOGÜ Mühendislik Fakültesi Konferans Salonu',
    registration_url: 'https://kulup.gop.edu.tr/',
    image_url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
    description: '',
    is_featured: false
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave(formData);
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px' }}>
        <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="section-tag" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10B981' }}>
            + Yeni Etkinlik
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.35rem 0' }}>Etkinlik Ekle</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Sitede listelenecek yeni bir çalıştay, hackathon veya teknik gezi oluşturun.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Etkinlik Başlığı *</label>
            <input 
              type="text" 
              required 
              className="form-control" 
              placeholder="Örn: Yapay Zeka ve Büyük Veri Zirvesi"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Bağlı Komite *</label>
              <select 
                className="form-control"
                value={formData.committee_code}
                onChange={(e) => setFormData({ ...formData, committee_code: e.target.value })}
              >
                {committees.map(c => (
                  <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Kategori</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Örn: Hackathon, Teknik Gezi, Atölye"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Tarih & Saat *</label>
              <input 
                type="datetime-local" 
                required 
                className="form-control"
                value={formData.date_time}
                onChange={(e) => setFormData({ ...formData, date_time: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Konum / Yer</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Örn: Mühendislik Fakültesi Konferans Salonu"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Görsel Bağlantısı (URL)</label>
            <input 
              type="url" 
              className="form-control" 
              placeholder="https://..."
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Açıklama *</label>
            <textarea 
              rows={3} 
              required 
              className="form-control" 
              placeholder="Etkinlik içeriği ve detayları..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="submit" disabled={loading} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {loading ? 'Kaydediliyor...' : 'Etkinliği Yayınla'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary" style={{ padding: '0.75rem 1.25rem' }}>
              Vazgeç
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 2.1 Edit Event Modal
export function EditEventModal({ isOpen, onClose, event = null, committees = [], onSave }) {
  const [formData, setFormData] = useState({
    title: '',
    committee_code: 'CS',
    category: 'Teknik Atölye',
    date_time: '',
    location: '',
    registration_url: '',
    image_url: '',
    description: '',
    is_featured: false,
    status: 'active'
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Lütfen geçerli bir resim dosyası (.jpg, .png, .webp) seçiniz.');
      return;
    }

    setUploading(true);
    try {
      const url = await uploadImageApi(file);
      setFormData(prev => ({ ...prev, image_url: url }));
    } catch (err) {
      console.error('Fotoğraf yükleme hatası:', err);
      alert(err.message || 'Fotoğraf yüklenemedi. Lütfen tekrar deneyiniz.');
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    if (event) {
      setFormData({
        title: event.title || '',
        committee_code: event.committee_code || 'CS',
        category: event.category || 'Teknik Atölye',
        date_time: event.date_time ? new Date(event.date_time).toISOString().slice(0, 16) : '',
        location: event.location || '',
        registration_url: event.registration_url || '',
        image_url: event.image_url || '',
        description: event.description || '',
        is_featured: Boolean(event.is_featured),
        status: event.status || 'active'
      });
    }
  }, [event]);

  if (!isOpen || !event) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave({ ...formData, id: event.id });
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px' }}>
        <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="section-tag" style={{ background: 'rgba(14, 165, 233, 0.15)', color: '#0EA5E9' }}>
            ✏️ Etkinlik Bilgilerini Düzenle
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.35rem 0' }}>Etkinliği Düzenle</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Mevcut etkinliğin tarih, afiş veya detaylarını güncelleyin.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Etkinlik Başlığı *</label>
            <input 
              type="text" 
              required 
              className="form-control" 
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Bağlı Komite *</label>
              <select 
                className="form-control"
                value={formData.committee_code}
                onChange={(e) => setFormData({ ...formData, committee_code: e.target.value })}
              >
                {committees.map(c => (
                  <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Kategori</label>
              <input 
                type="text" 
                className="form-control" 
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Tarih & Saat</label>
              <input 
                type="datetime-local" 
                className="form-control"
                value={formData.date_time}
                onChange={(e) => setFormData({ ...formData, date_time: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Konum / Yer</label>
              <input 
                type="text" 
                className="form-control" 
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Görsel Bağlantısı (URL)</label>
            <input 
              type="url" 
              className="form-control" 
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Açıklama *</label>
            <textarea 
              rows={3} 
              required 
              className="form-control" 
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="submit" disabled={loading} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {loading ? 'Güncelleniyor...' : 'Değişiklikleri Kaydet'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary" style={{ padding: '0.75rem 1.25rem' }}>
              Vazgeç
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 3. Add Project Modal
export function AddProjectModal({ isOpen, onClose, committees = [], onSave }) {
  const [formData, setFormData] = useState({
    title: '',
    committee_code: 'RAS',
    summary: '',
    tech_stack: 'ROS2, Python, OpenCV',
    achievement: 'TEKNOFEST Başarısı',
    status: 'Devam Ediyor',
    image_url: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&q=80'
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave(formData);
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px' }}>
        <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="section-tag" style={{ background: 'rgba(139, 92, 246, 0.15)', color: '#8B5CF6' }}>
            + Yeni Proje & Takım
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.35rem 0' }}>Proje Ekle</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>TEKNOFEST veya Ar-Ge yarışma takımı projesi ekleyin.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Proje / Takım Başlığı *</label>
            <input 
              type="text" 
              required 
              className="form-control" 
              placeholder="Örn: TOGÜ-Alpagan Otonom İHA"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Komite *</label>
              <select 
                className="form-control"
                value={formData.committee_code}
                onChange={(e) => setFormData({ ...formData, committee_code: e.target.value })}
              >
                {committees.map(c => (
                  <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Durum</label>
              <select 
                className="form-control"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Devam Ediyor">Devam Ediyor</option>
                <option value="Tamamlandı">Tamamlandı</option>
                <option value="Tasarım Aşamasında">Tasarım Aşamasında</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Kullanılan Teknolojiler (Virgülle ayırın)</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Python, ROS2, OpenCV"
                value={formData.tech_stack}
                onChange={(e) => setFormData({ ...formData, tech_stack: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Kazanılan Derece / Başarı</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Örn: TEKNOFEST Finalisti"
                value={formData.achievement}
                onChange={(e) => setFormData({ ...formData, achievement: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Görsel Bağlantısı (URL)</label>
            <input 
              type="url" 
              className="form-control" 
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Proje Özeti *</label>
            <textarea 
              rows={3} 
              required 
              className="form-control" 
              placeholder="Projenin amacı ve teknik özellikleri..."
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="submit" disabled={loading} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {loading ? 'Kaydediliyor...' : 'Projeyi Kaydet'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary" style={{ padding: '0.75rem 1.25rem' }}>
              Vazgeç
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 3.1 Edit Project Modal
export function EditProjectModal({ isOpen, onClose, project = null, committees = [], onSave }) {
  const [formData, setFormData] = useState({
    title: '',
    committee_code: 'RAS',
    summary: '',
    tech_stack: '',
    achievement: '',
    status: 'Devam Ediyor',
    image_url: ''
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Lütfen geçerli bir resim dosyası (.jpg, .png, .webp) seçiniz.');
      return;
    }

    setUploading(true);
    try {
      const url = await uploadImageApi(file);
      setFormData(prev => ({ ...prev, image_url: url }));
    } catch (err) {
      console.error('Fotoğraf yükleme hatası:', err);
      alert(err.message || 'Fotoğraf yüklenemedi. Lütfen tekrar deneyiniz.');
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        committee_code: project.committee_code || 'RAS',
        summary: project.summary || '',
        tech_stack: project.tech_stack || '',
        achievement: project.achievement || '',
        status: project.status || 'Devam Ediyor',
        image_url: project.image_url || ''
      });
    }
  }, [project]);

  if (!isOpen || !project) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave({ ...formData, id: project.id });
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px' }}>
        <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="section-tag" style={{ background: 'rgba(14, 165, 233, 0.15)', color: '#0EA5E9' }}>
            ✏️ Proje Bilgilerini Düzenle
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.35rem 0' }}>Projeyi Düzenle</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Projenin durumu, başarıları veya teknolojilerini güncelleyin.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Proje / Takım Başlığı *</label>
            <input 
              type="text" 
              required 
              className="form-control" 
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Komite *</label>
              <select 
                className="form-control"
                value={formData.committee_code}
                onChange={(e) => setFormData({ ...formData, committee_code: e.target.value })}
              >
                {committees.map(c => (
                  <option key={c.code} value={c.code}>{c.code} - {c.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Durum</label>
              <select 
                className="form-control"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="Devam Ediyor">Devam Ediyor</option>
                <option value="Tamamlandı">Tamamlandı</option>
                <option value="Tasarım Aşamasında">Tasarım Aşamasında</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Kullanılan Teknolojiler (Virgülle ayırın)</label>
              <input 
                type="text" 
                className="form-control" 
                value={formData.tech_stack}
                onChange={(e) => setFormData({ ...formData, tech_stack: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Kazanılan Derece / Başarı</label>
              <input 
                type="text" 
                className="form-control" 
                value={formData.achievement}
                onChange={(e) => setFormData({ ...formData, achievement: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Görsel Bağlantısı (URL)</label>
            <input 
              type="url" 
              className="form-control" 
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Proje Özeti *</label>
            <textarea 
              rows={3} 
              required 
              className="form-control" 
              value={formData.summary}
              onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="submit" disabled={loading} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {loading ? 'Güncelleniyor...' : 'Değişiklikleri Kaydet'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary" style={{ padding: '0.75rem 1.25rem' }}>
              Vazgeç
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 4. Add Team Member Modal
export function AddTeamModal({ isOpen, onClose, onSave, presetCommittee = null }) {
  const [formData, setFormData] = useState({
    full_name: '',
    role: '',
    committee_code: presetCommittee || '',
    department: 'Mühendislik ve Mimarlık Fakültesi',
    term: '2025-2026',
    email: '',
    linkedin_url: 'https://linkedin.com',
    image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    display_order: 10
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Lütfen geçerli bir resim dosyası (.jpg, .png, .webp) seçiniz.');
      return;
    }

    setUploading(true);
    try {
      const url = await uploadImageApi(file);
      setFormData(prev => ({ ...prev, image_url: url }));
    } catch (err) {
      console.error('Fotoğraf yükleme hatası:', err);
      alert(err.message || 'Fotoğraf yüklenemedi. Lütfen tekrar deneyiniz.');
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    if (presetCommittee) {
      setFormData(prev => ({ ...prev, committee_code: presetCommittee }));
    }
  }, [presetCommittee]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave(formData);
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
        <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="section-tag" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' }}>
            + Yeni Ekip / Komite Üyesi
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.35rem 0' }}>
            {formData.committee_code ? `${formData.committee_code} Komitesine Rol Ekle` : 'Ekip Üyesi Ekle'}
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Yönetim Kurulu veya komite bünyesinde yeni bir rol (Başkan, Bşk. Yrd, Koordinatör vb.) ekleyin.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Ad Soyad *</label>
              <input 
                type="text" 
                required 
                className="form-control" 
                placeholder="Örn: Ayşe Demir"
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Bağlı Kurul / Komite *</label>
              <select 
                className="form-control"
                value={formData.committee_code}
                onChange={(e) => setFormData({ ...formData, committee_code: e.target.value })}
              >
                <option value="">Genel Yönetim & İdari Kurul</option>
                <option value="CS">CS - Computer Society</option>
                <option value="PES">PES - Power & Energy Society</option>
                <option value="RAS">RAS - Robotics & Automation Society</option>
                <option value="ComSoc">ComSoc - Communications Society</option>
                <option value="EMBS">EMBS - Engineering in Medicine & Biology</option>
                <option value="WIE">WIE - Women in Engineering</option>
                <option value="ENTR">ENTR - Girişimcilik Topluluğu</option>
                <option value="TT">TT - Tanıtım & Tasarım</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Görevi / Rolü *</label>
              <input 
                type="text" 
                required 
                className="form-control" 
                placeholder="Örn: Komite Başkanı, Başkan Yardımcısı, Koordinatör..."
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Bölümü</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Örn: Bilgisayar Mühendisliği · 3. Sınıf"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>E-posta Adresi *</label>
              <input 
                type="email" 
                required
                className="form-control" 
                placeholder="ad.soyad@ieeetogu.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>LinkedIn Profil URL *</label>
              <input 
                type="url" 
                required
                className="form-control" 
                placeholder="https://linkedin.com/in/..."
                value={formData.linkedin_url}
                onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', marginBottom: '0.45rem', fontWeight: 600 }}>
              Profil Fotoğrafı (Bilgisayardan Yükle veya Web URL)
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.85rem',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px dashed var(--card-border)',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '0.6rem'
            }}>
              <div style={{
                width: 58,
                height: 58,
                borderRadius: '50%',
                overflow: 'hidden',
                background: '#0F172A',
                border: '2px solid #00A3E0',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {formData.image_url ? (
                  <img 
                    src={formData.image_url} 
                    alt="Profil Önizleme" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80';
                    }}
                  />
                ) : (
                  <Users size={24} style={{ color: '#94A3B8' }} />
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <label 
                  className="btn-secondary"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    cursor: uploading ? 'wait' : 'pointer',
                    padding: '0.55rem 1rem',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    borderRadius: '8px',
                    background: 'rgba(0, 163, 224, 0.12)',
                    borderColor: 'rgba(0, 163, 224, 0.45)',
                    color: '#38BDF8'
                  }}
                >
                  <Upload size={15} />
                  <span>{uploading ? 'Fotoğraf Yükleniyor...' : 'Bilgisayardan Fotoğraf Yükle'}</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    style={{ display: 'none' }} 
                    onChange={handleFileUpload}
                    disabled={uploading}
                  />
                </label>
                <div style={{ fontSize: '0.73rem', color: '#94A3B8', marginTop: '0.35rem' }}>
                  JPG, PNG veya WEBP formatında görsel seçin veya aşağıya web linki yapıştırın
                </div>
              </div>
            </div>

            <input 
              type="text" 
              className="form-control" 
              placeholder="https://... veya bilgisayarınızdan yüklenen dosya yolu"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="submit" disabled={loading} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {loading ? 'Kaydediliyor...' : 'Ekip Üyesini Ekle'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary" style={{ padding: '0.75rem 1.25rem' }}>
              Vazgeç
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 4b. Edit Team Member Modal
export function EditTeamModal({ isOpen, onClose, member = null, onSave }) {
  const [formData, setFormData] = useState({
    full_name: '',
    role: '',
    committee_code: '',
    department: '',
    term: '2025-2026',
    email: '',
    linkedin_url: '',
    image_url: '',
    display_order: 10
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Lütfen geçerli bir resim dosyası (.jpg, .png, .webp) seçiniz.');
      return;
    }

    setUploading(true);
    try {
      const url = await uploadImageApi(file);
      setFormData(prev => ({ ...prev, image_url: url }));
    } catch (err) {
      console.error('Fotoğraf yükleme hatası:', err);
      alert(err.message || 'Fotoğraf yüklenemedi. Lütfen tekrar deneyiniz.');
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    if (member) {
      setFormData({
        full_name: member.full_name || member.name || '',
        role: member.role || '',
        committee_code: member.committee_code || '',
        department: member.department || member.dept || '',
        term: member.term || '2025-2026',
        email: member.email || '',
        linkedin_url: member.linkedin_url || member.linkedin || 'https://linkedin.com',
        image_url: member.image_url || member.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
        display_order: member.display_order || 10
      });
    }
  }, [member]);

  if (!isOpen || !member) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave({ ...member, ...formData });
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
        <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="section-tag" style={{ background: 'rgba(56, 189, 248, 0.15)', color: '#38BDF8' }}>
            Düzenleme Modu
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.35rem 0' }}>
            Üye Bilgilerini ve Rolünü Düzenle
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Mevcut üyenin rolünü, isim, e-posta veya LinkedIn bilgilerini güncelleyin.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Ad Soyad *</label>
              <input 
                type="text" 
                required 
                className="form-control" 
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Bağlı Kurul / Komite *</label>
              <select 
                className="form-control"
                value={formData.committee_code}
                onChange={(e) => setFormData({ ...formData, committee_code: e.target.value })}
              >
                <option value="">Genel Yönetim & İdari Kurul</option>
                <option value="CS">CS - Computer Society</option>
                <option value="PES">PES - Power & Energy Society</option>
                <option value="RAS">RAS - Robotics & Automation Society</option>
                <option value="ComSoc">ComSoc - Communications Society</option>
                <option value="EMBS">EMBS - Engineering in Medicine & Biology</option>
                <option value="WIE">WIE - Women in Engineering</option>
                <option value="ENTR">ENTR - Girişimcilik Topluluğu</option>
                <option value="TT">TT - Tanıtım & Tasarım</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Görevi / Rolü *</label>
              <input 
                type="text" 
                required 
                className="form-control" 
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Bölümü</label>
              <input 
                type="text" 
                className="form-control" 
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>E-posta Adresi *</label>
              <input 
                type="email" 
                required
                className="form-control" 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>LinkedIn Profil URL *</label>
              <input 
                type="url" 
                required
                className="form-control" 
                value={formData.linkedin_url}
                onChange={(e) => setFormData({ ...formData, linkedin_url: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group" style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', marginBottom: '0.45rem', fontWeight: 600 }}>
              Profil Fotoğrafı (Bilgisayardan Yükle veya Web URL)
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.85rem',
              background: 'rgba(255, 255, 255, 0.03)',
              border: '1px dashed var(--card-border)',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '0.6rem'
            }}>
              <div style={{
                width: 58,
                height: 58,
                borderRadius: '50%',
                overflow: 'hidden',
                background: '#0F172A',
                border: '2px solid #00A3E0',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {formData.image_url ? (
                  <img 
                    src={formData.image_url} 
                    alt="Profil Önizleme" 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80';
                    }}
                  />
                ) : (
                  <Users size={24} style={{ color: '#94A3B8' }} />
                )}
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <label 
                  className="btn-secondary"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    cursor: uploading ? 'wait' : 'pointer',
                    padding: '0.55rem 1rem',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    borderRadius: '8px',
                    background: 'rgba(0, 163, 224, 0.12)',
                    borderColor: 'rgba(0, 163, 224, 0.45)',
                    color: '#38BDF8'
                  }}
                >
                  <Upload size={15} />
                  <span>{uploading ? 'Fotoğraf Yükleniyor...' : 'Bilgisayardan Fotoğraf Yükle'}</span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    style={{ display: 'none' }} 
                    onChange={handleFileUpload}
                    disabled={uploading}
                  />
                </label>
                <div style={{ fontSize: '0.73rem', color: '#94A3B8', marginTop: '0.35rem' }}>
                  JPG, PNG veya WEBP formatında görsel seçin veya aşağıya web linki yapıştırın
                </div>
              </div>
            </div>

            <input 
              type="text" 
              className="form-control" 
              placeholder="https://... veya bilgisayarınızdan yüklenen dosya yolu"
              value={formData.image_url}
              onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="submit" disabled={loading} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {loading ? 'Güncelleniyor...' : 'Değişiklikleri Kaydet'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary" style={{ padding: '0.75rem 1.25rem' }}>
              Vazgeç
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 5. Applications Viewer Modal
export function ApplicationsListModal({ isOpen, onClose, applications = [], onDeleteApp }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '850px', maxHeight: '85vh' }}>
        <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="section-tag" style={{ background: 'rgba(0, 163, 224, 0.15)', color: '#00A3E0' }}>
            Veritabanı Kayıtları
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.35rem 0' }}>
            Gelen Başvurular ({applications.length})
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Web sitesi ve kulüp formundan yapılan öğrenci başvuruları.
          </p>
        </div>

        {applications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            Henüz bekleyen başvuru kaydı bulunmuyor.
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--card-border)', textAlign: 'left', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Öğrenci</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>İletişim</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Bölüm / Sınıf</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Komite</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>Tarih</th>
                  <th style={{ padding: '0.75rem 0.5rem' }}>İşlem</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr key={app.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '0.75rem 0.5rem' }}>
                      <div style={{ fontWeight: 700, color: 'var(--text-main)' }}>{app.full_name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>No: {app.student_no}</div>
                    </td>
                    <td style={{ padding: '0.75rem 0.5rem' }}>
                      <div>{app.email}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{app.phone}</div>
                    </td>
                    <td style={{ padding: '0.75rem 0.5rem' }}>
                      <div>{app.department}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{app.class_year}</div>
                    </td>
                    <td style={{ padding: '0.75rem 0.5rem' }}>
                      <span style={{
                        background: 'rgba(0, 163, 224, 0.15)',
                        color: '#00A3E0',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '4px',
                        fontWeight: 700
                      }}>
                        {app.primary_committee}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem 0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {new Date(app.created_at).toLocaleDateString('tr-TR')}
                    </td>
                    <td style={{ padding: '0.75rem 0.5rem' }}>
                      <button 
                        onClick={() => onDeleteApp(app.id)}
                        style={{
                          background: 'rgba(239, 68, 68, 0.15)',
                          border: 'none',
                          color: '#EF4444',
                          padding: '0.35rem 0.5rem',
                          borderRadius: '4px',
                          cursor: 'pointer'
                        }}
                        title="Sil"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// 7. Add Slide Modal
export function AddSlideModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    badge: 'YENİ DUYURU',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&q=85',
    button_text: 'İncele',
    button_action: 'apply',
    link: ''
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave(formData);
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px' }}>
        <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="section-tag" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#F59E0B' }}>
            + Yeni Kayan Manşet / Banner
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.35rem 0' }}>Manşet Slide Ekle</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Sayfanın en üstünde dönecek yeni bir afiş veya duyuru ekleyin.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Manşet Başlığı *</label>
            <input 
              type="text" 
              required 
              className="form-control" 
              placeholder="Örn: TOGÜ Teknoloji Zirvesi 2026"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Alt Açıklama (Slogan)</label>
            <textarea 
              rows={2} 
              className="form-control" 
              placeholder="Afiş veya duyuru alt açıklaması..."
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Rozet (Badge) Metni</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Örn: 2025-2026 KAYITLARI AÇIK"
                value={formData.badge}
                onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Buton Metni</label>
              <input 
                type="text" 
                className="form-control" 
                placeholder="Örn: Aramıza Katıl"
                value={formData.button_text}
                onChange={(e) => setFormData({ ...formData, button_text: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Görsel Bağlantısı (URL) *</label>
            <input 
              type="url" 
              required
              className="form-control" 
              placeholder="https://images.unsplash.com/..."
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Yönlendirme Linki (Opsiyonel)</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Örn: /komiteler/cs veya https://..."
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="submit" disabled={loading} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {loading ? 'Kaydediliyor...' : 'Manşeti Yayınla'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary" style={{ padding: '0.75rem 1.25rem' }}>
              Vazgeç
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 8. Edit Slide Modal
export function EditSlideModal({ isOpen, onClose, slide = null, onSave }) {
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    badge: '',
    image: '',
    button_text: '',
    button_action: 'apply',
    link: ''
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Lütfen geçerli bir resim dosyası (.jpg, .png, .webp) seçiniz.');
      return;
    }

    setUploading(true);
    try {
      const url = await uploadImageApi(file);
      setFormData(prev => ({ ...prev, image_url: url }));
    } catch (err) {
      console.error('Fotoğraf yükleme hatası:', err);
      alert(err.message || 'Fotoğraf yüklenemedi. Lütfen tekrar deneyiniz.');
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    if (slide) {
      setFormData({
        title: slide.title || '',
        subtitle: slide.subtitle || '',
        badge: slide.badge || '',
        image: slide.image || '',
        button_text: slide.button_text || slide.buttonText || 'Aramıza Katıl',
        button_action: slide.button_action || slide.buttonAction || 'apply',
        link: slide.link || ''
      });
    }
  }, [slide]);

  if (!isOpen || !slide) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave({ ...formData, id: slide.id });
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '620px' }}>
        <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="section-tag" style={{ background: 'rgba(14, 165, 233, 0.15)', color: '#0EA5E9' }}>
            ✏️ Manşet Slide Bilgilerini Düzenle
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.35rem 0' }}>Manşeti Düzenle</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Mevcut manşetin başlık, görsel veya buton ayarlarını güncelleyin.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Manşet Başlığı *</label>
            <input 
              type="text" 
              required 
              className="form-control" 
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Alt Açıklama (Slogan)</label>
            <textarea 
              rows={2} 
              className="form-control" 
              value={formData.subtitle}
              onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Rozet (Badge) Metni</label>
              <input 
                type="text" 
                className="form-control" 
                value={formData.badge}
                onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Buton Metni</label>
              <input 
                type="text" 
                className="form-control" 
                value={formData.button_text}
                onChange={(e) => setFormData({ ...formData, button_text: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Görsel Bağlantısı (URL) *</label>
            <input 
              type="url" 
              required
              className="form-control" 
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Yönlendirme Linki</label>
            <input 
              type="text" 
              className="form-control" 
              value={formData.link}
              onChange={(e) => setFormData({ ...formData, link: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="submit" disabled={loading} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {loading ? 'Güncelleniyor...' : 'Değişiklikleri Kaydet'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary" style={{ padding: '0.75rem 1.25rem' }}>
              Vazgeç
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// 9. Edit Committee Content Modal
export function EditCommitteeModal({ isOpen, onClose, committee = null, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    tagline: '',
    about_text: '',
    contact_email: ''
  });
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Lütfen geçerli bir resim dosyası (.jpg, .png, .webp) seçiniz.');
      return;
    }

    setUploading(true);
    try {
      const url = await uploadImageApi(file);
      setFormData(prev => ({ ...prev, image_url: url }));
    } catch (err) {
      console.error('Fotoğraf yükleme hatası:', err);
      alert(err.message || 'Fotoğraf yüklenemedi. Lütfen tekrar deneyiniz.');
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    if (committee) {
      setFormData({
        name: committee.name || '',
        tagline: committee.tagline || committee.short_desc || '',
        about_text: committee.about_text || committee.full_desc || '',
        contact_email: committee.contact_email || ''
      });
    }
  }, [committee]);

  if (!isOpen || !committee) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await onSave(formData);
    setLoading(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
        <button className="modal-close-btn" onClick={onClose}><X size={20} /></button>
        <div style={{ marginBottom: '1.25rem' }}>
          <span className="section-tag" style={{ background: 'rgba(14, 165, 233, 0.15)', color: '#0EA5E9' }}>
            ✏️ {committee.code} Komite Bilgilerini Düzenle
          </span>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0.35rem 0' }}>{committee.name}</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Komitenin sloganını ve detaylı tanıtım metnini güncelleyin.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Komite Tam Adı *</label>
            <input 
              type="text" 
              required 
              className="form-control" 
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Komite Sloganı (Tagline) *</label>
            <input 
              type="text" 
              required 
              className="form-control" 
              value={formData.tagline}
              onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Komite Nedir? (Detaylı Tanıtım Metni) *</label>
            <textarea 
              rows={4} 
              required 
              className="form-control" 
              value={formData.about_text}
              onChange={(e) => setFormData({ ...formData, about_text: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>İletişim E-posta</label>
            <input 
              type="email" 
              className="form-control" 
              value={formData.contact_email}
              onChange={(e) => setFormData({ ...formData, contact_email: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
            <button type="submit" disabled={loading} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
              {loading ? 'Güncelleniyor...' : 'Değişiklikleri Kaydet'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary" style={{ padding: '0.75rem 1.25rem' }}>
              Vazgeç
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
