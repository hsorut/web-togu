import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { saveMemberPhotoApi, removeMemberPhotoApi } from '../services/api';
import { IMAGE_TYPES, prepareImage } from '../services/prepareImage';

export default function MemberPhotoSettings({ imageUrl, onChange }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');

  async function upload(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    setBusy(true);
    setMessage('');
    try {
      const photo = await prepareImage(file, { width: 160, height: 192, crop: true });
      const result = await saveMemberPhotoApi(photo);
      if (result.success) {
        onChange(result.data.image_url);
        setMessage('Fotoğraf kaydedildi.');
      } else setMessage(result.message);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    setBusy(true);
    const result = await removeMemberPhotoApi();
    if (result.success) onChange(null);
    setMessage(result.success ? 'Fotoğraf kaldırıldı.' : result.message);
    setBusy(false);
  }

  return (
    <div className="member-dash-box member-photo-settings">
      <h3><Camera size={18} /> Profil fotoğrafı</h3>
      <p>İstersen dijital kartına fotoğraf ekleyebilirsin. Fotoğrafın herkese açık QR ekranında gösterilmez.</p>
      <label className="member-photo-picker">
        <span>{imageUrl ? 'Fotoğrafı değiştir' : 'Fotoğraf seç'}</span>
        <input aria-label="Profil fotoğrafı seç" type="file" accept={IMAGE_TYPES} disabled={busy} onChange={upload} />
      </label>
      {imageUrl && <button className="member-dash-print" type="button" disabled={busy} onClick={remove}>Fotoğrafı kaldır</button>}
      {message && <p role="status">{message}</p>}
    </div>
  );
}
