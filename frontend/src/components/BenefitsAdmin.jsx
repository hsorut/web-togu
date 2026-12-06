import React, { useEffect, useState } from 'react';
import { fetchManagedBenefitsApi, saveBenefitApi } from '../services/api';
import { IMAGE_TYPES, prepareImage } from '../services/prepareImage';

const fields = [
  { name: 'business_name', label: 'İşletme adı', maxLength: 120 },
  { name: 'description', label: 'İşletmenin kısa açıklaması', maxLength: 400, multiline: true },
  { name: 'offer', label: 'İndirim veya avantaj', maxLength: 240 },
  { name: 'terms', label: 'Kullanım koşulları (isteğe bağlı)', maxLength: 500, multiline: true },
];

function encodeLogo(image) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = () => reject(new Error('Logo okunamadı. Başka bir dosya seçin.'));
    reader.readAsDataURL(image);
  });
}

function BenefitForm({ benefit, onCancel, onSave }) {
  const [published, setPublished] = useState(Boolean(benefit.published));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function save(event) {
    event.preventDefault();
    const inputs = new FormData(event.currentTarget);
    const data = Object.fromEntries(fields.map(({ name }) => [name, inputs.get(name)]));
    const file = inputs.get('logo');
    setBusy(true);
    setError('');
    try {
      if (file?.size) data.logo = await encodeLogo(await prepareImage(file, { width: 224, height: 224 }));
      const result = await saveBenefitApi(benefit.id, { ...data, published });
      if (!result.success) throw new Error(result.message || 'Anlaşma kaydedilemedi.');
      await onSave();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="member-dash-box benefit-admin-form" onSubmit={save}>
      <h3>{benefit.id ? 'Anlaşmayı düzenle' : 'Yeni anlaşma'}</h3>
      <fieldset disabled={busy}>
        {fields.map(({ name, label, maxLength, multiline }) => {
          const Input = multiline ? 'textarea' : 'input';
          return (
            <label key={name}>{label}
              <Input name={name} className="ma-input" maxLength={maxLength} defaultValue={benefit[name] || ''}
                required={name !== 'terms'} />
            </label>
          );
        })}
        {benefit.logo_url && <img className="benefit-logo" src={benefit.logo_url} alt="Mevcut işletme logosu" />}
        <label className="member-photo-picker">{benefit.logo_url ? 'Logoyu değiştir' : 'İşletme logosu'}
          <input name="logo" type="file" accept={IMAGE_TYPES} required={published && !benefit.logo_url} />
        </label>
        <p className="benefit-admin-hint">
          JPG, PNG veya WebP seçin. Kulüp logo bağlantısı verdiyse görseli indirip buradan yükleyin.
          Yayımlamak için logo gerekir.
        </p>
        <label className="benefit-publish">
          <input type="checkbox" checked={published} onChange={event => setPublished(event.target.checked)} />
          Üye panelinde yayımla
        </label>
        {error && <p className="member-auth-msg error" role="alert">{error}</p>}
        <div className="benefit-admin-actions">
          <button className="member-dash-print" type="submit">{busy ? 'Kaydediliyor…' : 'Kaydet'}</button>
          <button className="member-dash-print" type="button" onClick={onCancel}>Vazgeç</button>
        </div>
      </fieldset>
    </form>
  );
}

export default function BenefitsAdmin() {
  const [result, setResult] = useState(null);
  const [editing, setEditing] = useState(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let canceled = false;
    fetchManagedBenefitsApi().then(response => { if (!canceled) setResult(response); });
    return () => { canceled = true; };
  }, []);

  async function saved() {
    setResult(await fetchManagedBenefitsApi());
    setEditing(null);
    setNotice('Anlaşma kaydedildi.');
  }

  return (
    <section className="container benefit-admin" id="anlasmali-yerler" aria-labelledby="benefit-admin-title">
      <div className="benefit-admin-heading">
        <h2 id="benefit-admin-title">Anlaşmalı Yerler</h2>
        <button className="member-dash-print" type="button" onClick={() => { setNotice(''); setEditing({}); }} disabled={Boolean(editing)}>
          Anlaşma ekle
        </button>
      </div>
      {notice && <p role="status">{notice}</p>}
      {editing && <BenefitForm benefit={editing} onCancel={() => setEditing(null)} onSave={saved} />}
      {!result ? <p role="status">Anlaşmalar yükleniyor…</p> : !result.success ? (
        <p role="alert">{result.message || 'Anlaşmalar yüklenemedi.'}</p>
      ) : result.data.length === 0 ? (
        <p className="member-dash-empty">Henüz anlaşma eklenmedi.</p>
      ) : (
        <ul className="benefit-admin-list">
          {result.data.map(benefit => (
            <li className="member-dash-box" key={benefit.id}>
              {benefit.logo_url && <img className="benefit-logo" src={benefit.logo_url} alt="" />}
              <div><strong>{benefit.business_name}</strong><p>{benefit.published ? 'Yayında' : 'Yayında değil'}</p></div>
              <button className="member-dash-print" type="button" aria-label={`${benefit.business_name} anlaşmasını düzenle`} disabled={Boolean(editing)}
                onClick={() => { setNotice(''); setEditing(benefit); }}>Düzenle</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
