# IEEE TOGÜ Yayın Hazırlığı

Bu dosya, IEEE TOGÜ Öğrenci Kolu sitesini canlıya almak için gereken kararları, içerikleri ve hizmetleri toplar. Tablolardaki **Yanıt** alanlarını elindeki bilgilerle doldur. Henüz kararlaştırılmamış bir konu için **Bekliyor** yazman yeterli.

Parolaları, erişim anahtarlarını, bağlantı dizelerini, doğrulama kodlarını ve öğrenci kayıtlarını GitHub dosyalarından ve sohbetten ayrı tut. Gizli değerlerin girileceği yer, seçilen barındırma ortamının gizli ayarlarıdır.

## Kararlaştırdığımız üyelik sistemi

- Üye ve yönetici aynı **Üye Girişi** ekranını kullanır. **Yönetim** bölümü, giriş yaptıktan sonra yalnızca yetkili hesabın panelinde görünür.
- Öğrenciler kişisel e-postayla kayıt olabilir. E-posta doğrulanınca dijital kart ve QR otomatik açılır.
- Kart, onaylanan örnekteki logo, fotoğraf veya baş harf, ad soyad, komite ve görev, üyelik numarası, dönem, geçerlilik tarihi ve QR alanlarını taşır. Panelden yazdırılabilir veya PDF olarak kaydedilebilir.
- Profil fotoğrafı isteğe bağlıdır. Üye e-posta doğrulamasından sonra fotoğraf ekleyebilir, değiştirebilir veya kaldırabilir. Küçültülen fotoğraf PostgreSQL’de özel olarak saklanır.
- QR sayfası geçerli kartın ad soyadını, kart numarasını, son geçerlilik tarihini ve doğrulama sonucunu gösterir. Profil fotoğrafı, e-posta, öğrenci numarası ve görev bilgisi bu ekranda yer almaz.
- İdari Kurul’a üyeyi yalnızca Yönetim Kurulu Başkanı ekler. Başkan ve görev atama yetkisi verdiği kişiler, İdari Kurul’daki üyelere komite görevi atayabilir. Karttaki görev ile yönetim yetkisi ayrı kaydedilir.
- Bütçe öncelikli kısıttır. Barındırma Northflank’te, alan adı Vercel’den, doğrulama e-postaları ZeptoMail üzerinden planlanır. Ayrıntılar ve maliyet aşağıdaki **Kapasite ve maliyet** bölümündedir.

## Senden gereken kararlar

### Üyelik, ekip ve içerik

| Konu | Gerekli bilgi | Yanıt |
| --- | --- | --- |
| Kayıt formu | Ad soyad, kişisel e-posta, şifre ve aydınlatma onayı zorunlu. Telefon, öğrenci numarası, bölüm, sınıf ve komite tercihi isteğe bağlı. | Mevcut form esas alındı. Motivasyon alanı kaldırıldı. |
| Kulüp portalı | Üniversitenin resmi kulüp portalına yönlendiren **Aramıza Katıl** düğmesi ve bu sitedeki dijital kart kaydı ziyaretçiye nasıl açıklansın? | Bekliyor |
| Kart süresi | Mevcut uygulamada kart bir yıl geçerli. Dönem sonunda mı, oluşturulmasından bir yıl sonra mı yenilensin? Yenilemeyi kim başlatsın? | Bekliyor |
| İlk başkan | İlk başkan kendi hesabını açıp e-postasını doğrulayabildiğinde buraya **Hesap hazır** yaz. Gerçek hesap bilgisi kurulum sırasında yetkili ortamda kullanılacak. | Bekliyor |
| Komiteler ve görev unvanları | Güncel komite adları, kullanılacak unvanlar ve hangi üyelerin İdari Kurul’da yer alacağı. Herkese açık komite listesini burada paylaşabilirsin. | Bekliyor |
| Herkese açık içerik | Kullanımına izin verilen logo, gerçek ekip isimleri ve yayımlanabilir fotoğrafları, güncel manşetler, etkinlikler, projeler ve resmi sosyal bağlantılar. Buraya onaylı içerik bağlantılarını ekle. | Bekliyor |
| Mevcut üye verisi | Başka bir sistemden taşınması gereken kayıt var mı? Varsa burada yalnızca kaynağını ve yaklaşık kayıt sayısını yaz. Kayıtların aktarım yöntemini ayrıca belirleyeceğiz. | Bekliyor |
| Veri yönetimi | Üniversitede üyelik verisi ve aydınlatma metni için görüşülecek birim, saklama süresi kararı ve veri taleplerini karşılayacak kurumsal iletişim adresi. | Bekliyor |


