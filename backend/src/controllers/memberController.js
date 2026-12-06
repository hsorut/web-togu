import bcrypt from 'bcryptjs';
import { randomBytes } from 'node:crypto';
import QRCode from 'qrcode';
import { query, withTransaction } from '../config/db.js';
import { memberAccess, setMemberSession } from '../middlewares/memberAuth.js';
import { activateMember } from './memberAdminController.js';
import { hashEmailToken, issueEmailToken, sendMemberVerification, sendPasswordResetEmail } from '../services/memberEmail.js';
import { memberPhotoUrl } from './memberPhotoController.js';
import { clearLoginFailures, loginRetryAfter, recordLoginFailure } from '../services/loginThrottle.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TEXT_LIMITS = { phone: 30, student_no: 50, department: 120, class_year: 20 };
const verificationTokenPattern = /^[0-9a-f]{64}$/;
const passwordRequirements = 'Şifreniz en az 10 karakter ve en fazla 72 bayt olmalıdır.';

function validPassword(password) {
  return typeof password === 'string' && password.length >= 10 && Buffer.byteLength(password) <= 72;
}

async function sendVerification(req, address, token) {
  try { return await sendMemberVerification(req, address, token); } catch (error) {
    console.error('[member verification email]', error.code || 'send_failed');
    return false;
  }
}

export function getMemberSession(req, res) {
  res.json({ success: true, data: { id: req.member.id, ...memberAccess(req.member) } });
}

export async function registerMember(req, res) {
  const { full_name, email, password, committees = [], kvkk_consent } = req.body;
  const name = typeof full_name === 'string' ? full_name.trim() : '';
  const address = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!name || name.length > 120 || address.length > 150 || !EMAIL_RE.test(address)) {
    return res.status(400).json({ success: false, message: 'Geçerli bir ad soyad ve e-posta adresi giriniz.' });
  }
  if (!validPassword(password)) {
    return res.status(400).json({ success: false, message: passwordRequirements });
  }
  if (kvkk_consent !== true) {
    return res.status(400).json({ success: false, message: 'Üyelik başvurusu için aydınlatma metnini okuyup formu onaylayınız.' });
  }
  if (!Array.isArray(committees) || committees.length > 20 ||
      committees.some(code => typeof code !== 'string' || !code || code.length > 20)) {
    return res.status(400).json({ success: false, message: 'Komite seçiminizi kontrol ediniz.' });
  }
  const details = Object.entries(TEXT_LIMITS).map(([key, limit]) => {
    const value = req.body[key];
    if (value == null) return null;
    return typeof value === 'string' && value.trim().length <= limit ? value.trim() || null : undefined;
  });
  if (details.includes(undefined)) {
    return res.status(400).json({ success: false, message: 'Başvuru alanlarının uzunluğunu kontrol ediniz.' });
  }

  try {
    const hash = await bcrypt.hash(password, 10);
    const { id, token } = await withTransaction(async (client) => {
      await client.query('SELECT pg_advisory_xact_lock(hashtext($1)::bigint)', [address]);
      const exists = await client.query('SELECT id FROM members WHERE LOWER(email) = $1', [address]);
      if (exists.rowCount) throw Object.assign(new Error('E-posta kayıtlı.'), { code: '23505' });
      const { rows: [member] } = await client.query(
        `INSERT INTO members (full_name, email, password_hash, phone, student_no, department, class_year,
          kvkk_consent, kvkk_consent_at, status)
         VALUES ($1,$2,$3,$4,$5,$6,$7,TRUE,CURRENT_TIMESTAMP,'beklemede') RETURNING id, status`,
        [name, address, hash, ...details]
      );
      for (const code of new Set(committees)) {
        await client.query('INSERT INTO member_committees (member_id, committee_code) VALUES ($1,$2)', [member.id, code]);
      }
      return { id: member.id, token: await issueEmailToken(client, member.id) };
    });
    setMemberSession(res, id);
    const email_sent = await sendVerification(req, address, token);
    return res.status(201).json({ success: true, data: { status: 'beklemede', email_sent } });
  } catch (err) {
    if (err.code === '23505') return res.status(409).json({ success: false, message: 'Bu e-posta adresiyle bir başvuru var. Giriş yaparak kontrol edebilirsiniz.' });
    if (err.code === '23503') return res.status(400).json({ success: false, message: 'Komite seçiminizi güncelleyerek tekrar deneyiniz.' });
    console.error('[registerMember]', err.code);
    return res.status(500).json({ success: false, message: 'Başvuru sırasında hata oluştu.' });
  }
}

