import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Uploads directory: checks both public/uploads (in Docker/dist) and local uploads
const targetUploadsDir = path.resolve(__dirname, '../public/uploads');
const fallbackUploadsDir = path.resolve(__dirname, '../../uploads');

for (const dir of [targetUploadsDir, fallbackUploadsDir]) {
  if (!fs.existsSync(dir)) {
    try {
      fs.mkdirSync(dir, { recursive: true });
    } catch {
      // ignore
    }
  }
}

// Strict whitelist for allowed image MIME types and safe extension mappings
const ALLOWED_MIME_TYPES = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp'
};

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export async function uploadImage(req, res) {
  try {
    const { image, filename } = req.body;

    if (!image || typeof image !== 'string') {
      return res.status(400).json({ success: false, message: 'Resim verisi bulunamadı.' });
    }

    // Match base64 data URL: data:image/png;base64,iVBORw0KGgo...
    const matches = image.match(/^data:([A-Za-z0-9\/\-+.]+);base64,(.+)$/);
    let buffer;
    let ext = 'jpg';

    if (matches && matches.length === 3) {
      const mimeType = matches[1].toLowerCase();
      
      // Strict MIME validation against executable or script files (Stored XSS prevention)
      if (!ALLOWED_MIME_TYPES[mimeType]) {
        return res.status(400).json({
          success: false,
          message: 'Geçersiz dosya türü! Güvenlik nedeniyle yalnızca JPG, PNG veya WEBP formatındaki resimler yüklenebilir.'
        });
      }

      ext = ALLOWED_MIME_TYPES[mimeType];
      buffer = Buffer.from(matches[2], 'base64');
    } else {
      return res.status(400).json({
        success: false,
        message: 'Geçersiz resim kodlaması. Lütfen geçerli bir base64 görsel verisi gönderiniz.'
      });
    }

    // File size validation (Max 5 MB)
    if (buffer.length > MAX_FILE_SIZE_BYTES) {
      return res.status(400).json({
        success: false,
        message: 'Yüklenen görsel boyutu çok yüksek. Maksimum izin verilen boyut: 5 MB.'
      });
    }

    // Generate safe unique filename
    const uniqueFilename = `member_${Date.now()}_${Math.round(Math.random() * 1e5)}.${ext}`;

    // Write to target upload directory
    let saved = false;
    for (const dir of [targetUploadsDir, fallbackUploadsDir]) {
      try {
        if (fs.existsSync(dir)) {
          await fs.promises.writeFile(path.join(dir, uniqueFilename), buffer);
          saved = true;
        }
      } catch (writeErr) {
        console.warn(`[UPLOAD] Error writing to ${dir}:`, writeErr.message);
      }
    }

    if (!saved) {
      // Ensure target dir is created if somehow absent
      try {
        fs.mkdirSync(targetUploadsDir, { recursive: true });
        await fs.promises.writeFile(path.join(targetUploadsDir, uniqueFilename), buffer);
      } catch (err) {
        return res.status(500).json({ success: false, message: 'Görsel sunucuya kaydedilemedi.' });
      }
    }

    const publicUrl = `/uploads/${uniqueFilename}`;

    return res.status(201).json({
      success: true,
      url: publicUrl,
      filename: uniqueFilename,
      message: 'Görsel başarıyla yüklendi.'
    });
  } catch (error) {
    console.error('[UPLOAD ERROR]', error);
    return res.status(500).json({
      success: false,
      message: 'Görsel yüklenirken bir sunucu hatası meydana geldi.'
    });
  }
}
