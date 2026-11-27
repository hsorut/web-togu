import { query } from '../config/db.js';

const UUID = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const invalid = { success: true, valid: false, message: 'Bu kart doğrulanamadı.' };

export async function verifyMembership(req, res) {
  res.set({ 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' });
  const { token } = req.params;
  if (!UUID.test(token)) return res.json(invalid);

  try {
    const { rows: [card] } = await query(
      `SELECT full_name, membership_no, valid_until FROM members
       WHERE verification_token = $1 AND status = 'aktif' AND valid_until >= CURRENT_DATE`,
      [token]
    );
    return res.json(card ? {
      success: true, valid: true, message: 'Bu IEEE TOGÜ üye kartı geçerli.', data: card,
    } : invalid);
  } catch (err) {
    console.error('[verifyMembership]', err.code);
    return res.status(503).json({ success: false, message: 'Doğrulama servisine şu anda ulaşılamıyor.' });
  }
}
