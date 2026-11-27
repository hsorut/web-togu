# IEEE TOGÜ Öğrenci Kolu Resmi Web Sitesi 🚀

**Tokat Gaziosmanpaşa Üniversitesi (TOGÜ) IEEE Öğrenci Kolu** için geliştirilmiş, kurumsal standartlara ve modern tasarım prensiplerine uygun, Docker tabanlı tam teşekküllü web platformu.

---

## 🏛️ 8 Komite Çark Sistemi

Proje, IEEE TOGÜ bünyesindeki 8 aktif komitenin birbirini beslediği entegre bir ekosistem ("çark") mantığıyla tasarlanmıştır:

1. **CS (Computer Society):** Yazılım, Yapay Zeka, Siber Güvenlik, Veri, Datathon & Algoritma Kampları.
2. **PES (Power & Energy Society):** Güç Sistemleri, Yenilenebilir Enerji, Akıllı Şebekeler, Teknik Geziler.
3. **RAS (Robotics & Automation Society):** Robotik, Otomasyon, İHA, TOGÜ TEKNOFEST Yarışma Takımları.
4. **ComSoc (Communications Society):** Haberleşme, RF, 5G/6G, IoT Ağları ve Telekomünikasyon.
5. **EMBS (Engineering in Medicine & Biology):** Biyomedikal Cihazlar, Sağlıkta Yapay Zeka, Biyosensörler.
6. **WIE (Women in Engineering):** Kadın Mühendis Görünürlüğü, Mentorluk Ağı, STEM Teşvikleri.
7. **ENTR (Girişimcilik Topluluğu):** Ideathonlar (İİBF ortaklığı), Startup Kültürü, İş Modelleri.
8. **Tanıtım & Tasarım (Kreatif & PR):** Sosyal Medya (@ieee.togu), Afiş, Video Prodüksiyon, Marka Vitrini.

---

## 🛠️ Mimari & Teknolojiler

- **Frontend:** React 19 + Vite + Vanilla CSS (Glassmorphism, Karanlık & Aydınlık Çift Tema, Mikro Animasyonlar, Akıllı Telefon, Tablet ve Masaüstü Uyumlu Tam Responsive Tasarım)
- **Backend:** Node.js + Express REST API (Multer Dosya Yükleme Motoru, Anti-Crash, Graceful Shutdown, Zırhlı Hata Yönetimi)
- **Veritabanı:** PostgreSQL 16 (Dayanıklı ilişkisel veritabanı, otomatik migration)
- **DevOps:** Docker & Docker Compose (Frontend + Backend tek bir yüksek performanslı `web` konteynerinde birleştirildi)

---

## 🐳 Docker ile Tek Komutta Çalıştırma (Önerilen)

Yayın için `.env.example` dosyasını `.env` olarak kopyalayıp güçlü veritabanı parolasını,
en az 32 baytlık `JWT_SECRET` değerini, HTTPS adresini (`PUBLIC_BASE_URL`), SMTP bağlantısını ve
doğrulanmış gönderici adresini ayarlayın. HTTPS'i sunucunun ters vekili üzerinden sonlandırın.

Tüm sistemi (PostgreSQL + Frontend/Backend birleşik Web konteyneri) ayağa kaldırmak için:

```bash
docker compose up --build -d
```

