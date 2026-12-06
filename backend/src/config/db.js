import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

// Use PG* variables for the Compose service and DATABASE_URL for hosted PostgreSQL.
const connectionString = process.env.DATABASE_URL ||
  (process.env.PGHOST ? undefined : 'postgresql://ieee_user:ieee_pass@localhost:5432/ieee_togu_db');
const poolConfig = {
  connectionString,
  // One app instance needs few connections: queries are short and password hashing happens outside the pool.
  max: Number(process.env.PG_POOL_MAX) || 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
};

export const pool = new Pool(poolConfig);

// Resilient memory cache fallback if DB is temporarily unreachable in local dev mode
let isDbConnected = false;

pool.on('connect', () => {
  isDbConnected = true;
});

pool.on('error', (err) => {
  console.error('[DATABASE ERROR] Unexpected error on idle client:', err.message);
  isDbConnected = false;
});

// Robust query executor with error safety
export async function query(text, params) {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[SQL Executed] ${text.slice(0, 40)}... (${duration}ms, ${res.rowCount} rows)`);
    }
    return res;
  } catch (error) {
    console.error(`[DATABASE QUERY ERROR] Query: "${text.slice(0, 60)}" - Error:`, error.message);
    throw error;
  }
}

export async function withTransaction(operation) {
  const client = await pool.connect();
  let destroy = false;
  try {
    await client.query('BEGIN');
    const result = await operation(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    try { await client.query('ROLLBACK'); } catch { destroy = true; }
    throw error;
  } finally {
    client.release(destroy);
  }
}

// Initial Database Schema and Seed Data
export async function initializeDatabase() {
  console.log('[DATABASE] Checking and initializing database schema...');

  const schemaQuery = `
    -- Committees Table (CS, PES, RAS, ComSoc, EMBS, WIE, ENTR, Tanıtım & Tasarım)
    CREATE TABLE IF NOT EXISTS committees (
      id SERIAL PRIMARY KEY,
      code VARCHAR(20) UNIQUE NOT NULL,
      name VARCHAR(100) NOT NULL,
      short_desc TEXT NOT NULL,
      full_desc TEXT NOT NULL,
      focus_areas TEXT NOT NULL,
      color_hex VARCHAR(10) DEFAULT '#00629B',
      icon_name VARCHAR(50) NOT NULL,
      leader_name VARCHAR(100),
      leader_title VARCHAR(100),
      leader_image VARCHAR(255),
      contact_email VARCHAR(100),
      instagram_handle VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Events Table
    CREATE TABLE IF NOT EXISTS events (
      id SERIAL PRIMARY KEY,
      committee_code VARCHAR(20) REFERENCES committees(code) ON DELETE SET NULL,
      title VARCHAR(200) NOT NULL,
      description TEXT NOT NULL,
      date_time TIMESTAMP NOT NULL,
      location VARCHAR(200) NOT NULL,
      category VARCHAR(50) DEFAULT 'Atölye',
      registration_url VARCHAR(255),
      image_url VARCHAR(255),
      is_featured BOOLEAN DEFAULT FALSE,
      status VARCHAR(20) DEFAULT 'active', -- active, completed, cancelled
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Team Members Table (Yönetim Kurulu, İdari Kurul, Komite Liderleri)
    CREATE TABLE IF NOT EXISTS team_members (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      role VARCHAR(100) NOT NULL,
      committee_code VARCHAR(20) REFERENCES committees(code) ON DELETE SET NULL,
      term VARCHAR(20) DEFAULT '2025-2026',
      department VARCHAR(100) NOT NULL,
      image_url VARCHAR(255),
      linkedin_url VARCHAR(255),
      github_url VARCHAR(255),
      email VARCHAR(100),
      display_order INT DEFAULT 99,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Projects Table (Teknofest, Ar-Ge, Açık Kaynak)
    CREATE TABLE IF NOT EXISTS projects (
      id SERIAL PRIMARY KEY,
      committee_code VARCHAR(20) REFERENCES committees(code) ON DELETE SET NULL,
      title VARCHAR(200) NOT NULL,
      summary TEXT NOT NULL,
      tech_stack TEXT NOT NULL,
      achievement VARCHAR(200),
      github_url VARCHAR(255),
      demo_url VARCHAR(255),
      status VARCHAR(50) DEFAULT 'Devam Ediyor',
      image_url VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Announcements Table
    CREATE TABLE IF NOT EXISTS announcements (
      id SERIAL PRIMARY KEY,
      title VARCHAR(250) NOT NULL,
      content TEXT NOT NULL,
      category VARCHAR(50) DEFAULT 'Duyuru',
      is_urgent BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Applications / Membership Form Table (Bize Katıl)
    CREATE TABLE IF NOT EXISTS applications (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(100) NOT NULL,
      student_no VARCHAR(50) NOT NULL,
      email VARCHAR(100) NOT NULL,
      phone VARCHAR(30) NOT NULL,
      department VARCHAR(100) NOT NULL,
      class_year VARCHAR(20) NOT NULL,
      primary_committee VARCHAR(20) NOT NULL,
      secondary_committee VARCHAR(20),
      motivation TEXT NOT NULL,
      status VARCHAR(30) DEFAULT 'pending', -- pending, approved, rejected
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Slides Table (Kayan Manşet / Banner)
    CREATE TABLE IF NOT EXISTS slides (
      id SERIAL PRIMARY KEY,
      type VARCHAR(50) DEFAULT 'overlay_banner',
      image VARCHAR(255) NOT NULL,
      title VARCHAR(255) NOT NULL,
      subtitle TEXT,
      badge VARCHAR(100),
      button_text VARCHAR(100) DEFAULT 'Aramıza Katıl',
      button_action VARCHAR(50) DEFAULT 'apply',
      link VARCHAR(255),
      display_order INT DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Members Table (Üye Girişi: kayıt, onay, dijital kart)
    CREATE TABLE IF NOT EXISTS membership_counters (
      year INT PRIMARY KEY,
      last_number BIGINT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS members (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(120) NOT NULL,
      email VARCHAR(150) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      phone VARCHAR(30),
      student_no VARCHAR(50),
      department VARCHAR(120),
      class_year VARCHAR(20),
      image_url TEXT,
      motivation TEXT,
      membership_no VARCHAR(40) UNIQUE,
      ieee_official_no VARCHAR(50),
      status VARCHAR(20) DEFAULT 'beklemede', -- beklemede, aktif, reddedildi, pasif
      is_board BOOLEAN DEFAULT FALSE,
      term VARCHAR(20) DEFAULT '2025-2026',
      kvkk_consent BOOLEAN DEFAULT FALSE,
      kvkk_consent_at TIMESTAMP,
      approved_by VARCHAR(120),
      approved_at TIMESTAMP,
      reject_reason TEXT,
      valid_until DATE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Member <-> Committee (çoklu komite + ünvan: ünvanı sadece YK atar)
    CREATE TABLE IF NOT EXISTS member_committees (
      id SERIAL PRIMARY KEY,
      member_id INT REFERENCES members(id) ON DELETE CASCADE,
      committee_code VARCHAR(20) REFERENCES committees(code) ON DELETE CASCADE,
      title VARCHAR(80) DEFAULT 'Üye', -- Üye, Koordinatör, Başkan, Başkan Yardımcısı, ...
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE (member_id, committee_code)
    );

    ALTER TABLE members ADD COLUMN IF NOT EXISTS is_president BOOLEAN NOT NULL DEFAULT FALSE;
    ALTER TABLE members ADD COLUMN IF NOT EXISTS is_administrative_board BOOLEAN NOT NULL DEFAULT FALSE;
    ALTER TABLE members ADD COLUMN IF NOT EXISTS email_verified_at TIMESTAMPTZ;
    ALTER TABLE members ADD COLUMN IF NOT EXISTS session_version INT NOT NULL DEFAULT 0;
    ALTER TABLE members ADD COLUMN IF NOT EXISTS permissions TEXT[] NOT NULL DEFAULT '{}';
    ALTER TABLE members ADD COLUMN IF NOT EXISTS verification_token UUID;
    CREATE UNIQUE INDEX IF NOT EXISTS members_one_president ON members (is_president) WHERE is_president;
    CREATE UNIQUE INDEX IF NOT EXISTS members_verification_token ON members (verification_token);

    UPDATE members SET verification_token = gen_random_uuid()
    WHERE verification_token IS NULL AND status = 'aktif' AND membership_no IS NOT NULL;

    CREATE TABLE IF NOT EXISTS member_management_log (
      id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      actor_id INT,
      target_id INT NOT NULL,
      action TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS member_email_verifications (
      member_id INT PRIMARY KEY REFERENCES members(id) ON DELETE CASCADE,
      token_hash TEXT UNIQUE NOT NULL,
      sent_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      expires_at TIMESTAMPTZ NOT NULL
    );

    CREATE TABLE IF NOT EXISTS member_password_resets (
      member_id INT PRIMARY KEY REFERENCES members(id) ON DELETE CASCADE,
      token_hash TEXT UNIQUE NOT NULL,
      sent_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      expires_at TIMESTAMPTZ NOT NULL
    );

    CREATE TABLE IF NOT EXISTS member_photos (
      member_id INT PRIMARY KEY REFERENCES members(id) ON DELETE CASCADE,
      image BYTEA NOT NULL CHECK(octet_length(image) <= 163840),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS member_benefits (
      id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      business_name VARCHAR(120) NOT NULL CHECK (length(btrim(business_name)) > 0),
      description VARCHAR(400) NOT NULL CHECK (length(btrim(description)) > 0),
      offer VARCHAR(240) NOT NULL CHECK (length(btrim(offer)) > 0),
      terms VARCHAR(500),
      published BOOLEAN NOT NULL DEFAULT FALSE,
      logo BYTEA CHECK (octet_length(logo) <= 229376),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT member_benefits_published_logo CHECK (NOT published OR logo IS NOT NULL)
    );
    ALTER TABLE member_benefits ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP;

    -- Site images uploaded from the admin panel live in PostgreSQL, so the app needs no persistent volume
    -- and every image is part of the database backup.
    CREATE TABLE IF NOT EXISTS site_images (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      mime_type VARCHAR(20) NOT NULL CHECK (mime_type IN ('image/jpeg', 'image/png', 'image/webp')),
      data BYTEA NOT NULL CHECK (octet_length(data) <= 5242880),
      created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS members_email_lower ON members (LOWER(email));
  `;

  try {
    await query(schemaQuery);
    console.log('[DATABASE] Tables verified successfully.');

    // Ensure image_url columns are TEXT so base64 and long URLs are never truncated
    try {
      await query('ALTER TABLE team_members ALTER COLUMN image_url TYPE TEXT;');
      await query('ALTER TABLE events ALTER COLUMN image_url TYPE TEXT;');
      await query('ALTER TABLE projects ALTER COLUMN image_url TYPE TEXT;');
      await query('ALTER TABLE slides ALTER COLUMN image TYPE TEXT;');
    } catch {}

    // Seed committees if empty
    const checkCommittees = await query('SELECT COUNT(*) FROM committees');
    if (parseInt(checkCommittees.rows[0].count, 10) === 0) {
      console.log('[DATABASE] Seeding 8 IEEE TOGU Committees...');
      await seedInitialData();
    }

    // Seed team members if empty
    const checkTeam = await query('SELECT COUNT(*) FROM team_members');
    if (parseInt(checkTeam.rows[0].count, 10) === 0) {
      console.log('[DATABASE] Seeding default team and committee leaders...');
      await seedTeamMembers();
    }
  } catch (error) {
    throw new Error('PostgreSQL şeması hazırlanamadı.', { cause: error });
  }
}

// Initial Seeds for the 8 IEEE TOGU Committees
async function seedInitialData() {
  const committeesData = [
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

  for (const c of committeesData) {
    await query(`
      INSERT INTO committees (code, name, short_desc, full_desc, focus_areas, color_hex, icon_name, leader_name, leader_title, leader_image, contact_email, instagram_handle)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      ON CONFLICT (code) DO NOTHING
    `, [c.code, c.name, c.short_desc, c.full_desc, c.focus_areas, c.color_hex, c.icon_name, c.leader_name, c.leader_title, c.leader_image, c.contact_email, c.instagram_handle]);
  }

  // Seed sample events
  const eventsData = [
    {
      committee_code: 'CS',
      title: 'TOGÜ Datathon & Yapay Zeka Kampı 2026',
      description: '48 saat sürecek büyük veri analizi, makine öğrenmesi modelleri geliştirme ve ödüllü hackathon yarışması.',
      date_time: '2026-11-15 10:00:00',
      location: 'TOGÜ Mühendislik Fakültesi Konferans Salonu',
      category: 'Datathon & Hackathon',
      registration_url: '#basvuru',
      image_url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
      is_featured: true,
      status: 'active'
    },
    {
      committee_code: 'RAS',
      title: 'TEKNOFEST 2027 Otonom Sistemler & İHA Çalıştayı',
      description: 'İnsansız hava araçları aviyonik sistemleri, görüntü işleme ve yarışma takımları oryantasyon eğitimi.',
      date_time: '2026-11-22 14:00:00',
      location: 'Mühendislik Fakültesi RAS Ar-Ge Atölyesi',
      category: 'Teknik Atölye',
      registration_url: '#basvuru',
      image_url: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&q=80',
      is_featured: true,
      status: 'active'
    },
    {
      committee_code: 'ENTR',
      title: 'TOGÜ Ideathon: Fikirden Girişime',
      description: 'İİBF ve IEEE ortaklığıyla düzenlenecek 2 günlük iş modeli geliştirme, pazar analizi ve yatırımcı jürisi.',
      date_time: '2026-12-05 09:30:00',
      location: 'TOGÜ Merkezi Yemekhane Kongre Merkezi',
      category: 'Girişimcilik Ideathonu',
      registration_url: '#basvuru',
      image_url: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
      is_featured: true,
      status: 'active'
    },
    {
      committee_code: 'PES',
      title: 'Yenilenebilir Enerji ve Hidroelektrik Santrali Teknik Gezisi',
      description: 'Tokat bölgesindeki modern HES ve RES santrallerine uzman mühendisler eşliğinde saha inceleme gezisi.',
      date_time: '2026-12-18 08:30:00',
      location: 'Taşlıçiftlik Kampüsü Otobüs Kalkış Noktası',
      category: 'Teknik Gezi',
      registration_url: '#basvuru',
      image_url: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&q=80',
      is_featured: false,
      status: 'active'
    }
  ];

  for (const e of eventsData) {
    await query(`
      INSERT INTO events (committee_code, title, description, date_time, location, category, registration_url, image_url, is_featured, status)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
    `, [e.committee_code, e.title, e.description, e.date_time, e.location, e.category, e.registration_url, e.image_url, e.is_featured, e.status]);
  }

  // Seed sample projects
  const projectsData = [
    {
      committee_code: 'RAS',
      title: 'TOGÜ-Alpagan Otonom İHA Takımı',
      summary: 'TEKNOFEST Savaşan İHA kategorisinde yarışan, yapay zeka tabanlı hedef takip ve otonom kilitlenme sistemine sahip hava aracı projesi.',
      tech_stack: 'ROS2, Python, OpenCV, Pixhawk, Carbon Fiber',
      achievement: 'TEKNOFEST Finalisti & Başarı Belgesi',
      status: 'Devam Ediyor',
      image_url: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&q=80'
    },
    {
      committee_code: 'CS',
      title: 'IEEE TOGÜ Akıllı Kampüs & Etkinlik Asistanı',
      summary: 'Kampüs içi etkinlik bildirimleri, kulüp yoklama takip sistemi ve komite görev dağılımı sağlayan web ve mobil platform.',
      tech_stack: 'React, Node.js, PostgreSQL, Docker',
      achievement: 'Kulüp İçi Açık Kaynak Projesi',
      status: 'Devam Ediyor',
      image_url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80'
    },
    {
      committee_code: 'EMBS',
      title: 'Biyo-Telemetrik Hasta Takip Sistemi',
      summary: 'Nabız, SpO2 ve vücut sıcaklığı verilerini gerçek zamanlı olarak doktor paneline aktaran IoT destekli taşınabilir medikal cihaz.',
      tech_stack: 'ESP32, Biyosensörler, MQTT, Flutter',
      achievement: 'Biyomedikal Proje Yarışması 3.lük',
      status: 'Tamamlandı',
      image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80'
    }
  ];

  for (const p of projectsData) {
    await query(`
      INSERT INTO projects (committee_code, title, summary, tech_stack, achievement, status, image_url)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
    `, [p.committee_code, p.title, p.summary, p.tech_stack, p.achievement, p.status, p.image_url]);
  }

  console.log('[DATABASE] Seed data inserted successfully!');
}

// Seed default team members: Executive Board and 8 Committees (Başkan, Başkan Yardımcısı, Koordinatör)
async function seedTeamMembers() {
  const members = [
    // Genel Yönetim Kurulu (YK / Danışman)
    {
      full_name: 'Dr. Öğr. Üyesi Danışman Hoca',
      role: 'Akademik Danışman',
      committee_code: null,
      term: '2025-2026',
      department: 'Mühendislik ve Mimarlık Fakültesi',
      image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'danisman@gop.edu.tr',
      display_order: 1
    },
    {
      full_name: 'IEEE TOGÜ Yönetim Kurulu Başkanı',
      role: 'Yönetim Kurulu Başkanı (Chair)',
      committee_code: null,
      term: '2025-2026',
      department: 'Bilgisayar Mühendisliği · 4. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'baskan@ieeetogu.com',
      display_order: 2
    },
    {
      full_name: 'Yönetim Kurulu Başkan Yardımcısı',
      role: 'Başkan Yardımcısı (Vice Chair)',
      committee_code: null,
      term: '2025-2026',
      department: 'Elektrik-Elektronik Mühendisliği · 3. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'baskan.yrd@ieeetogu.com',
      display_order: 3
    },
    {
      full_name: 'Genel Sekreter & Sayman',
      role: 'Genel Sekreter & Finans Sorumlusu',
      committee_code: null,
      term: '2025-2026',
      department: 'Endüstri Mühendisliği · 3. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'sekreter@ieeetogu.com',
      display_order: 4
    },

    // 1. CS (Computer Society) - Sıralama: Koordinatör, Başkan, Başkan Yardımcısı
    {
      full_name: 'Burak Demir',
      role: 'Komite Koordinatörü',
      committee_code: 'CS',
      term: '2025-2026',
      department: 'Bilgisayar Mühendisliği · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'cs.koordinator@ieeetogu.com',
      display_order: 10
    },
    {
      full_name: 'Ahmet Yılmaz',
      role: 'Komite Başkanı (Chair)',
      committee_code: 'CS',
      term: '2025-2026',
      department: 'Bilgisayar Mühendisliği · 3. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'cs.baskan@ieeetogu.com',
      display_order: 11
    },
    {
      full_name: 'Elif Kaya',
      role: 'Başkan Yardımcısı (Vice Chair)',
      committee_code: 'CS',
      term: '2025-2026',
      department: 'Yazılım Mühendisliği · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'cs.yardimci@ieeetogu.com',
      display_order: 12
    },

    // 2. PES (Power & Energy Society)
    {
      full_name: 'Can Öztürk',
      role: 'Komite Koordinatörü',
      committee_code: 'PES',
      term: '2025-2026',
      department: 'Enerji Sistemleri / Elektrik · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'pes.koordinator@ieeetogu.com',
      display_order: 20
    },
    {
      full_name: 'Mert Aksoy',
      role: 'Komite Başkanı (Chair)',
      committee_code: 'PES',
      term: '2025-2026',
      department: 'Elektrik-Elektronik Mühendisliği · 3. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'pes.baskan@ieeetogu.com',
      display_order: 21
    },
    {
      full_name: 'Zeynep Çelik',
      role: 'Başkan Yardımcısı (Vice Chair)',
      committee_code: 'PES',
      term: '2025-2026',
      department: 'Elektrik-Elektronik Mühendisliği · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'pes.yardimci@ieeetogu.com',
      display_order: 22
    },

    // 3. RAS (Robotics & Automation Society)
    {
      full_name: 'Kaan Doğan',
      role: 'Komite Koordinatörü',
      committee_code: 'RAS',
      term: '2025-2026',
      department: 'Elektrik-Elektronik Mühendisliği · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'ras.koordinator@ieeetogu.com',
      display_order: 30
    },
    {
      full_name: 'Emre Yıldız',
      role: 'Komite Başkanı (Chair)',
      committee_code: 'RAS',
      term: '2025-2026',
      department: 'Mekatronik Mühendisliği · 3. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'ras.baskan@ieeetogu.com',
      display_order: 31
    },
    {
      full_name: 'Selin Arslan',
      role: 'Başkan Yardımcısı (Vice Chair)',
      committee_code: 'RAS',
      term: '2025-2026',
      department: 'Mekatronik Mühendisliği · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'ras.yardimci@ieeetogu.com',
      display_order: 32
    },

    // 4. ComSoc (Communications Society)
    {
      full_name: 'Ceren Aydın',
      role: 'Komite Koordinatörü',
      committee_code: 'ComSoc',
      term: '2025-2026',
      department: 'Bilgisayar Mühendisliği · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'comsoc.koordinator@ieeetogu.com',
      display_order: 40
    },
    {
      full_name: 'Deniz Güler',
      role: 'Komite Başkanı (Chair)',
      committee_code: 'ComSoc',
      term: '2025-2026',
      department: 'Elektrik-Elektronik Mühendisliği · 3. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'comsoc.baskan@ieeetogu.com',
      display_order: 41
    },
    {
      full_name: 'Tolga Şen',
      role: 'Başkan Yardımcısı (Vice Chair)',
      committee_code: 'ComSoc',
      term: '2025-2026',
      department: 'Haberleşme & Elektronik · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'comsoc.yardimci@ieeetogu.com',
      display_order: 42
    },

    // 5. EMBS (Engineering in Medicine & Biology)
    {
      full_name: 'Ece Şahin',
      role: 'Komite Koordinatörü',
      committee_code: 'EMBS',
      term: '2025-2026',
      department: 'Sağlık Teknolojileri · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'embs.koordinator@ieeetogu.com',
      display_order: 50
    },
    {
      full_name: 'Melis Vural',
      role: 'Komite Başkanı (Chair)',
      committee_code: 'EMBS',
      term: '2025-2026',
      department: 'Biyomedikal / Elektrik · 3. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'embs.baskan@ieeetogu.com',
      display_order: 51
    },
    {
      full_name: 'Oğuzhan Kurt',
      role: 'Başkan Yardımcısı (Vice Chair)',
      committee_code: 'EMBS',
      term: '2025-2026',
      department: 'Biyomühendislik · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'embs.yardimci@ieeetogu.com',
      display_order: 52
    },

    // 6. WIE (Women in Engineering)
    {
      full_name: 'Seda Yaman',
      role: 'Komite Koordinatörü',
      committee_code: 'WIE',
      term: '2025-2026',
      department: 'Elektrik-Elektronik · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'wie.koordinator@ieeetogu.com',
      display_order: 60
    },
    {
      full_name: 'Buse Yıldırım',
      role: 'Komite Başkanı (Chair)',
      committee_code: 'WIE',
      term: '2025-2026',
      department: 'Endüstri / Bilgisayar · 3. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'wie.baskan@ieeetogu.com',
      display_order: 61
    },
    {
      full_name: 'Dilek Kılıç',
      role: 'Başkan Yardımcısı (Vice Chair)',
      committee_code: 'WIE',
      term: '2025-2026',
      department: 'Yazılım Mühendisliği · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'wie.yardimci@ieeetogu.com',
      display_order: 62
    },

    // 7. ENTR (Girişimcilik Topluluğu)
    {
      full_name: 'Ali Eren',
      role: 'Komite Koordinatörü',
      committee_code: 'ENTR',
      term: '2025-2026',
      department: 'Yönetim Bilişim Sistemleri · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'entr.koordinator@ieeetogu.com',
      display_order: 70
    },
    {
      full_name: 'Fatih Koç',
      role: 'Komite Başkanı (Chair)',
      committee_code: 'ENTR',
      term: '2025-2026',
      department: 'İİBF / Mühendislik · 3. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'entr.baskan@ieeetogu.com',
      display_order: 71
    },
    {
      full_name: 'Damla Polat',
      role: 'Başkan Yardımcısı (Vice Chair)',
      committee_code: 'ENTR',
      term: '2025-2026',
      department: 'İşletme & Girişimcilik · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'entr.yardimci@ieeetogu.com',
      display_order: 72
    },

    // 8. TT (Tanıtım & Tasarım)
    {
      full_name: 'Onur Karaca',
      role: 'Komite Koordinatörü (Sosyal Medya)',
      committee_code: 'TT',
      term: '2025-2026',
      department: 'Yeni Medya & PR · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'tasarim.koordinator@ieeetogu.com',
      display_order: 80
    },
    {
      full_name: 'Berk Aslan',
      role: 'Komite Başkanı (Kreatif Direktör)',
      committee_code: 'TT',
      term: '2025-2026',
      department: 'Görsel İletişim / Tasarım · 3. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'tasarim.baskan@ieeetogu.com',
      display_order: 81
    },
    {
      full_name: 'Yağmur Özkan',
      role: 'Başkan Yardımcısı',
      committee_code: 'TT',
      term: '2025-2026',
      department: 'Grafik Tasarım · 2. Sınıf',
      image_url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80',
      linkedin_url: 'https://linkedin.com',
      email: 'tasarim.yardimci@ieeetogu.com',
      display_order: 82
    }
  ];

  for (const m of members) {
    await query(`
      INSERT INTO team_members (full_name, role, committee_code, term, department, image_url, linkedin_url, email, display_order)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    `, [m.full_name, m.role, m.committee_code, m.term, m.department, m.image_url, m.linkedin_url, m.email, m.display_order]);
  }

  console.log(`[DATABASE] Seeded ${members.length} team members (Executive Board + 8 Committees with Başkan, Başkan Yardımcısı, Koordinatör)!`);
}
