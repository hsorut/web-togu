# IEEE TOGÜ Mobil, Tablet ve Masaüstü Duyarlı Tasarım (Responsive Design) Mimarisi

## 1. Genel Mimari ve Breakpoint Standartları

Web platformu, CSS Grid, Flexbox, sıvı tipografi ve dinamik viewport birimleriyle masaüstü bilgisayarlar, dizüstü bilgisayarlar, tabletler (iPad, Galaxy Tab vb.) ve her ekran boyutundaki akıllı telefonlar (iPhone, Android) için uçtan uca duyarlı (responsive) hale getirilmiştir.

### Breakpoint Hiyerarşisi
* **Geniş Ekranlar & Masaüstü Bilgisayarlar (`> 1024px`):** 4 sütunlu grid yapıları, tam navigasyon menüsü, çift sütunlu interaktif komite çarkı, yan yana 3 sütunlu komite liderlik hiyerarşisi.
* **Tabletler & Küçük Dizüstü Bilgisayarlar (`769px - 1024px`):** 2 sütunlu grid yapıları, komite çarkının tek sütuna geçişi ve 4 sütunlu seçim butonları, esnek kart genişlikleri.
* **Standart Akıllı Telefonlar & Yatay Mobil (`481px - 768px`):** Hamburger çekmece menüsü, tek sütunlu etkinlik/proje ve ekip kartları, 2 sütunlu komite seçicileri, dokunmatik yatay kaydırılabilir filtre çubuğu.
* **Kompakt Mobil Cihazlar (`<= 480px` - `320px`):** Optimize edilmiş logo boyutları (`38px`), akıcı başlık boyutları, dokunmatik buton boyutları (`>= 44px`), ekran dışına taşmayı önleyen tam ekran modal pencereleri.

---

## 2. Bileşen Düzeyinde Duyarlı Adaptasyonlar

### 2.1. Üst Navigasyon & Marka Kimliği (Header & Brand)
* **Meta Topbar:** Mobil cihazlarda (`<= 768px`) dikey alanı korumak amacıyla gizlenir.
* **Logo & Başlık:**
  * Masaüstü: `height: 48px`, `width: 103px`, çift satır başlık (`IEEE TOGÜ` / `Student Branch · Tokat`).
  * Mobil (`<= 480px`): `height: 38px`, `width: 82px`, kompakt tipografi ile hamburger menüyle çakışma önlenir.
  * Ultra kompakt (`<= 360px`): Alt başlık gizlenerek ana logo ve marka başlığı tek satırda hizalanır.
* **Mobil Menü Çekmecesi (`.mobile-menu-drawer`):**
  * Tam ekran taşmasını önleyen `max-height: calc(100vh - 68px)` ve `-webkit-overflow-scrolling: touch`.
  * Dokunmatik ergonomiye uygun kart tarzı buton bağlantıları (`padding: 0.65rem 0.85rem`).

### 2.2. Panoramik Manşet Kaydırıcı (Banner Slider)
* **Yükseklik Adaptasyonu:** Masaüstünde `520px`, tabletlerde `480px`, mobil telefonlarda `440px / 420px`.
* **İçerik Kutusu (`.banner-content-box`):** Mobilde kenar boşlukları küçültülerek (`1.5rem 1.25rem`) metin alanı maksimize edilir.
* **Ok Kontrolleri:** Mobilde metin alanını kapatmaması için oklar küçültülür (`38px`); `< 480px` ekranlarda doğrudan dokunmatik kaydırma ve alt nokta göstergeleri aktif kalır.
* **Admin Kontrolleri:** Mobilde slide üzerindeki aksiyon butonları (`+ Yeni Manşet Ekle`, `Düzenle`, `Sil`) kompakt ikon/metin formatında ekran sınırlarına sığdırılır.

### 2.3. 8 Komite Çark Sistemi (Committee Wheel & Ecosystem)
* **Kapsayıcı Izgara:** Masaüstündeki `0.9fr 1.1fr` çift sütun, tablet ve mobilde (`<= 992px`) `1fr` tek sütunlu dikey akışa dönüşür.
* **Seçici Butonları:**
  * Tablet (`769px - 992px`): 4 sütunlu ızgara.
  * Mobil (`<= 768px`): 2 sütunlu dokunmatik butonlar.
  * Ultra kompakt (`<= 380px`): Tek sütun.
