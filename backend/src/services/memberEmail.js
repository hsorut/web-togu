import { createHash, randomBytes } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import nodemailer from 'nodemailer';

// A pooled transport reuses a few authenticated TLS connections, so a burst of sign-ups after an announcement
// does not open a new SMTP session for every message.
function createSmtpTransport(url) {
  if (!url) return null;
  return nodemailer.createTransport(/[?&]pool=/.test(url) ? url : `${url}${url.includes('?') ? '&' : '?'}pool=true`);
}

const smtp = createSmtpTransport(process.env.SMTP_URL?.trim());
const devMailDir = process.env.NODE_ENV !== 'production' && process.env.DEV_MAIL_DIR;

export const hashEmailToken = (token) => createHash('sha256').update(token).digest('hex');

export async function issueEmailToken(client, memberId) {
  const token = randomBytes(32).toString('hex');
  await client.query(
    `INSERT INTO member_email_verifications (member_id, token_hash, expires_at)
     VALUES ($1, $2, CURRENT_TIMESTAMP + INTERVAL '24 hours')
     ON CONFLICT (member_id) DO UPDATE SET token_hash = EXCLUDED.token_hash,
       expires_at = EXCLUDED.expires_at, sent_at = CURRENT_TIMESTAMP`,
    [memberId, hashEmailToken(token)]
  );
  return token;
}

export async function sendMemberVerification(req, address, token) {
  return sendMemberEmail(req, address, '/e-posta-dogrula', token, {
    subject: 'IEEE TOGÜ üyelik e-postanı doğrula',
    intro: 'IEEE TOGÜ Öğrenci Kolu dijital üye kartını etkinleştirmek için e-posta adresini doğrula.',
    action: 'E-postamı doğrula',
    expiry: '24 saat',
  });
}

export async function sendPasswordResetEmail(req, address, token) {
  return sendMemberEmail(req, address, '/sifre-yenile', token, {
    subject: 'IEEE TOGÜ üye şifreni yenile',
    intro: 'IEEE TOGÜ Öğrenci Kolu üyelik hesabın için yeni bir şifre belirleyebilirsin.',
    action: 'Yeni şifre belirle',
    expiry: '30 dakika',
  });
}

const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]
));

function emailHtml({ intro, action, expiry, link }) {
  const href = escapeHtml(link);
  return `<!doctype html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#0f172a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:12px;overflow:hidden">
<tr><td style="background:#00629b;color:#ffffff;padding:20px 28px;font-size:18px;font-weight:bold">IEEE TOGÜ Öğrenci Kolu</td></tr>
<tr><td style="padding:28px">
<p style="margin:0 0 22px;font-size:16px;line-height:1.5">${escapeHtml(intro)}</p>
<p style="margin:0 0 26px"><a href="${href}" style="display:inline-block;background:#00629b;color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:8px">${escapeHtml(action)}</a></p>
<p style="margin:0 0 6px;font-size:13px;color:#475569">Düğme çalışmazsa bu bağlantıyı tarayıcına yapıştır:</p>
<p style="margin:0 0 22px;font-size:13px;word-break:break-all"><a href="${href}" style="color:#00629b">${href}</a></p>
<p style="margin:0;font-size:13px;line-height:1.5;color:#475569">Bağlantı ${escapeHtml(expiry)} geçerlidir. Bu işlemi sen başlatmadıysan e-postayı yok sayabilirsin.</p>
</td></tr></table>
</td></tr></table>
</body></html>`;
}

async function sendMemberEmail(req, address, page, token, { subject, intro, action, expiry }) {
  const configuredBase = process.env.PUBLIC_BASE_URL;
  const base = (configuredBase || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
  const link = `${base}${page}#${token}`;
  const message = {
    to: address,
    subject,
    text: `${intro}\n\n${link}\n\nBağlantı ${expiry} geçerlidir. Bu işlemi sen başlatmadıysan e-postayı yok sayabilirsin.`,
    html: emailHtml({ intro, action, expiry, link }),
  };
  if (devMailDir) {
    await mkdir(devMailDir, { recursive: true });
    await writeFile(path.join(devMailDir, `${randomBytes(16).toString('hex')}.json`), JSON.stringify(message), { mode: 0o600 });
    return true;
  }
  if (!smtp || !process.env.MAIL_FROM || !configuredBase) return false;
  await smtp.sendMail({ ...message, from: process.env.MAIL_FROM });
  return true;
}
