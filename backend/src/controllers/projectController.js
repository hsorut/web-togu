import { query } from '../config/db.js';

const FALLBACK_PROJECTS = [
  {
    id: 1,
    committee_code: 'RAS',
    title: 'TOGÜ-Alpagan Otonom İHA Takımı',
    summary: 'TEKNOFEST Savaşan İHA kategorisinde yarışan, yapay zeka tabanlı hedef takip ve otonom kilitlenme sistemine sahip hava aracı projesi.',
    tech_stack: 'ROS2, Python, OpenCV, Pixhawk, Carbon Fiber',
    achievement: 'TEKNOFEST Finalisti & Başarı Belgesi',
    status: 'Devam Ediyor',
    image_url: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&q=80'
  },
  {
    id: 2,
    committee_code: 'CS',
    title: 'IEEE TOGÜ Akıllı Kampüs Platformu',
    summary: 'Kampüs içi etkinlik bildirimleri, kulüp yoklama takip sistemi ve komite görev dağılımı sağlayan web ve mobil platform.',
    tech_stack: 'React, Node.js, PostgreSQL, Docker',
    achievement: 'Açık Kaynak Üniversite Projesi',
    status: 'Devam Ediyor',
    image_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80'
  },
  {
    id: 3,
    committee_code: 'EMBS',
    title: 'Biyo-Telemetrik Hasta Takip Sistemi',
    summary: 'Nabız, SpO2 ve vücut sıcaklığı verilerini gerçek zamanlı olarak doktor paneline aktaran IoT destekli taşınabilir medikal cihaz.',
    tech_stack: 'ESP32, Biyosensörler, MQTT, Flutter',
    achievement: 'Biyomedikal Proje Yarışması 3.lük',
    status: 'Tamamlandı',
    image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80'
  },
  {
    id: 4,
    committee_code: 'PES',
    title: 'Güneş Takip Eden Akıllı Fotovoltaik Panel',
    summary: 'Maksimum güneş verimliliği için çift eksenli güneşi izleyen ve mikroişlemci kontrollü MPPT algoritması barındıran temiz enerji prototipi.',
    tech_stack: 'Arduino, LDR Sensörler, Servo Motorlar, PV Hücreler',
    achievement: 'Yenilenebilir Enerji Proje Teşviki',
    status: 'Devam Ediyor',
    image_url: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?w=800&q=80'
  }
];

export async function getProjects(req, res) {
  const { committee } = req.query;

  try {
    let sql = 'SELECT * FROM projects WHERE 1=1';
    const params = [];

    if (committee && committee !== 'all') {
      params.push(committee.toUpperCase());
      sql += ` AND UPPER(committee_code) = $${params.length}`;
    }

    sql += ' ORDER BY id DESC';

    const result = await query(sql, params);
    if (result.rows && result.rows.length > 0) {
      return res.json({ success: true, data: result.rows });
    }

    let filtered = [...FALLBACK_PROJECTS];
    if (committee && committee !== 'all') {
      filtered = filtered.filter(p => p.committee_code.toUpperCase() === committee.toUpperCase());
    }
    return res.json({ success: true, data: filtered });
  } catch (error) {
    let filtered = [...FALLBACK_PROJECTS];
    if (committee && committee !== 'all') {
      filtered = filtered.filter(p => p.committee_code.toUpperCase() === committee.toUpperCase());
    }
    return res.json({ success: true, data: filtered });
  }
}

export async function createProject(req, res) {
  const {
    committee_code,
    title,
    summary,
    tech_stack,
    achievement,
    github_url,
    demo_url,
    status,
    image_url
  } = req.body;

  if (!title || !summary) {
    return res.status(400).json({ success: false, message: 'Proje başlığı ve özeti zorunludur.' });
  }

  try {
    const sql = `
      INSERT INTO projects (committee_code, title, summary, tech_stack, achievement, github_url, demo_url, status, image_url)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `;
    const params = [
      committee_code || 'RAS',
      title.trim(),
      summary.trim(),
      tech_stack?.trim() || 'Python, ROS2, OpenCV',
      achievement?.trim() || null,
      github_url?.trim() || null,
      demo_url?.trim() || null,
      status || 'Devam Ediyor',
      image_url?.trim() || 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&q=80'
    ];

    const result = await query(sql, params);
    return res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('[CREATE PROJECT ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateProject(req, res) {
  const { id } = req.params;
  const {
    committee_code,
    title,
    summary,
    tech_stack,
    achievement,
    github_url,
    demo_url,
    status,
    image_url
  } = req.body;

  try {
    const existing = await query('SELECT * FROM projects WHERE id = $1', [id]);
    if (existing.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Proje bulunamadı.' });
    }
    const current = existing.rows[0];

    const sql = `
      UPDATE projects
      SET committee_code = $1,
          title = $2,
          summary = $3,
          tech_stack = $4,
          achievement = $5,
          github_url = $6,
          demo_url = $7,
          status = $8,
          image_url = $9
      WHERE id = $10
      RETURNING *
    `;
    const params = [
      committee_code || current.committee_code,
      title !== undefined ? title.trim() : current.title,
      summary !== undefined ? summary.trim() : current.summary,
      tech_stack !== undefined ? tech_stack.trim() : current.tech_stack,
      achievement !== undefined ? (achievement ? achievement.trim() : null) : current.achievement,
      github_url !== undefined ? (github_url ? github_url.trim() : null) : current.github_url,
      demo_url !== undefined ? (demo_url ? demo_url.trim() : null) : current.demo_url,
      status || current.status,
      image_url !== undefined ? image_url.trim() : current.image_url,
      id
    ];

    const result = await query(sql, params);
    return res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('[UPDATE PROJECT ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteProject(req, res) {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM projects WHERE id = $1 RETURNING id', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Proje bulunamadı.' });
    }
    return res.json({ success: true, message: 'Proje başarıyla silindi.' });
  } catch (error) {
    console.error('[DELETE PROJECT ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}