### Canlı ortam ve e-posta

| Konu | Gerekli bilgi | Yanıt |
| --- | --- | --- |
| Alan adı | Vercel’den alınacak alan adı (ör. `ieeetogu.com`). Sitenin kalıcı adresi `https://www.ALANADI` olur. QR kodları ve e-posta bağlantıları bu adresi taşıdığı için adres duyurudan **önce** kesinleşmeli. Vercel’in sattığı uzantılar arasında `.com.tr` yok. | Vercel’den alınacak. Ad bekliyor. |
| Sunucu | Northflank, Avrupa bölgesi. Hesabı açan kulüp yetkilisi proje sahibidir ve en az bir yedek yöneticiyi ekler. | Northflank seçildi. Sahip bekliyor. |
| PostgreSQL | Aynı Northflank projesindeki PostgreSQL 16 eklentisi. | Northflank eklentisi. |
| E-posta | Öneri: ZeptoMail. İlk 10.000 e-posta ücretsiz ve 6 ay geçerli, alan adı doğrulaması gerekir. Gönderen adresi alan adından olur, ör. `uyelik@ALANADI`. | Bekliyor |
| Sahiplik ve yedekler | Alan adı, barındırma, veritabanı ve e-posta hesaplarını hangi kulüp yetkilileri devralacak? Yedeklerin saklanacağı onaylı yer ve erişecek kişiler kim? | Bekliyor |

### Teknik değerler nereye girilecek?

Bu değerler Northflank’te projeye ait bir **secret group** içine girilir ve web servisine bağlanır. Hiçbiri GitHub’a yazılmaz.

| Ayar | Değer ve kullanım |
| --- | --- |
| `DATABASE_URL` | Gizli. PostgreSQL eklentisinin bağlantı adresi. Secret group’a eklentiyi bağlayınca `POSTGRES_URI` değerini bu ada eşle. |
| `PUBLIC_BASE_URL` | Sitenin tam adresi: `https://www.ALANADI`. Sonunda `/` olmaz. QR kodları ve e-posta bağlantıları bu adresi kullanır. |
| `JWT_SECRET` | Gizli. Oturumları imzalayan en az 32 baytlık rastgele değer. Kurulumda bir kez üretilir. Değiştirilirse tüm oturumlar kapanır. |
| `SMTP_URL` | Gizli. ZeptoMail için `smtps://emailapikey:SMTP_PAROLASI@smtp.zeptomail.com:465`. Parolada `/`, `@`, `:` gibi karakterler varsa URL kodlamasıyla yazılır. Uygulama bağlantıyı kendisi havuzlar. |
| `MAIL_FROM` | Gönderen: `IEEE TOGÜ <uyelik@ALANADI>`. Adres ZeptoMail’de doğrulanan alan adından olmalı. |
| `TRUST_PROXY` | `1`. Northflank ziyaretçi IP adresini `X-Forwarded-For` başlığının sonuna ekler. Bu ayar olmadan istek sınırları bütün öğrenciler için ortak çalışır. Önüne ayrıca CDN eklenirse vekil sayısına göre artırılır. |
| `PG_POOL_MAX` | İsteğe bağlı. Uygulamanın açacağı en fazla veritabanı bağlantısı. Varsayılan `10` tek örnek için yeterli. |
| `DB_PASSWORD` | Yalnızca kendi sunucumuzda Docker Compose kullanılırsa gerekir. Northflank kurulumunda kullanılmaz. |

`NODE_ENV=production` ve `PORT=8080` Docker imajında tanımlıdır. Northflank’te ayrıca girilmez.

## Kapasite ve maliyet

### Ölçüm

Lansman yükü yerelde, üretim ayarlarıyla ölçüldü: 600 öğrenci aynı anda 50 kişilik gruplar hâlinde kayıt oldu, e-postasını doğruladı, giriş yaptı ve kartını açtı. Öğrencilerin yarısı 5 ortak kampüs IP adresinden geldi. Kayıtların, doğrulamaların ve girişlerin hepsi başarılı oldu, hiçbir istek sınıra takılmadı.

| Adım | Öğrenci başına sunucu işlemcisi |
| --- | --- |
| Kayıt (şifre özeti dahil) | ~112 ms |
| E-posta doğrulama | ~2 ms |
| Giriş, kart ve QR, avantajlar | ~118 ms |

