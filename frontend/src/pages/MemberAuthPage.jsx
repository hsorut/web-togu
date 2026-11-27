import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { LogIn, UserPlus, Mail, Lock, Phone, IdCard, GraduationCap, Hash, AlertCircle } from 'lucide-react';
import { fetchCommittees, registerMemberApi, loginMemberApi } from '../services/api';
import { useMemberSession } from '../MemberSession';

export default function MemberAuthPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { member, refresh } = useMemberSession();
  const [tab, setTab] = useState(params.get('kayit') === '1' ? 'register' : 'login');
  const [committees, setCommittees] = useState([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    fetchCommittees().then(setCommittees);
  }, []);

  useEffect(() => {
    if (member) navigate('/uye-panelim', { replace: true });
  }, [member, navigate]);

  /* ---------- Giriş ---------- */
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const handleLogin = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg(null);
    const res = await loginMemberApi(loginForm.email, loginForm.password);
    setBusy(false);
    if (res.success) await refresh();
    else setMsg(res.message || 'Giriş yapılamadı.');
  };

  /* ---------- Kayıt ---------- */
  const [reg, setReg] = useState({
    full_name: '', email: '', password: '', phone: '',
    student_no: '', department: '', class_year: '',
    motivation: '', committees: [], kvkk_consent: false
  });

  const toggleCommittee = (code) => {
    setReg((p) => ({
      ...p,
      committees: p.committees.includes(code)
        ? p.committees.filter((c) => c !== code)
        : [...p.committees, code]
    }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!reg.kvkk_consent) { setMsg('Lütfen KVKK aydınlatma metnini onaylayın.'); return; }
    setBusy(true); setMsg(null);
    const res = await registerMemberApi(reg);
    setBusy(false);
    if (res.success) await refresh();
    else setMsg(res.message || 'Kayıt yapılamadı.');
  };

  return (
    <div className="member-auth-page">
      <div className="member-auth-card">
        <div className="member-auth-head">
          <h1>Üye Portalı</h1>
          <p>IEEE TOGÜ Öğrenci Kolu dijital üyelik sistemi</p>
        </div>

        <div className="member-auth-tabs">
          <button className={tab === 'login' ? 'active' : ''} onClick={() => { setTab('login'); setMsg(null); }}>
            <LogIn size={16} /> Giriş Yap
          </button>
          <button className={tab === 'register' ? 'active' : ''} onClick={() => { setTab('register'); setMsg(null); }}>
            <UserPlus size={16} /> Üye Ol
          </button>
        </div>

        {msg && (
          <div className="member-auth-msg error" role="alert">
            <AlertCircle size={18} />
            <span>{msg}</span>
          </div>
        )}

        {tab === 'login' ? (
          <form className="member-form" onSubmit={handleLogin}>
            <label className="mf-field">
              <Mail size={16} />
              <input type="email" aria-label="E-posta" placeholder="E-posta" autoComplete="username" required
                value={loginForm.email} onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })} />
            </label>
            <label className="mf-field">
              <Lock size={16} />
              <input type="password" aria-label="Şifre" placeholder="Şifre" autoComplete="current-password" required
                value={loginForm.password} onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })} />
            </label>
            <button className="mf-submit" disabled={busy}>{busy ? 'Giriş yapılıyor…' : 'Giriş Yap'}</button>
            <Link className="member-recovery-link" to="/sifremi-unuttum">Şifremi unuttum</Link>
            <p className="mf-hint">Dijital kartın, e-posta adresini doğruladığında açılır.</p>
          </form>
        ) : (
          <form className="member-form" onSubmit={handleRegister}>
            <div className="mf-grid">
              <label className="mf-field"><IdCard size={16} />
                <input aria-label="Ad Soyad" placeholder="Ad Soyad *" autoComplete="name" maxLength={120} required value={reg.full_name} onChange={(e) => setReg({ ...reg, full_name: e.target.value })} /></label>
              <label className="mf-field"><Mail size={16} />
                <input type="email" aria-label="E-posta" placeholder="Kişisel e-posta *" autoComplete="email" maxLength={150} required value={reg.email} onChange={(e) => setReg({ ...reg, email: e.target.value })} /></label>
              <label className="mf-field"><Lock size={16} />
                <input type="password" aria-label="Şifre" placeholder="Şifre * (en az 10 karakter)" autoComplete="new-password" minLength={10} maxLength={72} required value={reg.password} onChange={(e) => setReg({ ...reg, password: e.target.value })} /></label>
              <label className="mf-field"><Phone size={16} />
                <input placeholder="Telefon" value={reg.phone} onChange={(e) => setReg({ ...reg, phone: e.target.value })} /></label>
              <label className="mf-field"><Hash size={16} />
                <input placeholder="Öğrenci No" value={reg.student_no} onChange={(e) => setReg({ ...reg, student_no: e.target.value })} /></label>
              <label className="mf-field"><GraduationCap size={16} />
                <input placeholder="Bölüm" value={reg.department} onChange={(e) => setReg({ ...reg, department: e.target.value })} /></label>
              <label className="mf-field"><GraduationCap size={16} />
                <input placeholder="Sınıf (örn. 2. Sınıf)" value={reg.class_year} onChange={(e) => setReg({ ...reg, class_year: e.target.value })} /></label>
            </div>

            <div className="mf-committees">
              <label className="mf-label">İlgilendiğin Komiteler (birden fazla seçebilirsin)</label>
              <div className="mf-committee-grid">
                {committees.map((c) => (
                  <button type="button" key={c.code}
                    className={`mf-committee ${reg.committees.includes(c.code) ? 'selected' : ''}`}
                    onClick={() => toggleCommittee(c.code)}>
                    <strong>{c.code}</strong><span>{c.name}</span>
                  </button>
                ))}
              </div>
              <p className="mf-hint">İdari Kurul görevlerini başkan veya yetkilendirdiği kişi atar.</p>
            </div>

            <label className="mf-field mf-textarea">
              <textarea placeholder="Neden katılmak istiyorsun? (Motivasyon)" rows={3}
                value={reg.motivation} onChange={(e) => setReg({ ...reg, motivation: e.target.value })} />
            </label>

            <label className="mf-kvkk">
              <input type="checkbox" checked={reg.kvkk_consent} onChange={(e) => setReg({ ...reg, kvkk_consent: e.target.checked })} />
              <span><Link to="/kvkk" target="_blank">KVKK Aydınlatma Metni</Link>'ni okudum, kişisel verilerimin üyelik işlemleri için işlenmesine açık rıza veriyorum. *</span>
            </label>

            <button className="mf-submit" disabled={busy}>{busy ? 'Gönderiliyor…' : 'Üyelik Başvurusu Gönder'}</button>
          </form>
        )}
      </div>
    </div>
  );
}