export async function verifyMemberEmail(req, res) {
  const { token } = req.body;
  const invalid = { success: false, message: 'Bağlantı geçersiz veya süresi dolmuş. Üye panelinden yeni bağlantı isteyebilirsiniz.' };
  if (typeof token !== 'string' || !verificationTokenPattern.test(token)) return res.status(400).json(invalid);

  try {
    const hash = hashEmailToken(token);
    const verified = await withTransaction(async (client) => {
      const { rows: [entry] } = await client.query(
        'SELECT member_id FROM member_email_verifications WHERE token_hash = $1 AND expires_at > CURRENT_TIMESTAMP', [hash]
      );
      if (!entry) return false;
      const { rows: [member] } = await client.query(
        'SELECT id, status, membership_no, email_verified_at FROM members WHERE id = $1 FOR UPDATE', [entry.member_id]
      );
      if (!member || member.status !== 'beklemede' || member.email_verified_at) return false;
      const used = await client.query(
        'DELETE FROM member_email_verifications WHERE member_id = $1 AND token_hash = $2 AND expires_at > CURRENT_TIMESTAMP',
        [member.id, hash]
      );
      if (!used.rowCount) return false;
      await client.query('UPDATE members SET email_verified_at = CURRENT_TIMESTAMP WHERE id = $1', [member.id]);
      await activateMember(client, member, null);
      return member.id;
    });
    if (!verified) return res.status(400).json(invalid);
    const session = req.member ? (req.member.id === verified ? 'same' : 'different') : 'signed_out';
    return res.json({ success: true, data: { session } });
  } catch (err) {
    console.error('[verifyMemberEmail]', err.code);
    return res.status(500).json({ success: false, message: 'E-posta doğrulanamadı. Lütfen tekrar deneyiniz.' });
  }
}

export async function resendMemberVerification(req, res) {
  try {
    const issued = await withTransaction(async (client) => {
      const { rows: [member] } = await client.query(
        'SELECT id, email, status, email_verified_at FROM members WHERE id = $1 FOR UPDATE', [req.member.id]
      );
      if (!member || member.email_verified_at || member.status !== 'beklemede') return { status: 409 };
      const recent = await client.query(
        "SELECT member_id FROM member_email_verifications WHERE member_id = $1 AND sent_at > CURRENT_TIMESTAMP - INTERVAL '1 minute'",
        [member.id]
      );
      if (recent.rowCount) return { status: 429 };
      return { email: member.email, token: await issueEmailToken(client, member.id) };
    });
    if (issued.status === 409) return res.status(409).json({ success: false, message: 'Bu üyelik için doğrulama bağlantısı gerekmiyor.' });
    if (issued.status === 429) return res.status(429).json({ success: false, message: 'Yeni bağlantı istemeden önce bir dakika bekleyiniz.' });
    const sent = await sendVerification(req, issued.email, issued.token);
    return sent ? res.json({ success: true, message: 'Yeni doğrulama bağlantısı gönderildi.' }) :
      res.status(503).json({ success: false, message: 'E-posta gönderilemedi. Biraz sonra tekrar deneyiniz.' });
  } catch (err) {
    console.error('[resendMemberVerification]', err.code);
    return res.status(500).json({ success: false, message: 'Doğrulama bağlantısı oluşturulamadı.' });
  }
}

export async function loginMember(req, res) {
  const { email, password } = req.body;
  if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || email.length > 150 ||
      !password || Buffer.byteLength(password) > 256) {
    return res.status(400).json({ success: false, message: 'E-posta ve şifre giriniz.' });
  }
  const retryAfter = loginRetryAfter(email);
  if (retryAfter) {
    res.set('Retry-After', String(retryAfter));
    return res.status(429).json({
      success: false, message: 'Bu hesap için çok fazla hatalı deneme yapıldı. 15 dakika sonra tekrar dene veya şifreni yenile.'
    });
  }
  try {
    const { rows: [member] } = await query(
      'SELECT id, password_hash, session_version FROM members WHERE LOWER(email) = LOWER($1)', [email.trim()]
    );
    if (!member || !await bcrypt.compare(password, member.password_hash)) {
      recordLoginFailure(email);
      return res.status(401).json({ success: false, message: 'E-posta veya şifre hatalı.' });
    }
    clearLoginFailures(email);
    setMemberSession(res, member.id, member.session_version);
    return res.json({ success: true });
  } catch (err) {
    console.error('[loginMember]', err.code);
    return res.status(500).json({ success: false, message: 'Giriş sırasında hata oluştu.' });
  }
}

export async function requestPasswordReset(req, res) {
  const address = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  if (address.length > 150 || !EMAIL_RE.test(address)) {
    return res.status(400).json({ success: false, message: 'Geçerli bir e-posta adresi giriniz.' });
  }

  try {
    const delivery = await withTransaction(async (client) => {
      const { rows: [member] } = await client.query(
        'SELECT id, email FROM members WHERE LOWER(email) = $1 ORDER BY id LIMIT 1 FOR UPDATE', [address]
      );
      if (!member) return null;

      const token = randomBytes(32).toString('hex');
      const issued = await client.query(
        `INSERT INTO member_password_resets (member_id, token_hash, expires_at)
         VALUES ($1,$2,clock_timestamp() + INTERVAL '30 minutes')
         ON CONFLICT (member_id) DO UPDATE SET
           token_hash = EXCLUDED.token_hash, sent_at = clock_timestamp(), expires_at = EXCLUDED.expires_at
         WHERE member_password_resets.sent_at <= clock_timestamp() - INTERVAL '1 minute'`,
        [member.id, hashEmailToken(token)]
      );
      return issued.rowCount ? { email: member.email, token } : null;
    });
    if (delivery) {
      sendPasswordResetEmail(req, delivery.email, delivery.token)
        .then(sent => { if (!sent) console.warn('[password reset email] Sender unavailable'); })
        .catch(error => console.error('[password reset email]', error.code || 'send_failed'));
    }
    return res.json({
      success: true, message: 'Bu adres kayıtlıysa şifre yenileme bağlantısı gönderilecektir.'
    });
  } catch (err) {
    console.error('[requestPasswordReset]', err.code);
    return res.status(503).json({ success: false, message: 'Şu anda bağlantı istenemiyor. Lütfen tekrar deneyiniz.' });
  }
}

