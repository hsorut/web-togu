import { query, withTransaction } from '../config/db.js';
import { PERMISSIONS, memberAccess } from '../middlewares/memberAuth.js';

const MEMBERSHIP_STATUSES = ['beklemede', 'aktif', 'reddedildi', 'pasif'];
const TITLES = ['Üye', 'Koordinatör', 'Başkan', 'Başkan Yardımcısı', 'Danışman', 'Genel Sekreter', 'Sayman'];

export async function logMemberAction(client, actorId, targetId, action) {
  await client.query(
    'INSERT INTO member_management_log (actor_id, target_id, action) VALUES ($1,$2,$3)',
    [actorId, targetId, action]
  );
}

export async function activateMember(client, member, actorName) {
  const today = new Date();
  const year = today.getFullYear();
  const termStart = today.getMonth() >= 8 ? year : year - 1;
  let number = member.membership_no;
  if (!number) {
    const prefix = `IEEE-TOGU-${year}-`;
    const { rows: [counter] } = await client.query(
      `INSERT INTO membership_counters (year, last_number)
       SELECT $1, COALESCE(MAX(split_part(membership_no, '-', 4)::bigint), 0) + 1
       FROM members WHERE membership_no ~ $2
       ON CONFLICT (year) DO UPDATE
       SET last_number = GREATEST(membership_counters.last_number + 1, EXCLUDED.last_number)
       RETURNING last_number`, [year, `^${prefix}[0-9]+$`]
    );
    number = prefix + String(counter.last_number).padStart(4, '0');
  }
  await client.query(
    `UPDATE members SET status = 'aktif', membership_no = $1, approved_by = $2, approved_at = CURRENT_TIMESTAMP,
      valid_until = CURRENT_DATE + INTERVAL '1 year', verification_token = gen_random_uuid(), reject_reason = NULL,
      term = $4 WHERE id = $3`, [number, actorName, member.id, `${termStart}-${termStart + 1}`]
  );
}

export async function listMembers(req, res) {
  const filter = MEMBERSHIP_STATUSES.includes(req.query.status) ? req.query.status : null;
  const access = memberAccess(req.member);
  const canReview = access.permissions.includes('review_members');
  try {
    const { rows } = await query(
      `SELECT m.id, m.full_name, m.email, m.status, m.membership_no, m.is_president, m.is_board, m.is_administrative_board,
              m.ieee_official_no, (m.valid_until >= CURRENT_DATE) AS not_expired,
              CASE WHEN $2 THEN m.student_no END AS student_no,
              CASE WHEN $2 THEN m.motivation END AS motivation,
              CASE WHEN $3 THEN m.permissions END AS permissions,
              COALESCE((SELECT json_agg(json_build_object('committee_code', mc.committee_code, 'title', mc.title)
                                        ORDER BY mc.id)
                        FROM member_committees mc WHERE mc.member_id = m.id), '[]'::json) AS committees
       FROM members m WHERE ($1::text IS NULL OR m.status = $1) ORDER BY m.created_at DESC, m.id DESC`,
      [filter, canReview, access.is_president]
    );
    return res.json({ success: true, data: rows });
  } catch (err) {
    console.error('[listMembers]', err.code);
    return res.status(500).json({ success: false, message: 'Üyeler yüklenemedi.' });
  }
}

async function changeMember(req, res, action, operation) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return res.status(404).json({ success: false, message: 'Üye bulunamadı.' });
  }
  try {
    const result = await withTransaction(async (client) => {
      const { rows: [member] } = await client.query(
        `SELECT id, status, is_president, is_administrative_board, membership_no, email_verified_at,
                (valid_until >= CURRENT_DATE) AS not_expired
         FROM members WHERE id = $1 FOR UPDATE`, [id]
      );
      if (!member) return { status: 404, message: 'Üye bulunamadı.' };
      const result = await operation(client, member);
      if (!result.status && result.changed !== false) await logMemberAction(client, req.member.id, id, action);
      return result;
    });
    return res.status(result.status || 200).json({ success: !result.status, message: result.message });
  } catch (err) {
    if (err.code === '23503') {
      return res.status(400).json({ success: false, message: 'Komite seçiminizi kontrol ediniz.' });
    }
    console.error('[changeMember]', action, err.code);
    return res.status(500).json({ success: false, message: 'İşlem kaydedilemedi.' });
  }
}

export function approveMember(req, res) {
  return changeMember(req, res, 'approve_member', async (client, member) => {
    if (member.is_president) return { status: 403, message: 'Bu işlem başkan hesabında kullanılamaz.' };
    if (!member.email_verified_at && !member.membership_no) {
      return { status: 409, message: 'Üye önce kişisel e-posta adresini doğrulamalı.' };
    }
    if (member.status === 'aktif' && member.not_expired) return { message: 'Üye zaten aktif.', changed: false };
    const { rows: [actor] } = await client.query('SELECT full_name FROM members WHERE id = $1', [req.member.id]);
    await activateMember(client, member, actor.full_name);
    return { message: 'Üyelik onaylandı. Kart doğrulamaya açıldı.' };
  });
}