### 🌐 Çalışan Servisler & Bağlantılar:
- **Web Sitesi & REST API (Tek Konteyner):** [http://localhost](http://localhost) veya [http://localhost:3000](http://localhost:3000)
- **Ekibimiz Sayfası:** [http://localhost:3000/ekibimiz](http://localhost:3000/ekibimiz) *(YK, Denetim, Danışmanlar, Koordinatörler ve İdari Kurul)*
- **8 Komite Detay Sayfaları:** [http://localhost:3000/komiteler/cs](http://localhost:3000/komiteler/cs) *(Tüm komiteler `/komiteler/:code` rotasında)*
- **Resmi İletişim & Sosyal Medya:** Instagram (`@ieee.togu`), LinkedIn (`IEEE TOGU Student Branch`), E-posta (`ieeetogu@gmail.com`).
- **Etkinlik & Üyelik Kayıt Modalları:** Etkinlik kartlarındaki "Etkinliğe Kaydol" butonu ile doğrudan `https://kulup.gop.edu.tr/etkinlikler` adresine; "Aramıza Katıl" butonu ile resmi portal ana sayfasına yönlendiren ve e-Devlet giriş kısıtlamasını hatırlatan bilgilendirme pencereleri.
- **Yönetim paneli:** Her hesap aynı Üye Girişi ekranını kullanır. Yetkili hesaplarda Üye Panelim içinde yönetim araçları görünür.
  - **Manşet Slider Yönetimi:** Ana sayfa manşetlerini ekleme (`+ Yeni Manşet Ekle`), düzenleme (`Bu Manşeti Düzenle`) ve silme.
  - **Etkinlik Yönetimi:** Yeni etkinlik ekleme (`+ Yeni Etkinlik Ekle`), tüm kartlarda canlı düzenleme (`Düzenle`) ve silme.
  - **Proje Yönetimi:** TEKNOFEST ve Ar-Ge projeleri ekleme (`+ Yeni Proje Ekle`), kartlarda düzenleme (`Düzenle`) ve silme.
  - **8 Komite Liderlikleri & Detayları:** Komite sloganı ve tanıtım metnini güncelleme (`Komiteyi Düzenle`), liderlikleri ünvan hiyerarşisine göre yan yana sıralama (1. Koordinatör, 2. Başkan, 3. Başkan Yrd.) ve dinamik yeni roller ekleme/düzenleme/silme.
  - **Görsel & Fotoğraf Yükleme:** URL girişinin yanı sıra kullanıcının kendi bilgisayarından doğrudan dosya seçerek fotoğraf yüklemesini sağlayan yerel upload altyapısı (`/api/upload`) ve canlı önizleme.
  - **Öğrenci Başvuruları:** Gelen üyelik ve komite başvurularını listeleyip yönetme.
- **API Sağlık Kontrolü:** [http://localhost:3000/api/health](http://localhost:3000/api/health)
- **PostgreSQL Portu:** `5433` *(Yerel host çakışmalarını önlemek için 5433 olarak yapılandırıldı)*

Kapatmak için:
```bash
docker compose down
```

Başkan kendi hesabını oluşturup e-postasını doğruladıktan sonra sunucu işletmeni hesabı atar.
Başkan değişiminde aynı komut kullanılır. Önceki başkanın yönetim yetkileri kaldırılır.

```bash
docker compose exec web npm run appoint-president -- BASKAN_E_POSTASI
```

---

## 💻 Docker Olmadan Yerel Geliştirme (Local Dev)

Eğer Docker açmadan hızlıca geliştirmek isterseniz:

Yerel PostgreSQL'i başlatın ve `backend/.env.example` üzerinden `backend/.env` dosyasını kurun.
Geliştirme ortamında `DEV_MAIL_DIR` ayarlanırsa doğrulama bağlantıları kişilere gönderilmeden
o dizindeki JSON dosyalarına yazılır. Kişisel veri içermeyen test adresleri kullanın.

### 1. Backend:
```bash
cd backend
npm install
npm run dev
```
*(Backend http://localhost:5000 adresinde başlar)*

### 2. Frontend:
```bash
cd frontend
npm install
npm run dev
```
*(Frontend http://localhost:3000 adresinde başlar)*

---

## 📦 GitHub İş Akışı

Yayın kararları, gereken bilgiler ve kurulum ayarları [Yayın Hazırlığı](docs/YAYIN-HAZIRLIK.md) dosyasında.

Onaylanan değişiklikleri deponun `origin` uzak bağlantısına göndermek için:

```bash
git status --short
git add <degisen-dosyalar>
git commit -m "Yapılan değişikliği açıklayın"
git push origin main
```

---

## 🌐 TOGÜ Sunucularında Yayına Alma (Production Deployment)

1. TOGÜ Bilgi İşlem tarafından tahsis edilen sanal sunucuya (Ubuntu/Debian) SSH ile bağlanın:
   ```bash
   ssh kullanici@sunucu-ip
   ```
2. Özel GitHub deponuzun klonlama adresini kullanın ve yayın ayarlarını girin.
   ```bash
   git clone <ozel-depo-adresi>
   cd <depo-klasoru>
   ```
3. Docker Compose ile başlatın:
   ```bash
   docker compose up --build -d
   ```
4. Sunucudaki HTTPS ters vekilini yerel uygulama portuna yönlendirin. Varsayılan port `127.0.0.1:3000`. Yayın adresini `PUBLIC_BASE_URL` ile eşleştirin.
