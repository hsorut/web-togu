import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ShieldCheck, ShieldX, Loader2 } from 'lucide-react';
import LogoIeeeTogu from '../components/LogoIeeeTogu';
import { verifyMembershipApi } from '../services/api';

export default function VerifyPage() {
  const { token } = useParams();
  const [state, setState] = useState({ loading: true });

  useEffect(() => {
    let canceled = false;
    verifyMembershipApi(token).then((res) => { if (!canceled) setState({ loading: false, ...res }); });
    return () => { canceled = true; };
  }, [token]);

  if (state.loading) {
    return (
      <div className="verify-page">
        <div className="verify-box"><Loader2 className="spin" size={34} /><p>Doğrulanıyor…</p></div>
      </div>
    );
  }

  const { valid, data, message } = state;
  const validText = data?.valid_until
    ? new Date(data.valid_until).toLocaleDateString('tr-TR', { year: 'numeric', month: 'long', day: 'numeric' })
    : '—';

  return (
    <div className="verify-page">
      <div className={`verify-box ${valid ? 'valid' : 'invalid'}`}>
        <div className="verify-logo"><LogoIeeeTogu height={40} theme="dark" /></div>

        <div className={`verify-badge ${valid ? 'ok' : 'no'}`}>
          {valid ? <ShieldCheck size={44} /> : <ShieldX size={44} />}
        </div>

        <h1>{valid ? 'Geçerli Üye' : 'Doğrulanamadı'}</h1>
        <p className="verify-msg">{message}</p>

        {data && valid && (
          <div className="verify-member">
            <div className="verify-name">{data.full_name}</div>
            <div className="verify-meta">
              <div><span>Üyelik No</span><strong>{data.membership_no}</strong></div>
              <div><span>Geçerlilik</span><strong>{validText}</strong></div>
            </div>
          </div>
        )}

        <div className="verify-footer">IEEE TOGÜ Öğrenci Kolu · Resmi Üyelik Doğrulama</div>
      </div>
    </div>
  );
}
