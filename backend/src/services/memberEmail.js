import { createHash, randomBytes } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import nodemailer from 'nodemailer';

const smtp = process.env.SMTP_URL ? nodemailer.createTransport(process.env.SMTP_URL) : null;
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
    intro: 'IEEE TOGÜ Öğrenci Kolu dijital üye kartını etkinleştirmek için bağlantıyı aç.',
    expiry: '24 saat',
  });
}

export async function sendPasswordResetEmail(req, address, token) {
  return sendMemberEmail(req, address, '/sifre-yenile', token, {
    subject: 'IEEE TOGÜ üye şifreni yenile',
    intro: 'IEEE TOGÜ Öğrenci Kolu üyelik hesabına yeni bir şifre belirlemek için bağlantıyı aç.',
    expiry: '30 dakika',
  });
}

async function sendMemberEmail(req, address, page, token, { subject, intro, expiry }) {
  const configuredBase = process.env.PUBLIC_BASE_URL;
  const base = (configuredBase || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
  const link = `${base}${page}#${token}`;
  const message = {
    to: address,
    subject,
    text: `${intro}\n\n${link}\n\nBağlantı ${expiry} geçerlidir. Bu işlemi sen başlatmadıysan e-postayı yok sayabilirsin.`,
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