* **Aktif Komite Kartı:** Mobilde butonlar dikey sütun halinde (`flex-direction: column`) tam genişlikte yer alır.

### 2.4. Etkinlikler ve Projeler (Events & Projects)
* **Kart Izgarası:** Masaüstünde 3 sütun (`minmax(350px, 1fr)`), mobilde `1fr` tek sütun ile yatay taşmalar sıfırlanır.
* **Filtre Çubuğu (`.filter-tabs`):** Mobilde alt alta 4 satır oluşturmak yerine, parmakla sağa-sola rahatça kaydırılabilen akıcı yatay kaydırma çubuğuna (`overflow-x: auto; flex-wrap: nowrap; -webkit-overflow-scrolling: touch`) dönüştürülür.

### 2.5. Ekip & Komite Liderlikleri (Team & Leadership Grid)
* **Ünvan Hiyerarşisi:**
  * Masaüstü: 3 lider (Koordinatör, Başkan, Başkan Yardımcısı) yan yana 3 eşit sütunda.
  * Tablet: `repeat(auto-fit, minmax(230px, 1fr))`.
  * Mobil: Dikey tek sütun (`1fr`) ve ortalanmış kart yapısı.

### 2.6. Komite Detay Sayfası (`CommitteeDetailPage`)
* **Hero Başlık:** Masaüstünde 3 sütunlu yatay düzen; mobilde dikey ortalanmış logo, dinamik başlık (`font-size: 1.75rem`) ve tam genişlikte başvuru butonu.
* **Nedir & Ne Yapar:** Masaüstünde yan yana 2 kart; mobilde dikey sıralı 2 kart.
* **Diğer Komitelere Geçiş:** Mobilde dikey tek sütunlu pill butonlar.

### 2.7. Yönetici Paneli & Modallar (Admin Bar & Modals)
* **Yönetici Üst Barı:** Mobilde dikey hizalanır, hızlı kısayol butonları (`Etkinlikler`, `Projeler`, `Ekibimiz`, `Gelen Başvurular`) 2 sütunlu dokunmatik ızgaraya oturur.
* **Modal Pencereleri (`.modal-dialog`):**
  * Mobilde alt sayfa çekmecesi (Bottom Sheet) tarzında `align-items: flex-end`, `width: 100%`, `max-height: 94vh`.
  * Form alanlarında `font-size: 16px` uygulanarak iOS Safari'nin input odaklanmasında ekrana istenmeyen otomatik yakınlaştırma (zoom jump) yapması engellenmiştir.

### 2.8. Kayan "Başa Dön" (Floating Back-to-Top Button)
* **İkili Buton İzolasyonu:** Altbilgi (Footer) içindeki eski statik buton kaldırıldı, sayfa genelinde tek bir sabit kayan buton bırakıldı.
* **Tasarım ve Ergonomi:** Buton üzerindeki "Başa Dön" metni kaldırılarak yalnızca yukarı yönlü ok ikonu (`<ArrowUp size={20} />`) barındıran dairesel Floating Action Button (FAB) mimarisine geçildi (`width: 46px; height: 46px; border-radius: 50%`).
* **Tetiklenme Koşulu:** Sayfa aşağıya 300px'den fazla kaydırıldığında (`window.scrollY > 300`) yumuşak animasyonla belirir.
* **Duyarlı Boyutlandırma:** Masaüstünde `46px x 46px` (`bottom: 2rem; right: 2rem;`); mobilde (`<= 768px`) `40px x 40px` (`bottom: 1.25rem; right: 1.25rem;`) parmak erişimine uygun şekilde ayarlanmıştır.

---

## 3. Uç Durumlar ve Hata Yönetimi (Edge Cases)

1. **Yatay Kaydırma Taşması (Horizontal Overflow):**
   * `html, body` seviyesinde `overflow-x: hidden; width: 100%; max-width: 100vw;` zırhı uygulanmıştır.
2. **iOS Safari Otomatik Yakınlaştırma:**
   * Mobil tarayıcılarda font boyutu `16px` altındaki inputlara tıklandığında viewport büyütülür. Tüm modal inputlarına `16px` tabanı tanımlanmıştır.
3. **Dokunmatik Hedef Boyutları (Touch Targets):**
   * Tüm butonlar ve linkler mobil cihazlarda minimum `40px x 40px` dokunma alanına sahiptir.
