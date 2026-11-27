# Güvenlik ve Dağıtım Standartları (Security & Deployment)

## 1. Kimlik Doğrulama ve Yetkilendirme (Authentication & Authorization)
- **Ortak giriş:** Üye ve yetkili hesaplar `POST /api/members/login` ile oturum açar. Oturum çerezi HttpOnly ve üretimde Secure olarak gönderilir.
- **İstek sınırı:** Kayıt, giriş ve e-posta doğrulaması IP başına sınırlandırılır. Ters vekil kullanıldığında yalnızca güvenilen vekil adreslerini `TRUST_PROXY` ile belirtin.
- **API koruması:** Sunucu, her yönetim isteğinde güncel üyelik durumunu ve veritabanındaki izinleri kontrol eder.
- **Doğrulama:** SMTP bağlantısı ile gönderilen tek kullanımlık e-posta kodu 24 saat geçerlidir. Kart QR'ı ayrı bir UUID kullanır. Geçersiz kart yanıtı üye bilgisi içermez.
- **Şifre yenileme:** Bağlantı 30 dakika geçerlidir ve bir kez kullanılabilir. Veritabanında bağlantı kodunun özeti saklanır. Şifre yenilenince mevcut oturumlar kapanır.
- **Korumalı Uç Noktalar:**
  - `POST /api/events`, `PUT /api/events/:id`, `DELETE /api/events/:id`
  - `POST /api/projects`, `PUT /api/projects/:id`, `DELETE /api/projects/:id`
  - `POST /api/team`, `PUT /api/team/:id`, `DELETE /api/team/:id`
  - `POST /api/slides`, `PUT /api/slides/:id`, `DELETE /api/slides/:id`
  - `PUT /api/committees/:code`
  - `GET /api/applications`, `DELETE /api/applications/:id`
  - `POST /api/upload`

---

## 2. Dosya Yükleme Güvenliği (Upload Security)
- **MIME Doğrulaması:** Yalnızca `image/jpeg`, `image/png` ve `image/webp` türleri kabul edilir.
- **Stored XSS Koruması:** `.html`, `.svg`, `.js` ve çalıştırılabilir kod içeren tüm dosyalar HTTP 400 ile engellenir.
- **Boyut Sınırı:** Yüklenen görseller maksimum 5 MB ile sınırlandırılmıştır.
- **Benzersiz İsimlendirme:** Dosyalar `member_<timestamp>_<random>.<ext>` şeklinde güvenli adlandırılarak saklanır.

---

## 3. Docker & Veri Kalıcılığı (Persistence & Isolation)
- **Site görselleri:** `uploads_data:/app/public/uploads` alanı, içerik yöneticilerinin yüklediği herkese açık görselleri saklar. Üye profil fotoğrafları için kullanılmaz.
- **Üye fotoğrafları:** E-postasını doğrulayan üye isteğe bağlı fotoğraf ekleyebilir. En fazla 192 piksel ve 160 KiB boyutundaki normalize edilmiş PNG, PostgreSQL'deki `member_photos` tablosunda saklanır. Dosyayı yalnızca kendi oturumundaki üye açabilir veya kaldırabilir. QR doğrulama yanıtına fotoğraf bilgisi eklenmez.
- **PostgreSQL İzolasyonu:** Port haritalaması `127.0.0.1:5433:5432` olarak yapılandırılarak veritabanının dış internete/kampüs ağına açılması önlenmiştir.

