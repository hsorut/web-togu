import { query } from '../config/db.js';
import { normalizePng } from '../services/normalizePng.js';

const logoLimit = 224 * 1024;
const fields = 'id, business_name, description, offer, terms, published, updated_at, (logo IS NOT NULL) AS has_logo';
const textFields = { business_name: 120, description: 400, offer: 240, terms: 500 };

export function requireBenefitAccess(req, res, next) {
  const { status, email_verified_at, not_expired } = req.member;
  if (status === 'aktif' && email_verified_at && not_expired === true) return next();
  return res.status(403).json({ success: false, message: 'Üye avantajları için doğrulanmış ve aktif bir üyelik gerekiyor.' });
}

function benefitData({ has_logo, updated_at, ...row }, section) {
  const version = new Date(updated_at).getTime();
  return { ...row, logo_url: has_logo ? `/api/${section}/benefits/${row.id}/logo?v=${version}` : null };
}

export async function listMemberBenefits(req, res, next) {
  try {
    const { rows } = await query(`SELECT ${fields} FROM member_benefits WHERE published ORDER BY business_name, id`);
    return res.json({ success: true, data: rows.map(row => benefitData(row, 'members')) });
  } catch (error) {
    return next(error);
  }
}

export async function listManagedBenefits(req, res, next) {
  try {
    const { rows } = await query(`SELECT ${fields} FROM member_benefits ORDER BY business_name, id`);
    return res.json({ success: true, data: rows.map(row => benefitData(row, 'admin')) });
  } catch (error) {
    return next(error);
  }
}

export function readBenefitId(req, res, next, value) {
  const id = Number(value);
  if (!/^[1-9]\d{0,9}$/.test(value) || id > 2147483647) {
    return res.status(404).json({ success: false, message: 'Anlaşma bulunamadı.' });
  }
  req.benefitId = id;
  return next();
}

async function sendBenefitLogo(req, res, next, canManage) {
  try {
    const { rows: [benefit] } = await query(
      'SELECT logo FROM member_benefits WHERE id = $1 AND (published OR $2)', [req.benefitId, canManage]
    );
    if (!benefit?.logo) return res.status(404).end();
    return res.type('png').send(benefit.logo);
  } catch (error) {
    return next(error);
  }
}

export function getBenefitLogo(req, res, next) {
  return sendBenefitLogo(req, res, next, false);
}

export function getManagedBenefitLogo(req, res, next) {
  return sendBenefitLogo(req, res, next, true);
}

export async function saveBenefit(req, res, next) {
  const body = req.body ?? {};
  const values = [];
  for (const [key, limit] of Object.entries(textFields)) {
    const value = typeof body[key] === 'string' ? body[key].trim() : '';
    if ((key !== 'terms' && !value) || value.length > limit || value.includes('\u0000') ||
        (key === 'terms' && body[key] != null && typeof body[key] !== 'string')) {
      return res.status(400).json({ success: false, message: 'İşletme adı, açıklama, avantaj ve koşul alanlarını kontrol edin.' });
    }
    values.push(value || null);
  }
  if (typeof body.published !== 'boolean') {
    return res.status(400).json({ success: false, message: 'Yayın durumunu seçin.' });
  }

  let logo = null;
  if (body.logo != null) {
    const encoded = body.logo;
    if (typeof encoded === 'string' && encoded.length <= 4 * Math.ceil(logoLimit / 3) &&
        /^[A-Za-z0-9+/]+={0,2}$/.test(encoded) && encoded.length % 4 === 0) {
      logo = normalizePng(Buffer.from(encoded, 'base64'), { maxBytes: logoLimit, maxDimension: 224, colorType: 6 });
    }
    if (!logo) return res.status(400).json({ success: false, message: 'Logo işlenemedi. Başka bir görsel seçin.' });
  }

  try {
    const { rows: [benefit] } = req.benefitId
      ? await query(`UPDATE member_benefits SET business_name = $1, description = $2, offer = $3,
          terms = $4, published = $5, logo = COALESCE($6, logo), updated_at = CURRENT_TIMESTAMP
          WHERE id = $7 RETURNING id`,
        [...values, body.published, logo, req.benefitId])
      : await query(`INSERT INTO member_benefits (business_name, description, offer, terms, published, logo)
          VALUES ($1,$2,$3,$4,$5,$6) RETURNING id`, [...values, body.published, logo]);
    if (!benefit) return res.status(404).json({ success: false, message: 'Anlaşma bulunamadı.' });
    return res.status(req.benefitId ? 200 : 201).json({ success: true, data: benefit });
  } catch (error) {
    if (error.constraint === 'member_benefits_published_logo') {
      return res.status(400).json({ success: false, message: 'Yayımlamak için işletme logosu ekleyin.' });
    }
    return next(error);
  }
}
