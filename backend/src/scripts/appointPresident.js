import { initializeDatabase, pool, withTransaction } from '../config/db.js';
import { activateMember, logMemberAction } from '../controllers/memberAdminController.js';

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error('Kullanım: npm run appoint-president -- BASKAN_E_POSTASI');
  process.exitCode = 1;
} else {
  try {
    await initializeDatabase();
    await withTransaction(async (client) => {
      await client.query('LOCK TABLE members IN SHARE ROW EXCLUSIVE MODE');
      const { rows: [member] } = await client.query(
        `SELECT id, membership_no, status, email_verified_at, (valid_until >= CURRENT_DATE) AS not_expired
         FROM members WHERE LOWER(email) = $1 FOR UPDATE`, [email]
      );
      if (!member?.email_verified_at || member.status !== 'aktif') {
        throw new Error('Başkan hesabı aktif olmalı ve e-posta adresini doğrulamış olmalı.');
      }
      if (!member.not_expired) await activateMember(client, member, null);
      await client.query("UPDATE members SET is_president = FALSE, permissions = '{}' WHERE is_president AND id <> $1", [member.id]);
      await client.query("UPDATE members SET is_president = TRUE, permissions = '{}' WHERE id = $1", [member.id]);
      await logMemberAction(client, null, member.id, 'appoint_president');
    });
    console.log('Başkan hesabı atandı.');
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}
