import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import { verifyMemberEmailApi } from '../services/api';
import { useMemberSession } from '../MemberSession';

export default function VerifyEmailPage() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const { refresh } = useMemberSession();
  const token = hash.slice(1);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const valid = /^[0-9a-f]{64}$/.test(token);

  async function verify() {
    setBusy(true);
    const response = await verifyMemberEmailApi(token);
    setResult(response);
    setBusy(false);
    if (response.success) {
      await refresh();
      navigate('/e-posta-dogrula', { replace: true });
    }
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
        <Link className="member-dash-print member-email-panel-link" to="/uye-panelim">Üye paneline git</Link>
      </div>
    </div>
  );
}
