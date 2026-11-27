import React, { useState } from 'react';
import { Camera } from 'lucide-react';
import { saveMemberPhotoApi, removeMemberPhotoApi } from '../services/api';

async function preparePhoto(file) {
  const accepted = ['image/jpeg', 'image/png', 'image/webp'];
  if (!accepted.includes(file.type) || file.size > 8 * 1024 * 1024) {
    throw new Error('En fazla 8 MB boyutunda bir JPG, PNG veya WebP seç.');
  }

  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    canvas.width = 160;
    canvas.height = 192;
    const context = canvas.getContext('2d', { alpha: false });
    const scale = Math.max(canvas.width / bitmap.width, canvas.height / bitmap.height);
    const width = bitmap.width * scale;
    const height = bitmap.height * scale;
    context.drawImage(bitmap, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
    const photo = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (photo) return photo;
  } catch {
    throw new Error('Bu fotoğraf açılamadı. Başka bir fotoğraf seç.');
  } finally {
    bitmap?.close();
  }
  throw new Error('Fotoğraf hazırlanamadı.');
}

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
      const photo = await preparePhoto(file);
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
        <input aria-label="Profil fotoğrafı seç" type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={upload} />
      </label>
      {imageUrl && <button className="member-dash-print" type="button" disabled={busy} onClick={remove}>Fotoğrafı kaldır</button>}
      {message && <p role="status">{message}</p>}
    </div>
  );
}
