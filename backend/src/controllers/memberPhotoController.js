import { PNG } from 'pngjs';
import { query, withTransaction } from '../config/db.js';

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const PHOTO_LIMIT = 160 * 1024;
const MAX_DIMENSION = 192;

function normalizePhoto(input) {
  if (!Buffer.isBuffer(input) || input.length < 33 || input.length > PHOTO_LIMIT ||
      !input.subarray(0, 8).equals(PNG_SIGNATURE) || input.toString('ascii', 12, 16) !== 'IHDR') return null;
  const width = input.readUInt32BE(16);
  const height = input.readUInt32BE(20);
  if (width < 1 || height < 1 || width > MAX_DIMENSION || height > MAX_DIMENSION) return null;
  try {
    const image = PNG.sync.read(input);
    const png = PNG.sync.write(image, { colorType: 2 });
    return png.length <= PHOTO_LIMIT ? png : null;
  } catch {
    return null;
  }
}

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
  const photo = normalizePhoto(req.body);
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
