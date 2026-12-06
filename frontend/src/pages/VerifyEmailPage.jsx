import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { memberLogout, verifyMemberEmailApi } from '../services/api';
import { useMemberSession } from '../MemberSession';

export default function VerifyEmailPage() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const { refresh } = useMemberSession();
  const token = hash.slice(1);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [logoutError, setLogoutError] = useState('');
  const valid = /^[0-9a-f]{64}$/.test(token);

  async function verify() {
    setBusy(true);
    const response = await verifyMemberEmailApi(token);
    setResult(response);
    if (response.success) {
      if (response.data.session === 'same') {
        await refresh();
        navigate('/uye-panelim', { replace: true });
      } else {
        navigate('/e-posta-dogrula', { replace: true });
      }
    }
    setBusy(false);
  }

  async function switchAccount() {
    setBusy(true);
    setLogoutError('');
    const response = await memberLogout();
    if (response.success) {
      await refresh();
      navigate('/uye-giris', { replace: true });
    } else setLogoutError(response.message);
    setBusy(false);
  }

  return (
    <div className="member-auth-page">
      <div className="member-auth-card">
        <div className="member-auth-head">
          <MailCheck size={32} />
          <h1>{result?.success ? 'E-posta doğrulandı' : 'E-postanı doğrula'}</h1>
          <p>{result?.success ? 'Dijital üye kartın ve QR kodun hazır.' : 'Doğrulama tamamlandığında dijital üye kartın açılır.'}</p>
        </div>
        {result?.message && <p role="status" className="member-auth-msg error">{result.message}</p>}
        {!result?.success && !valid && <p className="member-auth-msg error">Doğrulama bağlantısı eksik.</p>}
        {valid && !result?.success && (
          <button type="button" className="mf-submit" onClick={verify} disabled={busy}>{busy ? 'Doğrulanıyor…' : 'E-postayı doğrula'}</button>
        )}
        {result?.success && result.data.session === 'different' ? (
          <>
            <p role="status">Bu tarayıcıda başka bir üye hesabı açık. Kartını görmek için doğruladığın hesapla giriş yap.</p>
            <button type="button" className="member-dash-print member-email-panel-link" disabled={busy} onClick={switchAccount}>
              Çıkış yap ve hesap değiştir
            </button>
            {logoutError && <p role="alert" className="member-auth-msg error">{logoutError}</p>}
          </>
        ) : result?.success && result.data.session === 'signed_out' ? (
          <Link className="member-dash-print member-email-panel-link" to="/uye-giris">Kartını görmek için giriş yap</Link>
        ) : !result?.success && (
          <Link className="member-dash-print member-email-panel-link" to="/uye-panelim">Üye paneline git</Link>
        )}
      </div>
    </div>
  );
}
