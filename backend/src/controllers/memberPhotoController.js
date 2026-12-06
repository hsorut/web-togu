import { query, withTransaction } from '../config/db.js';
import { normalizePng } from '../services/normalizePng.js';

export async function getMemberPhoto(req, res, next) {
  try {
    const { rows: [photo] } = await query('SELECT image FROM member_photos WHERE member_id = $1', [req.member.id]);
    if (!photo) return res.status(404).end();
    return res.type('png').send(photo.image);
  } catch (err) {
    return next(err);
  }
}

export async function saveMemberPhoto(req, res, next) {
  if (!req.member.email_verified_at) {
    return res.status(403).json({ success: false, message: 'Fotoğraf eklemek için e-postanı doğrula.' });
  }
  const photo = normalizePng(req.body, { maxBytes: 160 * 1024, maxDimension: 192, colorType: 2 });
  if (!photo) {
    return res.status(400).json({ success: false, message: 'Fotoğraf işlenemedi. Başka bir fotoğraf seç.' });
  }
  try {
    const { updated_at } = await withTransaction(async (client) => {
      await client.query('UPDATE members SET image_url = NULL WHERE id = $1', [req.member.id]);
      const { rows: [stored] } = await client.query(
        `INSERT INTO member_photos (member_id, image) VALUES ($1,$2)
         ON CONFLICT (member_id) DO UPDATE SET image = EXCLUDED.image, updated_at = clock_timestamp()
         RETURNING updated_at`, [req.member.id, photo]
      );
      return stored;
    });
    return res.json({ success: true, data: { image_url: memberPhotoUrl(updated_at) } });
  } catch (err) {
    return next(err);
  }
}

export async function removeMemberPhoto(req, res, next) {
  try {
    await withTransaction(async (client) => {
      await client.query('UPDATE members SET image_url = NULL WHERE id = $1', [req.member.id]);
      await client.query('DELETE FROM member_photos WHERE member_id = $1', [req.member.id]);
    });
    return res.json({ success: true });
  } catch (err) {
    return next(err);
  }
}

export function memberPhotoUrl(updatedAt) {
  return '/api/members/me/photo?v=' + new Date(updatedAt).getTime();
}
