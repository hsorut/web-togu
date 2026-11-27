import { query } from '../config/db.js';

const FALLBACK_SLIDES = [
  {
    id: 1,
    type: 'overlay_banner',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=85',
    title: "Tokat Gaziosmanpaşa Üniversitesi'nin En Aktif ve En Büyük Kulübüne Üye Olmak İster Misin?",
    subtitle: "Notların her şey olmadığını biliyoruz. 8 aktif komitemiz, TEKNOFEST takımlarımız ve uluslararası IEEE ailesiyle geleceğini şekillendir!",
    badge: "2025 - 2026 DÖNEMİ KAYITLARI AÇIK",
    button_text: "Aramıza Katıl",
    button_action: 'apply',
    link: null,
    display_order: 1
  },
  {
    id: 2,
    type: 'poster',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1920&q=85',
    title: "TOGÜ Datathon & Yapay Zeka Kampı 2026",
    subtitle: "CS Komitesi Öncülüğünde 48 Saatlik Büyük Veri ve Makine Öğrenmesi Maratonu",
    badge: "CS KOMİTESİ ETKİNLİĞİ",
    button_text: "İncele",
    button_action: 'link',
    link: "/komiteler/cs",
    display_order: 2
  },
  {
    id: 3,
    type: 'poster',
    image: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1920&q=85',
    title: "TEKNOFEST 2027 Alpagan Otonom İHA ve Robotik Çalıştayı",
    subtitle: "Mühendislik Fakültesi Ar-Ge Laboratuvarlarında Yarışma Takımları Hazırlığı",
    badge: "RAS & TEKNOFEST TAKIMI",
    button_text: "İncele",
    button_action: 'link',
    link: "/komiteler/ras",
    display_order: 3
  },
  {
    id: 4,
    type: 'poster',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1920&q=85',
    title: "Yenilenebilir Enerji ve Akıllı Şebekeler Zirvesi",
    subtitle: "Tokat Gaziosmanpaşa Üniversitesi Kongre Merkezi · PES Komitesi",
    badge: "PES ENERJİ ZİRVESİ",
    button_text: "İncele",
    button_action: 'link',
    link: "/komiteler/pes",
    display_order: 4
  }
];

export async function getSlides(req, res) {
  try {
    const result = await query('SELECT * FROM slides ORDER BY display_order ASC, id ASC');
    if (result.rows && result.rows.length > 0) {
      return res.json({ success: true, data: result.rows });
    }
    return res.json({ success: true, data: FALLBACK_SLIDES });
  } catch (error) {
    return res.json({ success: true, data: FALLBACK_SLIDES });
  }
}

export async function createSlide(req, res) {
  const {
    type,
    image,
    title,
    subtitle,
    badge,
    button_text,
    button_action,
    link,
    display_order
  } = req.body;

  if (!title || !image) {
    return res.status(400).json({ success: false, message: 'Manşet başlığı ve görsel URL zorunludur.' });
  }

  try {
    const sql = `
      INSERT INTO slides (type, image, title, subtitle, badge, button_text, button_action, link, display_order)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `;
    const params = [
      type || 'overlay_banner',
      image.trim(),
      title.trim(),
      subtitle?.trim() || null,
      badge?.trim() || null,
      button_text?.trim() || 'Aramıza Katıl',
      button_action || 'apply',
      link?.trim() || null,
      parseInt(display_order, 10) || 10
    ];

    const result = await query(sql, params);
    return res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('[CREATE SLIDE ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateSlide(req, res) {
  const { id } = req.params;
  const {
    type,
    image,
    title,
    subtitle,
    badge,
    button_text,
    button_action,
    link,
    display_order
  } = req.body;

  try {
    const existing = await query('SELECT * FROM slides WHERE id = $1', [id]);
    if (existing.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Manşet slide bulunamadı.' });
    }
    const current = existing.rows[0];

    const sql = `
      UPDATE slides
      SET type = $1,
          image = $2,
          title = $3,
          subtitle = $4,
          badge = $5,
          button_text = $6,
          button_action = $7,
          link = $8,
          display_order = $9
      WHERE id = $10
      RETURNING *
    `;
    const params = [
      type || current.type,
      image !== undefined ? image.trim() : current.image,
      title !== undefined ? title.trim() : current.title,
      subtitle !== undefined ? (subtitle ? subtitle.trim() : null) : current.subtitle,
      badge !== undefined ? (badge ? badge.trim() : null) : current.badge,
      button_text !== undefined ? (button_text ? button_text.trim() : 'Aramıza Katıl') : current.button_text,
      button_action || current.button_action,
      link !== undefined ? (link ? link.trim() : null) : current.link,
      display_order !== undefined ? parseInt(display_order, 10) : current.display_order,
      id
    ];

    const result = await query(sql, params);
    return res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('[UPDATE SLIDE ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteSlide(req, res) {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM slides WHERE id = $1 RETURNING id', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Manşet slide bulunamadı.' });
    }
    return res.json({ success: true, message: 'Manşet slide başarıyla silindi.' });
  } catch (error) {
    console.error('[DELETE SLIDE ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}