export async function resetMemberPassword(req, res) {
  const { token, password } = req.body;
  const invalid = { success: false, message: 'Bağlantı geçersiz veya süresi dolmuş. Yeni bir bağlantı isteyebilirsin.' };
  if (typeof token !== 'string' || !verificationTokenPattern.test(token)) return res.status(400).json(invalid);
  if (!validPassword(password)) return res.status(400).json({ success: false, message: passwordRequirements });

  try {
    const hash = hashEmailToken(token);
    const passwordHash = await bcrypt.hash(password, 10);
    const reset = await withTransaction(async (client) => {
      const { rows: [entry] } = await client.query(
        'SELECT member_id FROM member_password_resets WHERE token_hash = $1 AND expires_at > clock_timestamp()', [hash]
      );
      if (!entry) return false;
      const { rows: [member] } = await client.query('SELECT id, email FROM members WHERE id = $1 FOR UPDATE', [entry.member_id]);
      if (!member) return false;
      const consumed = await client.query(
        'DELETE FROM member_password_resets WHERE member_id = $1 AND token_hash = $2 AND expires_at > clock_timestamp()',
        [entry.member_id, hash]
      );
      if (!consumed.rowCount) return false;
      await client.query(
        'UPDATE members SET password_hash = $1, session_version = session_version + 1 WHERE id = $2',
        [passwordHash, entry.member_id]
      );
      return member.email;
    });
    if (!reset) return res.status(400).json(invalid);
    clearLoginFailures(reset);
    return res.json({ success: true });
  } catch (err) {
    console.error('[resetMemberPassword]', err.code);
    return res.status(500).json({ success: false, message: 'Şifre yenilenemedi. Lütfen tekrar deneyiniz.' });
  }
}

export async function getMe(req, res) {
  try {
    const { rows: [member] } = await query(
      `SELECT full_name, image_url, membership_no, status, term, valid_until, department,
              ieee_official_no, is_board, is_administrative_board, email_verified_at, verification_token,
              (valid_until >= CURRENT_DATE) AS not_expired,
              (SELECT updated_at FROM member_photos WHERE member_id = members.id) AS photo_updated_at
       FROM members WHERE id = $1`, [req.member.id]
    );
    if (!member) return res.status(401).json({ success: false, message: 'Üye oturumu bulunamadı.' });

    const { rows: committees } = await query(
      `SELECT mc.committee_code, mc.title, c.name AS committee_name
       FROM member_committees mc JOIN committees c ON c.code = mc.committee_code
       WHERE mc.member_id = $1 ORDER BY mc.id`, [req.member.id]
    );
    const { verification_token, not_expired, photo_updated_at, ...profile } = member;
    if (photo_updated_at) profile.image_url = memberPhotoUrl(photo_updated_at);
    const card_active = member.status === 'aktif' && not_expired === true && Boolean(verification_token);
    const base = (process.env.PUBLIC_BASE_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
    const card_qr = card_active ? await QRCode.toDataURL(`${base}/dogrula/${verification_token}`, {
      margin: 2, width: 240, color: { dark: '#002855', light: '#FFFFFF' }
    }) : null;
    return res.json({ success: true, data: { ...profile, committees, card_active, card_qr } });
  } catch (err) {
    console.error('[getMe]', err.code);
    return res.status(500).json({ success: false, message: 'Üye paneli yüklenemedi.' });
  }
}

export async function updateMe(req, res) {
  const updates = Object.entries(TEXT_LIMITS).map(([key, limit]) => {
    const value = req.body[key];
    if (value == null) return null;
    return typeof value === 'string' && value.trim().length <= limit ? value.trim() : undefined;
  });
  if (updates.includes(undefined)) {
    return res.status(400).json({ success: false, message: 'Profil alanlarının uzunluğunu kontrol ediniz.' });
  }
  try {
    await query(
      `UPDATE members SET phone = COALESCE($1, phone), student_no = COALESCE($2, student_no),
         department = COALESCE($3, department), class_year = COALESCE($4, class_year) WHERE id = $5`,
      [...updates, req.member.id]
    );
    return res.json({ success: true, message: 'Profil güncellendi.' });
  } catch (err) {
    console.error('[updateMe]', err.code);
    return res.status(500).json({ success: false, message: 'Profil güncellenemedi.' });
  }
}