export function rejectMember(req, res) {
  return changeMember(req, res, 'reject_member', async (client, member) => {
    if (member.status !== 'beklemede' || member.is_president) {
      return { status: 409, message: 'Yalnızca bekleyen başvurular reddedilebilir.' };
    }
    const reason = typeof req.body.reason === 'string' ? req.body.reason.trim().slice(0, 1000) : null;
    await client.query("UPDATE members SET status = 'reddedildi', reject_reason = $1 WHERE id = $2", [reason, member.id]);
    return { message: 'Başvuru reddedildi.' };
  });
}

export function deactivateMember(req, res) {
  return changeMember(req, res, 'deactivate_member', async (client, member) => {
    if (member.is_president || member.status !== 'aktif') {
      return { status: 409, message: 'Bu üyelik pasife alınamaz.' };
    }
    await client.query(
      "UPDATE members SET status = 'pasif', verification_token = NULL, permissions = '{}' WHERE id = $1", [member.id]
    );
    return { message: 'Üyelik pasife alındı. Kart ve yönetim yetkileri kapatıldı.' };
  });
}

export function updateMember(req, res) {
  const { ieee_official_no, is_board, committees } = req.body;
  if (typeof ieee_official_no !== 'string' || ieee_official_no.trim().length > 50 ||
      typeof is_board !== 'boolean' || !Array.isArray(committees) || committees.length > 20 ||
      committees.some(item => typeof item?.committee_code !== 'string' || !TITLES.includes(item.title)) ||
      new Set(committees.map(item => item.committee_code)).size !== committees.length) {
    return res.status(400).json({ success: false, message: 'Komite ve görev bilgilerini kontrol ediniz.' });
  }
  return changeMember(req, res, 'assign_positions', async (client, member) => {
    if (member.status !== 'aktif' || !member.not_expired) return { status: 409, message: 'Görev atamak için üyenin aktif olması gerekir.' };
    if (!member.is_administrative_board && !member.is_president) {
      return { status: 409, message: 'Komite görevleri yalnızca İdari Kurul üyelerine atanabilir.' };
    }
    if (!req.member.is_president && (member.is_president || member.id === req.member.id)) {
      return { status: 403, message: 'Bu hesabın görevlerini yalnızca başkan düzenleyebilir.' };
    }
    if (req.member.is_president) {
      await client.query('UPDATE members SET ieee_official_no = $1, is_board = $2 WHERE id = $3', [
        ieee_official_no.trim() || null, is_board, member.id
      ]);
    }
    await client.query('DELETE FROM member_committees WHERE member_id = $1', [member.id]);
    for (const { committee_code, title } of committees) {
      await client.query(
        'INSERT INTO member_committees (member_id, committee_code, title) VALUES ($1,$2,$3)',
        [member.id, committee_code, title]
      );
    }
    return { message: 'Komite ve görev bilgileri kaydedildi.' };
  });
}

export function updateAdministrativeBoard(req, res) {
  const { included } = req.body;
  if (typeof included !== 'boolean') {
    return res.status(400).json({ success: false, message: 'İdari Kurul durumu geçersiz.' });
  }
  return changeMember(req, res, included ? 'add_to_board' : 'remove_from_board', async (client, member) => {
    if (member.is_president || (included && (member.status !== 'aktif' || !member.not_expired))) {
      return { status: 409, message: 'Bu hesabın İdari Kurul kaydı değiştirilemez.' };
    }
    await client.query('UPDATE members SET is_administrative_board = $1 WHERE id = $2', [included, member.id]);
    if (!included) await client.query("UPDATE member_committees SET title = 'Üye' WHERE member_id = $1", [member.id]);
    return { message: included ? 'Üye İdari Kurula eklendi.' : 'Üye İdari Kuruldan çıkarıldı ve görevleri kaldırıldı.' };
  });
}

export function updateMemberPermissions(req, res) {
  const { permissions } = req.body;
  if (!Array.isArray(permissions) || permissions.some(permission => !PERMISSIONS.includes(permission))) {
    return res.status(400).json({ success: false, message: 'Yönetim yetkilerini kontrol ediniz.' });
  }
  return changeMember(req, res, 'change_permissions', async (client, member) => {
    if (member.is_president || member.status !== 'aktif' || !member.not_expired) {
      return { status: 409, message: 'Yönetim yetkileri aktif üyelere verilebilir.' };
    }
    await client.query('UPDATE members SET permissions = $1 WHERE id = $2', [[...new Set(permissions)], member.id]);
    return { message: 'Yönetim yetkileri kaydedildi.' };
  });
}

export async function listMemberActions(req, res) {
  try {
    const { rows } = await query(
      `SELECT l.id, l.action, l.created_at, actor.full_name AS actor_name, member.full_name AS target_name
       FROM member_management_log l
       LEFT JOIN members actor ON actor.id = l.actor_id LEFT JOIN members member ON member.id = l.target_id
       ORDER BY l.id DESC LIMIT 30`
    );
    return res.json({ success: true, data: rows });
  } catch (err) {
    console.error('[listMemberActions]', err.code);
    return res.status(500).json({ success: false, message: 'İşlem geçmişi yüklenemedi.' });
  }
}

export function deleteMember(req, res) {
  return changeMember(req, res, 'delete_member', async (client, member) => {
    if (member.is_president) return { status: 409, message: 'Başkan hesabı silinemez.' };
    await client.query('DELETE FROM members WHERE id = $1', [member.id]);
    return { message: 'Üye kaydı silindi.' };
  });
}
