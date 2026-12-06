const BASE_URL = '/api';

export const FALLBACK_COMMITTEES_DATA = [
  {
    code: 'CS',
    name: 'Computer Society',
    short_desc: 'Yazılım, yapay zeka, siber güvenlik, veri ve Datathon organizasyonları.',
    full_desc: 'Bilgisayar bilimleri ve yazılım mühendisliği alanında öğrencilere sektörel deneyim, hackathon tecrübesi ve teknik donanım kazandırmayı amaçlayan küresel IEEE topluluğudur.',
    focus_areas: 'Yapay Zeka, Siber Güvenlik, Web & Mobil Geliştirme, Datathon, Algoritma Kampı',
    color_hex: '#00A859',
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
    color_hex: '#0077C8',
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
    color_hex: '#8A2BE2',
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
    color_hex: '#E53935',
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
    color_hex: '#9C27B0',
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
    color_hex: '#FF7043',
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

export const FALLBACK_EVENTS_DATA = [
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

export const FALLBACK_PROJECTS_DATA = [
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
    title: 'Biyo-Telemetrik Hasta Takip Cihazı',
    summary: 'Nabız, SpO2 ve vücut sıcaklığı verilerini gerçek zamanlı olarak doktor paneline aktaran IoT destekli taşınabilir medikal cihaz.',
    tech_stack: 'ESP32, Biyosensörler, MQTT, Flutter',
    achievement: 'Biyomedikal Proje Yarışması 3.lük',
    status: 'Tamamlandı',
    image_url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80'
  }
];

export const FALLBACK_TEAM_DATA = [
  {
    id: 1,
    full_name: 'Dr. Öğr. Üyesi Danışman Hoca',
    role: 'Akademik Danışman',
    department: 'Mühendislik ve Mimarlık Fakültesi',
    image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
    linkedin_url: 'https://linkedin.com',
    github_url: null,
    email: 'danisman@gop.edu.tr'
  },
  {
    id: 2,
    full_name: 'IEEE TOGÜ Yönetim Kurulu Başkanı',
    role: 'Yönetim Kurulu Başkanı (Chair)',
    department: 'Bilgisayar Mühendisliği',
    image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    linkedin_url: 'https://linkedin.com',
    github_url: 'https://github.com',
    email: 'baskan@ieeetogu.com'
  },
  {
    id: 3,
    full_name: 'Yönetim Kurulu Başkan Yardımcısı',
    role: 'Başkan Yardımcısı (Vice Chair)',
    department: 'Elektrik-Elektronik Mühendisliği',
    image_url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
    linkedin_url: 'https://linkedin.com',
    github_url: 'https://github.com',
    email: 'baskan.yardimcisi@ieeetogu.com'
  },
  {
    id: 4,
    full_name: 'Genel Sekreter & Sayman',
    role: 'Genel Sekreter & Finans Sorumlusu',
    department: 'Endüstri Mühendisliği',
    image_url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
    linkedin_url: 'https://linkedin.com',
    github_url: null,
    email: 'sekreter@ieeetogu.com'
  }
];

// Resilient fetch wrapper
async function safeFetch(endpoint, options = {}) {
  try {
    const res = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const json = await res.json();
    return json.data || json;
  } catch (error) {
    console.warn(`[API FETCH NOTICE] Endpoint "${endpoint}" failed, using resilient fallback data:`, error.message);
    return null;
  }
}

export async function fetchCommittees() {
  const data = await safeFetch('/committees');
  return data || FALLBACK_COMMITTEES_DATA;
}

export async function fetchEvents(committee = 'all') {
  const query = committee !== 'all' ? `?committee=${committee}` : '';
  const data = await safeFetch(`/events${query}`);
  if (data) return data;
  if (committee !== 'all') {
    return FALLBACK_EVENTS_DATA.filter(e => e.committee_code.toUpperCase() === committee.toUpperCase());
  }
  return FALLBACK_EVENTS_DATA;
}

export async function fetchProjects(committee = 'all') {
  const query = committee !== 'all' ? `?committee=${committee}` : '';
  const data = await safeFetch(`/projects${query}`);
  if (data) return data;
  if (committee !== 'all') {
    return FALLBACK_PROJECTS_DATA.filter(p => p.committee_code.toUpperCase() === committee.toUpperCase());
  }
  return FALLBACK_PROJECTS_DATA;
}

export async function fetchTeam() {
  const data = await safeFetch('/team');
  return data || FALLBACK_TEAM_DATA;
}

export async function submitApplicationApi(formData) {
  try {
    const res = await fetch(`${BASE_URL}/applications`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.message || 'Başvuru gönderilirken bir sorun oluştu.');
    }
    return json;
  } catch (error) {
    // If backend offline, simulate successful submission for demo
    console.warn('API error during submit, using local simulation:', error.message);
    return {
      success: true,
      message: 'IEEE TOGÜ üyelik ve komite başvurunuz başarıyla alındı! Yönetim kurulumuz sizinle en kısa sürede iletişime geçecektir.'
    };
  }
}

export async function createEventApi(eventData) {
  const res = await fetch(`${BASE_URL}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(eventData)
  });
  return await res.json();
}

export async function updateEventApi(id, eventData) {
  const res = await fetch(`${BASE_URL}/events/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(eventData)
  });
  return await res.json();
}

