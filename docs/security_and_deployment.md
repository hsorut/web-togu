# Güvenlik ve Dağıtım Standartları (Security & Deployment)

## 1. Kimlik Doğrulama ve Yetkilendirme (Authentication & Authorization)
- **Ortak giriş:** Üye ve yetkili hesaplar `POST /api/members/login` ile oturum açar. Oturum çerezi HttpOnly ve üretimde Secure olarak gönderilir.
- **İstek sınırı:** Kayıt, giriş, e-posta doğrulama, şifre yenileme ve başvuru formu IP başına 10 dakikalık pencerede sınırlanır (kayıt 300, giriş 600, şifre yenileme isteği 100, başvuru 60). Kampüs Wi-Fi’si ve mobil operatörler çok sayıda öğrenciyi tek IP adresinde topladığı için sınırlar kalabalık bir salona göre ayarlanmıştır. Ters vekil kullanıldığında `TRUST_PROXY` ile vekil sayısını (Northflank için `1`) veya güvenilen vekil adreslerini belirtin. Bu ayar eksik olursa bütün ziyaretçiler vekilin tek IP adresini paylaşır ve sınır herkes için ortak işler.
- **Hesap kilidi:** Bir hesaba 15 dakikada 10 hatalı şifre girilirse o hesabın girişi IP adresinden bağımsız olarak 15 dakika durdurulur. Şifre yenileme kilidi kaldırır. Sınırlar ve kilitler bellekte tutulur; web servisi tek örnek çalışır.
- **Hata yanıtları:** Beklenmeyen hatalarda ziyaretçiye kısa bir Türkçe mesaj döner. Veritabanı mesajları ve yığın izleri yalnızca sunucu günlüğüne yazılır. İstek gövdesi görsel yükleme dışında 1 MB ile sınırlıdır.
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
  - `GET /api/admin/benefits`, `POST /api/admin/benefits`, `PUT /api/admin/benefits/:id`, `GET /api/admin/benefits/:id/logo`
- **Üye avantajları:** `GET /api/members/benefits` ve `GET /api/members/benefits/:id/logo` yalnızca aktif, süresi dolmamış ve e-postasını doğrulamış üyelere yayımlanmış kayıtları döndürür.

---

## 2. Dosya Yükleme Güvenliği (Upload Security)
- **Tür doğrulaması:** Yalnızca JPEG, PNG ve WebP kabul edilir. Tür, istemcinin bildirdiği değerden değil dosyanın ilk baytlarından belirlenir. SVG, HTML ve betik içeren dosyalar HTTP 400 ile reddedilir.
- **Boyut:** Yönetim paneli görseli yüklemeden önce en uzun kenarı 1920 piksele küçültür. Sunucu en fazla 5 MB kabul eder.
- **Saklama:** Site görselleri PostgreSQL’deki `site_images` tablosunda saklanır ve `/api/images/<uuid>` adresinden `X-Content-Type-Options: nosniff` ile sunulur. Her yükleme yeni bir adres aldığı için görseller bir yıl önbelleğe alınabilir. Yalnızca `manage_content` yetkisi olan hesaplar yükleyebilir.

---

## 3. Docker & Veri Kalıcılığı (Persistence & Isolation)
- **Kalıcı disk gerekmez:** Site görselleri, üye fotoğrafları ve anlaşma logoları PostgreSQL’de saklanır. Uygulama konteyneri diske yazmaz, bu sayede dağıtımlar kesintisiz yapılır ve tek veritabanı yedeği bütün içeriği kapsar. Eski sürümde `/uploads` altına yazılmış dosyalar varsa aynı adresten sunulmaya devam eder.
- **Konteyner kullanıcısı:** Docker imajı root yerine sınırlı `node` kullanıcısıyla çalışır ve `8080` portunu dinler. Sağlık kontrolleri: hazır olma `/api/health` (veritabanını da kontrol eder), canlılık `/api/live`.
- **Üye fotoğrafları:** E-postasını doğrulayan üye isteğe bağlı fotoğraf ekleyebilir. En fazla 192 piksel ve 160 KiB boyutundaki normalize edilmiş PNG, PostgreSQL'deki `member_photos` tablosunda saklanır. Dosyayı yalnızca kendi oturumundaki üye açabilir veya kaldırabilir. QR doğrulama yanıtına fotoğraf bilgisi eklenmez.
- **Anlaşma logoları:** Tarayıcıda en fazla 224 piksele küçültülen logo, sunucuda PNG olarak yeniden kodlanır ve 224 KiB sınırıyla PostgreSQL'deki `member_benefits` tablosunda saklanır. Yayımlanmamış kaydın logosunu yalnızca içerik yönetimi yetkilileri açabilir.
- **PostgreSQL İzolasyonu:** Port haritalaması `127.0.0.1:5433:5432` olarak yapılandırılarak veritabanının dış internete/kampüs ağına açılması önlenmiştir.

