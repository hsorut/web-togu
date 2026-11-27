import { query } from '../config/db.js';

const FALLBACK_EVENTS = [
  {
    id: 1,
    committee_code: 'CS',
    title: 'TOGÜ Datathon & Yapay Zeka Kampı 2026',
    description: '48 saat sürecek büyük veri analizi, makine öğrenmesi modelleri geliştirme ve ödüllü hackathon yarışması.',
    date_time: '2026-11-15T10:00:00Z',
    location: 'TOGÜ Mühendislik Fakültesi Konferans Salonu',
    category: 'Datathon & Hackathon',
    registration_url: '#basvuru',
    image_url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
    is_featured: true,
    status: 'active'
  },
  {
    id: 2,
    committee_code: 'RAS',
    title: 'TEKNOFEST 2027 Otonom Sistemler & İHA Çalıştayı',
    description: 'İnsansız hava araçları aviyonik sistemleri, görüntü işleme ve yarışma takımları oryantasyon eğitimi.',
    date_time: '2026-11-22T14:00:00Z',
    location: 'Mühendislik Fakültesi RAS Ar-Ge Atölyesi',
    category: 'Teknik Atölye',
    registration_url: '#basvuru',
    image_url: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&q=80',
    is_featured: true,
    status: 'active'
  },
  {
    id: 3,
    committee_code: 'ENTR',
    title: 'TOGÜ Ideathon: Fikirden Girişime',
    description: 'İİBF ve IEEE ortaklığıyla düzenlenecek 2 günlük iş modeli geliştirme, pazar analizi ve yatırımcı jürisi.',
    date_time: '2026-12-05T09:30:00Z',
    location: 'TOGÜ Merkezi Yemekhane Kongre Merkezi',
    category: 'Girişimcilik Ideathonu',
    registration_url: '#basvuru',
    image_url: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
    is_featured: true,
    status: 'active'
  },
  {
    id: 4,
    committee_code: 'PES',
    title: 'Yenilenebilir Enerji ve HES Santrali Teknik Gezisi',
    description: 'Tokat bölgesindeki modern hidroelektrik ve rüzgar santrallerine uzman mühendisler eşliğinde saha inceleme gezisi.',
    date_time: '2026-12-18T08:30:00Z',
    location: 'Taşlıçiftlik Kampüsü Otobüs Kalkış Noktası',
    category: 'Teknik Gezi',
    registration_url: '#basvuru',
    image_url: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80',
    is_featured: false,
    status: 'active'
  }
];

export async function getEvents(req, res) {
  const { committee, featured, status } = req.query;

  try {
    let sql = 'SELECT * FROM events WHERE 1=1';
    const params = [];

    if (committee && committee !== 'all') {
      params.push(committee.toUpperCase());
      sql += ` AND UPPER(committee_code) = $${params.length}`;
    }

    if (featured === 'true') {
      sql += ' AND is_featured = TRUE';
    }

    if (status) {
      params.push(status);
      sql += ` AND status = $${params.length}`;
    }

    sql += ' ORDER BY date_time ASC';

    const result = await query(sql, params);
    if (result.rows && result.rows.length > 0) {
      return res.json({ success: true, data: result.rows });
    }
    
    // Filter fallback if query empty or failed
    let filtered = [...FALLBACK_EVENTS];
    if (committee && committee !== 'all') {
      filtered = filtered.filter(e => e.committee_code.toUpperCase() === committee.toUpperCase());
    }
    return res.json({ success: true, data: filtered });
  } catch (error) {
    console.warn('[FALLBACK TRIGGERED] Serving cached events:', error.message);
    let filtered = [...FALLBACK_EVENTS];
    if (committee && committee !== 'all') {
      filtered = filtered.filter(e => e.committee_code.toUpperCase() === committee.toUpperCase());
    }
    return res.json({ success: true, data: filtered });
  }
}

export async function createEvent(req, res) {
  const {
    committee_code,
    title,
    description,
    date_time,
    location,
    category,
    registration_url,
    image_url,
    is_featured,
    status
  } = req.body;

  if (!title || !description) {
    return res.status(400).json({ success: false, message: 'Etkinlik başlığı ve açıklaması zorunludur.' });
  }

  try {
    const sql = `
      INSERT INTO events (committee_code, title, description, date_time, location, category, registration_url, image_url, is_featured, status)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
      RETURNING *
    `;
    const params = [
      committee_code || 'CS',
      title.trim(),
      description.trim(),
      date_time || new Date().toISOString(),
      location?.trim() || 'TOGÜ Mühendislik Fakültesi Konferans Salonu',
      category?.trim() || 'Atölye',
      registration_url?.trim() || 'https://kulup.gop.edu.tr/',
      image_url?.trim() || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
      Boolean(is_featured),
      status || 'active'
    ];

    const result = await query(sql, params);
    return res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('[CREATE EVENT ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateEvent(req, res) {
  const { id } = req.params;
  const {
    committee_code,
    title,
    description,
    date_time,
    location,
    category,
    registration_url,
    image_url,
    is_featured,
    status
  } = req.body;

  try {
    const existing = await query('SELECT * FROM events WHERE id = $1', [id]);
    if (existing.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Etkinlik bulunamadı.' });
    }
    const current = existing.rows[0];

    const sql = `
      UPDATE events
      SET committee_code = $1,
          title = $2,
          description = $3,
          date_time = $4,
          location = $5,
          category = $6,
          registration_url = $7,
          image_url = $8,
          is_featured = $9,
          status = $10
      WHERE id = $11
      RETURNING *
    `;
    const params = [
      committee_code || current.committee_code,
      title !== undefined ? title.trim() : current.title,
      description !== undefined ? description.trim() : current.description,
      date_time || current.date_time,
      location !== undefined ? location.trim() : current.location,
      category !== undefined ? category.trim() : current.category,
      registration_url !== undefined ? registration_url.trim() : current.registration_url,
      image_url !== undefined ? image_url.trim() : current.image_url,
      is_featured !== undefined ? Boolean(is_featured) : current.is_featured,
      status || current.status,
      id
    ];

    const result = await query(sql, params);
    return res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('[UPDATE EVENT ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteEvent(req, res) {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM events WHERE id = $1 RETURNING id', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Etkinlik bulunamadı.' });
    }
    return res.json({ success: true, message: 'Etkinlik başarıyla silindi.' });
  } catch (error) {
    console.error('[DELETE EVENT ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}