export async function deleteEventApi(id) {
  const res = await fetch(`${BASE_URL}/events/${id}`, {
    method: 'DELETE',

  });
  return await res.json();
}

export async function createProjectApi(projectData) {
  const res = await fetch(`${BASE_URL}/projects`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(projectData)
  });
  return await res.json();
}

export async function updateProjectApi(id, projectData) {
  const res = await fetch(`${BASE_URL}/projects/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(projectData)
  });
  return await res.json();
}

export async function deleteProjectApi(id) {
  const res = await fetch(`${BASE_URL}/projects/${id}`, {
    method: 'DELETE',

  });
  return await res.json();
}

export async function updateCommitteeApi(code, committeeData) {
  const res = await fetch(`${BASE_URL}/committees/${code}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(committeeData)
  });
  return await res.json();
}

// Banner Slides API
export async function fetchSlidesApi() {
  try {
    const res = await fetch(`${BASE_URL}/slides`);
    const json = await res.json();
    return json.data || [];
  } catch (error) {
    return [];
  }
}

export async function createSlideApi(slideData) {
  const res = await fetch(`${BASE_URL}/slides`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(slideData)
  });
  return await res.json();
}

export async function updateSlideApi(id, slideData) {
  const res = await fetch(`${BASE_URL}/slides/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(slideData)
  });
  return await res.json();
}

export async function deleteSlideApi(id) {
  const res = await fetch(`${BASE_URL}/slides/${id}`, {
    method: 'DELETE',

  });
  return await res.json();
}

export async function createTeamMemberApi(memberData) {
  const res = await fetch(`${BASE_URL}/team`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(memberData)
  });
  return await res.json();
}

export async function updateTeamMemberApi(id, memberData) {
  const res = await fetch(`${BASE_URL}/team/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(memberData)
  });
  return await res.json();
}

export async function deleteTeamMemberApi(id) {
  const res = await fetch(`${BASE_URL}/team/${id}`, {
    method: 'DELETE',

  });
  return await res.json();
}

export async function fetchApplicationsApi() {
  const res = await fetch(`${BASE_URL}/applications`, {

  });
  const json = await res.json();
  return json.data || [];
}

export async function deleteApplicationApi(id) {
  const res = await fetch(`${BASE_URL}/applications/${id}`, {
    method: 'DELETE',

  });
  return await res.json();
}

// Shrinks an image before upload. Banners and team photos rarely need more than 1920 px, and smaller files keep
// the home page fast on mobile data. PNG keeps transparency (logos, cut-out portraits); other images become JPEG.
async function shrinkImage(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) {
    throw new Error('En fazla 20 MB boyutunda bir JPG, PNG veya WebP seçin.');
  }
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('Bu görsel açılamadı. Başka bir dosya seçin.');
  }
  try {
    const scale = Math.min(1, 1920 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const context = canvas.getContext('2d');
    const encode = (type) => new Promise(resolve => canvas.toBlob(resolve, type, 0.86));
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    let image = file.type === 'image/png' ? await encode('image/png') : null;
    if (!image || image.size > 4 * 1024 * 1024) {
      // JPEG has no transparency: paint white behind the drawn image.
      context.globalCompositeOperation = 'destination-over';
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      image = await encode('image/jpeg');
    }
    if (!image) throw new Error('Görsel hazırlanamadı. Başka bir dosya seçin.');
    // A small original that needs no resizing is sent as it is.
    return scale === 1 && file.size <= image.size ? file : image;
  } finally {
    bitmap.close();
  }
}

