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
- Öğrenci topluluğunun bütçesi öncelikli kısıttır. Okul sunucusu ve kulübe ait alan adı bulunmadığı için ilk deneme ücretsiz barındırma ve sağlayıcının HTTPS adresiyle yapılacak.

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
| Alan adı | Ücretsiz deneme için barındırma sağlayıcısının HTTPS adresi kullanılır. Gerçek adres hizmet oluşturulduğunda belirlenir. | Kulübe ait alan adı yok. |
| Sunucu | Ücretsiz barındırma adayı seçildikten sonra projenin sahibi ve erişim yetkilerini belirle. | Okul sunucu sağlamıyor. |
| PostgreSQL | Üniversite PostgreSQL’i, kendi sunucumuzdaki PostgreSQL ya da Supabase gibi yönetilen hizmet tercihi. Yönetilen hizmet seçilmişse organizasyon veya proje adı, bölge ve erişim yetkisi verebilecek kişi. | Bekliyor |
| E-posta | Kulüp, doğrulama ve şifre yenileme iletileri için kullanacağımız adresi e-posta sağlayıcısında doğrular. | Kulübün `ieeetogu@gmail.com` hesabına erişimi var. Gönderim hizmeti ve teslimat testi bekliyor. |
| Sahiplik ve yedekler | Alan adı, barındırma, veritabanı ve e-posta hesaplarını hangi kulüp yetkilileri devralacak? Yedeklerin saklanacağı onaylı yer ve erişecek kişiler kim? | Bekliyor |

### Teknik değerler nereye girilecek?

| Ayar | Girileceği yer ve kullanım |
| --- | --- |
| `PUBLIC_BASE_URL` | Canlı ortam ayarı. Sitenin tam HTTPS adresi. QR ve e-posta bağlantıları bu adresi kullanır. |
| `DATABASE_URL` | Canlı ortamın gizli ayarı. Supabase veya başka bir yönetilen PostgreSQL hizmeti seçilirse sunucunun bağlantı dizesi. |
| `DB_PASSWORD` | Canlı ortamın gizli ayarı. PostgreSQL kendi Docker Compose kurulumumuzda çalışırsa uygulama ve veritabanı bu ayarı kullanır. |
| `SMTP_URL` | Canlı ortamın gizli ayarı. E-posta sunucusuna bağlanma bilgileri. |
| `MAIL_FROM` | Canlı ortam ayarı. Üyenin gelen kutusunda göreceği doğrulanmış gönderici adresi. |
| `JWT_SECRET` | Canlı ortamın gizli ayarı. Kurulumda oturumları imzalamak için yeni bir anahtar üretilir. |

Veritabanı ve SMTP şifreleri hazır olduğunda yukarıdaki **Yanıt** sütununa yalnızca **Hazır** yaz. Yetkili kişi gizli değerleri doğrudan barındırma paneline girebilir veya gerekli proje erişimini sağlayıcı üzerinden verebilir.

### Ücretsiz deneme yolu

Northflank Sandbox, tek bir ücretsiz denemede uygulama ve PostgreSQL’i birlikte çalıştırmak için aday. Sağlayıcının `code.run` adresi HTTPS sunuyor. PostgreSQL sürümü, ücretsiz kotaya uygunluk ve yedekleme deneme kurulumu sırasında kontrol edilecek. [Northflank ücretsiz planı](https://northflank.com/pricing) · [HTTPS ve servis adresleri](https://northflank.com/docs/v1/application/network/networking-on-northflank)

Brevo, kayıt doğrulaması ve şifre yenileme için değerlendirilecek ücretsiz gönderim seçeneği. Kulüpte yetkili kişi, `ieeetogu@gmail.com` adresini gönderen olarak ekleyip gelen doğrulama kodunu Brevo paneline girebilir. Gmail gibi ortak alan adlarında alıcının gördüğü gönderen adresi Brevo tarafından değiştirilebilir. Gerçek teslimatı deneme ortamında doğrulayacağız. [Brevo gönderen kurulumu](https://help.brevo.com/hc/en-us/articles/208836149-Create-a-new-sender-From-name-and-From-email) · [Ortak alan adlarının davranışı](https://help.brevo.com/hc/en-us/articles/16045394674066-Troubleshooting-Domain-authentication)

## Denemeden canlı yayına adımlar

1. **Yerelde tamamla.** Şifre yenileme ve başkan devrini doğrula. Kayıt formunu, son içerikleri ve saklama kararlarını uygula.
2. **Deneme ortamı kur.** React arayüzünü ve Express API’yi aynı HTTPS adresinde çalıştır. Ayrı PostgreSQL veritabanı, yapay üyeler ve deneme e-posta ayarları kullan.
3. **Akışları doğrula.** Telefondan kayıt, doğrulama e-postası, şifre yenileme, fotoğraf, kart, ikinci cihazdan QR, görev atama, yetki geri alma ve süresi dolan kartı dene.
4. **Yedekleyip geri yükle.** Üye kayıtlarını ve fotoğraflarını içeren PostgreSQL yedeğini ve herkese açık görsel alanını ayrı bir test ortamına geri yükle. Kulüpte yedeklerden sorumlu kişiyi belirle.
5. **Canlı kurulumu yap.** Üniversiteyle kararlaştırılan aydınlatma metnini ve gerçek kurumsal içeriği yayına hazırla. Canlı HTTPS, gerçek gönderici ve ilk başkan hesabını kur. Kayıt ve QR kontrolü geçince siteyi duyur.

Yerel testte e-posta doğrulaması, üyelik kartı, görev yetkileri ve özel profil fotoğrafı denendi. Şifre yenileme ve Docker hazırlığı taslak durumda. Gerçek sunucu, HTTPS adresi, gönderici ve canlı veri ayarları bekliyor.
