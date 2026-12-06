# IEEE TOGÜ Üye Paneli Uygulama Brifi

Mevcut IEEE TOGÜ Öğrenci Kolu projesinde üyelikten kart ekranına geçişi tamamla ve anlaşmalı yerleri üye paneline ekle. Proje React, Vite, Express ve PostgreSQL kullanıyor. Var olan üyelik, oturum ve yönetim bileşenlerini kullanarak aşağıdaki akışı uygula ve yerelde doğrula.

## Kayıttan kart ekranına geçiş

1. **Kayıt ve giriş.** Mevcut `/uye-giris` sayfasını ve kayıt formunu kullan. Ad soyad, kişisel e-posta, şifre ve aydınlatma onayı zorunludur. Telefon, öğrenci numarası, bölüm, sınıf ve komite seçimi isteğe bağlıdır. Motivasyon alanı önceki çalışmada kaldırıldı.
2. **E-posta doğrulaması.** Kayıttan sonra oturumu açık üyeye kartın açılması için gelen kutusunu kontrol etmesi gerektiğini göster. Bu ekrandan doğrulama bağlantısını yeniden isteyebilsin. Doğrulama tamamlandığında kart numarası ve QR kodu otomatik oluşsun. Bu akış yönetici onayı gerektirmez.
3. **Kartın açılması.** Doğrulama yapılan tarayıcıda doğrulanan hesaba ait oturum açıksa `/uye-panelim` sayfasına doğrudan geç. Bağlantı başka bir tarayıcıda açıldığında doğrulamanın tamamlandığını bildir ve kartı görmek için giriş ekranına yönlendir. Başka bir üyenin oturumu açıksa ilgili hesapla giriş yapabilmesi için hesap değiştirme yolunu göster.
4. **Sonraki girişler.** Doğrulanmış üyenin başarılı girişi doğrudan kart ekranını açsın. `/uye-panelim` adresini yenilemek geçerli oturumla kartı tekrar yüklesin. Oturum kapalıysa üye giriş ekranına yönlendir.

## Bağımsız üye ekranı

Üye panelini **aynı tarayıcı sekmesinde ayrı bir sayfa** olarak aç. Panelin üstünde **Ana siteye dön** ve **Çıkış yap** işlemleri yer alsın. Genel site menüsü ile altbilgiyi site sayfalarında, giriş ve kayıt formlarını üye giriş sayfasında göster.

- İlk odak, daha önce onaylanan mavi IEEE TOGÜ dijital kartı olsun. Mevcut kart bileşenini kullan.
- Kartta IEEE TOGÜ logoları, üyelik durumu, profil fotoğrafı veya baş harf, ad soyad, komite, görev, üyelik numarası, dönem, geçerlilik tarihi, QR kodu ve alt marka şeridi yer alsın. **Kartı Yazdır / PDF Kaydet** işlemini kartın yanında veya altında sun.
- Üye, e-postasını doğruladıktan sonra isteğe bağlı profil fotoğrafı ekleyebilsin, değiştirebilsin ve kaldırabilsin. Fotoğrafı mevcut özel PostgreSQL depolamasıyla göster.
- **Üye Avantajları** bölümünü kartın altına yerleştir. Telefon genişliğinde kartı, QR kodunu ve indirim kartlarını ekran içine sığdır. Özellikle 390 px genişlikte kartın sağ kenarını ve QR kodunu kontrol et.
- Herkese açık QR doğrulama ekranındaki alanları doğrulama sonucu, ad soyad, kart numarası ve son geçerlilik tarihiyle sınırla.

## Anlaşmalı yerler ve yönetim

Üye ekranında yayımlanmış her anlaşma için **logo**, **işletme adı**, **işletmenin ne yaptığı**, **indirim veya avantaj** ve varsa **kullanım koşulu** göster. İlk kurulumda boş liste için “Henüz yayımlanmış üye avantajı yok.” metnini kullan. Kulüp onaylı bilgileri verdiğinde kayıtları yönetim panelinden gir.

Mevcut yönetim paneline **Anlaşmalı Yerler** bölümü ekle. Başkan ve mevcut içerik yönetimi yetkisine (`manage_content`) sahip kullanıcılar işletme ekleyebilsin, bilgileri ve logoyu güncelleyebilsin, kaydı yayımlayabilsin veya yayından kaldırabilsin. Üye ve yönetici aynı giriş ekranını kullanır. Yetkiyi arayüzde ve API’de uygula. Görev atama yetkisini mevcut kurallarıyla kullan. İdari Kurul’a üyeyi yalnızca başkan alır. Başkan ve görev atama yetkisi verdiği kişiler, kuruldaki üyelere görev atayabilir.

Anlaşma verilerini mevcut PostgreSQL veritabanında sakla. Doldurulması gereken alanları ve yayımlanma durumunu doğrula. Logoları güvenli biçimde küçültüp kalıcı depolamaya kaydet. Ek ücretli depolama gerektirmeyen bir kurulum hedefle. Yayımlanmış avantajları aktif ve e-postası doğrulanmış üye oturumlarına sun. Yayından kaldırılan kayıtlar yönetim ekranından yeniden düzenlenebilsin.

Kulüp her anlaşma için işletme adını, kısa açıklamayı, onaylı indirim metnini, varsa koşulları ve paylaşımına izin verilen logo dosyasını veya bağlantısını sağlayacak.

## Uygulama ve yayın sırası

1. **Üye ekranını uygula.** Giriş, doğrulama, oturum yenileme, kart ve çıkış akışlarını mevcut yerel ortamda dene.
2. **Anlaşma yönetimini uygula.** Veritabanı değişikliğini mevcut kayıtları koruyarak uygulayan bir geçiş ekle. Yetkili hesapla örnek kayıt oluştur, logo yükle, metni değiştir ve yayından kaldır. Sıradan üye hesabıyla yalnızca yayımlanan kayıtların göründüğünü ve yönetim isteklerinin reddedildiğini doğrula.
3. **Kartı masaüstünde ve telefonda kontrol et.** Kart alanları, isteğe bağlı fotoğraf, yazdırma ve QR ekranı çalışmalı. E-posta doğrulamasını açık oturumla ve ikinci tarayıcıda ayrı ayrı dene. Üye panelinin boş liste görünümünü de kontrol et.
4. **Canlıya hazırlığı tamamla.** Kulübün bütçesine uygun HTTPS barındırma, kalıcı PostgreSQL, yedekleme ve e-posta göndericisini belirle. Kulübün alan adı henüz yok. İlk deneme için sağlayıcının HTTPS adresi kullanılabilir. `PUBLIC_BASE_URL` ayarını gerçek HTTPS adresine bağla. Parola, SMTP ve veritabanı bilgilerini barındırma ortamının gizli ayarlarına gir.
5. **Canlı kontrolleri yap.** Duyurudan önce gerçek göndericiyle kayıt ve şifre yenileme e-postalarını dene. Telefonla QR kodunu okut ve doğrulama ekranının açıldığını kontrol et. İlk başkan hesabını mevcut yetkilendirme akışıyla kur ve geri yüklenebilir bir veritabanı yedeği oluştur. Ayrıntılı hazırlık listesi repo içindeki [Yayın Hazırlığı](YAYIN-HAZIRLIK.md) belgesindedir.

Uygulama sonunda yerel önizleme adresini, üye ve yetkili hesapla doğruladığın akışları ve canlı kurulum için kulüpten gereken bilgileri bildir.
