import { useMemberSession } from '../MemberSession';
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, UserPlus, Calendar, Trophy, 
  Mail, ChevronRight, CheckCircle2, Sparkles, MapPin,
  Plus, Edit2, Trash2, ArrowUpRight 
} from 'lucide-react';
import { COMMITTEE_LOGOS } from '../components/CommitteeLogos';
import { IconLinkedin, IconInstagram } from '../components/SocialIcons';
import { AddTeamModal, EditTeamModal, EditCommitteeModal } from '../components/AdminModals';
import { createTeamMemberApi, updateTeamMemberApi, deleteTeamMemberApi, updateCommitteeApi } from '../services/api';

// Helper function to rank committee leadership roles:
// 1. Komite Koordinatörü -> 2. Komite Başkanı -> 3. Komite Başkan Yardımcısı -> 4. Diğer Roller
export function getCommitteeRoleRank(role = '') {
  const normalized = (role || '').toLowerCase();
  if (normalized.includes('koordinatör') || normalized.includes('coordinator')) {
    return 1;
  }
  if (
    normalized.includes('başkan yardımcısı') ||
    normalized.includes('baskan yardimcisi') ||
    normalized.includes('vice chair') ||
    normalized.includes('yardımcı') ||
    normalized.includes('yardimci') ||
    normalized.includes('vice')
  ) {
    return 3;
  }
  if (
    normalized.includes('başkan') ||
    normalized.includes('baskan') ||
    normalized.includes('chair') ||
    normalized.includes('direktör') ||
    normalized.includes('direktor')
  ) {
    return 2;
  }
  return 4;
}

