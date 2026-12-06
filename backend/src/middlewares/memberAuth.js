import 'dotenv/config';
import { randomBytes } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { query } from '../config/db.js';

const SESSION_COOKIE = 'ieee_session';
const SESSION_AGE_SECONDS = 12 * 60 * 60;
const JWT_SECRET = process.env.JWT_SECRET || randomBytes(32).toString('hex');
const SESSION_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/api',
};

export const PERMISSIONS = ['review_members', 'assign_positions', 'manage_content'];

export function setMemberSession(res, id, version = 0) {
  const token = jwt.sign({ sub: String(id), version }, JWT_SECRET, { expiresIn: SESSION_AGE_SECONDS });
  res.cookie(SESSION_COOKIE, token, { ...SESSION_OPTIONS, maxAge: SESSION_AGE_SECONDS * 1000 });
}

export function clearMemberSession(req, res) {
  res.clearCookie(SESSION_COOKIE, SESSION_OPTIONS).json({ success: true });
}

export function requireMemberAuth(req, res, next) {
  return loadMemberSession(req, res, next, true);
}

export function optionalMemberAuth(req, res, next) {
  return loadMemberSession(req, res, next, false);
}

async function loadMemberSession(req, res, next, required) {
  res.set('Cache-Control', 'no-store');
  const token = req.headers.cookie?.split(';').map(cookie => cookie.trim())
    .find(cookie => cookie.startsWith(SESSION_COOKIE + '='))?.slice(SESSION_COOKIE.length + 1);

  let id;
  let version;
  try {
    const session = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
    id = Number(session.sub);
    version = session.version ?? 0;
    if (!Number.isSafeInteger(id) || id < 1) throw new Error('Invalid subject');
  } catch {
    if (!required) return next();
    return res.status(401).json({ success: false, message: 'Lütfen üye girişi yapınız.' });
  }

  try {
    const { rows: [member] } = await query(
      `SELECT id, status, is_president, permissions, email_verified_at, session_version,
              (valid_until >= CURRENT_DATE) AS not_expired
       FROM members WHERE id = $1`, [id]
    );
    if (!member || member.session_version !== version) {
      res.clearCookie(SESSION_COOKIE, SESSION_OPTIONS);
      if (!required) return next();
      return res.status(401).json({ success: false, message: 'Üye oturumu bulunamadı.' });
    }
    req.member = member;
    return next();
  } catch (err) {
    return next(err);
  }
}

export function memberAccess(member) {
  const active = member.status === 'aktif' && member.not_expired === true;
  return {
    is_president: active && member.is_president,
    permissions: active ? (member.is_president ? PERMISSIONS : member.permissions) : [],
  };
}

export function requirePermissions(...permissions) {
  return (req, res, next) => {
    const access = memberAccess(req.member);
    if (access.is_president || permissions.some(permission => access.permissions.includes(permission))) return next();
    return res.status(403).json({ success: false, message: 'Bu işlem için yönetim yetkiniz yok.' });
  };
}