Ölçüm hızlı bir masaüstü işlemcisinin tek çekirdeğinde yapıldı. Uygulama belleği 145 MB’ı geçmedi. 2.000 üyelik yönetim listesi sunucuda 40 ms’de hazırlanıyor ve sıkıştırılmış hâliyle 25 KB tutuyor.

### Northflank planı

Northflank işlemcisinin masaüstüne göre biraz yavaş olduğu varsayılarak kayıt başına ~150 ms işlemci hesaplandı. Tablodaki "rahat" sütunu, işlemcinin en fazla %60’ı kullanılarak gecikme olmadan karşılanabilecek kayıt hızıdır.

| Plan | İşlemci / bellek | Aylık | Rahat kayıt hızı | Kullanım |
| --- | --- | --- | --- | --- |
| `nf-compute-20` | 0,2 vCPU / 512 MB | $5,40 | ~50 kayıt/dk | Duyurudan sonraki günlük kullanım |
| `nf-compute-50` | 0,5 vCPU / 1 GB | $12 | ~120 kayıt/dk | Duyuru haftası |
| `nf-compute-100-1` | 1 vCPU / 1 GB | $18 | ~250 kayıt/dk | Duyuru günü, büyük salon sunumları |

300 kişilik bir salonda QR gösterildiğinde kayıtlar birkaç dakikaya yayılır, bu da dakikada 60–100 kayıt demektir. Duyuru günü `nf-compute-100-1`, sonraki hafta `nf-compute-50`, sonrasında `nf-compute-20` önerilir. Plan değişikliği servisi yeniden başlatır ve birkaç saniye sürer. Tek Node.js süreci bir çekirdekten fazlasını kullanamadığı için 1 vCPU’dan büyük plan kayıt hızını artırmaz.

Web servisi **tek örnek** çalışır. İstek sınırları ve hesap kilitleri bellekte tutulduğu için birden fazla örnek açılmaz.

### Depolama

| Veri | Tahmini boyut |
| --- | --- |
| 2.000 üye kaydı | Birkaç MB |
| Profil fotoğrafları (isteğe bağlı, en fazla 160 KB) | Hepsi yüklerse en fazla ~320 MB, gerçekte daha az |
| Site görselleri (tarayıcıda 1920 px’e küçültülür) | Görsel başına ~0,2–0,5 MB |

PostgreSQL eklentisinde en küçük disk seçeneği yeterlidir. Northflank’in fiyat tablosunda disk ücreti GB başına aylık ~$0,12’dir.

### E-posta hacmi

Duyuru haftasında ~2.000 doğrulama, yeniden gönderim ve şifre yenileme iletisiyle toplam 2.500–3.000 e-posta beklenir. ZeptoMail’in ücretsiz ilk kredisi 10.000 e-postadır ve 6 ay geçerlidir. Brevo, Resend ve SMTP2GO’nun ücretsiz planlarında günlük veya aylık sınır bu hacmin altında kalıyor.

### Maliyet özeti

Northflank Sandbox her ay $20’lık kaynağı ücretsiz verir ve kart tanımlanmasını ister. `nf-compute-50` web servisi ($12) ile küçük bir PostgreSQL eklentisi bu sınıra yakındır. Duyuru günündeki kısa süreli `nf-compute-100-1` birkaç dolarlık aşım yaratabilir. Kesin tutarı Northflank’in proje maliyet tahmini gösterir; eklentinin plan fiyatı resmî sayfada ayrıca yazılmıyor. Alan adının yıllık ücreti Vercel’de satın alırken görünür.

## Alan adı ve DNS kayıtları (Vercel)

Vercel’den alınan alan adı Vercel’in DNS sunucularını kullanır. Kayıtlar Vercel panelinde **Domains → ALANADI → DNS Records** altından eklenir. Site Vercel’de barındırılmaz, yalnızca DNS Vercel’dedir.