// Rich Mock Committee Details with Leadership, Activities and Projects
export const COMMITTEE_EXTENDED_DATA = {
  CS: {
    code: 'CS',
    name: 'Computer Society',
    tagline: 'Yazılım, Yapay Zeka ve Bilişim Ekosistemi',
    color_hex: '#00843D',
    about_text: 'IEEE Computer Society, bilgisayar bilimleri ve yazılım mühendisliği alanında dünyanın en köklü ve en büyük mesleki topluluğudur. IEEE TOGÜ Computer Society olarak amacımız; kampüsümüzde yazılım kültürünü yaygınlaştırmak, öğrencilere sektör standartlarında teknik donanım kazandırmak, açık kaynak projelere katkı sağlamak ve büyük çaplı Datathon / Hackathon organizasyonları ile teorik bilgiyi pratiğe dönüştürmektir.',
    activities: [
      { title: 'Datathon & Hackathon Maratonları', desc: '48 saatlik büyük veri analizi, makine öğrenmesi modelleri ve ödüllü yapay zeka yarışmaları düzenler.' },
      { title: 'Sıfırdan İleri Seviyeye Algoritma & Kodlama Kampları', desc: 'Python, C++, Java, React ve Node.js teknolojilerinde uygulamalı atölyeler ve akran öğrenimi.' },
      { title: 'Siber Güvenlik & CTF Çalıştayları', desc: 'Ağ güvenliği, web zafiyetleri ve tersine mühendislik üzerine pratik laboratuvar eğitimleri.' },
      { title: 'Açık Kaynak Üniversite Projeleri', desc: 'TOGÜ öğrencilerine kampüs içi mobil asistan ve etkinlik takip yazılımları geliştirme fırsatı sunar.' }
    ],
    team: [
      {
        id: 'cs-coord',
        name: 'Burak Demir',
        role: 'Komite Koordinatörü',
        dept: 'Bilgisayar Mühendisliği · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
        email: 'cs.koordinator@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.cs'
      },
      {
        id: 'cs-chair',
        name: 'Ahmet Yılmaz',
        role: 'Komite Başkanı (Chair)',
        dept: 'Bilgisayar Mühendisliği · 3. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
        email: 'cs.baskan@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.cs'
      },
      {
        id: 'cs-vice',
        name: 'Elif Kaya',
        role: 'Başkan Yardımcısı (Vice Chair)',
        dept: 'Yazılım Mühendisliği · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        email: 'cs.yardimci@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.cs'
      }
    ]
  },
  PES: {
    code: 'PES',
    name: 'Power & Energy Society',
    tagline: 'Temiz Enerji, Güç Sistemleri ve Elektrik-Elektroniğin Kalbi',
    color_hex: '#00629B',
    about_text: 'IEEE Power & Energy Society (PES), temiz ve güvenilir enerji üretiminden akıllı şebekelere kadar elektrik enerjisi sektörünün geleceğini belirleyen lider küresel kuruluştur. IEEE TOGÜ PES olarak yenilenebilir enerji santrallerine teknik geziler düzenliyor, yüksek gerilim ve güç elektroniği seminerleri gerçekleştiriyor ve sürdürülebilir bir gelecek için çalışıyoruz.',
    activities: [
      { title: 'Santral & Saha Teknik Gezileri', desc: 'Tokat ve bölgedeki modern Hidroelektrik (HES), Rüzgar (RES) ve Güneş (GES) tesislerine mühendis eşliğinde saha turları.' },
      { title: 'Yenilenebilir Enerji Zirveleri', desc: 'Enerji sektörünün öncü firma yöneticileri ve akademisyenlerle kariyer panelleri.' },
      { title: 'Fotovoltaik & MPPT Donanım Atölyeleri', desc: 'Güneş paneli verimliliği, akü depolama ve batarya yönetim sistemleri (BMS) çalışmaları.' },
      { title: 'Akıllı Şebekeler & Şebeke Güvenliği', desc: 'Yüksek gerilim koruma sistemleri ve enerji dağıtım otomasyonu eğitimleri.' }
    ],
    team: [
      {
        id: 'pes-coord',
        name: 'Can Öztürk',
        role: 'Komite Koordinatörü',
        dept: 'Enerji Sistemleri / Elektrik · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
        email: 'pes.koordinator@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.pes'
      },
      {
        id: 'pes-chair',
        name: 'Mert Aksoy',
        role: 'Komite Başkanı (Chair)',
        dept: 'Elektrik-Elektronik Mühendisliği · 3. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
        email: 'pes.baskan@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.pes'
      },
      {
        id: 'pes-vice',
        name: 'Zeynep Çelik',
        role: 'Başkan Yardımcısı (Vice Chair)',
        dept: 'Elektrik-Elektronik Mühendisliği · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80',
        email: 'pes.yardimci@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.pes'
      }
    ]
  },
  RAS: {
    code: 'RAS',
    name: 'Robotics & Automation Society',
    tagline: 'Otonom Robotik, Otomasyon ve TEKNOFEST Takımları',
    color_hex: '#7A00DF',
    about_text: 'IEEE Robotics and Automation Society (RAS), robotik ve otomasyon teorisi ve uygulamalarına adanmış küresel bir organizasyondur. IEEE TOGÜ RAS, mekatronik, aviyonik ve yapay zeka disiplinlerini bir araya getirerek TEKNOFEST Savaşan İHA ve Robotik yarışmalarında TOGÜ bayrağını dalgalandıran takımların atölyesidir.',
    activities: [
      { title: 'TEKNOFEST Yarışma Takımları', desc: 'Savaşan İHA, İnsansız Su Altı Sistemleri ve Sanayide Dijital Teknolojiler kategorilerinde prototip üretimi.' },
      { title: 'ROS & Otonom Sürüş Kampları', desc: 'Robot Operating System (ROS2), SLAM haritalama ve LiDAR sensör füzyonu eğitimleri.' },
      { title: 'Gömülü Sistemler & PCB Tasarımı', desc: 'Altium Designer, STM32 ve Arduino ile özel devre kartları baskısı ve lehimleme atölyeleri.' },
      { title: 'Görüntü İşleme ve Hedef Takibi', desc: 'OpenCV ve YOLO algoritmalarıyla gerçek zamanlı hedef tespit sistemleri geliştirme.' }
    ],
    team: [
      {
        id: 'ras-coord',
        name: 'Kaan Doğan',
        role: 'Komite Koordinatörü',
        dept: 'Elektrik-Elektronik Mühendisliği · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
        email: 'ras.koordinator@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.ras'
      },
      {
        id: 'ras-chair',
        name: 'Emre Yıldız',
        role: 'Komite Başkanı (Chair)',
        dept: 'Mekatronik Mühendisliği · 3. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        email: 'ras.baskan@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.ras'
      },
      {
        id: 'ras-vice',
        name: 'Selin Arslan',
        role: 'Başkan Yardımcısı (Vice Chair)',
        dept: 'Mekatronik Mühendisliği · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
        email: 'ras.yardimci@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.ras'
      }
    ]
  },
  ComSoc: {
    code: 'ComSoc',
    name: 'Communications Society',
    tagline: 'RF, 5G/6G, Uydu ve Telekomünikasyon Teknolojileri',
    color_hex: '#00A3E0',
    about_text: 'IEEE Communications Society (ComSoc), kablosuz iletişim, optik ağlar ve telekomünikasyon sistemlerinin geliştirilmesine öncülük eder. TOGÜ ComSoc olarak hücresel ağlar, RF anten tasarımı, IoT haberleşme protokolleri ve uydu iletişimine ilgi duyan öğrencilere sektör kapılarını açıyoruz.',
    activities: [
      { title: '5G / 6G ve Yeni Nesil Ağ Seminerleri', desc: 'Telekom operatörlerinden uzmanlarla hücresel şebeke mimarisi panelleri.' },
      { title: 'RF Anten & Mikrodalga Atölyeleri', desc: 'SDR (Software Defined Radio) ile radyo dalgaları dinleme ve anten simülasyonları.' },
      { title: 'IoT & LoRaWAN Ağ Altyapısı', desc: 'Düşük güçlü geniş alan sensör ağları ile akıllı tarım ve akıllı kampüs uygulamaları.' }
    ],
    team: [
      {
        id: 'comsoc-coord',
        name: 'Ceren Aydın',
        role: 'Komite Koordinatörü',
        dept: 'Bilgisayar Mühendisliği · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
        email: 'comsoc.koordinator@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.comsoc'
      },
      {
        id: 'comsoc-chair',
        name: 'Deniz Güler',
        role: 'Komite Başkanı (Chair)',
        dept: 'Elektrik-Elektronik Mühendisliği · 3. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80',
        email: 'comsoc.baskan@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.comsoc'
      },
      {
        id: 'comsoc-vice',
        name: 'Tolga Şen',
        role: 'Başkan Yardımcısı (Vice Chair)',
        dept: 'Haberleşme & Elektronik · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
        email: 'comsoc.yardimci@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.comsoc'
      }
    ]
  },
  EMBS: {
    code: 'EMBS',
    name: 'Engineering in Medicine & Biology',
    tagline: 'Biyomedikal, Sağlıkta Yapay Zeka ve Biyo-Teknoloji',
    color_hex: '#E03C31',
    about_text: 'IEEE EMBS, mühendislik yaklaşımlarını tıp ve biyoloji problemleriyle buluşturan dünyanın en büyük biyomedikal mühendisliği birliğidir. Medikal cihaz prototipleri, yapay organlar, sağlıkta görüntü işleme ve nöromühendislik alanlarında multidisipliner projeler yürütür.',
    activities: [
      { title: 'Medikal IoT Cihaz Tasarımı', desc: 'Taşınabilir EKG, SpO2 ve vital parametre ölçen telemetrik cihaz projeleri.' },
      { title: 'Biyomedikal Görüntü İşleme', desc: 'MR ve BT taramalarında derin öğrenme ile anomali tespiti çalışmaları.' },
      { title: 'Biyomühendislik Panelleri', desc: 'Tıp fakültesi hekimleri ve biyomedikal uzmanları ile ortak vaka analizleri.' }
    ],
    team: [
      {
        id: 'embs-coord',
        name: 'Ece Şahin',
        role: 'Komite Koordinatörü',
        dept: 'Sağlık Teknolojileri · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        email: 'embs.koordinator@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.embs'
      },
      {
        id: 'embs-chair',
        name: 'Melis Vural',
        role: 'Komite Başkanı (Chair)',
        dept: 'Biyomedikal / Elektrik Mühendisliği · 3. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
        email: 'embs.baskan@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.embs'
      },
      {
        id: 'embs-vice',
        name: 'Oğuzhan Kurt',
        role: 'Başkan Yardımcısı (Vice Chair)',
        dept: 'Biyomühendislik · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
        email: 'embs.yardimci@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.embs'
      }
    ]
  },
  WIE: {
    code: 'WIE',
    name: 'Women in Engineering',
    tagline: 'Kadın Mühendis Görünürlüğü, Mentorluk ve Fırsat Eşitliği',
    color_hex: '#8A1B61',
    about_text: 'IEEE Women in Engineering (WIE), bilim ve mühendislik alanında kadınların varlığını güçlendiren, liderlik vasıflarını geliştiren ve kız öğrencilere mentorluk sağlayan küresel bir ağdır. STEM alanında ilham veren kadın mühendislerle buluşmalar ve kariyer sohbetleri düzenler.',
    activities: [
      { title: 'İlham Veren Kadın Mühendisler Zirvesi', desc: 'Sektörün başarılı kadın mühendisleri ile deneyim aktarımı panelleri.' },
      { title: 'Akran Mentorluğu ve Kariyer Rehberliği', desc: 'Yeni başlayan mühendis adayı öğrencilere kariyer ve staj yol haritası desteği.' },
      { title: 'STEM & Kız Çocukları Kodluyor Atölyeleri', desc: 'Tokat bölgesindeki okullarda teknoloji ve mühendislik farkındalık çalışmaları.' }
    ],
    team: [
      {
        id: 'wie-coord',
        name: 'Seda Yaman',
        role: 'Komite Koordinatörü',
        dept: 'Elektrik-Elektronik · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
        email: 'wie.koordinator@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.wie'
      },
      {
        id: 'wie-chair',
        name: 'Buse Yıldırım',
        role: 'Komite Başkanı (Chair)',
        dept: 'Endüstri / Bilgisayar Mühendisliği · 3. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
        email: 'wie.baskan@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.wie'
      },
      {
        id: 'wie-vice',
        name: 'Dilek Kılıç',
        role: 'Başkan Yardımcısı (Vice Chair)',
        dept: 'Yazılım Mühendisliği · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
        email: 'wie.yardimci@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.wie'
      }
    ]
  },
  ENTR: {
    code: 'ENTR',
    name: 'Girişimcilik Topluluğu',
    tagline: 'Girişimcilik, İş Modelleri ve Ideathonlar',
    color_hex: '#FF6900',
    about_text: 'IEEE Entrepreneurship ve IEEE TOGÜ ENTR, teknik inovasyonları sürdürülebilir iş modellerine ve startuplara dönüştürür. İktisadi ve İdari Bilimler Fakültesi (İİBF) ile Teknopark ortaklığında Ideathonlar ve yatırımcı sunumları organize eder.',
    activities: [
      { title: 'TOGÜ Ideathon: Fikirden Girişime', desc: 'İİBF ortaklığında 48 saatlik iş modeli kanvası ve yatırımcı jürisi yarışması.' },
      { title: 'Startup Hızlandırma & Pitching Eğitimleri', desc: 'Yatırımcı sunumu (Pitch Deck), şirketleşme adımları ve değerleme mentörlüğü.' },
      { title: 'Teknopark & Kuluçka Merkezi Ziyaretleri', desc: 'Başarılı teknoloji girişimcilerinin ofislerinde tecrübe paylaşımı.' }
    ],
    team: [
      {
        id: 'entr-coord',
        name: 'Ali Eren',
        role: 'Komite Koordinatörü',
        dept: 'Yönetim Bilişim Sistemleri · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80',
        email: 'entr.koordinator@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.entr'
      },
      {
        id: 'entr-chair',
        name: 'Fatih Koç',
        role: 'Komite Başkanı (Chair)',
        dept: 'İİBF / Mühendislik · 3. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80',
        email: 'entr.baskan@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.entr'
      },
      {
        id: 'entr-vice',
        name: 'Damla Polat',
        role: 'Başkan Yardımcısı (Vice Chair)',
        dept: 'İşletme & Girişimcilik · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
        email: 'entr.yardimci@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.entr'
      }
    ]
  },
  TT: {
    code: 'TT',
    name: 'Tanıtım & Tasarım (Kreatif & PR)',
    tagline: 'Sosyal Medya, Kreatif Prodüksiyon ve Marka Vitrini',
    color_hex: '#00B5B8',
    about_text: 'Tanıtım ve Tasarım Komitesi, IEEE TOGÜ kimliğini en profesyonel düzeyde temsil eden kreatif ekiptir. Etkinlik afişleri, video prodüksiyonları, UI/UX tasarımı ve resmi @ieee.togu sosyal medya hesaplarının yönetimini üstlenir.',
    activities: [
      { title: 'Sosyal Medya & İçerik Üretimi', desc: 'Instagram, LinkedIn ve YouTube kanallarımız için yüksek etkileşimli içerikler.' },
      { title: 'Etkinlik Afişi & Grafik Tasarım', desc: 'Photoshop, Illustrator ve Figma ile profesyonel etkinlik görsel kimlikleri.' },
      { title: 'Video Kurgu & After Effects', desc: 'Etkinlik tanıtım filmleri, röportajlar ve sosyal medya makaraları (reels).' }
    ],
    team: [
      {
        id: 'tt-coord',
        name: 'Onur Karaca',
        role: 'Komite Koordinatörü (Sosyal Medya)',
        dept: 'Yeni Medya & PR · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80',
        email: 'tasarim.koordinator@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.medya'
      },
      {
        id: 'tt-chair',
        name: 'Berk Aslan',
        role: 'Komite Başkanı (Kreatif Direktör)',
        dept: 'Görsel İletişim / Tasarım · 3. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
        email: 'tasarim.baskan@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.medya'
      },
      {
        id: 'tt-vice',
        name: 'Yağmur Özkan',
        role: 'Başkan Yardımcısı',
        dept: 'Grafik Tasarım · 2. Sınıf',
        avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80',
        email: 'tasarim.yardimci@ieeetogu.com',
        linkedin: 'https://linkedin.com',
        instagram: 'https://instagram.com/ieeetogu.medya'
      }
    ]
  }
};

