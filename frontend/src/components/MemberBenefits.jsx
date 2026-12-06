import React, { useEffect, useState } from 'react';
import { Gift } from 'lucide-react';
import { fetchMemberBenefitsApi } from '../services/api';

export default function MemberBenefits() {
  const [result, setResult] = useState(null);

  useEffect(() => {
    let canceled = false;
    fetchMemberBenefitsApi().then(response => { if (!canceled) setResult(response); });
    return () => { canceled = true; };
  }, []);

  return (
    <section className="member-benefits" aria-labelledby="member-benefits-title">
      <h2 id="member-benefits-title"><Gift size={22} /> Üye Avantajları</h2>
      {!result ? <p role="status">Avantajlar yükleniyor…</p> : !result.success ? (
        <p role="alert">{result.message || 'Üye avantajları yüklenemedi.'}</p>
      ) : result.data.length === 0 ? (
        <p className="member-dash-empty">Henüz yayımlanmış üye avantajı yok.</p>
      ) : (
        <ul className="member-benefits-grid">
          {result.data.map(benefit => (
            <li className="member-dash-box benefit-card" key={benefit.id}>
              <div className="benefit-card-business">
                <img className="benefit-logo" src={benefit.logo_url} alt="" />
                <div><h3>{benefit.business_name}</h3><p>{benefit.description}</p></div>
              </div>
              <p className="benefit-offer">{benefit.offer}</p>
              {benefit.terms && <p className="benefit-terms">{benefit.terms}</p>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
