import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';
import { useMemberSession } from '../MemberSession';
import { requestPasswordResetApi, resetMemberPasswordApi } from '../services/api';

export default function PasswordRecoveryPage({ renew = false }) {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const { refresh } = useMemberSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const token = hash.slice(1);
  const validToken = /^[0-9a-f]{64}$/.test(token);

  async function submit(event) {
    event.preventDefault();
    if (renew && password !== confirmation) {
      setResult({ success: false, message: 'Şifreler eşleşmiyor.' });
      return;
    }
    setBusy(true);
    const response = renew ? await resetMemberPasswordApi(token, password) : await requestPasswordResetApi(email);
    setResult(response);
    setBusy(false);
    if (renew && response.success) {
      setPassword('');
      setConfirmation('');
      await refresh();
      navigate('/sifre-yenile', { replace: true });
    }
  }

  const done = result?.success === true;
  return (
    <main className="member-auth-page">
      <div className="member-auth-card">
        <div className="member-auth-head">
          <h1>{renew ? (done ? 'Şifren yenilendi' : 'Yeni şifre belirle') : 'Şifremi unuttum'}</h1>
          <p>{renew ? (done ? 'Önceki oturumların kapatıldı. Yeni şifrenle giriş yapabilirsin.' :
            'Üye hesabın için en az 10 karakterden oluşan bir şifre seç.') :
            'Üyeliğinde kullandığın e-posta adresine bir yenileme bağlantısı iste.'}</p>
        </div>
        {result?.message && <p role="status" className={`member-auth-msg ${done ? 'success' : 'error'}`}>{result.message}</p>}
        {renew && !validToken && !done && <p role="alert" className="member-auth-msg error">Şifre yenileme bağlantısı eksik veya geçersiz.</p>}

        {!done && (!renew || validToken) && (
          <form className="member-form" onSubmit={submit}>
            {renew ? <>
              <label className="mf-field">
                <Lock size={16} />
                <input type="password" autoComplete="new-password" aria-label="Yeni şifre" placeholder="Yeni şifre"
                  minLength={10} maxLength={72} required value={password} onChange={event => setPassword(event.target.value)} />
              </label>
              <label className="mf-field">
                <Lock size={16} />
                <input type="password" autoComplete="new-password" aria-label="Yeni şifreyi tekrar yaz" placeholder="Yeni şifreyi tekrar yaz"
                  minLength={10} maxLength={72} required value={confirmation} onChange={event => setConfirmation(event.target.value)} />
              </label>
            </> : (
              <label className="mf-field">
                <Mail size={16} />
                <input type="email" autoComplete="email" aria-label="Üyelik e-postası" placeholder="Üyelik e-postası"
                  maxLength={150} required value={email} onChange={event => setEmail(event.target.value)} />
              </label>
            )}
            <button className="mf-submit" type="submit" disabled={busy}>
              {busy ? 'İşleniyor…' : renew ? 'Şifreyi yenile' : 'Bağlantı gönder'}
            </button>
          </form>
        )}
        <div className="member-recovery-links">
          <Link className="member-recovery-link" to="/uye-giris">Üye girişine dön</Link>
          {renew && !done && <Link className="member-recovery-link" to="/sifremi-unuttum">Yeni bağlantı iste</Link>}
        </div>
      </div>
    </main>
  );
}