| Kayıt | Ad | Değer | Amaç |
| --- | --- | --- | --- |
| TXT | Northflank’in gösterdiği ad | Northflank’in gösterdiği değer | Alan adının sahipliğini Northflank’e kanıtlar |
| CNAME | `www` | Northflank’in gösterdiği hedef | Siteyi Northflank servisine yönlendirir |
| ALIAS | `@` (kök) | Aynı Northflank hedefi | `ALANADI` yazanları da siteye ulaştırır |
| TXT | ZeptoMail’in gösterdiği DKIM adı | ZeptoMail’in gösterdiği DKIM değeri | E-postaların kulüp adına imzalanması |
| CNAME | ZeptoMail’in gösterdiği ad | ZeptoMail’in gösterdiği hedef | Geri dönen iletilerin takibi |
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:ieeetogu@gmail.com` | Gmail ve Outlook’ta güvenilirlik |

- Northflank kök alan adı için DNS sağlayıcısında CNAME düzleştirmesi ister. Vercel’in ALIAS kaydı bu işi görür. Northflank kök adı doğrulamazsa yalnızca `www` adresi kullanılır ve kök adres için Vercel’de boş bir projede `www` yönlendirmesi kurulur.
- TLS sertifikası Northflank tarafından Let’s Encrypt ile otomatik verilir ve yenilenir.
- Aynı ada hem A hem CNAME kaydı eklenmez. Bir ad için tek SPF kaydı olur. ZeptoMail SPF istemez.
- DNS değişikliklerinin yayılması birkaç dakikadan 48 saate kadar sürebilir. Bu yüzden alan adı ve e-posta doğrulaması duyurudan en az iki gün önce yapılır.

## Northflank kurulumu adım adım

1. **Hesap ve proje.** Kulüp yetkilisi Northflank hesabı açar, kart tanımlar ve Avrupa bölgesinde bir proje oluşturur. Projeye en az bir yedek yönetici ekler. GitHub’daki `hsorut/ieee-togu-web` deposuna erişim verir.
2. **PostgreSQL.** Projeye **PostgreSQL 16** eklentisi ekle. Plan `nf-compute-20`, disk en küçük seçenek. Eklenti yalnızca proje ağı içinde erişilebilir kalsın.
3. **Yedek planı.** Eklentinin **Backups** sayfasında iki zamanlama kur: günlük **dump** yedeği 14 gün saklama, haftalık **dump** yedeği 8 hafta saklama. Zamanlar UTC’dir; günlük yedek için 01:00 UTC (04:00 Türkiye) uygundur. Snapshot yedekleri indirilemez, indirilebilir yedek için dump seçilir.
4. **Secret group.** Projede bir secret group oluştur. PostgreSQL eklentisini bağla ve `POSTGRES_URI` değerini `DATABASE_URL` adına eşle. **Teknik değerler** tablosundaki `PUBLIC_BASE_URL`, `JWT_SECRET`, `SMTP_URL`, `MAIL_FROM`, `TRUST_PROXY` değerlerini ekle. `JWT_SECRET` için şu komutun çıktısı kullanılabilir: `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`.
5. **Web servisi.** **Combined service** oluştur:
   - Kaynak: GitHub deposu, `main` dalı.
   - Derleme: **Dockerfile**, build context `/`, Dockerfile yolu `/Dockerfile`.
   - Port: `8080`, protokol `HTTP`, **Public**.
   - Plan: duyuru haftası için `nf-compute-50`. Örnek sayısı `1`.
   - Secret group’u servise bağla.
   - Kalıcı volume **ekleme**. Site görselleri PostgreSQL’de saklanır, bu sayede dağıtımlar kesintisiz yapılır.
6. **Sağlık kontrolleri.** Servisin **Health checks** bölümünde:

   | Tür | Yol ve port | Başlangıç gecikmesi | Aralık | Zaman aşımı | Hata eşiği |
   | --- | --- | --- | --- | --- | --- |
   | Readiness | `GET /api/health`, `8080` | 10 sn | 10 sn | 3 sn | 3 |
   | Liveness | `GET /api/live`, `8080` | 30 sn | 30 sn | 5 sn | 3 |

   `/api/health` veritabanını da kontrol eder ve hazır olmayan sunucuya trafik gönderilmez. `/api/live` yalnızca sürecin yanıt verdiğine bakar; veritabanı kısa süre yeniden başlarken uygulama gereksiz yere yeniden başlatılmaz.
7. **İlk dağıtım.** Dağıtım bitince sağlayıcının verdiği `https://…code.run/api/health` adresinin `healthy` döndüğünü kontrol et. Bu adres yalnızca deneme içindir ve duyurulmaz.
8. **Alan adını bağla.** Northflank’te **Domains → Add domain** ile alan adını ekle ve gösterilen TXT kaydını Vercel’e gir. Doğrulanınca `www` alt adını ekle, CNAME kaydını Vercel’e gir, servisin **Networking → Custom domains** bölümünden `www.ALANADI` adresini `8080` portuna bağla. Kök ad için ALIAS kaydını ekle. Sertifika birkaç dakikada hazır olur.
9. **Kalıcı adresi uygula.** `PUBLIC_BASE_URL` değerini `https://www.ALANADI` yap ve servisi yeniden dağıt. Bundan sonra oluşan QR kodları ve e-postalar kalıcı adresi taşır.
10. **E-posta göndericisi.** ZeptoMail’de **Mail Agent** oluştur, alan adını ekle, verilen DKIM TXT ve CNAME kayıtlarını Vercel’e gir ve doğrula. SMTP kimlik bilgisini oluşturup `SMTP_URL` değerine yaz. Gönderen adresi `MAIL_FROM` ile aynı olsun.
11. **İlk başkan.** İlk başkan kalıcı adreste hesabını açıp e-postasını doğrular. Web servisinin konteyner terminalinde (Shell) `npm run appoint-president -- BASKAN_E_POSTASI` çalıştırılır. Başkan, **Yönetim** bölümünü ve **Site içeriklerini düzenle → Anlaşmalı Yerler** sayfasını görebilmelidir.
12. **Canlı kontroller.** Duyurudan önce:
    - Gmail, Outlook ve okul e-postasıyla birer deneme kaydı yap. Doğrulama e-postalarının gelen kutusuna düştüğünü kontrol et.
    - Şifre yenileme e-postasını dene.
    - Kartı telefondan aç, QR kodunu başka bir telefonla okut ve doğrulama ekranının açıldığını gör.
    - Yönetim panelinden bir görsel yükle ve sitede göründüğünü kontrol et.
    - Deneme anlaşmalarını yayından kaldır, deneme hesaplarını sil.
