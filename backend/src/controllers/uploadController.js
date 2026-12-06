import { query } from '../config/db.js';

// Site images (events, projects, team, banners) are stored in PostgreSQL instead of the container file system.
// The hosting platform replaces containers on every deploy, so files written to disk would be lost, and keeping
// them in the database puts them in the same backup as the rest of the site.
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const IMAGE_ID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;

// The declared type is not trusted: the stored type comes from the file signature.
function detectImageType(buffer) {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return 'image/jpeg';
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return 'image/png';
  }
  if (buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') {
    return 'image/webp';
  }
  return null;
}

export async function uploadImage(req, res) {
  const { image } = req.body ?? {};
  const match = typeof image === 'string' && image.match(/^data:image\/[a-z.+-]+;base64,([A-Za-z0-9+/]+={0,2})$/i);
  if (!match) {
    return res.status(400).json({ success: false, message: 'Yalnızca JPG, PNG veya WebP biçiminde bir görsel yükleyin.' });
  }

  const buffer = Buffer.from(match[1], 'base64');
  if (buffer.length > MAX_FILE_SIZE_BYTES) {
    return res.status(400).json({ success: false, message: 'Görsel en fazla 5 MB olabilir.' });
  }
  const mimeType = detectImageType(buffer);
  if (!mimeType) {
    return res.status(400).json({ success: false, message: 'Yalnızca JPG, PNG veya WebP biçiminde bir görsel yükleyin.' });
  }

  try {
    const { rows: [saved] } = await query(
      'INSERT INTO site_images (mime_type, data) VALUES ($1, $2) RETURNING id', [mimeType, buffer]
    );
    return res.status(201).json({ success: true, url: `/api/images/${saved.id}`, message: 'Görsel yüklendi.' });
  } catch (error) {
    console.error('[uploadImage]', error.code);
    return res.status(500).json({ success: false, message: 'Görsel kaydedilemedi. Lütfen tekrar deneyin.' });
  }
}

export async function getSiteImage(req, res, next) {
  if (!IMAGE_ID.test(req.params.imageId)) return res.status(404).end();
  try {
    const { rows: [image] } = await query('SELECT mime_type, data FROM site_images WHERE id = $1', [req.params.imageId]);
    if (!image) return res.status(404).end();
    // Each upload gets a new id, so the bytes behind an address never change.
    res.set('Cache-Control', 'public, max-age=31536000, immutable');
    return res.type(image.mime_type).send(image.data);
  } catch (error) {
    return next(error);
  }
}