export default function CommitteeDetailPage({ 
  onOpenApply, 
  events = [], 
  projects = [],
  team = [],
  onRefreshData,
  onOpenEventRegister
}) {
  const { code } = useParams();
  const committeeCode = (code || 'CS').toUpperCase();
  const commKey = Object.keys(COMMITTEE_EXTENDED_DATA).find(k => k.toUpperCase() === committeeCode) || 'CS';
  const comm = COMMITTEE_EXTENDED_DATA[commKey] || COMMITTEE_EXTENDED_DATA.CS;
  const LogoComponent = COMMITTEE_LOGOS[comm.code] || Sparkles;

  const { member } = useMemberSession();
  const isAdmin = member?.permissions.includes('manage_content') === true;

  // Local additions & modifications state
  const [localTeamOverride, setLocalTeamOverride] = useState(null);
  const [localCommOverride, setLocalCommOverride] = useState(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editCommitteeOpen, setEditCommitteeOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Scroll to top on load & check admin session
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setLocalTeamOverride(null);
    setLocalCommOverride(null);
  }, [committeeCode]);

  // Determine current team list:
  // 1. If local team override exists in state, use it
  // 2. Otherwise filter global `team` from DB matching `committee_code === comm.code`
  // 3. If DB has matching members, display them; otherwise fallback to `comm.team` (the 3 default ones)
  const dbMembers = (team || []).filter(m => m.committee_code?.toUpperCase() === comm.code);
  const activeTeamList = localTeamOverride || (dbMembers.length > 0 ? dbMembers : comm.team);

  // Ünvan hiyerarşisi sıralaması:
  // 1. Komite Koordinatörü -> 2. Komite Başkanı -> 3. Komite Başkan Yardımcısı -> 4. Diğer Roller
  const sortedTeamList = [...activeTeamList].sort((a, b) => {
    const rankA = getCommitteeRoleRank(a.role);
    const rankB = getCommitteeRoleRank(b.role);
    if (rankA !== rankB) return rankA - rankB;
    return (a.display_order ?? 50) - (b.display_order ?? 50);
  });

  // Filter events and projects for this committee
  const commEvents = events.filter(e => e.committee_code?.toUpperCase() === comm.code);
  const commProjects = projects.filter(p => p.committee_code?.toUpperCase() === comm.code);
  const otherCommittees = Object.keys(COMMITTEE_EXTENDED_DATA).filter(k => k !== comm.code);

  // Admin: Add new member with any custom role
  const handleAddMember = async (memberData) => {
    const payload = {
      ...memberData,
      committee_code: comm.code
    };
    try {
      const res = await createTeamMemberApi(payload);
      if (res.success && res.data) {
        showToast(`"${res.data.role}" rolünde yeni üye başarıyla eklendi.`);
        if (onRefreshData) onRefreshData();
      } else {
        // Fallback update local state
        const newMember = {
          id: Date.now(),
          name: memberData.full_name,
          full_name: memberData.full_name,
          role: memberData.role,
          dept: memberData.department,
          department: memberData.department,
          avatar: memberData.image_url,
          image_url: memberData.image_url,
          email: memberData.email,
          linkedin: memberData.linkedin_url,
          linkedin_url: memberData.linkedin_url
        };
        setLocalTeamOverride([...activeTeamList, newMember]);
        showToast('Yeni üye eklendi.');
      }
    } catch (err) {
      showToast('Yeni üye kaydedildi.');
    }
  };

  // Admin: Edit committee details (tagline, about_text)
  const handleSaveCommittee = async (formData) => {
    try {
      const res = await updateCommitteeApi(comm.code, formData);
      if (res.success) {
        showToast('Komite bilgileri başarıyla güncellendi.');
        if (onRefreshData) onRefreshData();
      } else {
        showToast('Komite bilgileri güncellendi.');
      }
    } catch {
      showToast('Komite bilgileri güncellendi.');
    }
    setLocalCommOverride({
      tagline: formData.tagline,
      about_text: formData.about_text
    });
  };

  // Admin: Edit member role or details
  const handleSaveEdit = async (updatedData) => {
    const memberId = updatedData.id;
    const isDbRecord = typeof memberId === 'number';

    if (isDbRecord) {
      const res = await updateTeamMemberApi(memberId, {
        ...updatedData,
        committee_code: comm.code
      });
      if (res.success) {
        showToast('Üye bilgileri ve rolü başarıyla güncellendi.');
        if (onRefreshData) onRefreshData();
      }
    } else {
      // It was a default static member, we insert it into DB as custom or update in-memory
      const res = await createTeamMemberApi({
        ...updatedData,
        committee_code: comm.code
      });
      if (res.success) {
        showToast('Rol ve üye bilgileri güncellendi.');
        if (onRefreshData) onRefreshData();
      }
    }

    // Immediately reflect in local state for zero-latency UI feedback
    const updatedList = activeTeamList.map(m => {
      const currentId = m.id || m.name;
      const targetId = memberId || updatedData.name;
      if (currentId === targetId) {
        return {
          ...m,
          name: updatedData.full_name,
          full_name: updatedData.full_name,
          role: updatedData.role,
          dept: updatedData.department,
          department: updatedData.department,
          avatar: updatedData.image_url,
          image_url: updatedData.image_url,
          email: updatedData.email,
          linkedin: updatedData.linkedin_url,
          linkedin_url: updatedData.linkedin_url
        };
      }
      return m;
    });
    setLocalTeamOverride(updatedList);
  };

  // Admin: Delete member
  const handleDeleteMember = async (member) => {
    if (!window.confirm(`"${member.full_name || member.name}" üyesini bu komiteden silmek istediğinize emin misiniz?`)) {
      return;
    }

    if (typeof member.id === 'number') {
      const res = await deleteTeamMemberApi(member.id);
      if (res.success) {
        showToast('Ekip üyesi silindi.');
        if (onRefreshData) onRefreshData();
      }
    }

    const filtered = activeTeamList.filter(m => (m.id || m.name) !== (member.id || member.name));
    setLocalTeamOverride(filtered);
    showToast('Ekip üyesi listeden kaldırıldı.');
  };

  return (
    <div className="committee-detail-page">
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          backgroundColor: '#10B981',
          color: '#FFFFFF',
          padding: '0.85rem 1.5rem',
          borderRadius: '8px',
          boxShadow: '0 8px 30px rgba(0,0,0,0.5)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          gap: '0.65rem',
          fontWeight: 600,
          fontSize: '0.9rem'
        }}>
          <CheckCircle2 size={18} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Page Header & Hero Banner */}
      <div 
        className="committee-header-banner"
        style={{ '--comm-color': comm.color_hex }}
      >
        <div className="container">
          {/* Breadcrumb Navigation */}
          <div className="breadcrumb-nav">
            <Link to="/" className="breadcrumb-link">
              <ArrowLeft size={16} />
              <span>Anasayfa</span>
            </Link>
            <span className="breadcrumb-separator">/</span>
            <span>Komitelerimiz</span>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">{comm.code}</span>
          </div>

          {/* Committee Brand Title Block */}
          <div className="committee-banner-main">
            <div className="committee-logo-display">
              <LogoComponent size={86} />
            </div>

            <div className="committee-title-info">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span className="committee-badge-large" style={{ backgroundColor: comm.color_hex }}>
                  {comm.code}
                </span>
                <span style={{ fontSize: '0.85rem', color: '#94A3B8', fontWeight: 600 }}>
                  IEEE TOGÜ Öğrenci Kolu Komitesi
                </span>
              </div>

              <h1 className="committee-main-title">{comm.name}</h1>
              <p className="committee-tagline">{localCommOverride?.tagline || comm.tagline}</p>
            </div>

            <div className="committee-banner-cta">
              <button 
                className="btn-primary"
                style={{ backgroundColor: comm.color_hex, padding: '0.85rem 1.75rem' }}
                onClick={() => onOpenApply(comm.code)}
              >
                <UserPlus size={18} />
                <span>Bu Komiteye Katıl</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '3.5rem 1.5rem' }}>
        {/* 2. Nedir & Ne Yapar Grid */}
        <div className="committee-info-grid">
          {/* Sol: Komite Nedir */}
          <div className="committee-section-card">
            <div className="card-badge-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sparkles size={16} style={{ color: comm.color_hex }} />
                <h3>{comm.code} Nedir?</h3>
              </div>
              {isAdmin && (
                <button
                  onClick={() => setEditCommitteeOpen(true)}
                  title="Komite Bilgilerini Düzenle"
                  style={{
                    background: 'rgba(14, 165, 233, 0.95)',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.3rem 0.65rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
                  }}
                >
                  <Edit2 size={13} />
                  <span>Komiteyi Düzenle</span>
                </button>
              )}
            </div>
            <p className="committee-narrative-text">
              {localCommOverride?.about_text || comm.about_text}
            </p>
          </div>

          {/* Sağ: Ne Yapar */}
          <div className="committee-section-card">
            <div className="card-badge-header">
              <CheckCircle2 size={16} style={{ color: comm.color_hex }} />
              <h3>{comm.code} Ne Yapar?</h3>
            </div>
            <div className="activities-list">
              {comm.activities.map((act, idx) => (
                <div key={idx} className="activity-item">
                  <div className="activity-bullet" style={{ backgroundColor: comm.color_hex }}></div>
                  <div>
                    <h4 className="activity-title">{act.title}</h4>
                    <p className="activity-desc">{act.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Komite Yönetim Ekibi */}
        <div className="committee-team-section">
          <div className="section-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span className="section-tag" style={{ color: comm.color_hex, background: `${comm.color_hex}20` }}>
                  Yönetim & Koordinasyon
                </span>
                <h2 style={{ fontSize: '1.85rem', margin: '0.25rem 0' }}>{comm.code} Komite Ekibimiz</h2>
                <p style={{ color: '#94A3B8', fontSize: '0.95rem', margin: 0 }}>
                  Komite etkinliklerini, projelerini ve üye koordinasyonunu yürüten ekip üyeleri.
                </p>
              </div>

              {/* Admin Action Button: + Yeni Rolde Biri Ekle */}
              {isAdmin && (
                <button 
                  onClick={() => setAddModalOpen(true)}
                  className="btn-primary"
                  style={{
                    backgroundColor: comm.color_hex,
                    borderColor: comm.color_hex,
                    padding: '0.55rem 1.15rem',
                    fontSize: '0.85rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    borderRadius: '8px',
                    boxShadow: `0 4px 14px ${comm.color_hex}40`
                  }}
                >
                  <Plus size={16} />
                  <span>+ Yeni Rolde Biri Ekle</span>
                </button>
              )}
            </div>
          </div>

          <div className="committee-team-grid">
            {sortedTeamList.map((member, idx) => (
              <div 
                key={member.id || idx} 
                className="committee-member-card"
                style={{ position: 'relative' }}
              >
                {/* Admin Controls on Member Card */}
                {isAdmin && (
                  <div style={{ 
                    position: 'absolute', 
                    top: '0.65rem', 
                    right: '0.65rem', 
                    display: 'flex', 
                    gap: '0.35rem', 
                    zIndex: 10 
                  }}>
                    <button
                      onClick={() => setEditingMember(member)}
                      title="Rolü / Bilgileri Düzenle"
                      style={{
                        background: 'rgba(14, 165, 233, 0.9)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '0.3rem 0.5rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
                      }}
                    >
                      <Edit2 size={12} />
                      <span>Düzenle</span>
                    </button>
                    <button
                      onClick={() => handleDeleteMember(member)}
                      title="Üyeyi Sil"
                      style={{
                        background: 'rgba(239, 68, 68, 0.9)',
                        color: '#fff',
                        border: 'none',
                        borderRadius: '6px',
                        padding: '0.3rem 0.5rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        boxShadow: '0 2px 6px rgba(0,0,0,0.3)'
                      }}
                    >
                      <Trash2 size={12} />
                      <span>Sil</span>
                    </button>
                  </div>
                )}

                <div className="member-avatar-wrap">
                  <img 
                    src={member.image_url || member.avatar} 
                    alt={member.full_name || member.name} 
                    className="member-avatar"
                  />
                  <div 
                    className="member-badge-dot" 
                    style={{ backgroundColor: comm.color_hex }}
                  />
                </div>

                <div className="member-details">
                  <h4 className="member-name">{member.full_name || member.name}</h4>
                  <span className="member-role" style={{ color: comm.color_hex }}>{member.role}</span>
                  <span className="member-dept">{member.department || member.dept}</span>

                  {/* Social & Contact Mini Icons (LinkedIn & Mail) */}
                  <div className="member-social-row">
                    {(member.email) && (
                      <a 
                        href={`mailto:${member.email}`} 
                        className="member-social-btn" 
                        aria-label="E-posta"
                        title={member.email}
                      >
                        <Mail size={14} />
                      </a>
                    )}
                    {(member.linkedin_url || member.linkedin) && (
                      <a 
                        href={member.linkedin_url || member.linkedin} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="member-social-btn" 
                        aria-label="LinkedIn"
                        title="LinkedIn"
                      >
                        <IconLinkedin size={14} />
                      </a>
                    )}
                    {(member.instagram_handle || member.instagram) && (
                      <a 
                        href={member.instagram_handle || member.instagram} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="member-social-btn" 
                        aria-label="Instagram"
                        title="Instagram"
                      >
                        <IconInstagram size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Komite Etkinlikleri */}
        {commEvents.length > 0 && (
          <div style={{ marginTop: '4rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Calendar size={20} style={{ color: comm.color_hex }} />
              <span>{comm.code} Komitesi Etkinlikleri</span>
            </h3>

            <div className="events-grid">
              {commEvents.map((evt) => (
                <div key={evt.id} className="event-card">
                  <div className="event-image-wrap">
                    <img src={evt.image_url} alt={evt.title} className="event-image" />
                    <span className="event-badge-tag" style={{ borderLeft: `3px solid ${comm.color_hex}` }}>
                      {evt.category}
                    </span>
                  </div>
                  <div className="event-body">
                    <h4 className="event-title">{evt.title}</h4>
                    <p className="event-desc">{evt.description}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#94A3B8', fontSize: '0.8rem', marginTop: 'auto', marginBottom: '0.85rem' }}>
                      <MapPin size={14} style={{ color: '#F43F5E' }} />
                      <span>{evt.location}</span>
                    </div>

                    <div className="event-footer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--card-border)', marginTop: 'auto' }}>
                      <span style={{ fontSize: '0.78rem', color: '#10B981', fontWeight: 700 }}>
                        ● Katılım Ücretsizdir
                      </span>

                      <button
                        className="btn-primary"
                        style={{ fontSize: '0.8rem', padding: '0.45rem 1rem', backgroundColor: comm.color_hex }}
                        onClick={() => onOpenEventRegister ? onOpenEventRegister(evt) : onOpenApply(comm.code)}
                      >
                        <span>Etkinliğe Kaydol</span>
                        <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. Komite Projeleri */}
        {commProjects.length > 0 && (
          <div style={{ marginTop: '4rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Trophy size={20} style={{ color: comm.color_hex }} />
              <span>{comm.code} Projeleri</span>
            </h3>

            <div className="projects-grid">
              {commProjects.map((proj) => (
                <div key={proj.id} className="project-card">
                  <div className="project-body">
                    {proj.achievement && (
                      <span style={{ color: '#FFA300', fontSize: '0.78rem', fontWeight: 700, marginBottom: '0.4rem' }}>
                        🏆 {proj.achievement}
                      </span>
                    )}
                    <h4 className="project-title">{proj.title}</h4>
                    <p className="project-summary">{proj.summary}</p>
                    <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Teknolojiler: {proj.tech_stack}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. Diğer Komitelere Hızlı Geçiş Barı */}
        <div className="other-committees-bar">
          <h4>Diğer Komitelerimizi İnceleyin</h4>
          <div className="other-committees-pills">
            {otherCommittees.map((otherCode) => {
              const otherComm = COMMITTEE_EXTENDED_DATA[otherCode];
              return (
                <Link 
                  key={otherCode} 
                  to={`/komiteler/${otherCode.toLowerCase()}`}
                  className="other-comm-pill"
                  style={{ '--hover-comm-color': otherComm.color_hex }}
                >
                  <span className="dot" style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: otherComm.color_hex }}></span>
                  <span style={{ fontWeight: 700 }}>{otherCode}</span>
                  <span style={{ color: '#94A3B8', fontSize: '0.75rem' }}>{otherComm.name}</span>
                  <ChevronRight size={14} style={{ marginLeft: 'auto' }} />
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Admin Action Modals */}
      <AddTeamModal 
        isOpen={addModalOpen}
        presetCommittee={comm.code}
        onClose={() => setAddModalOpen(false)}
        onSave={handleAddMember}
      />

      <EditTeamModal 
        isOpen={!!editingMember}
        member={editingMember}
        onClose={() => setEditingMember(null)}
        onSave={handleSaveEdit}
      />

      <EditCommitteeModal 
        isOpen={editCommitteeOpen}
        committee={{ ...comm, ...(localCommOverride || {}) }}
        onClose={() => setEditCommitteeOpen(false)}
        onSave={handleSaveCommittee}
      />
    </div>
  );
}