13. **Yedeği geri yüklemeyi dene.** Elle bir dump yedeği al ve indir. Northflank’te ikinci eklenti açılamıyorsa yedeği yerel bir PostgreSQL’e yükleyip üye, fotoğraf, anlaşma ve site görseli kayıtlarının geldiğini kontrol et. Yedek dosyası kişisel veri içerir, yalnızca erişimi sınırlı kulüp depolamasında saklanır.

## Duyuru günü planı

- **Bir gün önce:** Web servisini `nf-compute-100-1` planına yükselt. Elle bir dump yedeği al. ZeptoMail kredisini ve son deneme e-postasının teslimini kontrol et.
- **Duyuru sırasında:** Northflank’te servisin **Metrics** sayfasından işlemci ve belleği, **Logs** sayfasından hataları izle. İşlemci uzun süre %80’in üzerinde kalırsa plan büyütülür. ZeptoMail panelinde geri dönen e-postalara bak.
- **Salonda:** Kampüs Wi-Fi’si kalabalık sınıfı tek IP adresinde topladığı için IP başına sınırlar 10 dakikada 300 kayda göre ayarlandı. Bir salonda bundan fazla kişi aynı anda kayıt olacaksa öğrencilerin bir kısmının mobil veriyle bağlanması önerilir.
- **Bir hafta sonra:** Planı `nf-compute-50`, kayıtlar durulunca `nf-compute-20` olarak düşür.

## Güvenlik ve işletme notları

- IP başına sınırlar 10 dakikalık pencerede kayıt için 300, giriş için 600 istektir. Bir hesaba 15 dakikada 10 hatalı şifre girilirse o hesap 15 dakika kilitlenir; şifre yenileme kilidi kaldırır.
- Northflank erişimi, ZeptoMail hesabı ve Vercel alan adı en az iki kulüp yetkilisinde olmalıdır. Alan adının otomatik yenilemesi açık tutulur; alan adı düşerse QR kodları ve e-posta bağlantıları çalışmaz.
- Kart süresi dolan üyeler kartını göremez ve avantajlara erişemez. Yenileme kuralı yukarıdaki **Kart süresi** kararına bağlıdır.
- Kaynaklar: [Northflank fiyatları](https://northflank.com/pricing) · [Northflank alan adı bağlama](https://northflank.com/docs/v1/application/domains/add-a-domain-to-your-account) · [Northflank sağlık kontrolleri](https://northflank.com/docs/v1/application/observe/configure-health-checks) · [Northflank yedekleme](https://northflank.com/docs/v1/application/databases-and-persistence/backup-restore-and-import-data) · [Northflank ağ ve istemci IP’si](https://northflank.com/docs/v1/application/network/networking-on-northflank) · [Vercel DNS kayıtları](https://vercel.com/docs/domains/managing-dns-records) · [ZeptoMail fiyatları](https://www.zoho.com/zeptomail/pricing.html) · [ZeptoMail SMTP](https://www.zoho.com/zeptomail/help/smtp-home.html) · [ZeptoMail alan adı doğrulama](https://www.zoho.com/zeptomail/help/domains.html)
