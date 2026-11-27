import { query } from '../config/db.js';

// Static fallback in case database connection is pending
export const FALLBACK_COMMITTEES = [
  {
    code: 'CS',
    name: 'Computer Society',
    short_desc: 'Yazılım, yapay zeka, siber güvenlik, veri ve Datathon organizasyonları.',
    full_desc: 'Bilgisayar bilimleri ve yazılım mühendisliği alanında öğrencilere sektörel deneyim, hackathon tecrübesi ve teknik donanım kazandırmayı amaçlayan küresel IEEE topluluğudur.',
    focus_areas: 'Yapay Zeka, Siber Güvenlik, Web & Mobil Geliştirme, Datathon, Algoritma Kampı',
    color_hex: '#00843D',
    icon_name: 'Cpu',
    leader_name: 'CS Komite Liderliği',
    leader_title: 'Komite Başkanı',
    leader_image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    contact_email: 'cs@ieeetogu.com',
    instagram_handle: '@ieeetogu.cs'
  },
  {
    code: 'PES',
    name: 'Power & Energy Society',
    short_desc: 'Güç sistemleri, enerji, yenilenebilir enerjiler — Elektrik-Elektroniğin kalbi.',
    full_desc: 'Geleceğin temiz enerji teknolojileri, yüksek gerilim sistemleri, akıllı şebekeler ve santral teknik gezileri ile mühendis adaylarını enerji sektörünün liderleri ile buluşturur.',
    focus_areas: 'Yenilenebilir Enerji, Akıllı Şebekeler, Güç Elektroniği, Teknik Geziler, Enerji Zirvesi',
    color_hex: '#00629B',
    icon_name: 'Zap',
    leader_name: 'PES Komite Liderliği',
    leader_title: 'Komite Başkanı',
    leader_image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    contact_email: 'pes@ieeetogu.com',
    instagram_handle: '@ieeetogu.pes'
  },
  {
    code: 'RAS',
    name: 'Robotics & Automation Society',
    short_desc: 'Robotik, otomasyon, İHA — TOGÜ TEKNOFEST ve yarışma takımlarının çatısı.',
    full_desc: 'Mekanik, elektronik ve gömülü yazılım disiplinlerini bir araya getirerek otonom sistemler, insansız hava araçları ve endüstriyel robotik alanlarında yarışma takımları yetiştirir.',
    focus_areas: 'Otonom Robotik, İHA / SİHA, Gömülü Sistemler, TEKNOFEST, ROS & PLC',
    color_hex: '#7A00DF',
    icon_name: 'Bot',
    leader_name: 'RAS Komite Liderliği',
    leader_title: 'Komite Başkanı',
    leader_image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
    contact_email: 'ras@ieeetogu.com',
    instagram_handle: '@ieeetogu.ras'
  },
  {
    code: 'ComSoc',
    name: 'Communications Society',
    short_desc: 'Haberleşme, RF teknolojileri, 5G ve yeni nesil ağ sistemleri.',
    full_desc: 'Kablosuz iletişim, uydu haberleşmesi, fiber altyapılar ve nesnelerin interneti (IoT) üzerine odaklanarak telekomünikasyon sektörüne nitelikli mühendisler hazırlar.',
    focus_areas: '5G / 6G Ağları, RF & Mikrodalga, IoT Haberleşmesi, Siber Ağ Güvenliği, Telekom Zirvesi',
    color_hex: '#00A3E0',
    icon_name: 'Radio',
    leader_name: 'ComSoc Komite Liderliği',
    leader_title: 'Komite Başkanı',
    leader_image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80',
    contact_email: 'comsoc@ieeetogu.com',
    instagram_handle: '@ieeetogu.comsoc'
  },
  {
    code: 'EMBS',
    name: 'Engineering in Medicine & Biology',
    short_desc: 'Biyomedikal mühendisliği, yapay organlar ve sağlık teknolojileri.',
    full_desc: 'Mühendislik prensiplerini tıp ve biyoloji ile birleştirerek biyomedikal cihazlar, biyosensörler ve sağlıkta yapay zeka alanında disiplinlerarası Ar-Ge çalışmalarına öncülük eder.',
    focus_areas: 'Biyomedikal Cihazlar, Sağlıkta AI, Nöromühendislik, Biyo-sensörler, Medikal Zirve',
    color_hex: '#E03C31',
    icon_name: 'Activity',
    leader_name: 'EMBS Komite Liderliği',
    leader_title: 'Komite Başkanı',
    leader_image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    contact_email: 'embs@ieeetogu.com',
    instagram_handle: '@ieeetogu.embs'
  },
  {
    code: 'WIE',
    name: 'Women in Engineering',
    short_desc: 'Kadın mühendis görünürlüğü, mentorluk ve fırsat eşitliği.',
    full_desc: 'Mühendislik ve bilim alanında kadınların varlığını güçlendiren, kız öğrencilere mentorluk desteği sağlayan ve ilham veren kadın liderlerle buluşmalar düzenleyen küresel ağdır.',
    focus_areas: 'Mentorluk Programları, İlham Veren Kadınlar Zirvesi, STEM Eğitimi, Kariyer Sohbetleri',
    color_hex: '#8A1B61',
    icon_name: 'Sparkles',
    leader_name: 'WIE Komite Liderliği',
    leader_title: 'Komite Başkanı',
    leader_image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    contact_email: 'wie@ieeetogu.com',
    instagram_handle: '@ieeetogu.wie'
  },
  {
    code: 'ENTR',
    name: 'Girişimcilik Topluluğu',
    short_desc: 'Girişimcilik, iş modeli, startup kültürü · Ideathon (İİBF ortaklığı ile).',
    full_desc: 'Teknik fikirleri ticari değere ve startupa dönüştüren, iş modelleri, yatırımcı sunumları ve İktisadi ve İdari Bilimler Fakültesi ortaklığıyla Ideathonlar düzenleyen dinamik komitedir.',
    focus_areas: 'Startup Hızlandırma, Ideathon, Yatırımcı Sunumları, İş Modeli Kanvası, Finans & Pitching',
    color_hex: '#FF6900',
    icon_name: 'Rocket',
    leader_name: 'ENTR Komite Liderliği',
    leader_title: 'Komite Başkanı',
    leader_image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    contact_email: 'entr@ieeetogu.com',
    instagram_handle: '@ieeetogu.entr'
  },
  {
    code: 'TT',
    name: 'Tanıtım & Tasarım (Kreatif & PR)',
    short_desc: 'Sosyal medya, afiş, kreatif içerik ve medya prodüksiyonu — Kolun vitrini.',
    full_desc: 'IEEE TOGÜ kimliğini, etkinlik afişlerini, video prodüksiyonlarını ve sosyal medya yönetimini üstlenen, kulübün tüm dünyaya açılan kreatif ve kurumsal yüzüdür.',
    focus_areas: 'Grafik Tasarım, Video Prodüksiyon, UI/UX, Sosyal Medya Stratejisi, Marka Yönetimi',
    color_hex: '#00B5B8',
    icon_name: 'Palette',
    leader_name: 'Tanıtım & Tasarım Liderliği',
    leader_title: 'Kreatif Direktör',
    leader_image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    contact_email: 'tasarim@ieeetogu.com',
    instagram_handle: '@ieeetogu.medya'
  }
];

