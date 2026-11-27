import { query } from '../config/db.js';

const FALLBACK_TEAM = [
  {
    id: 1,
    full_name: 'Dr. Öğr. Üyesi Danışman Hoca',
    role: 'Akademik Danışman',
    committee_code: null,
    term: '2025-2026',
    department: 'Mühendislik ve Mimarlık Fakültesi',
    image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    linkedin_url: 'https://linkedin.com',
    github_url: null,
    email: 'danisman@gop.edu.tr',
    display_order: 1
  },
  {
    id: 2,
    full_name: 'IEEE TOGÜ Yönetim Kurulu Başkanı',
    role: 'Yönetim Kurulu Başkanı (Chair)',
    committee_code: null,
    term: '2025-2026',
    department: 'Bilgisayar Mühendisliği',
    image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    linkedin_url: 'https://linkedin.com',
    github_url: 'https://github.com',
    email: 'baskan@ieeetogu.com',
    display_order: 2
  },
  {
    id: 3,
    full_name: 'Yönetim Kurulu Başkan Yardımcısı',
    role: 'Başkan Yardımcısı (Vice Chair)',
    committee_code: null,
    term: '2025-2026',
    department: 'Elektrik-Elektronik Mühendisliği',
    image_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    linkedin_url: 'https://linkedin.com',
    github_url: 'https://github.com',
    email: 'baskan.yardimcisi@ieeetogu.com',
    display_order: 3
  },
  {
    id: 4,
    full_name: 'Genel Sekreter & Sayman',
    role: 'Genel Sekreter & Finans Sorumlusu',
    committee_code: null,
    term: '2025-2026',
    department: 'Endüstri Mühendisliği',
    image_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    linkedin_url: 'https://linkedin.com',
    github_url: null,
    email: 'sekreter@ieeetogu.com',
    display_order: 4
  }
];

export async function getTeam(req, res) {
  const { term, committee_code } = req.query;

  try {
    let sql = 'SELECT * FROM team_members';
    const params = [];

    if (committee_code) {
      sql += ' WHERE committee_code = $1';
      params.push(committee_code.toUpperCase());
    }

    // Komite liderlik hiyerarşisi: 1. Koordinatör -> 2. Başkan -> 3. Başkan Yrd. -> 4. Diğer
    sql += ` ORDER BY 
      CASE 
        WHEN committee_code IS NOT NULL AND (role ILIKE '%koordinatör%' OR role ILIKE '%coordinator%') THEN 1
        WHEN committee_code IS NOT NULL AND (role ILIKE '%başkan yardımcısı%' OR role ILIKE '%baskan yardimcisi%' OR role ILIKE '%vice%') THEN 3
        WHEN committee_code IS NOT NULL AND (role ILIKE '%başkan%' OR role ILIKE '%baskan%' OR role ILIKE '%chair%' OR role ILIKE '%direktör%' OR role ILIKE '%direktor%') THEN 2
        ELSE 4
      END ASC,
      display_order ASC, 
      id ASC`;
    const result = await query(sql, params);

    if (result.rows && result.rows.length > 0) {
      return res.json({ success: true, data: result.rows });
    }
    return res.json({ success: true, data: FALLBACK_TEAM });
  } catch (error) {
    return res.json({ success: true, data: FALLBACK_TEAM });
  }
}

export async function createTeamMember(req, res) {
  const {
    full_name,
    role,
    committee_code,
    term,
    department,
    image_url,
    linkedin_url,
    github_url,
    email,
    display_order
  } = req.body;

  if (!full_name || !role) {
    return res.status(400).json({ success: false, message: 'Üye adı soyadı ve rolü zorunludur.' });
  }

  try {
    const sql = `
      INSERT INTO team_members (full_name, role, committee_code, term, department, image_url, linkedin_url, github_url, email, display_order)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *
    `;
    const params = [
      full_name.trim(),
      role.trim(),
      committee_code ? committee_code.trim().toUpperCase() : null,
      term || '2025-2026',
      department?.trim() || 'Mühendislik ve Doğa Bilimleri',
      image_url?.trim() || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      linkedin_url?.trim() || null,
      github_url?.trim() || null,
      email?.trim() || null,
      parseInt(display_order, 10) || 50
    ];

    const result = await query(sql, params);
    return res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('[CREATE TEAM MEMBER ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateTeamMember(req, res) {
  const { id } = req.params;
  const {
    full_name,
    role,
    committee_code,
    term,
    department,
    image_url,
    linkedin_url,
    github_url,
    email,
    display_order
  } = req.body;

  if (!full_name || !role) {
    return res.status(400).json({ success: false, message: 'Üye adı soyadı ve rolü zorunludur.' });
  }

  try {
    const sql = `
      UPDATE team_members
      SET full_name = $1,
          role = $2,
          committee_code = $3,
          term = $4,
          department = $5,
          image_url = $6,
          linkedin_url = $7,
          github_url = $8,
          email = $9,
          display_order = $10
      WHERE id = $11
      RETURNING *
    `;
    const params = [
      full_name.trim(),
      role.trim(),
      committee_code ? committee_code.trim().toUpperCase() : null,
      term || '2025-2026',
      department?.trim() || 'Mühendislik ve Doğa Bilimleri',
      image_url?.trim() || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      linkedin_url?.trim() || null,
      github_url?.trim() || null,
      email?.trim() || null,
      parseInt(display_order, 10) || 50,
      id
    ];

    const result = await query(sql, params);
    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Ekip üyesi bulunamadı.' });
    }
    return res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('[UPDATE TEAM MEMBER ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteTeamMember(req, res) {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM team_members WHERE id = $1 RETURNING id', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Ekip üyesi bulunamadı.' });
    }
    return res.json({ success: true, message: 'Ekip üyesi başarıyla silindi.' });
  } catch (error) {
    console.error('[DELETE TEAM MEMBER ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}