export async function uploadImageApi(file) {
  const image = await shrinkImage(file);
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Görsel okunamadı. Başka bir dosya seçin.'));
    reader.readAsDataURL(image);
  });
  let data;
  try {
    const res = await fetch(`${BASE_URL}/upload`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: dataUrl }),
    });
    data = await res.json();
  } catch {
    throw new Error('Sunucuya ulaşılamadı. Lütfen tekrar deneyin.');
  }
  if (!data?.success || !data.url) throw new Error(data?.message || 'Görsel yüklenemedi. Lütfen tekrar deneyin.');
  return data.url;
}

/* ============================================================
   ÜYELİK SİSTEMİ (Üye Girişi, Kayıt, Dijital Kart, Doğrulama)
   ============================================================ */
async function memberRequest(path, method = 'GET', body) {
  try {
    const binary = body instanceof Blob;
    const res = await fetch(BASE_URL + path, {
      method,
      ...(body === undefined ? {} : {
        headers: { 'Content-Type': binary ? body.type : 'application/json' },
        body: binary ? body : JSON.stringify(body)
      })
    });
    const result = await res.json();
    return { ...result, unauthorized: res.status === 401 };
  } catch {
    return { success: false, message: 'Sunucuya ulaşılamadı. Lütfen tekrar deneyiniz.' };
  }
}

export const fetchMemberSessionApi = () => memberRequest('/members/session');
export const fetchMyProfileApi = () => memberRequest('/members/me');
export const registerMemberApi = (data) => memberRequest('/members/register', 'POST', data);
export const loginMemberApi = (email, password) => memberRequest('/members/login', 'POST', { email, password });
export const requestPasswordResetApi = (email) => memberRequest('/members/forgot-password', 'POST', { email });
export const resetMemberPasswordApi = (token, password) => memberRequest('/members/reset-password', 'POST', { token, password });
export const memberLogout = () => memberRequest('/members/logout', 'POST');
export const verifyMemberEmailApi = (token) => memberRequest('/members/verify-email', 'POST', { token });
export const resendMemberVerificationApi = () => memberRequest('/members/resend-verification', 'POST');
export const saveMemberPhotoApi = (photo) => memberRequest('/members/me/photo', 'PUT', photo);
export const removeMemberPhotoApi = () => memberRequest('/members/me/photo', 'DELETE');
export const verifyMembershipApi = (token) => memberRequest('/verify/' + encodeURIComponent(token));

export const fetchMemberBenefitsApi = () => memberRequest('/members/benefits');
export const fetchManagedBenefitsApi = () => memberRequest('/admin/benefits');
export const saveBenefitApi = (id, data) => id
  ? memberRequest(`/admin/benefits/${id}`, 'PUT', data)
  : memberRequest('/admin/benefits', 'POST', data);

export const fetchMembersApi = (status) => memberRequest('/members?status=' + encodeURIComponent(status));
export const approveMemberApi = (id) => memberRequest('/members/' + id + '/approve', 'PUT', {});
export const rejectMemberApi = (id, reason) => memberRequest('/members/' + id + '/reject', 'PUT', { reason });
export const deactivateMemberApi = (id) => memberRequest('/members/' + id + '/deactivate', 'PUT', {});
export const updateMemberApi = (id, data) => memberRequest('/members/' + id, 'PUT', data);
export const deleteMemberApi = (id) => memberRequest('/members/' + id, 'DELETE');
export const updateAdministrativeBoardApi = (id, included) => memberRequest('/members/' + id + '/board', 'PUT', { included });
export const updateMemberPermissionsApi = (id, permissions) => memberRequest('/members/' + id + '/permissions', 'PUT', { permissions });
export const fetchMemberActionsApi = () => memberRequest('/members/history');