export async function getCommittees(req, res, next) {
  try {
    const result = await query(`
      SELECT c.*, 
        (SELECT COUNT(*) FROM events e WHERE e.committee_code = c.code AND e.status = 'active') as active_events_count,
        (SELECT COUNT(*) FROM projects p WHERE p.committee_code = c.code) as projects_count
      FROM committees c
      ORDER BY c.id ASC
    `);
    
    if (result.rows && result.rows.length > 0) {
      return res.json({ success: true, data: result.rows });
    }
    return res.json({ success: true, data: FALLBACK_COMMITTEES });
  } catch (error) {
    console.warn('[FALLBACK TRIGGERED] Serving cached committees:', error.message);
    return res.json({ success: true, data: FALLBACK_COMMITTEES });
  }
}

export async function getCommitteeByCode(req, res, next) {
  const { code } = req.params;
  const upperCode = code.toUpperCase();

  try {
    const committeeRes = await query('SELECT * FROM committees WHERE UPPER(code) = $1', [upperCode]);
    const eventsRes = await query('SELECT * FROM events WHERE UPPER(committee_code) = $1 ORDER BY date_time ASC', [upperCode]);
    const projectsRes = await query('SELECT * FROM projects WHERE UPPER(committee_code) = $1', [upperCode]);

    let committee = committeeRes.rows[0];
    if (!committee) {
      committee = FALLBACK_COMMITTEES.find(c => c.code.toUpperCase() === upperCode);
    }

    if (!committee) {
      return res.status(404).json({ success: false, message: 'Komite bulunamadı.' });
    }

    return res.json({
      success: true,
      data: {
        ...committee,
        events: eventsRes.rows || [],
        projects: projectsRes.rows || []
      }
    });
  } catch (error) {
    const committee = FALLBACK_COMMITTEES.find(c => c.code.toUpperCase() === upperCode);
    if (!committee) {
      return res.status(404).json({ success: false, message: 'Komite bulunamadı.' });
    }
    return res.json({
      success: true,
      data: {
        ...committee,
        events: [],
        projects: []
      }
    });
  }
}

export async function updateCommittee(req, res) {
  const { code } = req.params;
  const upperCode = code.toUpperCase();
  const {
    name,
    short_desc,
    full_desc,
    tagline,
    about_text,
    focus_areas,
    color_hex,
    contact_email,
    instagram_handle
  } = req.body;

  const resolvedShortDesc = short_desc || tagline;
  const resolvedFullDesc = full_desc || about_text;

  try {
    const sql = `
      UPDATE committees
      SET name = COALESCE($1, name),
          short_desc = COALESCE($2, short_desc),
          full_desc = COALESCE($3, full_desc),
          focus_areas = COALESCE($4, focus_areas),
          color_hex = COALESCE($5, color_hex),
          contact_email = COALESCE($6, contact_email),
          instagram_handle = COALESCE($7, instagram_handle)
      WHERE UPPER(code) = $8
      RETURNING *
    `;
    const params = [
      name ? name.trim() : null,
      resolvedShortDesc ? resolvedShortDesc.trim() : null,
      resolvedFullDesc ? resolvedFullDesc.trim() : null,
      focus_areas ? focus_areas.trim() : null,
      color_hex ? color_hex.trim() : null,
      contact_email ? contact_email.trim() : null,
      instagram_handle ? instagram_handle.trim() : null,
      upperCode
    ];

    const result = await query(sql, params);
    if (result.rowCount === 0) {
      return res.status(404).json({ success: false, message: 'Komite bulunamadı.' });
    }
    return res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('[UPDATE COMMITTEE ERROR]', error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}
